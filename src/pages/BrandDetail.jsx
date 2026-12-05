import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { getBrand, getBrandProducts } from '../data/catalog.js'
import PageHero from '../components/PageHero.jsx'
import ProductCard from '../components/ProductCard.jsx'
import WhatsAppButton, { generalEnquiry } from '../components/WhatsAppButton.jsx'
import { usePageMeta } from '../lib/seo.js'

export default function BrandDetail() {
  const { slug } = useParams()
  const brand = getBrand(slug)
  const items = brand ? getBrandProducts(brand.id) : []

  usePageMeta(
    brand ? `${brand.name} devices — Khazana Plus, Indore` : 'Brand not listed — Khazana Plus',
    brand
      ? `${brand.name} smartphones and tablets available at Khazana Plus, Indore. Check what is on the shelf and enquire on WhatsApp.`
      : 'This brand is not listed. Browse the Khazana Plus catalogue or ask the showroom.',
  )

  if (!brand) {
    return (
      <PageHero
        kicker="Not found"
        title="That brand is not listed."
        description="We may still stock it — message the showroom and the team will confirm."
        actions={
          <>
            <Link to="/brands" className="btn btn-light">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All brands
            </Link>
            <WhatsAppButton message={generalEnquiry()} className="btn btn-outline-light" />
          </>
        }
      />
    )
  }

  return (
    <>
      <PageHero
        kicker={`Brand · ${items.length} ${items.length === 1 ? 'device' : 'devices'}`}
        title={brand.name}
        description={brand.description}
        actions={
          <>
            <WhatsAppButton
              message={`Hello! I would like to know which ${brand.name} devices are available at the showroom.`}
              className="btn btn-light"
            >
              Ask about {brand.name}
            </WhatsAppButton>
            <Link to="/products" className="btn btn-outline-light">
              Full catalogue
            </Link>
          </>
        }
      />

      <div className="shell py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate">
          <Link to="/" className="hover:text-ink">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <Link to="/brands" className="hover:text-ink">
            Brands
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-ink">{brand.name}</span>
        </nav>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-paper p-10">
            <p className="text-xl font-semibold">Nothing from {brand.name} right now.</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">
              New stock arrives weekly. Message the showroom and we will tell you when the
              next lot lands.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
