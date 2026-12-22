import type { Mode } from './generated/tokens.js'

export function resolveMode(value: unknown): Mode {
  return value === 'purnama' ? 'purnama' : 'suria'
}
