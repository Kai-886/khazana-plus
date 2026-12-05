import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getBrand, getLiveOffers, getProduct } from '../data/catalog.js'
import { formatDateRange } from '../lib/format.js'
import { WaveArcs } from './Waves.jsx'
import WhatsAppButton, { offerEnquiry } from './WhatsAppButton.jsx'

const FALLBACK_IMAGES = [
  '/products/galaxy-s24-ultra.jpg',
  '/products/ipad-air-m2.jpg',
  '/products/oneplus-12.jpg',
]

const slideImage = (offer, index) => {
  const match = offer.applicableProductIds
    .map((id) => getProduct(id.replace(/^p-/, '')) ?? getProduct(id))
    .find(Boolean)
  return match?.image ?? FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]
}

/** Offers as a swipeable red banner: one slide per live offer. */
export default function OffersBanner() {
  const offers = getLiveOffers()
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const onSelect = useCallback((api) => setIndex(api.selectedScrollSnap()), [])

  useEffect(() => {
    if (!emblaApi) return undefined
    onSelect(emblaApi)
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  useEffect(() => {
    if (!emblaApi || paused || offers.length < 2) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => emblaApi.scrollNext(), 6500)
    return () => window.clearInterval(timer)
  }, [emblaApi, paused, offers.length])

  if (!offers.length) return null

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="relative overflow-hidden rounded-3xl border border-accent-deep/40 text-white shadow-[0_36px_80px_-60px_rgba(109,17,25,0.9)]"
        style={{
          backgroundImage:
            'linear-gradient(135deg, #6d1119 0%, #8f1d28 48%, #b32632 100%)',
        }}
      >
        <WaveArcs className="opacity-70" />

        <div className="relative z-10" ref={emblaRef}>
          <div className="flex">
            {offers.map((offer, slide) => {
              const brands = offer.applicableBrandIds.length
                ? offer.applicableBrandIds.map((id) => getBrand(id)?.name).filter(Boolean)
                : ['All brands']

              return (
                <div
                  key={offer.id}
                  className="min-w-0 flex-[0_0_100%]"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${slide + 1} of ${offers.length}: ${offer.title}`}
                >
                  <div className="grid items-center gap-6 p-6 sm:p-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:p-11">
                    <div>
                      <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-white/70 uppercase">
                        <span className="rounded-full border border-white/30 px-2 py-0.5 text-white">
                          Offer {String(slide + 1).padStart(2, '0')}
                        </span>
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatDateRange(offer.startDate, offer.endDate)}
                      </p>

                      <h3 className="display display-lg mt-4 max-w-[18ch] text-white">
                        {offer.title}
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-white/78">
                        {offer.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {brands.map((name) => (
                          <span
                            key={name}
                            className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] text-white/90"
                          >
                            {name}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap gap-3">
                        <WhatsAppButton
                          message={offerEnquiry(offer)}
                          className="btn btn-light"
                        >
                          Ask about this offer
                        </WhatsAppButton>
                        <Link to="/offers" className="btn btn-outline-light">
                          All offers
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div className="relative hidden justify-center sm:flex">
                      <div className="relative w-[62%] max-w-[230px] -rotate-6 overflow-hidden rounded-2xl border border-white/25 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
                        <img
                          src={slideImage(offer, slide)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="aspect-[3/4] w-full object-cover"
                        />
                      </div>
                      <div className="absolute right-1 bottom-3 rounded-xl border border-white/20 bg-[#6d1119]/80 px-3.5 py-2.5 backdrop-blur">
                        <p className="text-[10px] tracking-[0.14em] text-white/60 uppercase">
                          At the counter
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-white">
                          Ask for today’s price
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-3 border-t border-white/15 px-6 py-4 sm:px-9">
          <div className="flex items-center gap-1.5">
            {offers.map((offer, dot) => (
              <button
                key={offer.id}
                type="button"
                onClick={() => emblaApi?.scrollTo(dot)}
                aria-label={`Show offer ${dot + 1}`}
                aria-current={dot === index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  dot === index ? 'w-7 bg-white' : 'w-1.5 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
          <p className="hidden text-[11px] text-white/60 sm:block">
            Offers run in store and may change without notice.
          </p>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous offer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next offer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
