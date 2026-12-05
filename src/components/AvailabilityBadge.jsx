import {
  availabilityClass,
  availabilityDot,
  availabilityLabel,
} from '../lib/availability.js'
import { cn } from '../lib/format.js'

export default function AvailabilityBadge({ value, className = '' }) {
  return (
    <span className={cn('pill', availabilityClass(value), className)}>
      <span className={cn('h-1.5 w-1.5 rounded-full', availabilityDot(value))} />
      {availabilityLabel(value)}
    </span>
  )
}
