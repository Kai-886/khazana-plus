export const AVAILABILITY = {
  in_stock: { value: 'in_stock', label: 'In stock', tone: 'signal' },
  limited_stock: { value: 'limited_stock', label: 'Low stock', tone: 'warn' },
  out_of_stock: { value: 'out_of_stock', label: 'Out of stock', tone: 'stop' },
  contact_store: { value: 'contact_store', label: 'On request', tone: 'muted' },
}

export const availabilityLabel = (value) => AVAILABILITY[value]?.label ?? 'Available on request'

const TONE = {
  signal: 'border-signal/30 bg-signal/[0.07] text-signal',
  warn: 'border-ink/15 bg-warm text-ink',
  stop: 'border-line bg-warm text-slate',
  muted: 'border-line bg-warm text-slate',
}

export const availabilityClass = (value) =>
  TONE[AVAILABILITY[value]?.tone ?? 'muted']

export const availabilityDot = (value) =>
  ({
    signal: 'bg-signal',
    warn: 'bg-ink',
    stop: 'bg-slate',
    muted: 'bg-slate',
  })[AVAILABILITY[value]?.tone ?? 'muted']

/** Rank used to summarise a product that has several variants. */
const RANK = { in_stock: 0, limited_stock: 1, contact_store: 2, out_of_stock: 3 }

export function summariseAvailability(variants = []) {
  const active = variants.filter((v) => v.isActive !== false)
  if (!active.length) return 'out_of_stock'
  return active.reduce(
    (best, v) => (RANK[v.availability] < RANK[best] ? v.availability : best),
    'out_of_stock',
  )
}
