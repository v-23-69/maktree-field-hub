const RECOVERY_KEY = 'maktree-chunk-reload'
const MAX_RELOADS = 2

/** True when a route file is missing because the phone still has the previous site open. */
export function isStaleChunkError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? '')
  return /dynamically imported module|Importing a module script failed/i.test(message)
}

/** Drop the saved site copy and open the current one. Stops after two tries. */
export async function recoverStaleApp(): Promise<boolean> {
  const tries = Number(sessionStorage.getItem(RECOVERY_KEY) || '0')
  if (tries >= MAX_RELOADS) return false
  sessionStorage.setItem(RECOVERY_KEY, String(tries + 1))
  try {
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations()
      await Promise.all(registrations.map((registration) => registration.unregister()))
    }
    if ('caches' in window) {
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
    }
  } catch {
    // Reload anyway so the next open is not stuck on the old copy.
  }
  window.location.reload()
  return true
}

/** After the app stays open, allow a later update to recover again. */
export function scheduleStaleRecoveryReset(): () => void {
  const timer = window.setTimeout(() => sessionStorage.removeItem(RECOVERY_KEY), 20000)
  return () => window.clearTimeout(timer)
}
