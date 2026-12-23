import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import ThemeBuilder from '../stories/ui/ThemeBuilder.vue'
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
