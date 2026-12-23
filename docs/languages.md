# English and Bahasa Melayu

Run `npm run storybook` from the repository and open the [local booking example](http://localhost:6006/?path=/story/components-guides-booking--languages). Enter a name, choose a date and time, and select workshops on two pages. Switch from English to Bahasa Melayu, then choose **Semak tempahan** to review the same booking. The example reads the form locally.

These labels are part of the [bilingual controls milestone](../ROADMAP.md) in this checkout. The published 1.1.0 package predates these additions. Use a build from this repository to try the code below. Existing apps can keep their English defaults. Supply translations on each element, so two languages can appear side by side. The native date and time fields and browser validation messages follow the browser's own settings.

## Translate a calendar and clock

Register the controls in your browser entry alongside the [usual stylesheet](usage.md#start-with-html). Use a language tag on each date control to format the calendar's month, weekday and full date names. With no valid `lang` on the control, the calendar uses the browser locale. Dates use the Gregorian calendar.

```js
import '@kaikid/kencana/css'
import { defineDatePicker, defineTimePicker } from '@kaikid/kencana'

defineDatePicker()
defineTimePicker()
```

```html
<form lang="ms">
  <kc-date-picker
    lang="ms"
    label="Tarikh lawatan"
    name="date"
    value="2028-06-14"
    trigger-label="Pilih tarikh untuk {label}"
    previous-month-label="Bulan sebelumnya"
    next-month-label="Bulan seterusnya"
    previous-years-label="Tahun sebelumnya"
    next-years-label="Tahun seterusnya"
    choose-year-label="Pilih tahun"
    back-to-days-label="Kembali ke hari"
    today-label="Hari ini"
    clear-label="Kosongkan"
    cancel-label="Batal"
  ></kc-date-picker>
  <kc-time-picker
    label="Masa ketibaan"
    name="time"
    value="10:30"
    minute-step="15"
    trigger-label="Pilih masa untuk {label}"
    choose-time-label="Pilih masa"
    hour-label="Jam"
    minute-label="Minit"
    increase-label="Tambah {label}"
    decrease-label="Kurangkan {label}"
    set-time-label="Tetapkan masa"
    clear-label="Kosongkan"
    cancel-label="Batal"
  ></kc-time-picker>
</form>
```

The trigger fills in `{label}` with the field label. On `kc-date-range`, both calendars use the date picker attributes above. Give the endpoints distinct `start-label` and `end-label` values so each trigger uses the right name. The time step buttons fill in `{label}` with the translated hour or minute. The calendar adds the current month or year range to the year navigation prompt.

Update the attributes on the mounted elements to change languages. Remove a translation or set it to a blank string to restore that action's English wording. An open picker keeps its focused day or draft time during these changes. Keep the existing field values and names. Submission still produces date strings such as `2028-06-14` and local times such as `10:30`. In a renderer that rewrites the `value` property on every update, bind the live value or set a reset default using the HTML attribute.

## Name pages, rows and dialogs

The following example assumes you have registered the core elements with `defineKencana()`. Write each template as plain text. Place the tokens where they fit naturally in the sentence.

```html
<section lang="ms">
  <kc-data-table
    caption="Bengkel"
    selectable
    row-label-key="craft"
    select-row-label="Pilih {row} ({id})"
    select-all-label="Pilih semua bengkel pada halaman ini"
    sort-label="Isih ikut {column}"
    restore-label="Susunan asal"
    empty-text="Tiada bengkel"
  ></kc-data-table>
  <kc-pagination
    label="Halaman bengkel"
    pages="2"
    previous-label="Halaman sebelumnya"
    next-label="Halaman seterusnya"
    page-label="Halaman {page}"
  ></kc-pagination>
  <kc-dialog title="Ringkasan tempahan" close-label="Tutup dialog"></kc-dialog>
  <kc-drawer title="Butiran bengkel" close-label="Tutup panel"></kc-drawer>
</section>
```

```js
const table = document.querySelector('kc-data-table')
const pages = document.querySelector('kc-pagination')
const workshops = [
  { id: 'A1', craft: 'Batik' },
  { id: 'B2', craft: 'Songket' },
]
table.columns = [{ key: 'craft', label: 'Kraf', sortable: true }]
table.rows = workshops.slice(0, 1)
pages.addEventListener('kc-change', (event) => {
  table.rows = workshops.slice(event.detail - 1, event.detail)
})
```

| Element                     | How the labels work                                                                                                                                                                                                                   |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kc-pagination`             | `label` names the navigation region. `page-label` uses the one-based page number for `{page}`. `previous-label` and `next-label` name the arrow buttons.                                                                              |
| `kc-data-table`             | `{id}` uses the row's stable ID. `{row}` reads `row-label-key` and falls back to the ID. The first checkbox above reads **Pilih Batik (A1)**. Selecting it still gives the app `"A1"`. `select-all-label` describes the visible rows. |
| Sortable columns            | `sort-label` and `restore-label` customize button tooltips. Use `{column}` for the column heading. The visible heading remains the accessible name.                                                                                   |
| `kc-dialog` and `kc-drawer` | `title` names the panel. `close-label` supplies the close button's accessible name and tooltip.                                                                                                                                       |

A data table retains selected IDs across pages. To submit them with a native form, listen for `kc-selection` and render one hidden input per selected ID with the same name. Read the full set with `new FormData(form).getAll('workshop')`. The [booking example source](../stories/ui/BilingualBooking.vue) demonstrates this pattern.

## Compare Rumi and Jawi

The **Jawi** button switches the example's layout to right-to-left independently of the interface language. The title shows both scripts. Isolate Jawi text with `<bdi lang="ms-Arab" dir="rtl">` and keep numeric times in a left-to-right run. See [titles in Rumi and Jawi](themes.md#titles-in-rumi-and-jawi) for the title font and spacing.

```html
<h2 class="kc-title">Kencana <bdi lang="ms-Arab" dir="rtl">کنچان</bdi></h2>
```

Check both Suria and Purnama at phone width. In a right-to-left calendar, Left Arrow advances a day and Right Arrow moves back. The month and pagination arrows mirror with the layout. Escape closes the picker without changing the submitted value.
