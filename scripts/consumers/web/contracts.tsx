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
      <kc-stack direction="row" wrap gap="sm">
        <kc-toggle-button
          label="Star"
          icon="star"
          onkc-change={(e) => props.choose(String(e.detail))}
        />
        <kc-slider
          label="Density"
          min={0}
          max={100}
          step={5}
          unit="%"
          onkc-change={(e) => props.choose(e.detail)}
        />
        <kc-rating label="Score" max={5} clear-label="Clear" value="4" />
        <kc-transfer-list
          label="Kit"
          options={steps}
          defaultValue={[]}
          onkc-change={(e) => props.select(e.detail)}
        />
      </kc-stack>
      <kc-icon name="bunga-raya" />
      <kc-line-chart label="Orders" items={[{ label: 'Mon', value: 14 }]} />
      <kc-line-chart
        label="Comparison"
        series={[{ label: 'Orders', items: [{ label: 'Mon', value: null }] }]}
      />
      <kc-scatter-chart label="Orders" items={[{ label: 'Mon', value: 14, x: 1 }]} />
      <kc-graph label="Stops" items={steps} onkc-change={(event) => props.choose(event.detail)} />
      <kc-chat
        pending={false}
        messages={[{ id: 'one', author: 'Ayu', text: 'Hello!', delivery: 'sent' }]}
        onkc-retry={(event) => props.choose(event.detail)}
        onkc-send={(event) => props.choose(event.detail)}
      />
      <kc-reactions items={[]} onkc-change={(event) => props.choose(event.detail.value)} />
      <kc-code-block
        code="const x = 2"
        ref={(el) => {
          if (el) el.code = 'const y = 2'
        }}
      />
      <kc-tree-view
        label="Folders"
        items={steps}
        expanded={[]}
        onkc-expand={(e) => props.select(e.detail)}
      />
      <kc-bottom-navigation
        label="Views"
        items={steps}
        onkc-change={(e) => props.choose(e.detail)}
      />
      <kc-bar-chart label="Visitors" items={[{ label: 'Today', value: 4 }]} />
      <kc-grid columns={3} min-width={120}>
        <kc-paper raised>Textiles</kc-paper>
      </kc-grid>
      {/* @ts-expect-error A chart needs numeric values. */}
      <kc-bar-chart label="Visitors" items={steps} />
      <kc-autocomplete label="City" options={steps} onkc-change={(e) => props.choose(e.detail)} />
      <kc-multi-select
        label="Workshops"
        name="workshops"
        options={steps}
        value={['preview']}
        defaultValue={[]}
        empty-text="No workshops"
        remove-label="Drop"
        onkc-change={(e) => props.select(e.detail)}
      />
      <kc-number-field
        label="Copies"
        name="copies"
        value="0"
        min="0"
        max={9999}
        step={1}
        increment-label="Add a copy"
        decrement-label="Remove a copy"
        onkc-change={(e) => props.choose(e.detail)}
      />
      <kc-date-range
        today-label="Hari ini"
        label="Stay"
        start-name="arrival"
        end-name="departure"
        start-label="Arrive"
        end-label="Leave"
        start="2027-02-01"
        end="2027-02-03"
        onkc-change={(e) => {
          props.choose(e.detail.start)
          props.choose(e.detail.end)
        }}
      />
      {/* @ts-expect-error Selections are arrays of IDs even for a single workshop. */}
      <kc-multi-select label="Workshops" options={steps} value="preview" />
      {/* @ts-expect-error Numeric inputs use strings so an empty value stays distinct from zero. */}
      <kc-number-field label="Copies" value={0} />
      <kc-date-picker
        lang="ms"
        cancel-label="Batal"
        previous-month-label="Bulan sebelumnya"
        label="Visit"
        min="2027-02-01"
        error-live="polite"
        onkc-change={(e) => props.choose(e.detail)}
      />
      <kc-time-picker
        hour-label="Jam"
        set-time-label="Tetapkan masa"
        label="Start time"
        name="startTime"
        value="09:15"
        min="09:00"
        max="17:00"
        minute-step={15}
        required
        onkc-change={(e) => props.choose(e.detail)}
      />
      {/* @ts-expect-error Local times use strings, including midnight. */}
      <kc-time-picker label="Start time" value={0} />
      {/* @ts-expect-error The minute interval is a number. */}
      <kc-time-picker label="Start time" minute-step="15" />
      <kc-file-upload label="Photographs" multiple onkc-change={(e) => props.files(e.detail)} />
      <kc-breadcrumb items={[{ label: 'Studio', href: '/' }, { label: 'Review' }]} />
      <kc-dropdown label="Actions" items={steps} onkc-change={(e) => props.choose(e.detail)} />
      <kc-tooltip label="Workshop kit">Materials</kc-tooltip>
      <kc-skeleton lines={2} />
      <kc-dialog title="Semakan" close-label="Tutup" />
      <kc-pagination pages={2} page-label="Halaman {page}" />
      <kc-drawer
        close-label="Tutup"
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
        row-label-key="name"
        select-row-label="Pilih {row}"
        server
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
