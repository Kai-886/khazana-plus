const NAMED = {
  'natural titanium': '#b7b1a6',
  'blue titanium': '#4b5b6b',
  'black titanium': '#313336',
  'white titanium': '#dcd8cf',
  blue: '#93aec9',
  pink: '#e3bcc2',
  black: '#2a2b2e',
  'onyx black': '#2b2d31',
  'cobalt violet': '#7b6a9e',
  'titanium gray': '#8b8c89',
  'titanium violet': '#b3a1c4',
  'titanium black': '#3a3b3d',
  'flowy emerald': '#215b4a',
  'silky black': '#24262a',
  'jade green': '#7ba58c',
  'fusion black': '#2c2c30',
  'coral purple': '#a87a9d',
  'asteroid black': '#35373c',
  'dusk blue': '#4c6480',
  'pearl white': '#e9e6dd',
  'rock grey': '#77797c',
  'submarine blue': '#3a5f86',
  'navigator beige': '#cbbfa6',
  milk: '#eae6da',
  'luxe lavender': '#c3b4d6',
  'black beauty': '#26272a',
  'space grey': '#7d7f82',
  silver: '#d6d5cf',
  mint: '#a9c9bd',
  grey: '#8f9194',
  'halo green': '#4f7d64',
}

/** Deterministic fallback so new colours still render a sensible device. */
function fallbackHex(name) {
  let hash = 0
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) % 360
  }
  const h = hash / 360
  const s = 0.22
  const l = 0.42
  const k = (n) => (n + h * 12) % 12
  const a = s * Math.min(l, 1 - l)
  const f = (n) => {
    const value = l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))
    return Math.round(255 * value)
      .toString(16)
      .padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

export function colorHex(name = '') {
  return NAMED[name.toLowerCase()] ?? fallbackHex(name || 'graphite')
}
