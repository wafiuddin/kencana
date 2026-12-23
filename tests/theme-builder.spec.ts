import { flushPromises, mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'
import ThemeBuilder from '../stories/ui/ThemeBuilder.vue'
import { parseProject, projectFor } from '../stories/ui/themeProject'
import { contrast } from '../utils/contrast'

it('uses precise color ratios and rejects unsupported colors', () => {
  expect(contrast('#000000', '#ffffff')).toBe(21)
  expect(contrast('#777777', '#ffffff')).toBeCloseTo(4.478, 3)
  expect(() => contrast('invalid', '#ffffff')).toThrow()
})

it('keeps drafts separate by theme and mode and exports only valid hex values', async () => {
  const panel = mount(ThemeBuilder, { props: { theme: 'zamrud', mode: 'suria' } })
  const brand = panel.get('input[type=text]')
  expect(panel.get('[role=status]').text()).toContain('37 contrast pairs pass')
  await brand.setValue('#fff')
  expect(panel.find('[download]').exists()).toBe(false)
  expect(brand.attributes('aria-invalid')).toBe('true')
  await brand.setValue('#ffffff')
  expect(panel.get('[role=status]').text()).toContain('brand on paper')
  await panel.setProps({ mode: 'purnama' })
  expect(panel.get('pre code').text()).not.toContain('--kc-brand: #ffffff;')
  await panel.setProps({ mode: 'suria', theme: 'nila' })
  expect(panel.get('[download]').attributes('download')).toBe('kencana-nila-suria.css')
  await panel.setProps({ theme: 'zamrud' })
  expect(panel.get('pre code').text()).toContain('--kc-brand: #ffffff;')
  await panel.get('.actions button').trigger('click')
  expect(panel.get('[role=status]').text()).toContain('37 contrast pairs pass')
})

it('exports both complete palettes and blocks a project with an invalid inactive mode', async () => {
  const panel = mount(ThemeBuilder, { props: { theme: 'nila', mode: 'suria' } })
  const brand = panel.get('input[type=text]')
  await brand.setValue('#12')
  const [day, night] = panel.findAll('[role=group] button')
  await night.trigger('click')
  expect(panel.find('[download="kencana-nila-purnama.css"]').exists()).toBe(true)
  expect(panel.find('.project [download]').exists()).toBe(false)
  expect(panel.text()).toContain('Correct the hex colors in Suria')
  await brand.setValue('#BCADEF')
  await day.trigger('click')
  await brand.setValue('#123456')
  const read = (extension: string) =>
    decodeURIComponent(
      panel
        .get<HTMLAnchorElement>('[download="kencana-nila.' + extension + '"]')
        .element.href.split(',')[1],
    )
  const project = parseProject(read('json'), 'nila')
  expect(project).toEqual(projectFor('nila', { brand: '#123456' }, { brand: '#BCADEF' }))
  expect(read('css')).toContain('--kc-brand: #bcadef;')
  expect(read('css')).toContain('--kc-brand: #123456;')
  expect(panel.get('pre code').text()).not.toContain('purnama')
})

it('rejects unexpected keys, unsupported versions, incomplete palettes and unsafe values', () => {
  const data = projectFor('zamrud')
  for (const content of [
    'not JSON',
    'null',
    '[]',
    JSON.stringify({ ...data, version: 2 }),
    JSON.stringify({ ...data, theme: 'nila' }),
    JSON.stringify({ ...data, purnama: undefined }),
    JSON.stringify({ ...data, suria: { ...data.suria, focus: undefined } }),
    JSON.stringify({ ...data, purnama: { ...data.purnama, brand: '#123456; color:red' } }),
    JSON.stringify({ ...data, purnama: { ...data.purnama, ink: ['#123456'] } }),
    JSON.stringify({ ...data, suria: { ...data.suria, ['__proto__']: '#123456' } }),
    JSON.stringify({ ...data, selector: 'body' }),
  ])
    expect(() => parseProject(content, 'zamrud')).toThrow()
})

it('ignores failed, oversized and stale imports without replacing other themes or later edits', async () => {
  const panel = mount(ThemeBuilder, { props: { theme: 'nila', mode: 'suria' } })
  const brand = panel.get<HTMLInputElement>('input[type=text]')
  const file = panel.get('input[type=file]')
  async function choose(text: () => Promise<string>, size = 600) {
    Object.defineProperty(file.element, 'files', { configurable: true, value: [{ size, text }] })
    await file.trigger('change')
    await flushPromises()
  }
  await brand.setValue('#123456')
  const read = vi.fn(async () => JSON.stringify(projectFor('nila', { brand: '#331133' })))
  await choose(read, 16385)
  expect(read).not.toHaveBeenCalled()
  expect(panel.text()).toContain('16 KiB')
  await choose(async () => {
    throw new Error('Read failed')
  })
  expect(panel.text()).toContain('drafts are unchanged')
  expect(brand.element.value).toBe('#123456')
  let complete!: (text: string) => void
  await choose(
    () =>
      new Promise((resolve) => {
        complete = resolve
      }),
  )
  await brand.setValue('#446699')
  complete(await read())
  await flushPromises()
  expect(brand.element.value).toBe('#446699')
  await choose(
    () =>
      new Promise((resolve) => {
        complete = resolve
      }),
  )
  await panel.setProps({ theme: 'zamrud' })
  await brand.setValue('#112211')
  complete(await read())
  await flushPromises()
  expect(brand.element.value).toBe('#112211')
  await panel.setProps({ theme: 'nila' })
  expect(brand.element.value).toBe('#446699')
  await choose(read)
  expect(brand.element.value).toBe('#331133')
  await panel.setProps({ theme: 'zamrud' })
  expect(brand.element.value).toBe('#112211')
})
