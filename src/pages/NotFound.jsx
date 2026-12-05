import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin, Search } from 'lucide-react'
import { products } from '../data/catalog.js'
import ProductCard from '../components/ProductCard.jsx'
import WhatsAppButton, { generalEnquiry } from '../components/WhatsAppButton.jsx'
import { WaveArcs, WaveTransition } from '../components/Waves.jsx'
import { usePageMeta } from '../lib/seo.js'

const picks = products.slice(0, 3)

const SHORTCUTS = [
  {
    to: '/products',
    icon: Search,
    title: 'Browse the catalogue',
    sub: 'Every phone and tablet on the shelf',
  },
  {
    to: '/brands',
    icon: ArrowRight,
    title: 'Shop by brand',
    sub: 'Apple, Samsung, OnePlus and more',
  },
  {
    to: '/#visit',
    icon: MapPin,
    title: 'Visit the showroom',
    sub: 'Crystal Plaza, MG Road, Indore',
  },
]

export default function NotFound() {
  usePageMeta(
    'Page not found — Khazana Plus',
    'That page is not on the shelf. Browse the catalogue, shop by brand or visit the Indore showroom.',
  )

  return (
    <>
      <section className="relative isolate overflow-hidden bg-accent-deep text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(180deg, #6d1119 0%, #8f1d28 54%, #b32632 100%)',
          }}
        />
        <WaveArcs className="opacity-80" />

        <div className="shell relative z-10 grid gap-8 pt-10 pb-32 sm:pt-14 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" aria-hidden="true" />
              Error 404
            </p>

            <h1 className="display display-xl mt-5 max-w-[14ch] text-white">
              This page slipped off the shelf.
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/78">
              The link may be old, or the device may have moved. The showroom is very
              much open — start from the catalogue, or message us and we will point you
              to the right phone.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link to="/products" className="btn btn-light w-full sm:w-auto">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Browse the catalogue
              </Link>
              <WhatsAppButton
                message={generalEnquiry()}
                className="btn btn-outline-light w-full sm:w-auto"
              >
                Ask on WhatsApp
              </WhatsAppButton>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-[380px] items-center justify-center">
            <p
              aria-hidden="true"
              className="display pointer-events-none absolute -top-4 text-[clamp(6rem,18vw,11rem)] leading-none text-white/15 select-none"
            >
              404
            </p>
            <div className="relative mt-10 w-[62%] rotate-[5deg] overflow-hidden rounded-2xl border border-white/25 shadow-[0_36px_70px_-30px_rgba(0,0,0,0.75)]">
              <img
                src="/products/iphone-15-pro.jpg"
                alt="A smartphone from the showroom shelf"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="absolute right-0 bottom-4 rounded-xl bg-white px-3.5 py-2.5 text-ink shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)]">
              <p className="text-[10px] tracking-[0.14em] text-slate uppercase">Showroom</p>
              <p className="mt-0.5 text-sm font-semibold">Open till 21:00</p>
            </div>
          </div>
        </div>

        <WaveTransition />
      </section>

      <div className="shell py-12 sm:py-16">
        <div className="grid gap-3 sm:grid-cols-3">
          {SHORTCUTS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="lift group flex items-start gap-3 rounded-2xl border border-line bg-paper p-4 hover:border-accent/30"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft text-accent">
                <item.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{item.title}</span>
                <span className="mt-0.5 block text-[12px] leading-relaxed text-slate">
                  {item.sub}
                </span>
              </span>
              <ArrowUpRight
                className="mt-1 h-4 w-4 shrink-0 text-slate transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>

        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="kicker">Popular right now</p>
              <h2 className="display display-md mt-2">While you are here</h2>
            </div>
            <Link to="/products" className="link-underline ml-auto shrink-0 text-[13px]">
              All devices
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {picks.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
