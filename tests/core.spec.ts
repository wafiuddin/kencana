import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import {
  KcAlert,
  KcAvatar,
  KcBadge,
  KcButton,
  KcCard,
  KcDivider,
  KcIcon,
  KcIconButton,
  KcProgress,
  KcSpinner,
  KcTheme,
} from '../components'
import {
  collectionNames,
  collections,
  palettes,
  themeCollections,
  themeNames,
  type Mode,
} from '../composables/generated/tokens'
import { useTheme } from '../composables/useTheme'

describe('Actions', () => {
  it('defaults to a non-submitting button and forwards the native click once', async () => {
    const button = mount(KcButton, { slots: { default: 'Save draft' } })
    expect(button.text()).toBe('Save draft')
    expect(button.attributes('type')).toBe('button')
    const element = button.get('button').element
    element.click()
    expect(button.emitted('click')).toEqual([[expect.any(MouseEvent)]])
    await button.setProps({ type: 'submit', disabled: true })
    expect(element.type).toBe('submit')
    expect(element.disabled).toBe(true)
    element.click()
    expect(button.emitted('click')).toHaveLength(1)
  })

  it('keeps the action label and prevents duplicate submissions while loading', async () => {
    const button = mount(KcButton, {
      props: { icon: 'mail', trailingIcon: 'arrow-right' },
      slots: { default: 'Send' },
    })
    const element = button.get('button').element
    expect(button.findAllComponents(KcIcon)).toHaveLength(2)
    await button.setProps({ loading: true })
    expect(button.attributes('aria-busy')).toBe('true')
    expect(button.text()).toBe('Send')
    expect(element.disabled).toBe(true)
    expect(button.findAll('svg')).toHaveLength(1)
    expect(button.getComponent(KcSpinner).attributes('aria-hidden')).toBe('true')
    element.click()
    expect(button.emitted('click')).toBeUndefined()
    await button.setProps({ loading: false })
    expect(button.attributes('aria-busy')).toBeUndefined()
    expect(element.disabled).toBe(false)
    expect(button.findAll('svg')).toHaveLength(2)
  })

  it('uses the icon button label for its accessible name and title', async () => {
    const button = mount(KcIconButton, { props: { icon: 'search', label: 'Find a motif' } })
    expect(button.attributes()).toMatchObject({
      'aria-label': 'Find a motif',
      title: 'Find a motif',
    })
    expect(button.get('svg').attributes('aria-hidden')).toBe('true')
    await button.trigger('click')
    expect(button.emitted('click')).toHaveLength(1)
    await button.setProps({ disabled: true })
    button.get('button').element.click()
    expect(button.emitted('click')).toHaveLength(1)
  })
})

it('uses a single separator unless the divider is decorative', async () => {
  const line = mount(KcDivider)
  expect(line.attributes('role')).toBe('separator')
  expect(line.find('svg').exists()).toBe(false)
  await line.setProps({ motif: 'anyaman', decorative: true })
  expect(line.attributes('role')).toBeUndefined()
  expect(line.attributes('aria-hidden')).toBe('true')
  expect(line.get('svg').attributes('aria-hidden')).toBe('true')
})

