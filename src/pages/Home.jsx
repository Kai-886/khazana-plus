import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Headphones,
  MapPin,
  Phone,
  ShieldCheck,
  Tag,
} from 'lucide-react'
import {
  brands,
  getBrandProductCount,
  getLiveOffers,
  products,
  store,
} from '../data/catalog.js'
import FeaturedRing from '../components/FeaturedRing.jsx'
import OffersBanner from '../components/OffersBanner.jsx'
import WhatsAppButton, { generalEnquiry } from '../components/WhatsAppButton.jsx'
import { SoftWaves, WaveArcs, WaveTransition } from '../components/Waves.jsx'
import { usePageMeta } from '../lib/seo.js'

// Featured first, then the newest arrivals. Ten cards give the ring a gentle
// 36° step, so the side cards stay readable instead of turning edge-on.
const featured = [
  ...products.filter((p) => p.isFeatured),
  ...products.filter((p) => !p.isFeatured),
].slice(0, 10)
const liveOffers = getLiveOffers()

const TRUST = [
  {
    icon: ShieldCheck,
    title: 'Trusted showroom',
    sub: `Serving ${store.city} since ${store.established}`,
  },
  {
    icon: Headphones,
    title: 'Personal assistance',
    sub: 'The same team, every visit',
  },
  {
    icon: Tag,
    title: 'Check before you visit',
    sub: 'Availability updated by staff',
  },
]

function HeroVisual() {
  return (
    <div className="relative mx-auto min-h-[300px] w-full max-w-[420px] sm:min-h-[380px] md:min-h-[420px]">
      <div
        aria-hidden="true"
        className="absolute top-4 right-0 h-52 w-52 rounded-full bg-white/10 blur-2xl"
      />

      <div className="absolute top-0 right-2 w-[60%] rotate-[5deg] overflow-hidden rounded-2xl border border-white/25 shadow-[0_36px_70px_-34px_rgba(0,0,0,0.75)] sm:right-4">
        <img
          src="/products/galaxy-s24-ultra.jpg"
          alt="Flagship smartphone with stylus on display at the showroom"
          className="aspect-[3/4] w-full object-cover"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="absolute bottom-0 left-0 w-[52%] -rotate-[7deg] overflow-hidden rounded-2xl border border-white/25 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.75)] sm:left-2">
        <img
          src="/products/iphone-15-pro.jpg"
          alt="Titanium smartphone shown from the back"
          className="aspect-[3/4] w-full object-cover"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="absolute right-0 bottom-6 rounded-xl bg-white px-3.5 py-2.5 text-ink shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)] sm:right-2">
        <p className="text-[10px] tracking-[0.14em] text-slate uppercase">On the shelf</p>
        <p className="mt-0.5 text-sm font-semibold">Price on enquiry</p>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#6d1119] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(180deg, #6d1119 0%, #8f1d28 52%, #b32632 100%)',
        }}
      />
      <WaveArcs className="opacity-80" />

      <div className="shell relative z-10 grid gap-10 pt-9 pb-24 sm:pt-12 sm:pb-28 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-8 lg:gap-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-white uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-white/80" aria-hidden="true" />
            Premium mobile store
          </span>

          <h1 className="display display-xl mt-5 max-w-[12ch] text-white">
            Your Next <span className="text-[#ffd9dc]">Smartphone</span> Awaits.
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/78 sm:text-base">
            Explore smartphones and tablets from leading brands. Find the right
            device, check availability and visit us in store.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <Link to="/products" className="btn btn-light w-full sm:w-auto">
              Explore catalogue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <WhatsAppButton
              message={generalEnquiry()}
              className="btn btn-outline-light w-full sm:w-auto"
            >
              WhatsApp us
            </WhatsAppButton>
          </div>

          <dl className="mt-9 grid max-w-sm grid-cols-3 gap-4 border-t border-white/20 pt-5">
            {[
              [products.length, 'devices'],
              [brands.length, 'brands'],
              [store.established, 'since'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-lg font-semibold text-white sm:text-xl">{value}</dd>
                <dd className="mt-0.5 text-[11px] tracking-[0.12em] text-white/60 uppercase">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroVisual />
      </div>

      <WaveTransition />
    </section>
  )
}

function TrustStrip() {
  return (
    <section aria-label="Why shop with us" className="relative z-20 -mt-14 sm:-mt-16">
      <div className="shell">
        <div className="grid divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_24px_50px_-40px_rgba(34,35,38,0.55)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {TRUST.map((item) => (
            <div key={item.title} className="flex items-center gap-3 px-5 py-4.5 sm:justify-center sm:px-6">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft text-accent">
                <item.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="mt-0.5 text-[12px] text-slate">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Featured() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(180deg, #fcfbf8 0%, #fbeef0 42%, #f9edef 62%, #fcfbf8 100%)',
        }}
      />
      <SoftWaves className="opacity-60" />

      <div className="shell relative z-10 py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker">Featured</p>
            <h2 className="display display-lg mt-2">On the shelf this week</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate">
              Handpicked by the team — spin the ring and bring any device forward.
            </p>
          </div>
          <Link to="/products" className="link-underline ml-auto shrink-0 text-[13px]">
            View all devices
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 sm:mt-10">
          <FeaturedRing items={featured} />
        </div>
      </div>
    </section>
  )
}

