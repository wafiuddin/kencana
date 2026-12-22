import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcBadge from '../components/KcBadge.vue'
import KcDataTable from '../components/widget/KcDataTable.vue'
import type { KcSort } from '../types/table'

const meta = {
  title: 'Widgets/Data table',
  component: KcDataTable,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use a table to compare small sets of records. Each sortable header cycles through ascending, descending and original order. Bind v-model:sort to manage the order from outside. Provide a unique id or set rowKey to another field. A cell slot such as #cell-status receives row, column and value. The #empty slot replaces the empty message.',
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
