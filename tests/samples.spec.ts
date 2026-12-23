import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { expect, it } from 'vitest'
import WebSample from '../stories/ui/WebSample'
import { webExamples } from '../stories/ui/webExamples'
const samples = {
  multiSelect: 'KcMultiSelect',
  numberField: 'KcNumberField',
  dateRange: 'KcDateRange',
  advancedTable: 'KcDataTable',
  stepper: 'KcStepper',
  autocomplete: 'KcAutocomplete',
  fileUpload: 'KcFileUpload',
  datePicker: 'KcDatePicker',
  timePicker: 'KcTimePicker',
  toast: 'KcToast',
  drawer: 'KcDrawer',
  skeleton: 'KcSkeleton',
  tooltip: 'KcTooltip',
  dropdown: 'KcDropdown',
  breadcrumb: 'KcBreadcrumb',
} as const
for (const kind of Object.keys(samples) as (keyof typeof samples)[]) {
  it('mounts the real ' + samples[kind] + ' in the demo and exposes its markup', async () => {
    const tag = samples[kind].replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase()).slice(1)
    const sample = mount(WebSample, { props: { kind }, attachTo: document.body })
    await nextTick()
    expect(sample.get(tag).element.shadowRoot?.childElementCount).toBeTruthy()
    expect(webExamples[kind]).toContain('<' + tag)
    sample.unmount()
  })
}
