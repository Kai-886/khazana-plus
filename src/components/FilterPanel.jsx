import { Check } from 'lucide-react'
import {
  AVAILABILITY,
  availabilityLabel,
  availabilityDot,
} from '../lib/availability.js'
import { brands, categories, getBrandProductCount, products } from '../data/catalog.js'
import { cn } from '../lib/format.js'

const RAM_OPTIONS = ['4 GB', '6 GB', '8 GB', '12 GB', '16 GB']
const STORAGE_OPTIONS = ['64 GB', '128 GB', '256 GB', '512 GB']

function Section({ title, children, onClear, showClear }) {
  return (
    <div className="border-t border-line py-5 first:border-t-0 first:pt-0">
      <div className="flex items-center justify-between">
        <h3 className="eyebrow">{title}</h3>
        {showClear && (
          <button
            type="button"
            onClick={onClear}
            className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent hover:underline"
          >
            Clear
          </button>
        )}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  )
}

function Choice({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'pill normal-case tracking-[0.04em] transition-colors',
        active
          ? 'border-accent bg-accent text-white'
          : 'border-line text-slate hover:border-accent/40 hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}

export default function FilterPanel({ filters, onChange, onClear, className = '' }) {
  const { brandIds = [], categoryId = '', availability = '', ram = '', storage = '' } = filters

  const toggleBrand = (id) =>
    onChange({
      brandIds: brandIds.includes(id)
        ? brandIds.filter((item) => item !== id)
        : [...brandIds, id],
    })

  return (
    <div className={cn('text-sm', className)}>
      <div className="flex items-center justify-between pb-4">
        <p className="text-sm">
          Filters
          <span className="ml-2 font-mono text-[10px] text-muted">
            {brandIds.length + (categoryId ? 1 : 0) + (availability ? 1 : 0) + (ram ? 1 : 0) + (storage ? 1 : 0)}
          </span>
        </p>
        <button
          type="button"
          onClick={onClear}
          className="text-[11px] text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          Reset all
        </button>
      </div>

      <Section title="Brand">
        <ul className="space-y-2">
          {brands
            .filter((brand) => brand.isActive)
            .map((brand) => {
              const active = brandIds.includes(brand.id)
              const count = getBrandProductCount(brand.id)
              return (
                <li key={brand.id}>
                  <button
                    type="button"
                    onClick={() => toggleBrand(brand.id)}
                    aria-pressed={active}
                    className="group flex w-full items-center gap-2.5 text-left"
                  >
                    <span
                      className={cn(
                        'flex h-4 w-4 shrink-0 items-center justify-center border transition-colors',
                        active
                          ? 'border-accent bg-accent text-white'
                          : 'border-line bg-paper group-hover:border-accent/40',
                      )}
                    >
                      {active && <Check className="h-3 w-3" aria-hidden="true" />}
                    </span>
                    <span className={cn('flex-1 text-[13px]', active ? 'text-ink' : 'text-muted group-hover:text-ink')}>
                      {brand.name}
                    </span>
                    <span className="font-mono text-[10px] text-muted/70">{count}</span>
                  </button>
                </li>
              )
            })}
        </ul>
      </Section>

      <Section title="Category" showClear={Boolean(categoryId)} onClear={() => onChange({ categoryId: '' })}>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Choice
              key={category.id}
              active={categoryId === category.slug}
              onClick={() =>
                onChange({ categoryId: categoryId === category.slug ? '' : category.slug })
              }
            >
              {category.name}
            </Choice>
          ))}
        </div>
      </Section>

      <Section title="Availability" showClear={Boolean(availability)} onClear={() => onChange({ availability: '' })}>
        <div className="flex flex-wrap gap-2">
          {Object.values(AVAILABILITY).map((status) => (
            <Choice
              key={status.value}
              active={availability === status.value}
              onClick={() =>
                onChange({ availability: availability === status.value ? '' : status.value })
              }
            >
              <span className={cn('h-1.5 w-1.5 rounded-full', availabilityDot(status.value))} />
              {availabilityLabel(status.value)}
            </Choice>
          ))}
        </div>
      </Section>

      <Section title="RAM" showClear={Boolean(ram)} onClear={() => onChange({ ram: '' })}>
        <div className="flex flex-wrap gap-2">
          {RAM_OPTIONS.map((option) => (
            <Choice
              key={option}
              active={ram === option}
              onClick={() => onChange({ ram: ram === option ? '' : option })}
            >
              {option}
            </Choice>
          ))}
        </div>
      </Section>

      <Section title="Storage" showClear={Boolean(storage)} onClear={() => onChange({ storage: '' })}>
        <div className="flex flex-wrap gap-2">
          {STORAGE_OPTIONS.map((option) => (
            <Choice
              key={option}
              active={storage === option}
              onClick={() => onChange({ storage: storage === option ? '' : option })}
            >
              {option}
            </Choice>
          ))}
        </div>
      </Section>

      <p className="border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
        {products.length} devices · availability updated manually
      </p>
    </div>
  )
}