describe('Feedback', () => {
  it('makes alerts polite by default, reserving the alert role for urgent messages', async () => {
    const alert = mount(KcAlert, {
      props: { tone: 'danger', title: 'Upload interrupted' },
      slots: { default: 'Reconnect to resume.' },
    })
    expect(alert.attributes('role')).toBe('status')
    expect(alert.get('strong').text()).toBe('Upload interrupted')
    expect(alert.text()).toContain('Reconnect to resume.')
    expect(alert.find('button').exists()).toBe(false)
    await alert.setProps({
      urgent: true,
      dismissible: true,
      dismissLabel: 'Dismiss upload warning',
    })
    expect(alert.attributes('role')).toBe('alert')
    const close = alert.get('button')
    expect(close.attributes('aria-label')).toBe('Dismiss upload warning')
    await close.trigger('click')
    expect(alert.emitted('dismiss')).toEqual([[]])
  })

  it('keeps dots decorative and preserves the text of a status badge', async () => {
    const badge = mount(KcBadge, {
      props: { tone: 'good', dot: true },
      slots: { default: 'Open' },
    })
    expect(badge.text()).toBe('Open')
    expect(badge.classes()).toContain('kc-tone--good')
    expect(badge.get('.kc-badge__dot').attributes('aria-hidden')).toBe('true')
    await badge.setProps({ dot: false })
    expect(badge.find('.kc-badge__dot').exists()).toBe(false)
  })

  it('exposes a spinner as a status only when a label is provided', async () => {
    const spinner = mount(KcSpinner)
    expect(spinner.attributes('aria-hidden')).toBe('true')
    expect(spinner.attributes('role')).toBeUndefined()
    await spinner.setProps({ label: 'Loading patterns', size: 32 })
    expect(spinner.attributes()).toMatchObject({
      role: 'status',
      'aria-label': 'Loading patterns',
      width: '32',
      height: '32',
    })
    expect(spinner.attributes('aria-hidden')).toBeUndefined()
  })

  it('rounds the visible percentage without losing progress precision', async () => {
    const progress = mount(KcProgress, { props: { label: 'Print run', value: 26.8 } })
    expect(progress.text()).toContain('27%')
    const bar = progress.get('[role="progressbar"]')
    expect(bar.attributes()).toMatchObject({
      'aria-label': 'Print run',
      'aria-valuemin': '0',
      'aria-valuemax': '100',
      'aria-valuenow': '26.8',
    })
    expect(bar.get('div').element.style.width).toBe('26.8%')
    await progress.setProps({ hideValue: true })
    expect(progress.text()).toBe('Print run')
    expect(bar.attributes('aria-valuenow')).toBe('26.8')
  })

  it.each([
    [-4, 0],
    [150, 100],
    [NaN, 0],
    [Infinity, 0],
  ])('bounds progress %s to %s in both the bar and the accessible value', (value, expected) => {
    const progress = mount(KcProgress, { props: { label: 'Print run', value } })
    const bar = progress.get('[role="progressbar"]')
    expect(bar.attributes('aria-valuenow')).toBe(String(expected))
    expect(bar.get('div').element.style.width).toBe(`${expected}%`)
  })
})

describe('Content', () => {
  it('renders optional card regions only when their slots are provided', () => {
    const plain = mount(KcCard, { slots: { default: 'A note' } })
    expect(plain.get('.kc-card__body').text()).toBe('A note')
    expect(plain.find('.kc-card__media, .kc-card__header, .kc-card__footer').exists()).toBe(false)
    const full = mount(KcCard, {
      props: { raised: true },
      slots: { media: 'Preview', header: 'Title', default: 'Details', footer: 'Actions' },
    })
    expect(full.classes()).toContain('kc-card--raised')
    expect(full.get('.kc-card__media').text()).toBe('Preview')
    expect(full.get('.kc-card__header').text()).toBe('Title')
    expect(full.get('.kc-card__footer').text()).toBe('Actions')
    expect(full.text()).toBe('PreviewTitleDetailsActions')
  })

  it('retains the full avatar name on load failure and retries a new image URL', async () => {
    const avatar = mount(KcAvatar, {
      props: { name: 'Nur Aina Hassan', src: '/first.webp' },
    })
    expect(avatar.attributes()).toMatchObject({ role: 'img', 'aria-label': 'Nur Aina Hassan' })
    expect(avatar.get('img').attributes('alt')).toBe('')
    await avatar.get('img').trigger('error')
    expect(avatar.find('img').exists()).toBe(false)
    expect(avatar.text()).toBe('NH')
    expect(avatar.attributes('aria-label')).toBe('Nur Aina Hassan')
    await avatar.setProps({ src: '/next.webp' })
    expect(avatar.get('img').attributes('src')).toBe('/next.webp')
  })

  it('uses full Unicode code points and hides decorative avatars from screen readers', () => {
    const avatar = mount(KcAvatar, { props: { name: '  🌺   Dahlia ', decorative: true } })
    expect(avatar.text()).toBe('🌺D')
    expect(avatar.attributes('aria-hidden')).toBe('true')
    expect(avatar.attributes('aria-label')).toBeUndefined()
    expect(avatar.attributes('role')).toBeUndefined()
  })
})

