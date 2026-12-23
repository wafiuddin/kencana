import { palettes, type Mode, type ThemeName } from '../../composables/generated/tokens'

export const fields = {
  brand: 'Brand',
  'on-brand': 'Button text',
  'brand-hover': 'Button hover',
  ink: 'Body text',
  paper: 'Paper',
  focus: 'Focus ring',
} as const
export type Token = keyof typeof fields
type Colors = Record<Token, string>
export type Draft = Partial<Colors>
export const tokens = Object.keys(fields) as Token[]
export const modes = ['suria', 'purnama'] as const
export const valid = (value: unknown): value is string =>
  typeof value === 'string' && /^#[a-f0-9]{6}$/i.test(value)

export function projectFor(theme: ThemeName, suria?: Draft, purnama?: Draft) {
  const colors = (mode: Mode, draft?: Draft) =>
    Object.fromEntries(
      tokens.map((key) => [key, draft?.[key] ?? palettes[theme][mode][key]]),
    ) as Colors
  return { version: 1, theme, suria: colors('suria', suria), purnama: colors('purnama', purnama) }
}

function exactKeys(value: unknown, keys: readonly string[]): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.keys(value).length === keys.length &&
    keys.every((key) => Object.hasOwn(value, key))
  )
}

function validColors(value: unknown): value is Colors {
  return exactKeys(value, tokens) && tokens.every((key) => valid(value[key]))
}

// Validate the entire file before either draft changes. Never take selectors or CSS from it.
export function parseProject(text: string, theme: ThemeName) {
  const data: unknown = JSON.parse(text)
  if (
    !exactKeys(data, ['version', 'theme', ...modes]) ||
    data.version !== 1 ||
    !validColors(data.suria) ||
    !validColors(data.purnama)
  )
    throw new Error('Invalid theme project')
  if (data.theme !== theme) throw new Error('Different theme')
  return projectFor(theme, data.suria, data.purnama)
}

export function cssRule(project: ReturnType<typeof projectFor>, mode: Mode) {
  return [
    '.studio[data-kc-theme="' + project.theme + '"][data-kc-mode="' + mode + '"] {',
    ...tokens.map((key) => '  --kc-' + key + ': ' + project[mode][key].toLowerCase() + ';'),
    '}',
  ].join('\n')
}
