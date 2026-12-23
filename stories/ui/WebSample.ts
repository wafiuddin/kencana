import { defineComponent, h, onMounted, ref, type PropType } from 'vue'
import { defineKencana } from '../../web/index'

const examples = {
  breadcrumb: () =>
    h('kc-breadcrumb', {
      items: [{ label: 'Workshops', href: '#components' }, { label: 'Weaving' }],
    }),
  dropdown: () => {
    const choice = ref('')
    return () =>
      h('div', [
        h('kc-dropdown', {
          label: 'Export',
          items: [
            { label: 'Print', value: 'print' },
            { label: 'Save PDF', value: 'pdf' },
          ],
          'onKc-change': (e: CustomEvent<string>) => (choice.value = e.detail),
        }),
        h('output', choice.value && ' Selected ' + choice.value),
      ])
  },
  tooltip: () =>
    h('kc-tooltip', { label: 'Includes all workshop materials' }, 'What’s included?'),
  skeleton: () => h('kc-skeleton', { label: 'Loading workshops', lines: 3 }),
  toast: () => overlay('kc-toast', 'Save draft', 'Draft saved'),
  drawer: () => overlay('kc-drawer', 'Review kit', 'Cotton thread, a shuttle and a small loom.'),
}
function overlay(tag: 'kc-toast' | 'kc-drawer', action: string, message: string) {
  const open = ref(false)
  const close = () => (open.value = false)
  return () =>
    h('div', [
      h('kc-button', { onClick: () => (open.value = true) }, action),
      h(
        tag,
        {
          open: open.value,
          title: tag === 'kc-drawer' ? 'Workshop kit' : undefined,
          'onKc-dismiss': close,
          'onKc-close': close,
        },
        message,
      ),
    ])
}

// Register before Vue patches arrays into the DOM. The server outputs no interactive controls.
export default defineComponent({
  name: 'WebSample',
  props: { kind: { type: String as PropType<keyof typeof examples>, required: true } },
  setup(props) {
    const mounted = ref(false)
    onMounted(() => {
      defineKencana()
      mounted.value = true
    })
    const sample = examples[props.kind]()
    return () => (mounted.value ? (typeof sample === 'function' ? sample() : sample) : null)
  },
})
