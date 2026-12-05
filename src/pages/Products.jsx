import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react'
import {
  brands,
  buildCatalogueEntries,
  getBrand,
  getCategory,
  sortEntries,
} from '../data/catalog.js'
import { availabilityLabel } from '../lib/availability.js'
import { cn } from '../lib/format.js'
import FilterPanel from '../components/FilterPanel.jsx'
import PageHero from '../components/PageHero.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { usePageMeta } from '../lib/seo.js'

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest arrivals' },
  { value: 'featured', label: 'Featured first' },
  { value: 'availability', label: 'Availability' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'name-desc', label: 'Name: Z–A' },
]

export default function Products() {
  usePageMeta(
    'Catalogue — Smartphones & Tablets | Khazana Plus',
    'Browse every smartphone and tablet on the Khazana Plus shelf in Indore. Filter by brand, category, RAM, storage and availability.',
  )

  const [params, setParams] = useSearchParams()
  const [visible, setVisible] = useState(9)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filters = useMemo(
    () => ({
      query: params.get('q') ?? '',
      brandIds: (params.get('brand') ?? '').split(',').filter(Boolean),
      categoryId: params.get('category') ?? '',
      availability: params.get('availability') ?? '',
      ram: params.get('ram') ?? '',
      storage: params.get('storage') ?? '',
      sort: params.get('sort') ?? 'newest',
    }),
    [params],
  )

  const signature = params.toString()

  useEffect(() => {
    setVisible(9)
  }, [signature])

  useEffect(() => {
    document.body.style.overflow = filtersOpen ? 'hidden' : ''
    const onKey = (event) => {
      if (event.key === 'Escape') setFiltersOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [filtersOpen])

  const update = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (key === 'brandIds') {
        if (value.length) next.set('brand', value.join(','))
        else next.delete('brand')
        return
      }
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setParams(next, { replace: true })
  }

  const clearAll = () => {
    const next = new URLSearchParams()
    if (filters.sort !== 'newest') next.set('sort', filters.sort)
    setParams(next, { replace: true })
  }

  const entries = useMemo(() => {
    const built = buildCatalogueEntries({
      query: filters.query,
      brandIds: filters.brandIds,
      categoryId: filters.categoryId,
      availability: filters.availability,
      ram: filters.ram,
      storage: filters.storage,
    })
    return sortEntries(built, filters.sort)
  }, [filters])

  const shown = entries.slice(0, visible)

  const chips = [
    ...filters.brandIds.map((id) => ({
      key: `brand-${id}`,
      label: getBrand(id)?.name ?? id,
      clear: () => update({ brandIds: filters.brandIds.filter((item) => item !== id) }),
    })),
    ...(filters.categoryId
      ? [
          {
            key: 'category',
            label: getCategory(filters.categoryId)?.name ?? filters.categoryId,
            clear: () => update({ categoryId: '' }),
          },
        ]
      : []),
    ...(filters.availability
      ? [
          {
            key: 'availability',
            label: availabilityLabel(filters.availability),
            clear: () => update({ availability: '' }),
          },
        ]
      : []),
    ...(filters.ram
      ? [{ key: 'ram', label: `${filters.ram} RAM`, clear: () => update({ ram: '' }) }]
      : []),
    ...(filters.storage
      ? [{ key: 'storage', label: filters.storage, clear: () => update({ storage: '' }) }]
      : []),
  ]

  return (
    <>
      <PageHero
        kicker="Catalogue"
        title="The full shelf."
        description={`${brands.length} brands, phones and tablets. Every price is shared on WhatsApp because it changes with the market.`}
      />

      <div className="shell py-8 sm:py-12">
      <div className="flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center rounded-lg border border-line bg-paper px-4 transition-colors focus-within:border-accent/60">
          <Search className="h-4 w-4 text-slate" aria-hidden="true" />
          <input
            type="search"
            value={filters.query}
            onChange={(event) => update({ q: event.target.value })}
            placeholder="Search by name, brand, RAM or colour"
            aria-label="Search the catalogue"
            className="w-full bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-slate/70"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => update({ q: '' })}
              aria-label="Clear search"
              className="text-slate hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:flex-none">
            <label htmlFor="sort" className="sr-only">
              Sort products
            </label>
            <select
              id="sort"
              value={filters.sort}
              onChange={(event) => update({ sort: event.target.value })}
              className="w-full appearance-none rounded-lg border border-line bg-paper py-2.5 pl-4 pr-9 text-[13px] focus:border-accent/60 focus:outline-none sm:w-auto"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate"
              aria-hidden="true"
            />
          </div>

          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="btn btn-ghost btn-sm lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Filters
            {chips.length > 0 && (
              <span className="rounded-full bg-ink px-1.5 py-0.5 font-mono text-[9px] text-bone">
                {chips.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1.5 rounded-lg border border-accent bg-accent px-3 py-1 text-[11px] text-white"
            >
              {chip.label}
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="ml-1 text-[11px] text-slate underline-offset-4 hover:text-ink hover:underline"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-[220px_1fr] xl:gap-14">
        <aside className="hidden lg:block" aria-label="Product filters">
          <div className="sticky top-24">
            <FilterPanel
              filters={filters}
              onChange={update}
              onClear={clearAll}
            />
          </div>
        </aside>

        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
              {entries.length} {entries.length === 1 ? 'device' : 'devices'}
            </p>
            {filters.query && (
              <p className="truncate text-xs text-slate">
                Results for <span className="text-ink">“{filters.query}”</span>
              </p>
            )}
          </div>

          {shown.length === 0 ? (
            <div className="mt-6 flex flex-col items-start gap-4 rounded-2xl border border-dashed border-line bg-paper p-10">
              <p className="text-xl font-semibold">Nothing matches those filters.</p>
              <p className="max-w-sm text-sm leading-relaxed text-slate">
                Try a different brand or clear the filters. If you are looking for
                something specific, message the showroom — stock moves quickly.
              </p>
              <button type="button" onClick={clearAll} className="btn btn-primary btn-sm">
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
                {shown.map((entry) => (
                  <ProductCard
                    key={entry.key}
                    product={entry.product}
                    variant={entry.variant}
                  />
                ))}
              </div>

              <div className="mt-10 flex flex-col items-center gap-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
                  Showing {shown.length} of {entries.length}
                </p>
                {visible < entries.length && (
                  <button
                    type="button"
                    onClick={() => setVisible((count) => count + 6)}
                    className="btn btn-ghost"
                  >
                    Load more devices
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setFiltersOpen(false)}
            className="absolute inset-0 h-full w-full bg-ink/45"
          />
          <div
            className={cn(
              'absolute inset-y-0 right-0 flex w-[90%] max-w-sm flex-col bg-warm shadow-2xl',
            )}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <p className="text-lg font-semibold">Refine</p>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line"
                aria-label="Close filters"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <FilterPanel filters={filters} onChange={update} onClear={clearAll} />
            </div>
            <div className="border-t border-line px-5 py-4">
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="btn btn-primary w-full"
              >
                Show {entries.length} {entries.length === 1 ? 'device' : 'devices'}
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </>
  )
}
