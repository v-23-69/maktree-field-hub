import { App as CapApp } from '@capacitor/app'
import { isNativeApp } from '@/lib/capacitor'

/** Google Maps directions to this exact clinic pin, not a name search. */
export function doctorDirectionsUrl(lat: number, lng: number): string {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return ''
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return ''
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`
}

export async function openDoctorDirections(lat: number, lng: number): Promise<void> {
  const url = doctorDirectionsUrl(lat, lng)
  if (!url) return
  if (isNativeApp()) {
    await CapApp.openUrl({ url })
    return
  }
  window.open(url, '_blank', 'noopener,noreferrer')
}
