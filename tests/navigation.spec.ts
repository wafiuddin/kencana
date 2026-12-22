import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import KcTabs from '../components/KcTabs.vue'
import KcAccordion from '../components/KcAccordion.vue'
import KcDialog from '../components/KcDialog.vue'
import KcPagination from '../components/widget/KcPagination.vue'

const items = [
  { value: 'route', label: 'Route' },
  { value: 'weather', label: 'Weather', disabled: true },
  { value: 'notes', label: 'Notes' },
]

describe('KcTabs', () => {
  it('links the selected tab with its named panel and follows the model', async () => {
    const wrapper = mount(KcTabs, {
      props: { items, label: 'Flight log', modelValue: 'weather' },
      slots: { route: 'Teluk Bahang', notes: 'Bring a reel.' },
    })
    const selected = () => wrapper.get('[aria-selected="true"]')
    const visible = () => wrapper.get('[role="tabpanel"]:not([hidden])')
    expect(wrapper.get('[role="tablist"]').attributes('aria-label')).toBe('Flight log')
    expect(selected().attributes('aria-controls')).toBe(visible().attributes('id'))
    expect(visible().attributes('aria-labelledby')).toBe(selected().attributes('id'))
    expect(visible().text()).toBe('Teluk Bahang')
    expect(wrapper.findAll('[role="tab"][tabindex="0"]')).toHaveLength(1)
    await wrapper.setProps({ modelValue: 'notes' })
    expect(selected().text()).toBe('Notes')
    expect(visible().text()).toBe('Bring a reel.')
    await wrapper.setProps({ items: [] })
    expect(wrapper.find('[role="tabpanel"]').exists()).toBe(false)
  })

  it('moves focus and selection together, skips unavailable views and wraps', async () => {
    const wrapper = mount(KcTabs, { attachTo: document.body, props: { items, label: 'Log' } })
    try {
      const [first, disabled, last] = wrapper.findAll('button')
      expect(disabled.element.disabled).toBe(true)
      await first.trigger('keydown', { key: 'ArrowRight' })
      expect(document.activeElement).toBe(last.element)
      await last.trigger('keydown', { key: 'ArrowRight' })
      expect(document.activeElement).toBe(first.element)
      await first.trigger('keydown', { key: 'End' })
      await last.trigger('keydown', { key: 'Home' })
      await first.trigger('keydown', { key: 'ArrowLeft' })
      expect(wrapper.emitted('update:modelValue')).toEqual([
        ['notes'],
        ['route'],
        ['notes'],
        ['route'],
        ['notes'],
      ])
    } finally {
      wrapper.unmount()
    }
  })
})

describe('KcAccordion', () => {
  it('allows a single open region and restores the collapsed state', async () => {
    const wrapper = mount(KcAccordion, {
      props: { items, headingLevel: 4 },
      slots: { route: 'Teluk Bahang', notes: 'Bring a reel.' },
    })
    const [first, disabled, last] = wrapper.findAll('h4 button')
    expect(disabled.element).toHaveProperty('disabled', true)
    await first.trigger('click')
    const visible = () => wrapper.findAll('[role="region"]:not([hidden])')
    expect(first.attributes('aria-expanded')).toBe('true')
    expect(visible()[0].attributes('id')).toBe(first.attributes('aria-controls'))
    await last.trigger('click')
    expect(visible()).toHaveLength(1)
    expect(visible()[0].text()).toBe('Bring a reel.')
    await last.trigger('click')
    expect(visible()).toHaveLength(0)
    expect(wrapper.emitted('update:modelValue')).toEqual([['route'], ['notes'], ['']])
  })
})

describe('KcDialog', () => {
  it('opens and closes its native modal in response to the model', async () => {
    const wrapper = mount(KcDialog, {
      props: { title: 'Meeting point', modelValue: false },
      slots: { default: 'Teluk Bahang' },
    })
    const dialog = wrapper.get('dialog').element
    // jsdom exposes the open state but does not implement the native modal methods.
    dialog.showModal = vi.fn(() => {
      dialog.open = true
    })
    dialog.close = vi.fn(() => {
      dialog.open = false
    })
    await wrapper.setProps({ modelValue: true })
    expect(dialog.showModal).toHaveBeenCalledOnce()
    expect(dialog.getAttribute('aria-labelledby')).toBe(wrapper.get('h2').attributes('id'))
    await wrapper.get('[aria-label="Close dialog"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    await wrapper.setProps({ modelValue: false })
    expect(dialog.close).toHaveBeenCalledOnce()
    await wrapper.setProps({ modelValue: true })
    await wrapper.trigger('close')
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    dialog.open = false
    await wrapper.trigger('close')
    expect(wrapper.emitted('update:modelValue')).toEqual([[false], [false]])
  })

  it('can render on the server before a native dialog is available', async () => {
    const html = await renderToString(h(KcDialog, { title: 'Meeting point', modelValue: true }))
    expect(html).toContain('<dialog')
    expect(html).toContain('Meeting point')
  })
})

describe('KcPagination', () => {
  it('provides one-based navigation with a bounded number of buttons', async () => {
    const wrapper = mount(KcPagination, { props: { pages: 10000 } })
    expect(wrapper.findAll('button')).toHaveLength(6)
    expect(wrapper.get('[aria-label="Previous page"]').element).toHaveProperty('disabled', true)
    await wrapper.get('[aria-label="Next page"]').trigger('click')
    expect(wrapper.get('[aria-current="page"]').text()).toBe('2')
    await wrapper.get('[aria-label="Page 10000"]').trigger('click')
    expect(wrapper.get('[aria-label="Next page"]').element).toHaveProperty('disabled', true)
    await wrapper.get('[aria-label="Previous page"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[2], [10000], [9999]])
  })

  it('renders a valid page after the result set shrinks and supports a disabled state', async () => {
    const wrapper = mount(KcPagination, { props: { pages: 42, modelValue: 17 } })
    expect(wrapper.get('[aria-current="page"]').text()).toBe('17')
    await wrapper.setProps({ pages: 3, disabled: true })
    expect(wrapper.get('[aria-current="page"]').text()).toBe('3')
    expect(wrapper.findAll('button:enabled')).toHaveLength(0)
  })
})
