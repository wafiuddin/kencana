import { preferences } from './studio.js'
import { classes, studios } from './classes.js'

const studio = document.querySelector('kc-select')
studio.options = [{ label: 'All studios', value: 'all' }, ...studios]

const table = document.querySelector('kc-data-table')
table.columns = [
  { key: 'workshop', label: 'Workshop', sortable: true },
  { key: 'studio', label: 'Studio', sortable: true },
  { key: 'day', label: 'Date', sortable: true },
  { key: 'booked', label: 'Booked', align: 'end', sortable: true },
  { key: 'seats', label: 'Capacity', align: 'end' },
]
document.querySelector('.metrics').hidden = !preferences.totals

function update() {
  const rows = classes.filter((row) => studio.value === 'all' || row.studio === studio.value)
  table.rows = rows
  const booked = rows.reduce((sum, row) => sum + row.booked, 0)
  const seats = rows.reduce((sum, row) => sum + row.seats, 0)
  document.querySelector('#count').textContent = rows.length
  document.querySelector('#booked').textContent = booked
  document.querySelector('#open').textContent = seats - booked
  document.querySelector('#summary').textContent =
    rows.length + ' classes · ' + Math.round((booked / seats) * 100) + '% booked'
}
studio.addEventListener('kc-change', update)
update()
