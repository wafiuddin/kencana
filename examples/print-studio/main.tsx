import { useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import '@kaikid/kencana/css'
import {
  defineKencana,
  type KcColumn,
  type KcSort,
  type KencanaElements,
} from '@kaikid/kencana/react'
import {
  day,
  dueLabel,
  loadOrders,
  productOptions,
  products,
  stageOptions,
  stages,
  storageKey,
  type Order,
} from './orders'
import { Swatch } from './Swatch'
import './studio.css'

defineKencana()
const initial = loadOrders()
const filters = [{ label: 'All products', value: 'all' }, ...productOptions]
const columns: KcColumn[] = [
  { key: 'title', label: 'Order', sortable: true },
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'product', label: 'Product', sortable: true },
  { key: 'quantity', label: 'Pieces', align: 'end', sortable: true },
  { key: 'due', label: 'Due', sortable: true },
  { key: 'stage', label: 'Status', sortable: true },
]
const tones = {
  Queued: 'neutral',
  Printing: 'brand',
  Ready: 'good',
  Collected: 'neutral',
} as const

function Editor({
  order,
  save,
  cancel,
}: {
  order: Order
  save: (order: Order) => void
  cancel: () => void
}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const read = (key: string) => String(data.get(key) ?? '').trim()
    const pieces = form.elements.namedItem('quantity') as KencanaElements['kc-number-field']
    const errors = [
      ['title', read('title') ? '' : 'Enter an order name.'],
      ['customer', read('customer') ? '' : 'Enter a customer name.'],
      [
        'quantity',
        !pieces.value
          ? 'Enter the number of pieces.'
          : pieces.validity.valid
            ? ''
            : 'Enter a whole number from 1 to 9999.',
      ],
      ['due', read('due') ? '' : 'Choose a due date.'],
    ]
    for (const [name, message] of errors) {
      if (!message) continue
      const field = form.elements.namedItem(name) as
        | KencanaElements['kc-text-field']
        | KencanaElements['kc-number-field']
        | KencanaElements['kc-date-picker']
      const value = field.value
      const show = () => field.setAttribute('error', message)
      if (field.matches(':focus-within')) return show()
      // Separate the live update from focus and ignore edits or a closed drawer.
      field.focus()
      setTimeout(() => {
        if (field.isConnected && field.value === value) show()
      }, 120)
      return
    }
    save({
      ...order,
      title: read('title'),
      customer: read('customer'),
      quantity: Number(read('quantity')),
      due: read('due'),
      product: products.find((product) => product === read('product')) ?? order.product,
      stage: stages.find((stage) => stage === read('stage')) ?? order.stage,
    })
  }
  const clearError = (event: CustomEvent<string>) =>
    (event.currentTarget as HTMLElement).removeAttribute('error')
  return (
    <form
      noValidate
      onSubmit={submit}
      onKeyDown={(event) => {
        if (
          event.key === 'Enter' &&
          !event.nativeEvent.isComposing &&
          (event.target as HTMLElement).matches('kc-text-field, kc-number-field') &&
          event.nativeEvent.composedPath()[0] instanceof HTMLInputElement
        ) {
          event.preventDefault()
          event.currentTarget.requestSubmit()
        }
      }}
    >
      <kc-text-field
        name="title"
        label="Order name"
        required
        maxlength={64}
        value={order.title}
        error-live="polite"
        onkc-change={clearError}
      />
      <kc-text-field
        name="customer"
        label="Customer"
        required
        maxlength={64}
        value={order.customer}
        error-live="polite"
        onkc-change={clearError}
      />
      <kc-select name="product" label="Product" options={productOptions} value={order.product} />
      <kc-number-field
        name="quantity"
        label="Pieces"
        required
        min={1}
        max={9999}
        step={1}
        value={String(order.quantity)}
        error-live="polite"
        onkc-change={clearError}
      />
      <kc-date-picker
        name="due"
        label="Due date"
        required
        value={order.due}
        error-live="polite"
        onkc-change={clearError}
      />
      <kc-select
        name="stage"
        label="Status"
        options={stageOptions}
        value={order.stage}
        hint="Collected orders stay in All orders."
      />
      <div className="buttons">
        <kc-button type="submit" icon="check">
          Save order
        </kc-button>
        <kc-button variant="secondary" onClick={cancel}>
          Cancel
        </kc-button>
      </div>
    </form>
  )
}

function Board({ orders, edit }: { orders: Order[]; edit: (order: Order) => void }) {
  return (
    <div className="board">
      {stages.slice(0, 3).map((stage) => {
        const jobs = orders
          .filter((order) => order.stage === stage)
          .sort((a, b) => a.due.localeCompare(b.due))
        return (
          <section key={stage} aria-label={stage}>
            <h2>
              <i aria-hidden="true" />
              {stage}
              <span>{jobs.length}</span>
            </h2>
            {jobs.length === 0 && <p className="empty">No orders</p>}
            {jobs.map((order) => (
              <button key={order.id} className="job" onClick={() => edit(order)}>
                <span className="job-top">
                  <Swatch id={order.id} />
                  <span>
                    <small>RC-{order.id}</small>
                    <strong>{order.title}</strong>
                    <span className="customer">{order.customer}</span>
                  </span>
                  <kc-icon name="arrow-up-right" size={17} />
                </span>
                <span className="job-foot">
                  <span>
                    {order.quantity} × {order.product}
                  </span>
                  <span className={order.due < day() ? 'late' : ''}>
                    <kc-icon name="calendar" size={15} />
                    {dueLabel(order.due)}
                  </span>
                </span>
              </button>
            ))}
          </section>
        )
      })}
    </div>
  )
}

