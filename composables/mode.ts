import type { Mode, Theme } from './generated/tokens.js'

export function resolveMode(value: unknown): Mode {
  return value === 'purnama' || value === 'malam' ? 'purnama' : 'suria'
}

export function isMode(value: unknown): value is Mode | Theme {
  return value === 'suria' || value === 'purnama' || value === 'siang' || value === 'malam'
}
