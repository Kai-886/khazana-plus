/**
 * Layered red wave system.
 *
 * The page reads dark-to-light from top to bottom: deep wine at the top of a
 * red band, brand red in the middle, then successively lighter reds as the
 * wave melts into the warm-white page. SVG paths are stacked so each lighter
 * layer exposes only the crest of the one behind it.
 */

const TRANSITION_LAYERS = [
  {
    d: 'M0 58 C 170 8 340 116 560 92 C 790 66 900 4 1108 42 C 1264 70 1352 112 1440 82 L1440 190 L0 190 Z',
    fill: '#b32632',
  },
  {
    d: 'M0 92 C 200 50 400 138 640 116 C 860 96 1030 58 1210 82 C 1310 96 1390 112 1440 104 L1440 190 L0 190 Z',
    fill: '#c95d66',
  },
  {
    d: 'M0 124 C 240 86 470 150 720 134 C 950 120 1170 94 1440 128 L1440 190 L0 190 Z',
    fill: '#e7b3b9',
  },
  {
    d: 'M0 152 C 260 122 500 166 780 156 C 1030 148 1240 134 1440 156 L1440 190 L0 190 Z',
    fill: 'var(--color-warm)',
  },
]

/** Bottom edge of a red band, dissolving into the warm page in red shades. */
export function WaveTransition({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 leading-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 190"
        preserveAspectRatio="none"
        className="block h-[48px] w-full sm:h-[78px] lg:h-[104px]"
      >
        {TRANSITION_LAYERS.map((layer, index) => (
          <path
            key={layer.d}
            d={layer.d}
            fill={layer.fill}
            opacity={index === TRANSITION_LAYERS.length - 1 ? 1 : 0.96}
          />
        ))}
      </svg>
    </div>
  )
}

/** Translucent contour waves used inside the dark red bands. */
export function WaveArcs({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 620"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <g fill="none" stroke="rgba(255,255,255,0.13)">
        <path d="M-80 210 C 240 90 420 320 760 250 C 1060 188 1240 60 1520 160" strokeWidth="1.2" />
        <path d="M-80 300 C 260 180 440 400 780 330 C 1080 268 1280 150 1520 240" strokeWidth="1.2" opacity="0.8" />
        <path d="M-80 396 C 280 280 460 486 800 420 C 1100 360 1300 250 1520 330" strokeWidth="1.2" opacity="0.55" />
        <path d="M-80 492 C 300 386 480 566 820 508 C 1120 456 1320 350 1520 420" strokeWidth="1.2" opacity="0.35" />
        <path d="M-80 120 C 220 20 380 220 720 156 C 1020 100 1220 -10 1520 70" strokeWidth="1.2" opacity="0.5" />
      </g>
      <g fill="rgba(255,255,255,0.05)">
        <path d="M-80 210 C 240 90 420 320 760 250 C 1060 188 1240 60 1520 160 L1520 620 L-80 620 Z" />
      </g>
    </svg>
  )
}

/** Soft, light wave pattern for pale red surfaces. */
export function SoftWaves({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 400"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <g fill="none" stroke="rgba(179,38,50,0.16)">
        <path d="M-60 120 C 240 40 460 220 780 168 C 1080 120 1260 40 1500 110" strokeWidth="1.2" />
        <path d="M-60 200 C 260 120 480 292 800 240 C 1100 192 1280 118 1500 180" strokeWidth="1.2" opacity="0.7" />
        <path d="M-60 280 C 280 200 500 362 820 312 C 1120 266 1300 196 1500 254" strokeWidth="1.2" opacity="0.45" />
      </g>
    </svg>
  )
}
