/**
 * Generates src/components/Logo.jsx from the showroom wordmark.
 *
 * The letterforms are converted to outlines so the logo never depends on a
 * webfont loading, and the mark is drawn as clean vector geometry.
 *
 *   bun scripts/generate-logo.mjs
 *
 * Fonts: Instrument Serif (SIL OFL) — see scripts/assets/OFL.txt.
 */
import fs from 'node:fs'
import path from 'node:path'
import * as opentype from 'opentype.js'

const ROOT = path.resolve(import.meta.dir, '..')
const parse = opentype.parse ?? opentype.default?.parse
const readFont = (file) =>
  parse(new Uint8Array(fs.readFileSync(path.join(ROOT, 'scripts/assets', file))).buffer)
const regular = readFont('InstrumentSerif-Regular.ttf')
const italic = readFont('InstrumentSerif-Italic.ttf')

const SIZE = 100
const WORD_TRACK = 12
const PLUS_SIZE = 56
const PLUS_TRACK = 5

const capBox = regular.charToGlyph('K').getPath(0, 0, SIZE).getBoundingBox()
const CAP = capBox.y2 - capBox.y1

const round = (n) => Math.round(n * 100) / 100
const PAD = 0.8

function run(font, text, { x = 0, y = 0, size, tracking }) {
  let cursor = x
  const pieces = []
  let box = null

  for (const char of text) {
    const glyph = font.charToGlyph(char)
    if (char.trim()) {
      const glyphPath = glyph.getPath(cursor, y, size)
      pieces.push(glyphPath.toPathData(2))
      const b = glyphPath.getBoundingBox()
      box = box
        ? {
            x1: Math.min(box.x1, b.x1),
            y1: Math.min(box.y1, b.y1),
            x2: Math.max(box.x2, b.x2),
            y2: Math.max(box.y2, b.y2),
          }
        : { ...b }
    }
    cursor += (glyph.advanceWidth / font.unitsPerEm) * size + tracking
  }

  return { d: pieces.join(' '), bbox: box, width: cursor - x - tracking }
}

/** Clean key mark: ring bow, shaft, two wards. Ink box 4..58 × 5..95. */
function keyPath(x, inkTop, height) {
  const s = height / 90
  const px = (value) => round(x + (value - 4) * s)
  const py = (value) => round(inkTop + (value - 5) * s)
  const circle = (cx, cy, r) => {
    const rr = round(r)
    return `M ${round(cx - rr)} ${round(cy)} A ${rr} ${rr} 0 1 0 ${round(cx + rr)} ${round(cy)} A ${rr} ${rr} 0 1 0 ${round(cx - rr)} ${round(cy)} Z`
  }
  const rect = (x1, y1, x2, y2) => {
    const a = px(x1)
    const b = py(y1)
    const c = px(x2)
    const e = py(y2)
    return `M ${a} ${b} H ${c} V ${e} H ${a} Z`
  }

  return [
    circle(px(26), py(27), 22 * s),
    circle(px(26), py(27), 10 * s),
    rect(20.5, 49, 31.5, 95),
    rect(31.5, 66, 58, 76),
    rect(31.5, 80, 50, 90),
  ].join(' ')
}

