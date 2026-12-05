import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { brands, getBrandProductCount } from '../data/catalog.js'
import PageHero from '../components/PageHero.jsx'
import { SoftWaves } from '../components/Waves.jsx'
import { usePageMeta } from '../lib/seo.js'

export default function Brands() {
  usePageMeta(
    'Brands — Khazana Plus, Indore',
    'Authorised smartphone and tablet brands stocked at Khazana Plus, Indore — Apple, Samsung, OnePlus, Xiaomi, Vivo, Oppo and more.',
  )

  return (
    <>
      <PageHero
        kicker="Brands"
        title="The brands we keep."
        description="Authorised stock with brand warranty. Tap a brand to see what is currently on the shelf."
      />

      <div className="relative overflow-hidden">
        <SoftWaves className="opacity-40" />
        <div className="shell relative z-10 py-10 sm:py-14">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {brands
              .filter((brand) => brand.isActive)
              .map((brand) => {
                const count = getBrandProductCount(brand.id)
                return (
                  <Link
                    key={brand.id}
                    to={`/brands/${brand.slug}`}
                    className="lift group flex flex-col rounded-2xl border border-line bg-paper p-6 hover:border-accent/30"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-soft text-sm font-semibold text-accent">
                        {brand.monogram}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="mt-5 text-xl leading-tight font-semibold">{brand.name}</h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">
                      {brand.description}
                    </p>
                    <p className="mt-6 flex items-center justify-between border-t border-line pt-3 text-[10px] tracking-[0.14em] text-slate uppercase">
                      <span>
                        {count} {count === 1 ? 'device' : 'devices'}
                      </span>
                      <span className="text-accent">View</span>
                    </p>
                  </Link>
                )
              })}
          </div>
        </div>
      </div>
    </>
  )
}
