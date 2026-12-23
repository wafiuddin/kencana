function luminance(hex: string) {
  if (!/^#[\da-f]{6}$/i.test(hex))
    throw new Error(`Expected an opaque sRGB hex color, got ${hex}`)
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return red * 0.2126 + green * 0.7152 + blue * 0.0722
}

// Check opaque token pairs at full precision before any rounding for display.
export const textPairs = [
  ['ink', 'canvas'],
  ['ink', 'paper'],
  ['ink', 'soft'],
  ['ink', 'tint'],
  ['muted', 'canvas'],
  ['muted', 'paper'],
  ['muted', 'soft'],
  ['muted', 'tint'],
  ['gold-ink', 'canvas'],
  ['gold-ink', 'paper'],
  ['gold-ink', 'soft'],
  ['clay', 'canvas'],
  ['clay', 'paper'],
  ['clay', 'soft'],
  ['brand', 'canvas'],
  ['brand', 'paper'],
  ['brand', 'soft'],
  ['brand', 'tint'],
  ['on-brand', 'brand'],
  ['on-brand', 'brand-hover'],
  ['on-danger', 'danger'],
  ['on-danger', 'danger-hover'],
  ['danger', 'danger-soft'],
  ['danger', 'paper'],
  ['danger', 'canvas'],
  ['caution', 'caution-soft'],
  ['good', 'good-soft'],
] as const
export const controlPairs = [
  ['focus', 'canvas'],
  ['focus', 'paper'],
  ['focus', 'soft'],
  ['focus', 'tint'],
  ['edge', 'canvas'],
  ['edge', 'paper'],
  ['edge', 'soft'],
  ['danger', 'soft'],
  ['good', 'soft'],
  ['caution', 'soft'],
] as const

export function contrast(foreground: string, background: string) {
  const a = luminance(foreground)
  const b = luminance(background)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}
