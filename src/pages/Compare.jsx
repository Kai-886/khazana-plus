import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowLeftRight, Plus, X } from 'lucide-react'
import { getBrand, getProduct } from '../data/catalog.js'
import { summariseAvailability } from '../lib/availability.js'
import { cn } from '../lib/format.js'
import AvailabilityBadge from '../components/AvailabilityBadge.jsx'
import PageHero from '../components/PageHero.jsx'
import WhatsAppButton, { productEnquiry } from '../components/WhatsAppButton.jsx'
import { useCompare } from '../context/CompareContext.jsx'
import { usePageMeta } from '../lib/seo.js'

const ROWS = [
  { key: 'availability', label: 'Availability' },
  { key: 'brand', label: 'Brand', get: (p) => getBrand(p.brandId)?.name },
  { key: 'category', label: 'Category', get: (p) => getCategory(p.categoryId)?.name },
  { key: 'display', label: 'Display', get: (p) => p.specs.display },
  { key: 'processor', label: 'Processor', get: (p) => p.specs.processor },
  { key: 'ram', label: 'RAM', get: (p) => p.specs.ram },
  { key: 'storage', label: 'Storage', get: (p) => p.specs.storage },
  { key: 'rearCamera', label: 'Rear camera', get: (p) => p.specs.rearCamera },
  { key: 'frontCamera', label: 'Front camera', get: (p) => p.specs.frontCamera },
  { key: 'battery', label: 'Battery', get: (p) => p.specs.battery },
  { key: 'os', label: 'Operating system', get: (p) => p.specs.os },
  { key: 'network', label: 'Network', get: (p) => p.specs.network },
  { key: 'weight', label: 'Weight', get: (p) => p.specs.weight },
]

function EmptyState() {
  return (
    <div className="mt-10 grid gap-8 border border-line bg-paper p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div>
        <p className="text-2xl font-semibold">Nothing to compare yet.</p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Add up to four devices — across brands — and we will line their
          specifications up side by side. Differences are highlighted so you can
          decide quickly.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/products" className="btn btn-primary">
            Choose devices
          </Link>
          <Link to="/brands" className="btn btn-ghost">
            Browse brands
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3" aria-hidden="true">
        {[0, 1, 2, 3].map((slot) => (
          <div
            key={slot}
            className="flex aspect-[4/3] items-center justify-center border border-dashed border-line"
          >
            <ArrowLeftRight className="h-4 w-4 text-line" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Compare() {
  usePageMeta(
    'Compare devices — Khazana Plus',
    'Compare up to four smartphones and tablets side by side on the specifications that matter.',
  )

  const compare = useCompare()
  const [highlight, setHighlight] = useState(true)
  const items = compare.slugs.map((slug) => getProduct(slug)).filter(Boolean)

  return (
    <>
      <PageHero
        kicker="Compare"
        title="Side by side."
        description="Add up to four smartphones or tablets — across brands — and line their specifications up at a glance."
      />

      <div className="shell py-8 sm:py-12">
      <div className="flex justify-end gap-4">
          {items.length > 0 && (
            <>
              <label className="flex cursor-pointer items-center gap-2 text-[11px] text-muted">
                <input
                  type="checkbox"
                  checked={highlight}
                  onChange={(event) => setHighlight(event.target.checked)}
                  className="h-3.5 w-3.5 accent-[#b32632]"
                />
                Highlight differences
              </label>
              <button
                type="button"
                onClick={compare.clear}
                className="text-[11px] text-muted underline-offset-4 hover:text-ink hover:underline"
              >
                Clear all
              </button>
            </>
          )}
      </div>

      {items.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="mt-5 flex items-center justify-between gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {items.length} of {compare.max} selected
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted sm:hidden">
              Swipe sideways →
            </p>
          </div>

          <div className="-mx-5 mt-4 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 w-[104px] bg-bone align-top sm:w-[170px]" scope="col">
                    <span className="sr-only">Specification</span>
                  </th>
                  {items.map((product) => {
                    const brand = getBrand(product.brandId)
                    const firstVariant = product.variants[0]
                    return (
                      <th
                        key={product.id}
                        scope="col"
                        className="min-w-[168px] border-l border-line p-3 align-top font-normal sm:min-w-[200px] sm:p-4"
                      >
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => compare.remove(product.slug)}
                            className="absolute right-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-line bg-paper text-muted hover:border-ink hover:text-ink"
                            aria-label={`Remove ${product.name} from comparison`}
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                          </button>

                          <div className="flex h-32 items-center justify-center overflow-hidden rounded-xl border border-line bg-sand sm:h-40">
                            <img
                              src={product.image}
                              alt={`${product.name}${firstVariant?.color ? ` in ${firstVariant.color}` : ''}`}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <p className="eyebrow mt-3">{brand?.name}</p>
                          <Link
                            to={`/products/${product.slug}`}
                            className="mt-1 block text-[15px] leading-snug font-semibold hover:text-accent"
                          >
                            {product.name}
                          </Link>
                          <div className="mt-2">
                            <AvailabilityBadge value={summariseAvailability(product.variants)} />
                          </div>
                          <WhatsAppButton
                            message={productEnquiry(product, null)}
                            className="btn btn-whatsapp btn-sm mt-3 w-full"
                            iconClassName="h-3 w-3"
                          >
                            Enquire
                          </WhatsAppButton>
                        </div>
                      </th>
                    )
                  })}
                  {items.length < compare.max && (
                    <th
                      scope="col"
                      className="w-[160px] border-l border-line p-4 align-top font-normal"
                    >
                      <Link
                        to="/products"
                        className="flex h-28 flex-col items-center justify-center gap-2 border border-dashed border-line text-center text-[11px] text-muted transition-colors hover:border-ink hover:text-ink sm:h-36"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Add device
                      </Link>
                    </th>
                  )}
                </tr>
              </thead>

              <tbody>
                {ROWS.map((row) => {
                  const values = items.map((product) =>
                    row.key === 'availability'
                      ? summariseAvailability(product.variants)
                      : row.get(product) ?? 'Not specified',
                  )
                  const differs = new Set(values).size > 1

                  return (
                    <tr key={row.key} className="border-t border-line">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-bone py-3 pr-3 align-top text-left"
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                          {row.label}
                        </span>
                        {differs && highlight && (
                          <span
                            className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle"
                            aria-label="differs"
                          />
                        )}
                      </th>
                      {items.map((product, index) => (
                        <td
                          key={product.id}
                          className={cn(
                            'border-l border-line px-3 py-3 align-top text-[12px] leading-relaxed sm:px-4',
                            differs && highlight && 'bg-soft',
                          )}
                        >
                          {row.key === 'availability' ? (
                            <AvailabilityBadge value={values[index]} />
                          ) : (
                            values[index]
                          )}
                        </td>
                      ))}
                      {items.length < compare.max && <td className="border-l border-line" />}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-lg text-[11px] leading-relaxed text-muted">
              Specifications are maintained by showroom staff. “Not specified”
              means the value has not been published — it is never guessed.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link to="/products" className="btn btn-ghost btn-sm">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Add more devices
              </Link>
              <button
                type="button"
                onClick={compare.clear}
                className="btn btn-ghost btn-sm"
              >
                Clear comparison
              </button>
            </div>
          </div>
        </>
      )}
      </div>
    </>
  )
}
