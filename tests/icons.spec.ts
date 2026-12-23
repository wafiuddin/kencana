import { mount, flushPromises } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import KcIcon, { type GalleryIconName } from '../components/KcIcon.vue'
import IconGallery from '../stories/ui/IconGallery.vue'
import { extraIcons, extraMotifs } from '../utils/extra-icons'
import { icons } from '../utils/icons'

const catalog = { ...icons, ...extraIcons }

describe('KcIcon', () => {
  it('inherits text color and hides decorative icons from assistive technology', () => {
    const icon = mount(KcIcon, { props: { name: 'kite' } })
    expect(icon.attributes()).toMatchObject({
      width: '24',
      height: '24',
      viewBox: '0 0 24 24',
      'aria-hidden': 'true',
      focusable: 'false',
      stroke: 'currentColor',
    })
    expect(icon.attributes('aria-label')).toBeUndefined()
    expect(icon.attributes('role')).toBeUndefined()
  })

  it('exposes standalone icons as named images and handles label changes', async () => {
    const icon = mount(KcIcon, { props: { name: 'lock', size: 16, label: ' Private ' } })
    expect(icon.attributes()).toMatchObject({
      role: 'img',
      'aria-label': 'Private',
      width: '16',
      height: '16',
    })
    expect(icon.attributes('aria-hidden')).toBeUndefined()
    await icon.setProps({ label: '   ' })
    expect(icon.attributes('aria-hidden')).toBe('true')
    expect(icon.attributes('role')).toBeUndefined()
    expect(icon.attributes('aria-label')).toBeUndefined()
  })

  it('renders each distinct glyph via its bound path', async () => {
    const icon = mount(KcIcon, { props: { name: 'wind' } })
    const names = Object.keys(catalog) as GalleryIconName[]
    expect(names).toHaveLength(Object.keys(icons).length + Object.keys(extraIcons).length)
    expect(new Set(Object.values(catalog)).size).toBe(names.length)
    for (const name of names) {
      await icon.setProps({ name })
      expect(icon.get('path').attributes('d')).toBe(catalog[name])
    }
  })
})

describe('Icon gallery', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('opens with the Malaysian motifs and includes the full catalog once', () => {
    const gallery = mount(IconGallery)
    const names = gallery.findAll('.kc-gallery__grid button').map((button) => button.text())
    expect(names.slice(0, 9 + extraMotifs.length)).toEqual([
      'wau',
      'bunga',
      'songket',
      'ketupat',
      'gasing',
      'perahu',
      'padi',
      'pelita',
      'anyaman',
      ...extraMotifs,
    ])
    expect(names.sort()).toEqual(Object.keys(catalog).sort())
    expect(gallery.get<HTMLInputElement>('input[readonly]').element.value).toBe(
      '<kc-icon name="wau"></kc-icon>',
    )
  })

  it('combines the motif filter with the current search across both icon sets', async () => {
    const gallery = mount(IconGallery)
    const filter = gallery.get('input[type="checkbox"]')
    const search = gallery.get('input[type="search"]')
    const results = () =>
      gallery.findAll('.kc-gallery__grid button').map((button) => button.text())
    await filter.setValue(true)
    expect(results()).toHaveLength(9 + extraMotifs.length)
    await search.setValue(' Bunga ')
    expect(results()).toEqual(['bunga', 'bunga-raya'])
    await search.setValue('chat')
    expect(results()).toEqual([])
    expect(gallery.text()).toContain('No motifs match')
    await filter.setValue(false)
    expect(results()).toEqual(['chat', 'chat-dots'])
  })

  it('shows the required setup separately from the copied HTML for each icon set', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const gallery = mount(IconGallery)
    await gallery.get('input[type="search"]').setValue('Arrow Up')
    expect(gallery.findAll('.kc-gallery__grid button')).toHaveLength(3)
    await gallery.get('button[aria-label="Copy arrow-up icon markup"]').trigger('click')
    await flushPromises()
    expect(writeText).toHaveBeenCalledWith('<kc-icon name="arrow-up"></kc-icon>')
    expect(gallery.text()).toContain('Copied arrow-up')
    const description = gallery.get('input[readonly]').attributes('aria-describedby')
    const setup = gallery.get(`[id="${description}"]`)
    expect(setup.text()).toContain("import { defineExtraIcons } from '@kaikid/kencana/plus'")
    expect(setup.text()).toContain('Call defineExtraIcons() before defineKencana().')
    await gallery.get('button[aria-label="Copy arrow-up-right icon markup"]').trigger('click')
    await flushPromises()
    expect(writeText).toHaveBeenLastCalledWith('<kc-icon name="arrow-up-right"></kc-icon>')
    expect(gallery.text()).toContain('Copied arrow-up-right')
    expect(setup.text()).not.toContain('defineExtraIcons')
    expect(setup.text()).toContain("import { defineKencana } from '@kaikid/kencana'")
  })

  it('ignores a clipboard failure for a previously selected icon', async () => {
    let fail!: () => void
    const first = new Promise<void>((_, reject) => {
      fail = reject
    })
    const writeText = vi.fn().mockReturnValueOnce(first).mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const gallery = mount(IconGallery)
    await gallery.get('button[aria-label="Copy wau icon markup"]').trigger('click')
    await gallery.get('button[aria-label="Copy wind icon markup"]').trigger('click')
    fail()
    await flushPromises()
    expect(gallery.get<HTMLInputElement>('input[readonly]').element.value).toBe(
      '<kc-icon name="wind"></kc-icon>',
    )
    expect(gallery.text()).toContain('Copied wind')
    expect(writeText).toHaveBeenLastCalledWith('<kc-icon name="wind"></kc-icon>')
  })

  it('leaves selectable markup when clipboard access is unavailable', async () => {
    vi.stubGlobal('navigator', {})
    const gallery = mount(IconGallery)
    await gallery.get('button[aria-label="Copy wind icon markup"]').trigger('click')
    await flushPromises()
    const input = gallery.get<HTMLInputElement>('input[readonly]').element
    expect(input.value).toBe('<kc-icon name="wind"></kc-icon>')
    expect(input.selectionEnd).toBe(input.value.length)
    expect(gallery.text()).toContain('Select and copy')
  })
})