function Studio() {
  const [orders, setOrders] = useState(initial.orders)
  const [temporary, setTemporary] = useState(initial.temporary)
  const [dark, setDark] = useState(false)
  const [list, setList] = useState(false)
  const [product, setProduct] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<KcSort>(null)
  const [edit, setEdit] = useState<Order | null>(null)
  const [notice, setNotice] = useState('')
  const title = useRef<HTMLHeadingElement>(null)
  const panel = useRef<KencanaElements['kc-drawer']>(null)
  const active = orders.filter((order) => order.stage !== 'Collected')
  const visible = (list ? orders : active).filter(
    (order) =>
      (product === 'all' || order.product === product) &&
      ('RC-' + order.id + ' ' + order.title + ' ' + order.customer)
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  )
  const editing = orders.some((order) => order.id === edit?.id)
  function start(order?: Order) {
    setNotice('')
    setEdit(
      order ?? {
        id: Math.max(100, ...orders.map((item) => item.id)) + 1,
        title: '',
        customer: '',
        quantity: 1,
        due: day(7),
        stage: 'Queued',
        product: 'Posters',
      },
    )
  }
  function save(order: Order) {
    const next = editing
      ? orders.map((item) => (item.id === order.id ? order : item))
      : [order, ...orders]
    setOrders(next)
    if (!temporary) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(next))
      } catch {
        setTemporary(true)
      }
    }
    setSearch('')
    setProduct('all')
    if (order.stage === 'Collected') setList(true)
    panel.current?.close()
    setNotice('RC-' + order.id + ' · ' + order.title + ' saved')
  }
  return (
    <kc-theme theme="zamrud" mode={dark ? 'purnama' : 'suria'}>
      <header>
        <div className="wrap bar">
          <span className="mark">
            <kc-icon name="bunga" size={30} />
          </span>
          <strong>Ruang Cetak</strong>
          <span className="location">George Town, Penang</span>
          <kc-icon-button
            label={dark ? 'Use light mode' : 'Use dark mode'}
            icon={dark ? 'sun' : 'moon'}
            variant="ghost"
            onClick={() => setDark(!dark)}
          />
          <kc-avatar name="Nur Hana" tone="brand" />
        </div>
      </header>
      <main className="wrap">
        <div className="heading">
          <div>
            <h1 tabIndex={-1} ref={title}>
              Print orders
            </h1>
            <p>
              {active.length} active orders ·{' '}
              {active.reduce((sum, order) => sum + order.quantity, 0)} pieces
            </p>
          </div>
          <kc-button icon="plus" onClick={() => start()}>
            New order
          </kc-button>
        </div>
        {temporary && (
          <kc-alert title="Storage unavailable" tone="caution">
            Changes last until this page closes or reloads. Existing saved data is unchanged.
          </kc-alert>
        )}
        <div className="tools">
          <kc-text-field
            type="search"
            icon="search"
            label="Search orders"
            placeholder="Order, customer or ID"
            value={search}
            onkc-change={(e) => setSearch(e.detail)}
          />
          <kc-select
            label="Product"
            options={filters}
            value={product}
            onkc-change={(e) => setProduct(e.detail)}
          />
          <div className="views" role="group" aria-label="View">
            <button aria-pressed={!list} onClick={() => setList(false)}>
              <kc-icon name="grid" size={17} />
              Board
            </button>
            <button aria-pressed={list} onClick={() => setList(true)}>
              <kc-icon name="menu" size={17} />
              All orders
            </button>
          </div>
        </div>
        <p className="sr" role="status">
          {visible.length} matching orders
        </p>
        {visible.length === 0 ? (
          <div className="empty">
            <p>No matching orders</p>
            {search || product !== 'all' ? (
              <kc-button
                variant="secondary"
                onClick={() => {
                  setSearch('')
                  setProduct('all')
                }}
              >
                Clear filters
              </kc-button>
            ) : (
              <kc-button variant="secondary" onClick={() => setList(true)}>
                See collected orders
              </kc-button>
            )}
          </div>
        ) : list ? (
          <kc-data-table
            caption="All orders"
            columns={columns}
            rows={visible}
            sort={sort}
            onkc-change={(e) => setSort(e.detail)}
          >
            {visible.map((order) => (
              <button
                key={order.id}
                className="link"
                slot={'cell-title-' + order.id}
                onClick={() => start(order)}
              >
                {order.title}
              </button>
            ))}
            {visible.map((order) => (
              <kc-badge key={order.id} tone={tones[order.stage]} slot={'cell-stage-' + order.id}>
                {order.stage}
              </kc-badge>
            ))}
          </kc-data-table>
        ) : (
          <Board orders={visible} edit={start} />
        )}
        <footer>
          <kc-icon name="anyaman" size={18} />{' '}
          {temporary ? 'Temporary session' : 'Orders are saved in this browser.'}
        </footer>
      </main>
      <kc-drawer
        ref={panel}
        title={editing ? 'Edit RC-' + edit?.id : 'New order'}
        open={edit !== null}
        onkc-close={() => {
          // Commit the discard before another keypress can open the same order.
          flushSync(() => setEdit(null))
          // Let the browser restore focus first. Moving a job can remove its old button.
          requestAnimationFrame(() => {
            if (document.activeElement === document.body) title.current?.focus()
          })
        }}
      >
        {edit && <Editor order={edit} save={save} cancel={() => panel.current?.close()} />}
      </kc-drawer>
      <kc-toast open={!!notice} onkc-dismiss={() => setNotice('')}>
        {notice}
      </kc-toast>
    </kc-theme>
  )
}
createRoot(document.getElementById('root')!).render(<Studio />)
