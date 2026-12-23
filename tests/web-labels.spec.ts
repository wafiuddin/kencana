import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineKencana } from '../web/index'

beforeAll(() => {
  defineKencana()
  HTMLDialogElement.prototype.showModal ??= function () {
    this.open = true
    this.querySelector<HTMLElement>('[autofocus]')?.focus()
  }
  HTMLDialogElement.prototype.close ??= function () {
    this.open = false
  }
})
afterEach(() => document.body.replaceChildren())

function translate(host: HTMLElement, labels: Record<string, string>) {
  for (const [name, value] of Object.entries(labels)) host.setAttribute(name, value)
}

it.each(['kc-dialog', 'kc-drawer'] as const)(
  'translates an open %s without remounting it',
  (tag) => {
    const modal = document.createElement(tag)
    modal.title = 'Preview'
    document.body.append(modal)
    modal.showModal()
    const root = modal.shadowRoot!
    const close = root.querySelector('button')!
    expect(close.title).toBe('Close dialog')
    close.focus()
    translate(modal, { title: 'Pratonton', 'close-label': 'Tutup dialog' })
    expect(root.querySelector('h2')!.textContent).toBe('Pratonton')
    expect(root.activeElement).toBe(close)
    expect(close.getAttribute('aria-label')).toBe('Tutup dialog')
    expect(close.title).toBe('Tutup dialog')
    expect(modal.open).toBe(true)
    modal.setAttribute('close-label', '  ')
    expect(close.title).toBe('Close dialog')
    close.click()
    expect(modal.open).toBe(false)
  },
)

it('names page numbers independently from focus and page changes', () => {
  const pager = document.createElement('kc-pagination')
  pager.pages = 5
  pager.value = 2
  document.body.append(pager)
  const root = pager.shadowRoot!
  const next = root.querySelector<HTMLButtonElement>('[aria-label="Next page"]')!
  next.focus()
  translate(pager, {
    label: 'Halaman bengkel',
    'previous-label': 'Kembali ke {page}',
    'next-label': 'Ke {page}',
    'page-label': 'Halaman {page}',
  })
  expect(root.activeElement).toBe(next)
  expect(next.getAttribute('aria-label')).toBe('Ke 3')
  expect(root.querySelector('button')!.getAttribute('aria-label')).toBe('Kembali ke 1')
  expect(root.querySelector('[aria-current]')!.getAttribute('aria-label')).toBe('Halaman 2')
  next.click()
  expect(pager.value).toBe(3)
  expect(root.activeElement!.getAttribute('aria-label')).toBe('Ke 4')
  pager.removeAttribute('next-label')
  expect(root.activeElement!.getAttribute('aria-label')).toBe('Next page')
})

it('labels selected rows by name without changing their IDs, sort, focus or off-page selection', () => {
  const table = document.createElement('kc-data-table')
  table.selectable = true
  table.columns = [{ label: 'Kraf', key: 'craft', sortable: true }]
  table.rows = [
    { id: 'a', craft: 'Batik {id} $&' },
    { id: 'b', craft: '' },
  ]
  table.selected = ['a', 'c']
  document.body.append(table)
  const root = table.shadowRoot!
  const selection = vi.fn()
  table.addEventListener('kc-selection', selection)
  const [all, first, second] = root.querySelectorAll('input')
  first.focus()
  translate(table, {
    'row-label-key': 'craft',
    'select-all-label': 'Pilih semua',
    'select-row-label': 'Pilih {row} ({id})',
    'sort-label': 'Isih ikut {column}',
    'restore-label': 'Susunan asal',
  })
  expect(root.activeElement).toBe(first)
  expect(first.checked).toBe(true)
  expect(first.getAttribute('aria-label')).toBe('Pilih Batik {id} $& (a)')
  expect(second.getAttribute('aria-label')).toBe('Pilih b (b)')
  expect(all.getAttribute('aria-label')).toBe('Pilih semua')
  const sort = root.querySelector('button')!
  expect(sort.title).toBe('Isih ikut Kraf')
  sort.click()
  sort.click()
  expect(sort.title).toBe('Susunan asal')
  expect(table.selected).toEqual(['a', 'c'])
  expect(selection).not.toHaveBeenCalled()
  all.click()
  expect(table.selected).toEqual(['a', 'c', 'b'])
})

