import type { KencanaPlusTag } from '../../web/plus'
import type { Example } from './collectionExamples'

function week(values: number[]) {
  return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => ({
    label,
    value: values[i],
  }))
}

export const chartExamples = {
  'kc-line-chart': {
    family: 'Charts',
    title: 'Line chart',
    purpose: 'Trace how a reading changes over regular intervals.',
    guide:
      'Assign .items in time order. Each point needs a label and numeric value. Set unit once for the whole series. Open View data to read every observation.',
    html: '<kc-line-chart label="Workshop attendance" unit="visitors"></kc-line-chart>',
    properties: { items: week([12, 18, 14, 21, 19, 28, 24]) },
    alternative: [
      'Temperature',
      '<kc-line-chart label="Dye bath temperature" unit="°C" tone="caution"></kc-line-chart>',
    ],
    alternativeProperties: {
      items: [
        { label: 'Start', value: 24 },
        { label: '10 min', value: 45 },
        { label: '20 min', value: 63 },
        { label: '30 min', value: 76 },
        { label: '40 min', value: 78 },
        { label: '50 min', value: 69 },
      ],
    },
  },
  'kc-area-chart': {
    family: 'Charts',
    title: 'Area chart',
    purpose: 'Show the size of a quantity over time with a shaded area down to zero.',
    guide:
      'Set .items to ordered labels and numeric values. For a series of gains and losses, send signed values so the fill crosses the zero line.',
    html: '<kc-area-chart label="Cloth in stock" unit="m"></kc-area-chart>',
    properties: { items: week([36, 28, 22, 54, 48, 32, 24]) },
    alternative: [
      'Daily change',
      '<kc-area-chart label="Change in stock" unit="m" tone="good"></kc-area-chart>',
    ],
    alternativeProperties: { items: week([12, -8, -6, 32, -6, -16, -8]) },
  },
  'kc-sparkline': {
    family: 'Charts',
    title: 'Sparkline',
    purpose: 'Pair the latest reading with a compact trend.',
    guide:
      'Put the newest observation last in .items. Its value becomes the headline. Give each point a short label so the full series makes sense in View data.',
    html: '<kc-sparkline label="Orders awaiting dispatch"></kc-sparkline>',
    properties: { items: week([16, 19, 12, 14, 8, 9, 5]) },
    alternative: [
      'Output',
      '<kc-sparkline label="Cloth woven today" unit="m" tone="good"></kc-sparkline>',
    ],
    alternativeProperties: {
      items: [
        { label: '9 am', value: 0.5 },
        { label: '10 am', value: 1.2 },
        { label: '11 am', value: 1.8 },
        { label: 'Noon', value: 2.6 },
        { label: '1 pm', value: 2.6 },
        { label: '2 pm', value: 3.4 },
        { label: '3 pm', value: 4.2 },
      ],
    },
  },
  'kc-donut-chart': {
    family: 'Charts',
    title: 'Donut chart',
    purpose: 'Compare each category’s share of a total around a ring.',
    guide:
      'Use nonnegative values in .items. The ring calculates proportions from the total. Its numbered segments match the labels and exact amounts in the legend.',
    html: '<kc-donut-chart label="Thread inventory" unit="spools"></kc-donut-chart>',
    properties: {
      items: [
        { label: 'Cotton', value: 36 },
        { label: 'Silk', value: 24 },
        { label: 'Metallic', value: 12 },
        { label: 'Linen', value: 8 },
      ],
    },
    alternative: [
      'Capacity',
      '<kc-donut-chart label="Weaving class" unit="seats" tone="good"></kc-donut-chart>',
    ],
    alternativeProperties: {
      items: [
        { label: 'Booked', value: 14 },
        { label: 'Available', value: 6 },
      ],
    },
  },
  'kc-pie-chart': {
    family: 'Charts',
    title: 'Pie chart',
    purpose: 'Break one whole into a few easy-to-compare slices.',
    guide:
      'Choose categories that do not overlap. Set .items to labels and nonnegative amounts. A zero stays in the legend without taking up a slice.',
    html: '<kc-pie-chart label="Workshop bookings"></kc-pie-chart>',
    properties: {
      items: [
        { label: 'Batik', value: 21 },
        { label: 'Weaving', value: 15 },
        { label: 'Pottery', value: 9 },
      ],
    },
    alternative: [
      'Budget',
      '<kc-pie-chart label="Materials budget" unit="%" tone="caution"></kc-pie-chart>',
    ],
    alternativeProperties: {
      items: [
        { label: 'Cloth', value: 45 },
        { label: 'Dye', value: 30 },
        { label: 'Wax', value: 15 },
        { label: 'Tools', value: 10 },
      ],
    },
  },
  'kc-scatter-chart': {
    family: 'Charts',
    title: 'Scatter chart',
    purpose: 'Look for a relationship between two measurements.',
    guide:
      'Give each entry in .items a label, an x coordinate and a value for the vertical axis. Match x-unit and unit to those measurements. View data lists both readings for each point.',
    html: '<kc-scatter-chart label="Fabric length and drying time" x-unit="m" unit="min"></kc-scatter-chart>',
    properties: {
      items: [
        { label: 'Indigo', x: 1, value: 24 },
        { label: 'Turmeric', x: 1.5, value: 32 },
        { label: 'Madder', x: 2, value: 27 },
        { label: 'Teak', x: 2, value: 40 },
        { label: 'Henna', x: 2.5, value: 45 },
        { label: 'Sappan', x: 3, value: 38 },
        { label: 'Mangosteen', x: 3.5, value: 51 },
      ],
    },
    alternative: [
      'Class size',
      '<kc-scatter-chart label="Class size and setup time" x-unit="students" unit="min" tone="neutral"></kc-scatter-chart>',
    ],
    alternativeProperties: {
      items: [
        { label: 'Batik', x: 12, value: 35 },
        { label: 'Wood carving', x: 6, value: 25 },
        { label: 'Weaving', x: 8, value: 40 },
        { label: 'Kite making', x: 18, value: 45 },
        { label: 'Block printing', x: 14, value: 30 },
      ],
    },
  },
  'kc-gauge': {
    family: 'Charts',
    title: 'Gauge',
    purpose: 'Place a single reading on a bounded dial.',
    guide:
      'Give the meter a label and a unit. Set min and max for the scale, which defaults to 0 through 100. Updating .value moves the needle within those limits.',
    html: '<kc-gauge label="Studio humidity" unit="%" value="64"></kc-gauge>',
    alternative: [
      'Custom range',
      '<kc-gauge label="Dye bath temperature" unit="°C" min="20" max="90" value="78" tone="caution"></kc-gauge>',
    ],
  },
  'kc-graph': {
    family: 'Charts',
    title: 'Graph',
    purpose: 'Explore the connections between people, places or tasks.',
    guide:
      'Give each node in .items a label and unique string value. Add links to other node values at either end of each connection. Select a node to highlight its neighbours. kc-change carries its value, or an empty string when cleared.',
    html: '<kc-graph label="Studio routes"></kc-graph>',
    properties: {
      items: [
        { label: 'Studio', value: 'studio', links: ['market', 'jetty'] },
        { label: 'Market', value: 'market', links: ['gallery'] },
        { label: 'Jetty', value: 'jetty', links: ['gallery'] },
        { label: 'Gallery', value: 'gallery' },
      ],
    },
    alternative: [
      'Gallery selected',
      '<kc-graph label="Studio routes" value="gallery"></kc-graph>',
    ],
    event: 'kc-change',
  },
} satisfies Partial<Record<KencanaPlusTag, Example>>
