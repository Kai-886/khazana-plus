import { WaveArcs, WaveTransition } from './Waves.jsx'

/**
 * Shared inner-page masthead: deep wine to brand red, contour waves, and a
 * layered red wave edge that hands over to the warm page background.
 */
export default function PageHero({ kicker, title, description, actions, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-accent-deep text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(180deg, #6d1119 0%, #8f1d28 54%, #b32632 100%)',
        }}
      />
      <WaveArcs className="opacity-80" />

      <div className="shell relative z-10 pt-9 pb-24 sm:pt-12 sm:pb-28">
        {kicker && (
          <p className="text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap text-white/70 uppercase">
            {kicker}
          </p>
        )}
        <h1 className="display display-lg mt-3 max-w-[22ch] text-white">{title}</h1>
        {description && (
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75">
            {description}
          </p>
        )}
        {actions && <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>}
        {children}
      </div>

      <WaveTransition />
    </section>
  )
}
