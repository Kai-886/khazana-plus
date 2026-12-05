import { ArrowLeftRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getBrand, getVariants } from '../data/catalog.js'
import { summariseAvailability } from '../lib/availability.js'
import { cn, variantLabel } from '../lib/format.js'
import AvailabilityBadge from './AvailabilityBadge.jsx'
import { useCompare } from '../context/CompareContext.jsx'

export default function ProductCard({ product, variant = null, className = '' }) {
  const brand = getBrand(product.brandId)
  const selected = variant ?? getVariants(product)[0] ?? null
  const availability = variant?.availability ?? summariseAvailability(product.variants)
  const compare = useCompare()
  const isCompared = compare.has(product.slug)
  const detailHref = variant
    ? `/products/${product.slug}?variant=${encodeURIComponent(variant.id)}`
    : `/products/${product.slug}`
  const artLabel = `${product.name}${selected ? ` in ${selected.color}` : ''}`

  return (
    <article
      className={cn(
        'lift group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-paper',
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <img
          src={product.image}
          alt={artLabel}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3">
          <AvailabilityBadge value={availability} />
        </span>

        <button
          type="button"
          onClick={() => compare.toggle(product.slug)}
          aria-pressed={isCompared}
          aria-label={
            isCompared
              ? `Remove ${product.name} from comparison`
              : `Add ${product.name} to comparison`
          }
          className={cn(
            'absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-lg border bg-paper/90 transition-colors sm:top-3 sm:right-3',
            isCompared
              ? 'border-accent bg-accent text-white'
              : 'border-line text-slate hover:border-ink/25 hover:text-ink',
          )}
        >
          {isCompared ? (
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <p className="truncate text-[10px] font-medium tracking-[0.1em] text-slate uppercase sm:text-[11px]">
          {brand?.name}
        </p>

        <h3 className="mt-1 text-[15px] leading-snug font-semibold sm:text-[17px]">
          <Link
            to={detailHref}
            className="transition-colors hover:text-accent focus-visible:outline-none"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate sm:text-[12px]">
          {variant ? variantLabel(variant) : product.specs.display.split(',')[0]}
          {!variant && selected ? ` · ${selected.ram} · ${selected.storage}` : ''}
        </p>

        <div className="mt-auto pt-3.5">
          <p className="text-[11px] text-slate">Price</p>
          <p className="mt-0.5 text-[13px] font-medium sm:text-sm">On enquiry</p>
          <Link to={detailHref} className="btn btn-primary btn-sm mt-2.5 w-full">
            View details
          </Link>
        </div>
      </div>
    </article>
  )
}
