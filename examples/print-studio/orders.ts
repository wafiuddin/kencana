export const stages = ['Queued', 'Printing', 'Ready', 'Collected'] as const
export const products = ['Posters', 'Tote bags', 'Postcards', 'Bandanas'] as const
export type Order = {
  id: number
  title: string
  customer: string
  product: (typeof products)[number]
  quantity: number
  due: string
  stage: (typeof stages)[number]
}

export const options = (values: readonly string[]) =>
  values.map((value) => ({ label: value, value }))
export const productOptions = options(products)
export const stageOptions = options(stages)

// A due date is a local calendar day, including on either side of midnight.
export function day(offset = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')
}
export function dueLabel(value: string) {
  if (value === day()) return 'Today'
  if (value === day(1)) return 'Tomorrow'
  return new Date(value + 'T12:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: value.slice(0, 4) === day().slice(0, 4) ? undefined : 'numeric',
  })
}

export function sampleOrders(): Order[] {
  return [
    {
      id: 108,
      title: 'Kebun prints',
      customer: 'Taman Seni',
      product: 'Tote bags',
      quantity: 45,
      due: day(2),
      stage: 'Queued',
    },
    {
      id: 107,
      title: 'Sunday market',
      customer: 'Lorong Press',
      product: 'Posters',
      quantity: 20,
      due: day(3),
      stage: 'Queued',
    },
    {
      id: 106,
      title: 'Coral reef set',
      customer: 'Pulau Books',
      product: 'Postcards',
      quantity: 80,
      due: day(5),
      stage: 'Queued',
    },
    {
      id: 105,
      title: 'Pesta Bunga',
      customer: 'Kedai Oren',
      product: 'Bandanas',
      quantity: 24,
      due: day(),
      stage: 'Printing',
    },
    {
      id: 104,
      title: 'Island mornings',
      customer: 'Batu Studio',
      product: 'Postcards',
      quantity: 60,
      due: day(1),
      stage: 'Printing',
    },
    {
      id: 103,
      title: 'Pasar Malam',
      customer: 'Kopi Lima',
      product: 'Posters',
      quantity: 12,
      due: day(),
      stage: 'Ready',
    },
    {
      id: 102,
      title: 'Wild ginger',
      customer: 'Akar & Co.',
      product: 'Tote bags',
      quantity: 36,
      due: day(1),
      stage: 'Ready',
    },
    {
      id: 101,
      title: 'Spice garden',
      customer: 'Rumah Kayu',
      product: 'Bandanas',
      quantity: 30,
      due: day(-1),
      stage: 'Collected',
    },
  ]
}
export const storageKey = 'ruang-cetak.orders.v1'
export function loadOrders() {
  try {
    const saved = localStorage.getItem(storageKey)
    if (!saved) return { orders: sampleOrders(), temporary: false }
    const orders: Order[] = JSON.parse(saved)
    if (
      Array.isArray(orders) &&
      orders.every(
        (order) =>
          Number.isSafeInteger(order.id) &&
          order.id > 0 &&
          typeof order.title === 'string' &&
          typeof order.customer === 'string' &&
          stages.includes(order.stage) &&
          products.includes(order.product) &&
          Number.isInteger(order.quantity) &&
          order.quantity > 0 &&
          /^\d{4}-\d\d-\d\d$/.test(order.due),
      ) &&
      new Set(orders.map((order) => order.id)).size === orders.length
    )
      return { orders, temporary: false }
  } catch {
    // Leave existing data alone when the store is unavailable or corrupt.
  }
  return { orders: sampleOrders(), temporary: true }
}
