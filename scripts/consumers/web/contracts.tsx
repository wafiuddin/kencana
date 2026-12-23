// Compile against the installed JSX definitions with strict mode and library checks enabled.
import type { KencanaElements, KcSort } from '@kaikid/kencana/react'
const steps = [{ label: 'Preview', value: 'preview' }]
export function Review(props: {
  choose: (value: string) => void
  files: (value: readonly File[]) => void
  sort: (value: KcSort) => void
  select: (ids: readonly string[]) => void
}) {
  return (
    <>
      <kc-autocomplete label="City" options={steps} onkc-change={(e) => props.choose(e.detail)} />
      <kc-date-picker
        label="Visit"
        min="2027-02-01"
        error-live="polite"
        onkc-change={(e) => props.choose(e.detail)}
      />
      <kc-file-upload label="Photographs" multiple onkc-change={(e) => props.files(e.detail)} />
      <kc-breadcrumb items={[{ label: 'Studio', href: '/' }, { label: 'Review' }]} />
      <kc-dropdown label="Actions" items={steps} onkc-change={(e) => props.choose(e.detail)} />
      <kc-tooltip label="Workshop kit">Materials</kc-tooltip>
      <kc-skeleton lines={2} />
      <kc-drawer
        title="Kit"
        side="start"
        ref={(el) => {
          if (el) el.open = false
        }}
      />
      <kc-toast open onkc-dismiss={() => props.choose('done')}>
        Saved
      </kc-toast>
      <kc-stepper label="Book" items={steps} onkc-change={(e) => props.choose(e.detail)} />
      <kc-data-table
        caption="Visits"
        columns={[]}
        rows={[]}
        sticky
        selectable
        selected={['one']}
        onkc-selection={(e) => props.select(e.detail)}
        onkc-change={(e) => props.sort(e.detail)}
      />
    </>
  )
}
export function clearUpload(field: KencanaElements['kc-file-upload']) {
  // @ts-expect-error A user selection is read-only.
  field.files = []
  field.clear()
}