function layout({ withSince }) {
  const keyH = CAP
  const keyW = 54 * (keyH / 90)
  const gapKey = CAP * 0.42

  const wordMeasure = run(regular, 'KHAZANA', { size: SIZE, tracking: WORD_TRACK })
  const wordW = wordMeasure.bbox.x2 - wordMeasure.bbox.x1
  const plusMeasure = run(regular, 'PLUS', { size: PLUS_SIZE, tracking: PLUS_TRACK })
  const plusW = plusMeasure.bbox.x2 - plusMeasure.bbox.x1

  const wordX = keyW + gapKey
  const plusX = wordX + wordW + CAP * 0.34
  const right = plusX + plusW

  const sinceSize = CAP * 0.25
  const sinceY = CAP * 0.46
  const sinceMeasure = withSince
    ? run(italic, 'since 1999', { size: sinceSize, tracking: 0.5 })
    : null
  const sinceW = sinceMeasure ? sinceMeasure.bbox.x2 - sinceMeasure.bbox.x1 : 0
  const sinceX = withSince ? right - sinceMeasure.bbox.x2 : 0

  const ruleY = sinceY - sinceSize * 0.3
  const ruleT = Math.max(1.5, CAP * 0.026)
  const ruleGap = CAP * 0.12
  const sinceInkLeft = sinceX + (sinceMeasure?.bbox.x1 ?? 0)
  const sinceInkRight = sinceX + (sinceMeasure?.bbox.x2 ?? 0)
  const leftRule = {
    x1: sinceInkLeft - ruleGap - CAP * 0.46,
    x2: sinceInkLeft - ruleGap,
  }
  const rightRule = {
    x1: sinceInkRight + ruleGap,
    x2: sinceInkRight + ruleGap + CAP * 0.3,
  }
  const rules = withSince
    ? [leftRule, rightRule]
        .map(
          ({ x1, x2 }) =>
            `M ${round(x1)} ${round(ruleY)} H ${round(x2)} V ${round(ruleY + ruleT)} H ${round(x1)} Z`,
        )
        .join(' ')
    : ''

  const minX = 0
  const maxX = withSince ? Math.max(right, rightRule.x2) : right
  const minY = -CAP
  const maxY = withSince ? sinceY + sinceSize * 0.06 : 0
  const shiftX = -minX + PAD
  const shiftY = -minY + PAD

  return {
    metrics: {
      cap: round(CAP),
      word: round(wordW),
      plus: round(plusW),
      width: round(maxX - minX),
      height: round(maxY - minY),
    },
    viewBox: `0 0 ${round(maxX - minX + PAD * 2)} ${round(maxY - minY + PAD * 2)}`,
    ratio: round((maxX - minX + PAD * 2) / (maxY - minY + PAD * 2)),
    paths: [
      // Key ink top is the cap line (y = 0 in shifted space).
      { d: keyPath(shiftX, 0, keyH), rule: 'evenodd' },
      { d: run(regular, 'KHAZANA', { x: wordX + shiftX, y: shiftY, size: SIZE, tracking: WORD_TRACK }).d },
      { d: run(regular, 'PLUS', { x: plusX + shiftX, y: shiftY, size: PLUS_SIZE, tracking: PLUS_TRACK }).d },
      ...(withSince
        ? [
            { d: rules },
            { d: run(italic, 'since 1999', { x: sinceX + shiftX, y: sinceY + shiftY, size: sinceSize, tracking: 0.5 }).d },
          ]
        : []),
    ],
    mark: {
      viewBox: '0 0 54 90',
      d: keyPath(0, 0, 90),
    },
  }
}

const full = layout({ withSince: true })
const compact = layout({ withSince: false })

const pathLines = (paths) =>
  paths
    .map(
      (p) =>
        `    { d: "${p.d}"${p.rule ? `, rule: '${p.rule}'` : ''} },`,
    )
    .join('\n')

const output = `// AUTO-GENERATED by scripts/generate-logo.mjs — do not edit by hand.
// Run \`bun run logo\` after changing the wordmark geometry.
// Instrument Serif outlines (SIL OFL, see scripts/assets/OFL.txt) + geometric key mark.
//
// The logo is a single SVG with a fixed aspect ratio, so it stays sharp at any
// size and can never wrap into two lines. Sizes used on the site:
//   header   variant="compact"  height 22–32px
//   footer   variant="full"     height 40–64px  ("since 1999" stays legible)
//   mark     variant="mark"     square key, for favicons / very small spaces

const FULL = {
  viewBox: '${full.viewBox}',
  paths: [
${pathLines(full.paths)}
  ],
}

const COMPACT = {
  viewBox: '${compact.viewBox}',
  paths: [
${pathLines(compact.paths)}
  ],
}

const MARK = {
  viewBox: '${full.mark.viewBox}',
  paths: [{ d: '${full.mark.d}' }],
}

export default function Logo({ variant = 'full', className = '', title }) {
  const art = variant === 'compact' ? COMPACT : variant === 'mark' ? MARK : FULL
  const label =
    title ?? (variant === 'full' ? 'Khazana Plus — since 1999' : 'Khazana Plus')

  return (
    <svg
      viewBox={art.viewBox}
      className={className}
      fill="currentColor"
      role="img"
      aria-label={label}
      focusable="false"
    >
      {art.paths.map((path, index) => (
        <path key={index} d={path.d} fillRule={path.rule} />
      ))}
    </svg>
  )
}
`

fs.writeFileSync(path.join(ROOT, 'src/components/Logo.jsx'), output)
console.log('full   ', full.viewBox, 'ratio', full.ratio, full.metrics)
console.log('compact', compact.viewBox, 'ratio', compact.ratio, compact.metrics)
console.log('mark   ', full.mark.viewBox)
