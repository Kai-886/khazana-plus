import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react'
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { store } from '../data/catalog.js'
import { useCompare } from '../context/CompareContext.jsx'
import { cn } from '../lib/format.js'
import { useBottomBar } from '../lib/useBottomBar.js'
import Logo from './Logo.jsx'
import WhatsAppButton, { generalEnquiry } from './WhatsAppButton.jsx'

const NAV = [
  { to: '/products', label: 'Catalogue' },
  { to: '/brands', label: 'Brands' },
  { to: '/compare', label: 'Compare' },
]

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])
  return null
}

function BrandLink({ onClick, className = 'h-5 w-auto sm:h-6' }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex shrink-0 items-center text-accent"
      aria-label={`${store.name} — home`}
    >
      <Logo variant="compact" className={className} />
    </Link>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [term, setTerm] = useState('')
  const navigate = useNavigate()
  const compare = useCompare()
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const submit = (event) => {
    event.preventDefault()
    const query = term.trim()
    navigate(query ? `/products?q=${encodeURIComponent(query)}` : '/products')
    setMenuOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-warm/95 backdrop-blur">
        <div className="shell flex h-16 items-center gap-4 lg:h-[72px] lg:gap-8">
          <BrandLink />

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-sm transition-colors',
                    isActive
                      ? 'font-medium text-accent'
                      : 'text-slate hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <span className="flex items-center gap-1.5">
                    {item.label}
                    {item.to === '/compare' && compare.count > 0 && (
                      <span className="rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-medium text-white">
                        {compare.count}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-accent" />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <form
              onSubmit={submit}
              role="search"
              className="hidden h-9 items-center rounded-lg border border-line bg-paper pl-3 transition-colors focus-within:border-accent/50 md:flex"
            >
              <Search className="h-4 w-4 text-slate" aria-hidden="true" />
              <input
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Search devices"
                aria-label="Search devices"
                className="w-28 bg-transparent px-2 text-[13px] outline-none placeholder:text-slate/70 xl:w-40"
              />
            </form>

            <WhatsAppButton
              message={generalEnquiry()}
              className="btn btn-primary btn-sm hidden sm:inline-flex"
              iconClassName="h-4 w-4"
            >
              WhatsApp
            </WhatsAppButton>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-paper text-ink lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-warm lg:hidden">
          <div className="shell flex h-16 items-center justify-between border-b border-line">
            <BrandLink className="h-5 w-auto" onClick={() => setMenuOpen(false)} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-paper text-ink"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="shell flex-1 overflow-y-auto py-5">
            <form
              onSubmit={submit}
              role="search"
              className="flex h-11 items-center rounded-lg border border-line bg-paper px-3.5"
            >
              <Search className="h-4 w-4 text-slate" aria-hidden="true" />
              <input
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Search by phone, brand or spec"
                aria-label="Search devices"
                className="w-full bg-transparent px-2.5 text-sm outline-none placeholder:text-slate/70"
              />
            </form>

            <nav className="mt-4" aria-label="Mobile">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="flex min-h-14 items-center justify-between border-b border-line text-[17px] font-medium"
                >
                  {item.label}
                  <ChevronRight className="h-4 w-4 text-slate" aria-hidden="true" />
                </NavLink>
              ))}
            </nav>

            <div className="mt-6 space-y-3 text-sm text-slate">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {store.addressLine1}
                  <br />
                  {store.addressLine2}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {store.openingHours[0].days}, {store.openingHours[0].hours}
              </p>
              <a href={`tel:${store.phone.replace(/\s/g, '')}`} className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {store.phone}
              </a>
            </div>

            <WhatsAppButton
              message={generalEnquiry()}
              className="btn btn-primary mt-6 w-full"
            />
          </div>
        </div>
      )}
    </>
  )
}

function CompareTray() {
  const compare = useCompare()
  const { pathname } = useLocation()
  useBottomBar(Boolean(compare.count) && pathname !== '/compare')
  if (!compare.count || pathname === '/compare') return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper shadow-[0_-10px_30px_-24px_rgba(34,35,38,0.4)]">
      <div className="shell flex items-center gap-3 py-3">
        <p className="text-xs text-slate">
          <span className="font-medium text-ink">{compare.count}</span> of {compare.max}{' '}
          selected
        </p>
        <ul className="hidden flex-1 items-center gap-2 overflow-hidden sm:flex">
          {compare.slugs.map((slug) => (
            <li
              key={slug}
              className="max-w-[170px] truncate rounded-lg border border-line bg-warm px-2.5 py-1 text-[11px] text-slate"
            >
              {slug.replace(/-/g, ' ')}
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-3 sm:ml-0">
          <button
            type="button"
            onClick={compare.clear}
            className="text-[12px] text-slate hover:text-ink"
          >
            Clear
          </button>
          <Link to="/compare" className="btn btn-primary btn-sm">
            Compare {compare.count}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
      {compare.notice && (
        <div className="border-t border-line bg-soft">
          <p className="shell py-2 text-[11px] text-accent-deep">{compare.notice}</p>
        </div>
      )}
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="shell py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex" aria-label={`${store.name} — home`}>
              <Logo className="h-9 w-auto text-accent sm:h-10" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate">
              A multi-brand smartphone and tablet showroom in Indore. Browse
              online, check what is on the shelf, and finish the purchase in person.
            </p>
            <WhatsAppButton
              message={generalEnquiry()}
              className="btn btn-primary btn-sm mt-5"
            >
              Chat with us
            </WhatsAppButton>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['/products', 'All devices'],
                ['/products?category=smartphones', 'Smartphones'],
                ['/products?category=tablets', 'Tablets'],
                ['/brands', 'Brands'],
                ['/offers', 'Offers'],
                ['/compare', 'Compare'],
                ['/#visit', 'Visit us'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-slate transition-colors hover:text-accent">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Showroom</p>
            <address className="mt-4 space-y-1 text-sm not-italic text-slate">
              <p>{store.addressLine1}</p>
              <p>{store.addressLine2}</p>
              <a
                href={`tel:${store.phone.replace(/\s/g, '')}`}
                className="mt-2 block text-ink"
              >
                {store.phone}
              </a>
              <a
                href={store.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-accent underline-offset-4 hover:underline"
              >
                Get directions
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </address>
          </div>

          <div>
            <p className="eyebrow">Hours</p>
            <ul className="mt-4 space-y-3 text-sm">
              {store.openingHours.map((slot) => (
                <li key={slot.days} className="flex flex-col gap-0.5">
                  <span className="text-ink">{slot.days}</span>
                  <span className="text-[12px] text-slate">{slot.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 text-[12px] text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {store.name}. Purchases are completed at the
            showroom only.
          </p>
          <p className="max-w-full break-words">{store.note}</p>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const compare = useCompare()

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-warm"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main" className={cn('flex-1', compare.count > 0 && 'pb-20')}>
        <Outlet />
      </main>
      <Footer />
      <CompareTray />
    </div>
  )
}
