import { Navigation } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { openDoctorDirections } from '@/lib/doctorDirections'
import { cn } from '@/lib/utils'

export default function GoToClinicButton({
  lat,
  lng,
  className,
}: {
  lat: number
  lng: number
  className?: string
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      className={cn('shrink-0 rounded-xl', className)}
      onClick={event => {
        event.stopPropagation()
        void openDoctorDirections(lat, lng)
      }}
    >
      <Navigation className="mr-1 h-3.5 w-3.5" />
      Go
    </Button>
  )
}
