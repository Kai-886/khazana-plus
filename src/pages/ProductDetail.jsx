import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ChevronRight, ShieldCheck, Repeat2, Store } from 'lucide-react'
import {
  findVariant,
  getBrand,
  getCategory,
  getColorOptions,
  getOffersForProduct,
  getProduct,
  getRamOptions,
  getRelatedProducts,
  getStorageOptions,
  getVariantById,
  store,
} from '../data/catalog.js'
import { colorHex } from '../lib/colors.js'
import { cn, formatDate, variantLabel } from '../lib/format.js'
import AvailabilityBadge from '../components/AvailabilityBadge.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { WaveArcs } from '../components/Waves.jsx'
import WhatsAppButton, { productEnquiry } from '../components/WhatsAppButton.jsx'
import { useCompare } from '../context/CompareContext.jsx'
import { usePageMeta } from '../lib/seo.js'
import { useBottomBar } from '../lib/useBottomBar.js'

function OptionGroup({ label, children }) {
  return (
    <div>
      <p className="eyebrow">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

function Option({ active, onClick, children, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={cn(
        'border px-3.5 py-2 text-[12px] transition-colors',
        active
          ? 'border-accent bg-accent text-white'
          : 'border-line bg-paper text-ink hover:border-ink/50',
        disabled && 'cursor-not-allowed border-dashed text-muted/60 hover:border-line',
      )}
    >
      {children}
    </button>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const product = getProduct(slug)
  const compare = useCompare()
  useBottomBar(compare.count === 0)

  usePageMeta(
    product ? `${product.name} — Khazana Plus, Indore` : 'Device not found — Khazana Plus',
    product
      ? `${product.name} at Khazana Plus, Indore. Check variant availability and enquire on WhatsApp for today's price.`
      : 'This device is no longer listed. Browse the Khazana Plus catalogue or ask the showroom on WhatsApp.',
  )

  const initial = product
    ? getVariantById(product, params.get('variant')) ?? findVariant(product) ?? product.variants[0]
    : null

  const [selection, setSelection] = useState(() =>
    initial ? { ram: initial.ram, storage: initial.storage, color: initial.color } : null,
  )

  // Reset variant selection when moving between products (same route, new slug).
  useEffect(() => {
    if (!product) return
    const first =
      getVariantById(product, params.get('variant')) ?? findVariant(product) ?? product.variants[0]
    setSelection({ ram: first.ram, storage: first.storage, color: first.color })
  }, [slug]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!product) {
    return (
      <div className="shell py-24">
        <p className="eyebrow">Not found</p>
        <h1 className="display display-lg mt-3">This device is no longer on the shelf.</h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
          The product may have been renamed or removed from the catalogue. The
          showroom can tell you what replaced it.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/products" className="btn btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to the catalogue
          </Link>
          <WhatsAppButton message="Hello! I was looking for a device on your website but could not find it. Could you help?" />
        </div>
      </div>
    )
  }

  const brand = getBrand(product.brandId)
  const category = getCategory(product.categoryId)
  const variant = findVariant(product, selection) ?? initial
  const ramOptions = getRamOptions(product)
  const storageOptions = getStorageOptions(product, selection?.ram)
  const colorOptions = getColorOptions(product, selection?.ram, selection?.storage)
  const activeColors = [...new Set(product.variants.map((v) => v.color))]
  const related = getRelatedProducts(product)
  const offers = getOffersForProduct(product)

  const chooseRam = (ram) => {
    const storage = getStorageOptions(product, ram).includes(selection.storage)
      ? selection.storage
      : getStorageOptions(product, ram)[0]
    const color = getColorOptions(product, ram, storage).includes(selection.color)
      ? selection.color
      : getColorOptions(product, ram, storage)[0]
    setSelection({ ram, storage, color })
  }

  const chooseStorage = (storage) => {
    const color = getColorOptions(product, selection.ram, storage).includes(selection.color)
      ? selection.color
      : getColorOptions(product, selection.ram, storage)[0]
    setSelection({ ...selection, storage, color })
  }

  // A colour swatch may only exist with a different storage size — move the
  // whole selection to a real variant instead of leaving nothing selected.
  const chooseColor = (color) => {
    const candidates = product.variants.filter((v) => v.color === color)
    const best =
      candidates.find((v) => v.ram === selection.ram && v.storage === selection.storage) ??
      candidates.find((v) => v.ram === selection.ram) ??
      candidates[0]
    if (best) setSelection({ ram: best.ram, storage: best.storage, color: best.color })
  }

  return (
    <div className={cn(compare.count > 0 ? 'pb-8' : 'pb-24 lg:pb-0')}>
      <div className="shell pt-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
          <Link to="/" className="hover:text-ink">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <Link to="/products" className="hover:text-ink">
            Catalogue
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-ink">{product.name}</span>
        </nav>
      </div>

      <div className="shell mt-6 grid gap-10 pb-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:pb-20">
        <div>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-sand">
            <img
              src={product.image}
              alt={`${product.name} in ${selection?.color ?? 'available colours'}`}
              className="aspect-[4/5] w-full object-cover sm:aspect-[4/3.6]"
            />
            <span className="absolute top-4 left-4">
              <AvailabilityBadge value={variant?.availability ?? 'contact_store'} />
            </span>
            <span className="absolute right-4 bottom-4 rounded-full bg-paper/90 px-3 py-1 text-[11px] font-medium text-slate backdrop-blur">
              {selection?.color}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {activeColors.map((color) => {
              const isActive = color === selection?.color
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => chooseColor(color)}
                  className={cn(
                    'flex items-center gap-2 border px-2 py-1.5 text-[11px] transition-colors',
                    isActive ? 'border-ink bg-paper' : 'border-line text-muted hover:border-ink/40',
                  )}
                  aria-label={`Show ${color}`}
                  aria-pressed={isActive}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-ink/15"
                    style={{ backgroundColor: colorHex(color) }}
                  />
                  {color}
                </button>
              )
            })}
          </div>

          <div className="mt-6 border-t border-line pt-5">
            <p className="eyebrow">In the box</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Handset, USB-C cable, documentation and a pre-applied screen guard.
              Our team transfers your data and sets up accounts before you leave.
            </p>
          </div>
        </div>

        <div>
          <p className="eyebrow">
            {brand?.name} · {category?.name}
          </p>
          <h1 className="display display-lg mt-2">{product.name}</h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <AvailabilityBadge value={variant?.availability ?? 'contact_store'} />
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              Updated {variant ? formatDate(variant.updatedAt) : 'this week'}
            </span>
          </div>

          <div
            className="relative mt-6 overflow-hidden rounded-2xl border border-accent-deep/40 p-5 text-white shadow-[0_28px_60px_-46px_rgba(109,17,25,0.9)] sm:p-6"
            style={{
              backgroundImage:
                'linear-gradient(135deg, #6d1119 0%, #8f1d28 52%, #b32632 100%)',
            }}
          >
            <WaveArcs className="opacity-60" />
            <div className="relative z-10 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-white/65 uppercase">
                  Price
                </p>
                <p className="mt-1 text-xl font-semibold">On enquiry</p>
              </div>
              <p className="max-w-[190px] text-[11px] leading-relaxed text-white/70">
                Today’s price, exchange value and offers are shared on WhatsApp.
              </p>
            </div>
            <div className="relative z-10 mt-4 flex flex-col gap-2 sm:flex-row">
              <WhatsAppButton
                message={productEnquiry(product, variant)}
                className="btn btn-light w-full sm:flex-1"
              >
                Check price &amp; availability
              </WhatsAppButton>
              <a
                href={`tel:${store.phone.replace(/\s/g, '')}`}
                className="btn btn-outline-light w-full sm:w-auto"
              >
                Call
              </a>
            </div>
          </div>

          <div className="mt-7 space-y-5">
            {ramOptions.length > 1 && (
              <OptionGroup label="RAM">
                {ramOptions.map((ram) => (
                  <Option key={ram} active={selection?.ram === ram} onClick={() => chooseRam(ram)}>
                    {ram}
                  </Option>
                ))}
              </OptionGroup>
            )}

            {storageOptions.length > 1 && (
              <OptionGroup label="Storage">
                {storageOptions.map((storage) => (
                  <Option
                    key={storage}
                    active={selection?.storage === storage}
                    onClick={() => chooseStorage(storage)}
                  >
                    {storage}
                  </Option>
                ))}
              </OptionGroup>
            )}

            <OptionGroup label="Colour">
              {colorOptions.map((color) => (
                <Option
                  key={color}
                  active={selection?.color === color}
                  onClick={() => chooseColor(color)}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full border border-ink/20"
                      style={{ backgroundColor: colorHex(color) }}
                    />
                    {color}
                  </span>
                </Option>
              ))}
            </OptionGroup>

            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              Selected: {variantLabel(variant)}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {(product.highlights ?? []).map((highlight) => (
              <span key={highlight} className="pill border-line text-muted">
                {highlight}
              </span>
            ))}
          </div>

          <ul className="mt-7 grid gap-3 border-t border-line pt-5 text-[13px] sm:grid-cols-2">
            {[
              [ShieldCheck, 'Brand warranty, billed in store'],
              [Repeat2, 'Exchange your old device'],
              [Store, 'Pick up from the showroom today'],
            ].map(([Icon, text]) => (
              <li key={text} className="flex items-start gap-2 text-muted">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>

          {offers.length > 0 && (
            <div className="mt-6 rounded-lg border-l-2 border-accent bg-soft px-4 py-3">
              <p className="eyebrow text-accent-deep">Offer applies</p>
              <p className="mt-1 text-sm">
                {offers.map((offer) => offer.title).join(' · ')}
              </p>
              <Link to="/offers" className="link-underline mt-2 text-[12px]">
                See offer details
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="shell grid gap-10 border-t border-line py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <section>
          <h2 className="display display-md">About this device</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">{product.description}</p>
        </section>

        <section>
          <h2 className="display display-md">Specifications</h2>
          <dl className="mt-5 border-t border-line">
            {Object.entries(product.specs).map(([key, value]) => (
              <div
                key={key}
                className="grid gap-1 border-b border-line py-3 sm:grid-cols-[160px_1fr] sm:gap-4"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {key.replace(/([A-Z])/g, ' $1')}
                </dt>
                <dd className="text-[13px]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {related.length > 0 && (
        <section className="shell pb-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="display display-md">Also on the shelf</h2>
            <Link to="/products" className="link-underline text-[12px]">
              All devices
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {compare.count === 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur lg:hidden">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {variantLabel(variant)}
              </p>
              <p className="text-sm">Price on enquiry</p>
            </div>
            <WhatsAppButton
              message={productEnquiry(product, variant)}
              className="btn btn-whatsapp btn-sm"
              iconClassName="h-3.5 w-3.5"
            >
              Enquire
            </WhatsAppButton>
          </div>
        </div>
      )}
    </div>
  )
}
