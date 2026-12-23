import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import KcCheckbox from '../components/KcCheckbox.vue'
import KcRadioGroup from '../components/KcRadioGroup.vue'
import KcSelect from '../components/KcSelect.vue'
import KcSwitch from '../components/KcSwitch.vue'
import KcTextarea from '../components/KcTextarea.vue'
import KcTextField from '../components/KcTextField.vue'

const options = [
  { label: 'East', value: 'east' },
  { label: 'West', value: 'west' },
  { label: 'South', value: 'south', disabled: true },
]

describe('KcTextField', () => {
  it('keeps the hint separate from polite validation and clears the error relation on correction', async () => {
    const field = mount(KcTextField, {
      props: { id: 'name', label: 'Name', hint: 'For your badge.' },
      attrs: { 'aria-describedby': 'instructions', 'error-live': 'polite' },
    })
    const input = field.get('input')
    const live = field.get('#name-error').element
    expect(live.textContent).toBe('')
    await field.setProps({ error: 'Enter your name.' })
    expect(field.get('#name-error').element).toBe(live)
    expect(input.attributes('aria-describedby')).toBe('instructions name-hint')
    expect(input.attributes('aria-errormessage')).toBe('name-error')
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.attributes('error-live')).toBeUndefined()
    expect(field.get('#name-error').attributes('aria-live')).toBe('polite')
    expect(field.find('[role=alert]').exists()).toBe(false)
    await field.setProps({ error: '' })
    expect(input.attributes('aria-errormessage')).toBeUndefined()
    expect(input.attributes('aria-invalid')).toBeUndefined()
    expect(input.attributes('aria-describedby')).toBe('instructions name-hint')
  })

  it('connects the label, hint and validation message while preserving caller descriptions', async () => {
    const field = mount(KcTextField, {
      props: { id: 'flight', label: 'Flight', required: true, hint: 'Choose a code.' },
      attrs: { 'aria-describedby': 'context' },
    })
    const input = field.get('input')
    expect(field.get('label').attributes('for')).toBe(input.attributes('id'))
    expect(input.element.required).toBe(true)
    expect(input.attributes('aria-describedby')).toBe('context flight-hint')
    await field.setProps({ error: 'Already used.' })
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.attributes('aria-describedby')).toBe('context flight-hint flight-error')
    expect(field.get('[role=alert]').attributes('id')).toBe('flight-error')
    await field.setProps({ error: '', hint: '' })
    expect(input.attributes('aria-invalid')).toBeUndefined()
    expect(input.attributes('aria-describedby')).toBe('context')
    expect(field.find('[role=alert]').exists()).toBe(false)
  })

  it('forwards input attributes and native events and emits a string', async () => {
    const onBlur = vi.fn()
    const field = mount(KcTextField, {
      props: { label: 'Email', type: 'email', name: 'email', icon: 'mail' },
      attrs: { autocomplete: 'email', onBlur },
    })
    const input = field.get('input')
    expect(input.attributes()).toMatchObject({
      autocomplete: 'email',
      name: 'email',
      type: 'email',
    })
    expect(field.get('svg').attributes('aria-hidden')).toBe('true')
    await input.setValue('sky@example.org')
    await input.trigger('blur')
    expect(field.emitted('update:modelValue')).toEqual([['sky@example.org']])
    expect(onBlur).toHaveBeenCalledOnce()
  })
})

describe('KcTextarea', () => {
  it('keeps line breaks and responds to programmatic changes', async () => {
    const field = mount(KcTextarea, { props: { label: 'Notes', modelValue: 'Ready', rows: 3 } })
    const area = field.get('textarea')
    expect(area.element.rows).toBe(3)
    expect(area.element.value).toBe('Ready')
    await area.setValue('East\nWest')
    expect(field.emitted('update:modelValue')).toEqual([['East\nWest']])
    await field.setProps({ modelValue: '', disabled: true })
    expect(area.element.value).toBe('')
    expect(area.element.disabled).toBe(true)
  })
})