describe('Theme boundaries', () => {
  it('switches palettes without changing mode and toggles only the mode', () => {
    const { theme, mode, tokens, toggle } = useTheme('samudera', 'purnama')
    expect(tokens.value).toBe(palettes.samudera.purnama)
    theme.value = 'nila'
    expect(mode.value).toBe('purnama')
    expect(tokens.value).toBe(palettes.nila.purnama)
    toggle()
    expect(theme.value).toBe('nila')
    expect(tokens.value).toBe(palettes.nila.suria)
    expect(useTheme('padi').mode.value).toBe('suria')
  })

  it('inherits each unspecified choice from its nearest KcTheme', async () => {
    const scope = mount(KcTheme, {
      props: { theme: 'tanah', mode: 'purnama' },
      slots: {
        default: () => [
          h(KcTheme, { theme: 'bakau' }),
          h(KcTheme, null, () => h(KcTheme, { mode: 'suria' })),
        ],
      },
    })
    const bakau = scope.get('[data-kc-theme="bakau"]')
    const light = scope.get('[data-kc-mode="suria"]')
    expect(bakau.attributes('data-kc-mode')).toBe('purnama')
    expect(light.attributes('data-kc-theme')).toBe('tanah')
    await scope.setProps({ theme: 'timah', mode: 'suria' })
    expect(bakau.attributes('data-kc-mode')).toBe('suria')
    expect(light.attributes('data-kc-theme')).toBe('timah')
  })

  it('defaults to Zamrud in Suria with separate, writable theme and mode refs', () => {
    const { theme, mode, tokens } = useTheme()
    expect(theme.value).toBe('zamrud')
    expect(mode.value).toBe('suria')
    theme.value = 'tekat'
    expect(tokens.value).toBe(palettes.tekat.suria)
    mode.value = 'purnama'
    expect(tokens.value).toBe(palettes.tekat.purnama)
  })

  it('resolves a named palette inside a dark wrapper during SSR', async () => {
    const html = await renderToString(
      h(KcTheme, { mode: 'purnama' }, () => h(KcTheme, { theme: 'orkid' })),
    )
    expect(html).toContain('data-kc-theme="zamrud" data-kc-mode="purnama"')
    expect(html).toContain('data-kc-theme="orkid" data-kc-mode="purnama"')
  })

  it('inherits the surrounding theme when no explicit theme is provided', async () => {
    const scope = mount(KcTheme, { slots: { default: 'Gallery' } })
    expect(scope.text()).toBe('Gallery')
    expect(scope.attributes('data-kc-theme')).toBeUndefined()
    expect(scope.attributes('data-kc-mode')).toBeUndefined()
    await scope.setProps({ theme: 'nila' })
    expect(scope.attributes('data-kc-theme')).toBe('nila')
    expect(scope.attributes('data-kc-mode')).toBe('suria')
    await scope.setProps({ theme: undefined })
    expect(scope.attributes('data-kc-theme')).toBeUndefined()
    expect(scope.attributes('data-kc-mode')).toBeUndefined()
  })

  it('keeps theme state local to each caller without mutating the document or storage', () => {
    const original = document.documentElement.getAttribute('data-kc-theme')
    const save = vi.spyOn(Storage.prototype, 'setItem')
    const first = useTheme()
    const second = useTheme('pua', 'purnama')
    expect(first.tokens.value).toBe(palettes.zamrud.suria)
    expect(second.tokens.value).toBe(palettes.pua.purnama)
    first.toggle()
    expect(second.mode.value).toBe('purnama')
    second.toggle()
    expect(first.tokens.value).toBe(palettes.zamrud.purnama)
    expect(second.tokens.value).toBe(palettes.pua.suria)
    expect(document.documentElement.getAttribute('data-kc-theme')).toBe(original)
    expect(save).not.toHaveBeenCalled()
  })

  it('renders different theme contexts on the server without browser globals or shared state', async () => {
    const page = (initialMode: Mode) =>
      defineComponent({
        setup() {
          const { theme, mode, tokens } = useTheme('zamrud', initialMode)
          return () =>
            h(KcTheme, { theme: theme.value, mode: mode.value }, () =>
              h(KcButton, null, () => tokens.value.ink),
            )
        },
      })
    vi.stubGlobal('document', undefined)
    vi.stubGlobal('window', undefined)
    try {
      const [light, dark] = await Promise.all([
        renderToString(h(page('suria'))),
        renderToString(h(page('purnama'))),
      ])
      expect(light).toContain('data-kc-mode="suria"')
      expect(light).toContain(palettes.zamrud.suria.ink)
      expect(dark).toContain('data-kc-mode="purnama"')
      expect(dark).toContain(palettes.zamrud.purnama.ink)
    } finally {
      vi.unstubAllGlobals()
    }
  })
})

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
const textPairs = [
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
const controlPairs = [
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

describe('Color tokens', () => {
  it('groups each theme once and provides a matching reverse lookup', () => {
    expect(collectionNames).toEqual([
      'warisan',
      'nusantara',
      'alam',
      'pesisir',
      'rimba',
      'pusaka',
    ])
    expect(Object.keys(collections)).toEqual(collectionNames)
    expect(Object.values(collections).flat().sort()).toEqual([...themeNames].sort())
    for (const collection of collectionNames) {
      expect(collections[collection].length).toBeGreaterThan(0)
      for (const name of collections[collection]) {
        expect(themeCollections[name]).toBe(collection)
      }
    }
    expect(themeNames[0]).toBe('zamrud')
    expect(themeCollections.zamrud).toBe('warisan')
    expect(themeCollections.nila).toBe(themeCollections.pua)
    expect(themeCollections.delima).toBe('alam')
    expect(themeCollections.tanah).toBe(themeCollections.sayong)
  })

  it('provides both modes and a distinct brand color for every theme and mode', () => {
    expect(themeCollections.ketupat).toBe('pusaka')
    expect(themeNames).toHaveLength(27)
    expect(themeNames).toEqual(Object.keys(palettes))
    const brands = new Set<string>()
    const roles = Object.keys(palettes.zamrud.suria).sort()
    for (const name of themeNames) {
      expect(Object.getOwnPropertyNames(palettes[name]).sort()).toEqual(['purnama', 'suria'])
      for (const palette of Object.values(palettes[name])) {
        expect(Object.keys(palette).sort()).toEqual(roles)
        brands.add(palette.brand)
      }
    }
    expect(brands.size).toBe(themeNames.length * 2)
  })

  for (const name of themeNames) {
    it.each(['suria', 'purnama'] as const)(`maintains contrast in ${name} · %s`, (mode) => {
      const palette = palettes[name][mode]
      for (const [pairs, minimum] of [
        [textPairs, 4.5],
        [controlPairs, 3],
      ] as const) {
        for (const [foreground, background] of pairs) {
          const a = luminance(palette[foreground])
          const b = luminance(palette[background])
          const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
          expect
            .soft(ratio, `${name} · ${mode} · ${foreground} on ${background}`)
            .toBeGreaterThanOrEqual(minimum)
        }
      }
    })
  }
})
