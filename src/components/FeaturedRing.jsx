import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { getBrand, getVariants } from '../data/catalog.js'
import { summariseAvailability } from '../lib/availability.js'
import AvailabilityBadge from './AvailabilityBadge.jsx'

const STEP_SECONDS = 5200
const PX_PER_STEP = 88

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(query.matches)
    const onChange = (event) => setReduced(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/**
 * 3D ring of featured devices. Drag horizontally to spin, use the arrow
 * controls, or tap a card to bring it to the front. Slow auto-rotation pauses
 * on hover/focus/drag and is disabled for reduced-motion users.
 */
export default function FeaturedRing({ items }) {
  const count = items.length
  const angleStep = 360 / count
  const [offset, setOffset] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [paused, setPaused] = useState(false)
  const drag = useRef(null)
  const moved = useRef(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (paused || dragging || reduced) return undefined
    const timer = window.setInterval(() => setOffset((value) => value + 1), STEP_SECONDS)
    return () => window.clearInterval(timer)
  }, [paused, dragging, reduced])

  const signedDelta = (index) => {
    let delta = ((index - offset) % count + count) % count
    if (delta > count / 2) delta -= count
    return delta
  }

  const activeIndex = ((Math.round(offset) % count) + count) % count

  const onPointerDown = (event) => {
    drag.current = { x: event.clientX, start: offset }
    moved.current = false
    setDragging(true)
    setPaused(true)
  }

  const onPointerMove = (event) => {
    if (!drag.current) return
    const delta = event.clientX - drag.current.x
    if (Math.abs(delta) > 6) moved.current = true
    setOffset(drag.current.start - delta / PX_PER_STEP)
  }

  const endDrag = () => {
    if (!drag.current) return
    drag.current = null
    setDragging(false)
    setPaused(false)
    setOffset((value) => Math.round(value))
  }

  const rotateTo = (index) => {
    const delta = signedDelta(index)
    setOffset((value) => value + delta)
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setOffset((value) => Math.round(value) - 1)
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      setOffset((value) => Math.round(value) + 1)
    }
  }

  if (!count) return null

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Featured devices"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        className="ring-stage relative h-[340px] touch-pan-y outline-offset-4 select-none sm:h-[470px] lg:h-[580px]"
        style={{ cursor: dragging ? 'grabbing' : 'grab' }}
      >
        <div
          aria-hidden="true"
          className="absolute bottom-[12%] left-1/2 h-8 w-[62%] -translate-x-1/2 rounded-[50%] bg-accent/12 blur-xl"
        />
        <div
          className="ring absolute top-1/2 left-1/2 h-0 w-0"
          style={{
            transform: `rotateY(${-offset * angleStep}deg)`,
            transition: dragging ? 'none' : 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {items.map((product, index) => {
            const delta = signedDelta(index)
            const distance = Math.abs(delta)
            const isFront = distance < 0.5
            const ringAngle = index * angleStep
            // Receding cards rise slightly toward the horizon, the way a ring of
            // cards on a turntable reads from eye level.
            const arc = Math.round((1 - Math.cos((ringAngle * Math.PI) / 180)) * -70)
            const brand = getBrand(product.brandId)
            const availability = summariseAvailability(product.variants)
            const color = getVariants(product)[0]?.color

            return (
              <div
                key={product.id}
                className="ring-card absolute top-0 left-0"
                style={{
                  transform: `translate(-50%, calc(-50% + ${arc}px)) rotateY(${ringAngle}deg) translateZ(var(--ring-radius))`,
                  backfaceVisibility: 'hidden',
                  opacity: distance > 2.5 ? 0 : 1,
                  transition: 'opacity 400ms ease',
                  pointerEvents: distance > 2.5 ? 'none' : 'auto',
                }}
                aria-hidden={distance > 1.5}
              >
                <Link
                  to={`/products/${product.slug}`}
                  tabIndex={isFront ? 0 : -1}
                  onClick={(event) => {
                    if (!isFront) {
                      event.preventDefault()
                      rotateTo(index)
                    }
                  }}
                  aria-label={
                    isFront
                      ? `${product.name} — view details`
                      : `Bring ${product.name} to the front`
                  }
                  className={`group block overflow-hidden rounded-2xl border bg-paper shadow-[0_30px_60px_-40px_rgba(34,35,38,0.7)] transition-[border-color,box-shadow] duration-300 ${
                    isFront
                      ? 'border-accent/35 shadow-[0_34px_70px_-34px_rgba(120,20,28,0.55)]'
                      : 'border-line/80'
                  }`}
                  style={{
                    filter: isFront ? 'none' : `brightness(${1 - Math.min(distance, 3) * 0.16})`,
                  }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                    <img
                      src={product.image}
                      alt={`${product.name}${color ? ` in ${color}` : ''}`}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-2.5 left-2.5">
                      <AvailabilityBadge value={availability} />
                    </span>
                  </div>
                  <div className="flex items-center gap-2 p-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-semibold tracking-[0.12em] text-slate uppercase">
                        {brand?.name}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug font-semibold sm:text-sm">
                        {product.name}
                      </p>
                    </div>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-soft text-accent">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => setOffset((value) => Math.round(value) - 1)}
          aria-label="Previous featured device"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-accent/40 hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured devices">
          {items.map((product, index) => (
            <button
              key={product.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show ${product.name}`}
              onClick={() => rotateTo(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-6 bg-accent' : 'w-1.5 bg-ink/20 hover:bg-ink/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOffset((value) => Math.round(value) + 1)}
          aria-label="Next featured device"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-accent/40 hover:text-accent"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-3 text-center text-[11px] text-slate">
        Drag to spin · tap a card to bring it forward
      </p>
    </div>
  )
}