it.each(['kc-date-picker', 'kc-date-range'] as const)(
  'changes %s language while browsing days and years',
  (tag) => {
    const field = document.createElement(tag)
    translate(field, {
      label: 'Visit',
      'end-label': 'Visit',
      value: '2028-06-14',
      end: '2028-06-14',
    })
    document.body.append(field)
    const root = field.shadowRoot!
    const trigger = [...root.querySelectorAll<HTMLButtonElement>('[aria-haspopup=dialog]')].at(
      -1,
    )!
    expect(trigger.title).toBe('Choose date for Visit')
    trigger.click()
    const dialog = root.querySelector<HTMLDialogElement>('dialog[open]')!
    const day = root.activeElement!
    const changes = vi.fn()
    field.addEventListener('kc-change', changes)
    translate(field, {
      lang: 'ms',
      label: 'Lawatan',
      'end-label': 'Lawatan',
      'trigger-label': 'Pilih {label}',
      'choose-year-label': 'Pilih tahun',
      'previous-month-label': 'Bulan sebelumnya',
      'next-month-label': 'Bulan seterusnya',
      'today-label': 'Hari ini',
      'clear-label': 'Kosongkan',
      'cancel-label': 'Batal',
    })
    expect(root.activeElement).toBe(day)
    expect(day.getAttribute('aria-label')).toContain('14 Jun 2028')
    expect(dialog.getAttribute('aria-label')).toBe('Pilih Lawatan')
    expect(dialog.querySelector('table')!.getAttribute('aria-label')).toBe('Jun 2028')
    expect(
      [...dialog.querySelectorAll('button[title]')].map((button) => button.getAttribute('title')),
    ).toEqual(['Bulan sebelumnya', 'Bulan seterusnya'])
    expect(
      [...dialog.querySelectorAll('.kc-dialog__footer button')].map(
        (button) => button.textContent,
      ),
    ).toEqual(['Hari ini', 'Kosongkan', 'Batal'])
    const title = dialog.querySelector('h2 button') as HTMLButtonElement
    expect(title.getAttribute('aria-label')).toBe('Pilih tahun, Jun 2028')
    title.click()
    const year = root.activeElement!
    translate(field, {
      'back-to-days-label': 'Kembali ke hari',
      'next-years-label': 'Tahun seterusnya',
      'previous-years-label': 'Tahun sebelumnya',
    })
    expect(root.activeElement).toBe(year)
    expect(year.textContent).toBe('2028')
    expect(title.getAttribute('aria-label')).toMatch(/^Kembali ke hari, /)
    expect(dialog.querySelector('[aria-label="Tahun seterusnya"]')).toBeTruthy()
    field.lang = '!invalid'
    title.click()
    expect(dialog.open).toBe(true)
    expect(root.activeElement!.textContent).toBe('14')
    expect(changes).not.toHaveBeenCalled()
  },
)

it('keeps a time draft and translated controls until the reader confirms', () => {
  const field = document.createElement('kc-time-picker')
  translate(field, { label: 'Arrival', value: '10:30', 'minute-step': '15' })
  document.body.append(field)
  const root = field.shadowRoot!
  root.querySelector('button')!.click()
  const dialog = root.querySelector('dialog')!
  const [hour, minute] = dialog.querySelectorAll('select')
  const more = dialog.querySelector<HTMLButtonElement>('[aria-label="Increase Minute"]')!
  more.focus()
  more.click()
  translate(field, {
    label: 'Ketibaan',
    'trigger-label': 'Pilih {label}',
    'choose-time-label': 'Pilih masa',
    'hour-label': 'Jam',
    'minute-label': 'Minit',
    'increase-label': 'Tambah {label}',
    'decrease-label': 'Kurangkan {label}',
    'set-time-label': 'Tetapkan masa',
  })
  expect(dialog.open).toBe(true)
  expect(dialog.querySelector('h2')!.textContent).toBe('Pilih masa')
  expect(dialog.getAttribute('aria-label')).toBe('Pilih Ketibaan')
  expect(root.activeElement).toBe(more)
  expect(more.title).toBe('Tambah Minit')
  expect(hour.labels[0].textContent).toBe('Jam')
  expect(minute.labels[0].textContent).toBe('Minit')
  expect(minute.value).toBe('45')
  expect(field.value).toBe('10:30')
  const apply = dialog.querySelector<HTMLButtonElement>(
    'button:last-child.kc-button:not(.kc-button--ghost)',
  )!
  expect(apply.textContent).toBe('Tetapkan masa')
  apply.click()
  expect(field.value).toBe('10:45')
})