describe('KcSelect', () => {
  it.each([undefined, 'Pick one'])(
    'submits the server-rendered selection with placeholder %s',
    async (placeholder) => {
      const field = h(KcSelect, {
        label: 'Direction',
        name: 'direction',
        options,
        required: true,
        modelValue: 'west',
        placeholder,
      })
      const html = await renderToString(h('form', [field]))
      const form = new DOMParser().parseFromString(html, 'text/html').forms[0]
      expect(form.querySelector('select')?.value).toBe('west')
      expect(new FormData(form).get('direction')).toBe('west')
    },
  )

  it.each([undefined, 'Pick one'])(
    'keeps an empty required field invalid before hydration with placeholder %s',
    async (placeholder) => {
      const html = await renderToString(
        h(KcSelect, { label: 'Direction', options, required: true, placeholder }),
      )
      const select = new DOMParser().parseFromString(html, 'text/html').querySelector('select')!
      expect(select.value).toBe('')
      expect(select.validity.valueMissing).toBe(true)
      expect(select.selectedOptions[0].disabled).toBe(true)
      expect(select.selectedOptions[0].hidden).toBe(!placeholder)
    },
  )

  it('follows model and option updates without emitting a change', async () => {
    const field = mount(KcSelect, { props: { label: 'Direction', options, modelValue: 'west' } })
    const select = field.get('select').element
    expect(select.value).toBe('west')
    await field.setProps({ modelValue: 'east' })
    expect(select.value).toBe('east')
    await field.setProps({ options: options.slice(1) })
    expect(select.value).toBe('')
    await field.setProps({ options })
    expect(select.value).toBe('east')
    expect(field.emitted('update:modelValue')).toBeUndefined()
  })

  it('supports an empty option, disables unavailable items and respects the required state', async () => {
    const field = mount(KcSelect, {
      props: { label: 'Direction', placeholder: 'Pick one', options, required: true },
    })
    const select = field.get('select')
    expect(select.element.options[0].disabled).toBe(true)
    expect(select.element.options[3].disabled).toBe(true)
    expect(select.element.validity.valueMissing).toBe(true)
    await select.setValue('west')
    expect(field.emitted('update:modelValue')).toEqual([['west']])
    await field.setProps({ required: false })
    expect(select.element.options[0].disabled).toBe(false)
    await select.setValue('')
    expect(field.emitted('update:modelValue')).toEqual([['west'], ['']])
  })
})

describe('KcRadioGroup', () => {
  it('groups native options and submits their values under the specified name', async () => {
    const field = mount(KcRadioGroup, {
      props: { label: 'Direction', options, name: 'bearing', modelValue: 'east', required: true },
    })
    expect(field.get('legend').text()).toContain('Direction')
    const radios = field.findAll('input')
    expect(
      radios.every((input) => input.element.name === 'bearing' && input.element.required),
    ).toBe(true)
    expect(radios[0].element.checked).toBe(true)
    expect(radios[2].element.disabled).toBe(true)
    await radios[1].setValue(true)
    expect(field.emitted('update:modelValue')).toEqual([['west']])
    await field.setProps({ disabled: true })
    expect(radios.every((input) => input.element.disabled)).toBe(true)
  })

  it('keeps unnamed groups independent in server-rendered forms', async () => {
    const page = () =>
      h('form', [
        h(KcRadioGroup, { label: 'Outbound', options }),
        h(KcRadioGroup, { label: 'Return', options }),
      ])
    const html = await renderToString(page())
    expect(await renderToString(page())).toBe(html)
    const document = new DOMParser().parseFromString(html, 'text/html')
    const inputs = [...document.querySelectorAll('input')]
    expect(inputs[0].name).toBeTruthy()
    expect(inputs[0].name).not.toBe(inputs[3].name)
    expect(new Set(inputs.map((input) => input.name)).size).toBe(2)
  })
})

describe('Binary choices', () => {
  it('KcCheckbox exposes a native checkbox associated with its caption', async () => {
    const field = mount(KcCheckbox, { props: { label: 'Offline access', name: 'offline' } })
    const input = field.get('input')
    expect(input.element.type).toBe('checkbox')
    expect(input.element.labels?.[0].textContent?.trim()).toBe('Offline access')
    await input.setValue(true)
    await input.setValue(false)
    expect(field.emitted('update:modelValue')).toEqual([[true], [false]])
  })

  it('KcSwitch uses native checked state and respects disabled', async () => {
    const field = mount(KcSwitch, { props: { label: 'Wind alerts', modelValue: true } })
    const input = field.get('input')
    expect(input.attributes('role')).toBe('switch')
    expect(input.element.checked).toBe(true)
    await input.setValue(false)
    expect(field.emitted('update:modelValue')).toEqual([[false]])
    await field.setProps({ disabled: true })
    expect(input.element.disabled).toBe(true)
  })
})
