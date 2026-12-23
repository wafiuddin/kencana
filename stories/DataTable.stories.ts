import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcBadge from '../components/KcBadge.vue'
import KcDataTable from '../components/widget/KcDataTable.vue'
import type { KcSort } from '../types/table'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Widgets/Data table',
  component: KcDataTable,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: { code: webExamples.table, language: 'html' },
      description: {
        component:
          'Use a table to compare small sets of records. Each sortable header cycles through ascending, descending and original order. Assign columns and rows as properties. Listen for kc-change to read the sort order. Give each row a unique id or set row-key. Use slot="cell-status-bay" for the status of the row with id "bay" or slot="empty" for an empty result.',
      },
    },
  },
  args: {
    caption: 'Launch sites',
    columns: [
      { key: 'site', label: 'Location', sortable: true },
      { key: 'exposure', label: 'Exposure' },
      { key: 'wind', label: 'Wind (km/h)', align: 'end', sortable: true },
      { key: 'status', label: 'Status', sortable: true },
    ],
    rows: [
      { id: 'bay', site: 'Teluk Bahang', exposure: 'East', wind: 18, status: 'Open' },
      { id: 'ridge', site: 'East Ridge', exposure: 'North', wind: 26, status: 'Caution' },
      { id: 'pier', site: 'North Pier', exposure: 'West', wind: 8, status: 'Open' },
      {
        id: 'park',
        site: 'Pantai Cahaya Bulan',
        exposure: 'South',
        wind: null,
        status: 'Closed',
      },
    ],
    sort: null,
  },
  argTypes: {
    sort: { control: 'object' },
  },
  render: (args) => {
    const [, update] = useArgs()
    return {
      components: { KcDataTable, KcBadge },
      setup: () => ({ args, change: (sort: KcSort) => update({ sort }) }),
      template: `
        <div style="max-width: 46rem; margin-inline: auto">
          <KcDataTable v-bind="args" @update:sort="change">
            <template #cell-status="{ value }">
              <KcBadge dot :tone="value === 'Open' ? 'good' : value === 'Closed' ? 'neutral' : 'caution'">
                {{ value }}
              </KcBadge>
            </template>
          </KcDataTable>
        </div>
      `,
    }
  },
} satisfies Meta<typeof KcDataTable>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}
export const Sorted: Story = { args: { sort: { key: 'wind', direction: 'asc' } } }
export const Empty: Story = {
  args: { rows: [], emptyText: 'No launch sites match this forecast.' },
}

export const Selection: Story = {
  name: 'Selection and filtering',
  parameters: {
    controls: { disable: true },
    docs: { source: { code: webExamples.advancedTable, language: 'html' } },
  },
  render: () => ({ components: { WebSample }, template: '<WebSample kind="advancedTable" />' }),
}
