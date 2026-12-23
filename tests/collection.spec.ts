import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import CollectionSample from '../stories/ui/CollectionSample.vue'
import {
  collectionExamples,
  specimen,
  type CollectionTag,
} from '../stories/ui/collectionExamples'

const samples = {
  'kc-slider': 'KcSlider',
  'kc-rating': 'KcRating',
  'kc-transfer-list': 'KcTransferList',
  'kc-toggle-button': 'KcToggleButton',
  'kc-button-group': 'KcButtonGroup',
  'kc-app-bar': 'KcAppBar',
  'kc-bottom-navigation': 'KcBottomNavigation',
  'kc-link': 'KcLink',
  'kc-fab': 'KcFab',
  'kc-speed-dial': 'KcSpeedDial',
  'kc-popover': 'KcPopover',
  'kc-menubar': 'KcMenubar',
  'kc-backdrop': 'KcBackdrop',
  'kc-chip': 'KcChip',
  'kc-list': 'KcList',
  'kc-typography': 'KcTypography',
  'kc-timeline': 'KcTimeline',
  'kc-tree-view': 'KcTreeView',
  'kc-bar-chart': 'KcBarChart',
  'kc-avatar-group': 'KcAvatarGroup',
  'kc-circular-progress': 'KcCircularProgress',
  'kc-box': 'KcBox',
  'kc-paper': 'KcPaper',
  'kc-container': 'KcContainer',
  'kc-stack': 'KcStack',
  'kc-grid': 'KcGrid',
  'kc-masonry': 'KcMasonry',
  'kc-image-list': 'KcImageList',
  'kc-line-chart': 'KcLineChart',
  'kc-area-chart': 'KcAreaChart',
  'kc-sparkline': 'KcSparkline',
  'kc-donut-chart': 'KcDonutChart',
  'kc-pie-chart': 'KcPieChart',
  'kc-scatter-chart': 'KcScatterChart',
  'kc-gauge': 'KcGauge',
  'kc-graph': 'KcGraph',
  'kc-chat': 'KcChat',
  'kc-chat-message': 'KcChatMessage',
  'kc-chat-composer': 'KcChatComposer',
  'kc-presence': 'KcPresence',
  'kc-typing-indicator': 'KcTypingIndicator',
  'kc-reactions': 'KcReactions',
  'kc-stat': 'KcStat',
  'kc-empty-state': 'KcEmptyState',
  'kc-code-block': 'KcCodeBlock',
  'kc-highlight': 'KcHighlight',
} satisfies Record<CollectionTag, string>

for (const tag of Object.keys(samples) as CollectionTag[]) {
  it('renders both examples and the matching HTML for ' + samples[tag], async () => {
    const sample = mount(CollectionSample, { props: { tag }, attachTo: document.body })
    for (const alternate of [false, true]) {
      await sample.setProps({ alternate })
      const host = sample.get(tag).element
      expect(host.shadowRoot?.childElementCount).toBeTruthy()
      const { code, html, properties } = specimen(tag, alternate)
      expect(code).toContain(html)
      for (const [key, value] of Object.entries(properties)) {
        expect(Reflect.get(host, key)).toEqual(value)
        expect(code).toContain('control.' + key + ' = ')
      }
      expect(collectionExamples[tag].guide).toBeTruthy()
    }
    sample.unmount()
  })
}
