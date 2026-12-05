import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Tag } from 'lucide-react'
import { getBrand, getLiveOffers, offers } from '../data/catalog.js'
import { formatDateRange } from '../lib/format.js'
import PageHero from '../components/PageHero.jsx'
import { SoftWaves } from '../components/Waves.jsx'
import WhatsAppButton, { offerEnquiry } from '../components/WhatsAppButton.jsx'
import { usePageMeta } from '../lib/seo.js'

export default function Offers() {
  usePageMeta(
    'Offers — Khazana Plus, Indore',
    'Current showroom offers on smartphones and tablets at Khazana Plus, Indore. Ask on WhatsApp for eligibility before you visit.',
  )

  const live = getLiveOffers()
  const expiredCount = offers.length - live.length

  return (
    <>
      <PageHero
        kicker="Offers"
        title="Running at the counter."
        description="Offers are valid at the showroom and cannot be combined unless stated. Ask on WhatsApp for eligibility before you visit."
      />

      <div className="relative overflow-hidden">
        <SoftWaves className="opacity-40" />
        <div className="shell relative z-10 py-10 sm:py-14">
          {live.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line bg-paper p-8 sm:p-10">
              <p className="text-xl font-semibold">No offers running right now.</p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate">
                Message the showroom — seasonal offers are usually announced on WhatsApp
                before they appear here.
              </p>
              <WhatsAppButton
                message="Hello! Are there any offers running at the showroom right now?"
                className="btn btn-primary btn-sm mt-5"
              >
                Ask about offers
              </WhatsAppButton>
            </div>
          ) : (
            <ul className="space-y-4">
              {live.map((offer, index) => (
                <li key={offer.id}>
                  <article className="lift grid gap-6 overflow-hidden rounded-2xl border border-line bg-paper p-5 sm:p-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
                    <div className="flex gap-4 sm:gap-5">
                      <span
                        aria-hidden="true"
                        className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-soft text-lg font-semibold text-accent sm:flex"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="flex items-center gap-2 text-[12px] font-medium text-accent">
                          <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                          Valid {formatDateRange(offer.startDate, offer.endDate)}
                        </p>
                        <h2 className="display display-md mt-2">{offer.title}</h2>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate">
                          {offer.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {(offer.applicableBrandIds.length
                            ? offer.applicableBrandIds.map((id) => getBrand(id)?.name)
                            : ['All brands']
                          ).map((name) => (
                            <span key={name} className="pill border-line bg-warm text-slate">
                              {name}
                            </span>
                          ))}
                          <span className="pill border-line bg-warm text-slate">
                            {offer.applicableProductIds.length
                              ? `${offer.applicableProductIds.length} selected devices`
                              : 'Store-wide'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row lg:w-44 lg:flex-col">
                      <WhatsAppButton
                        message={offerEnquiry(offer)}
                        className="btn btn-primary w-full"
                      >
                        Ask about this
                      </WhatsAppButton>
                      <Link to="/products" className="btn btn-ghost w-full">
                        Browse devices
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-col gap-2 border-t border-line pt-5 text-[12px] text-slate sm:flex-row sm:justify-between">
            <p>
              Offers are applied in store and may change without notice. No product prices
              are published online.
            </p>
            <p>
              {expiredCount} expired {expiredCount === 1 ? 'offer' : 'offers'} hidden
            </p>
          </div>

          <div className="mt-8">
            <Link to="/products" className="link-underline text-[13px]">
              Browse the catalogue
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
