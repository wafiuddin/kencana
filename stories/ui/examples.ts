import type { IconName } from '../../utils/icons'

export const examples = {
  booking: { name: 'Bilingual booking', icon: 'songket' },
  dashboard: { name: 'Booking dashboard', icon: 'grid' },
  chart: { name: 'Live comparison', icon: 'padi' },
  chat: { name: 'Chat delivery', icon: 'send' },
  kebun: { name: 'Kebun palettes', icon: 'bunga' },
} as const satisfies Record<string, { name: string; icon: IconName }>
export type Example = keyof typeof examples

export function exampleFromHash(hash: string): Example | undefined {
  const match = /^#examples\/([^/]+)$/.exec(hash)
  if (match && Object.hasOwn(examples, match[1])) return match[1] as Example
}
