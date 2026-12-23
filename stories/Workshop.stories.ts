import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { h, ref } from 'vue'
import { defineKencana } from '../web/index'

const meta = {
  title: 'Components/Guides/Workshop',
  parameters: { controls: { disable: true } },
} satisfies Meta
export default meta

export const WeavingKit: StoryObj<typeof meta> = {
  render: () => ({
    setup() {
      defineKencana()
      const items = ['Dried pandan strips', 'Bamboo ruler', 'Small scissors']
      const packed = ref([true, false, false])
      return () => {
        const count = packed.value.filter(Boolean).length
        const ready = count === items.length
        return h('div', { class: 'kc-story-stack', style: { maxWidth: '26rem' } }, [
          h('kc-card', { raised: true }, [
            h('span', { slot: 'header' }, 'Pandan weaving kit'),
            h('div', { class: 'kc-story-stack' }, [
              h('div', { class: 'kc-story-row' }, [
                h('kc-avatar', { name: 'Hana Ismail', decorative: true }),
                h('span', 'Hana Ismail · Kuching'),
              ]),
              h('kc-progress', {
                label: `${count} of ${items.length} packed`,
                value: (100 * count) / items.length,
              }),
              h('kc-divider', { motif: 'anyaman', decorative: true }),
              h(
                'div',
                items.map((label, index) =>
                  h('kc-checkbox', {
                    key: label,
                    label,
                    checked: packed.value[index],
                    'onKc-change': (event: CustomEvent<boolean>) => {
                      packed.value[index] = event.detail
                    },
                  }),
                ),
              ),
            ]),
            h(
              'kc-button',
              {
                slot: 'footer',
                variant: ready ? 'secondary' : 'primary',
                onClick: () => packed.value.fill(!ready),
              },
              ready ? 'Start over' : 'Pack all',
            ),
            h(
              'kc-badge',
              { slot: 'footer', dot: true, tone: ready ? 'good' : 'neutral' },
              ready ? 'Ready to weave' : 'Packing',
            ),
          ]),
        ])
      }
    },
  }),
}