function BrandRow() {
  return (
    <section className="border-y border-line bg-paper py-12 sm:py-16">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="kicker">Brands</p>
            <h2 className="display display-md mt-2">Top brands</h2>
            <p className="mt-1 text-sm text-slate">
              All your favourite brands under one roof.
            </p>
          </div>
          <Link to="/brands" className="link-underline ml-auto shrink-0 text-[13px]">
            All brands
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
          {brands
            .filter((brand) => brand.isActive)
            .map((brand) => (
              <li key={brand.id}>
                <Link
                  to={`/brands/${brand.slug}`}
                  className="flex h-16 items-center gap-3 rounded-xl border border-line bg-warm px-3.5 transition-colors hover:border-accent/30 hover:bg-soft/60"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-soft text-[11px] font-semibold text-accent">
                    {brand.monogram}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium">{brand.name}</span>
                    <span className="block text-[10px] text-slate">
                      {getBrandProductCount(brand.id)}{' '}
                      {getBrandProductCount(brand.id) === 1 ? 'device' : 'devices'}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}

function OffersSection() {
  if (!liveOffers.length) return null

  return (
    <section className="shell py-14 sm:py-18">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker">Offers</p>
          <h2 className="display display-lg mt-2">Running at the counter</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate">
            Live showroom offers. Swipe through, then ask us for eligibility.
          </p>
        </div>
        <Link to="/offers" className="link-underline ml-auto shrink-0 text-[13px]">
          See all offers
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-6 sm:mt-8">
        <OffersBanner />
      </div>
    </section>
  )
}

function Visit() {
  return (
    <section id="visit" className="shell scroll-mt-24 pb-14 sm:pb-18">
      <div
        className="relative overflow-hidden rounded-3xl border border-accent/15"
        style={{
          backgroundImage: 'linear-gradient(135deg, #fdf4f5 0%, #f9edef 58%, #f6e2e5 100%)',
        }}
      >
        <SoftWaves className="opacity-70" />

        <div className="relative z-10 grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:p-11">
          <div>
            <p className="kicker">Visit us</p>
            <h2 className="display display-lg mt-2 max-w-[18ch]">
              Come in and hold the phone.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">
              We are on the ground floor of Crystal Plaza, a two-minute walk from
              the MG Road bus stop.
            </p>

            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="eyebrow">Address</dt>
                  <dd className="mt-1 text-ink">
                    {store.addressLine1}
                    <br />
                    {store.addressLine2}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="eyebrow">Hours</dt>
                  <dd className="mt-1 space-y-0.5 text-ink">
                    {store.openingHours.map((slot) => (
                      <p key={slot.days} className="flex flex-wrap gap-x-2">
                        <span>{slot.days}</span>
                        <span className="text-[12px] text-slate">{slot.hours}</span>
                      </p>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="eyebrow">Phone</dt>
                  <dd className="mt-1">
                    <a href={`tel:${store.phone.replace(/\s/g, '')}`} className="text-ink">
                      {store.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={store.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full sm:w-auto"
              >
                Get directions
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <WhatsAppButton
                message={generalEnquiry()}
                className="btn btn-ghost w-full sm:w-auto"
              >
                WhatsApp us
              </WhatsAppButton>
            </div>
          </div>

          <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-white/80 bg-white/70 p-5 backdrop-blur-sm sm:min-h-[320px] sm:p-6">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-70 [background-image:repeating-linear-gradient(0deg,#e7dfdb_0_1px,transparent_1px_44px),repeating-linear-gradient(90deg,#e7dfdb_0_1px,transparent_1px_44px)]"
            />
            <div aria-hidden="true" className="absolute top-[38%] left-0 h-8 w-full bg-white/80" />
            <div aria-hidden="true" className="absolute top-0 left-[46%] h-full w-6 bg-white/70" />

            <div className="relative flex h-full flex-col justify-between gap-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-line bg-paper px-3 py-1 text-[11px] font-medium text-slate">
                  MG Road · {store.city}
                </span>
                <span className="rounded-full border border-line bg-paper px-3 py-1 text-[11px] font-medium text-slate">
                  Open till 21:00
                </span>
              </div>

              <div className="flex items-center gap-3 self-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-[0_10px_24px_-12px_rgba(179,38,50,0.9)]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="rounded-xl border border-line bg-paper px-4 py-2.5">
                  <p className="text-sm font-semibold">{store.name}</p>
                  <p className="mt-0.5 text-[11px] text-slate">Ground floor · Crystal Plaza</p>
                </div>
              </div>

              <div className="space-y-1 text-[12px] leading-relaxed text-slate">
                <p>Landmark: opposite the MG Road bus stop.</p>
                <p>Two-wheeler parking in the plaza basement.</p>
                <a
                  href={store.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-1 text-[12px] text-ink"
                >
                  Open in Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  usePageMeta(
    `${store.name} — Mobile & Tablet Showroom, ${store.city}`,
    `Smartphones and tablets from ${brands.length} brands at our ${store.city} showroom. Check availability and enquire on WhatsApp.`,
  )

  return (
    <>
      <Hero />
      <TrustStrip />
      <Featured />
      <BrandRow />
      <OffersSection />
      <Visit />
    </>
  )
}
