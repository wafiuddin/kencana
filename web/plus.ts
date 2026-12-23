import {
  KcLineChart,
  KcAreaChart,
  KcSparkline,
  KcDonutChart,
  KcPieChart,
  KcScatterChart,
  KcGauge,
  KcGraph,
} from './charts.js'
import {
  KcChat,
  KcChatMessage,
  KcChatComposer,
  KcPresence,
  KcTypingIndicator,
  KcReactions,
} from './chat.js'
import { KcStat, KcEmptyState, KcCodeBlock, KcHighlight } from './tools.js'
import { iconPaths } from './base.js'
import { extraIcons } from '../utils/extra-icons.js'
export { extraIcons, extraMotifs } from '../utils/extra-icons.js'
export type { ExtraIconName, KencanaIconName } from '../utils/extra-icons.js'
export type * from '../types/chat.js'
export type * from '../types/charts.js'

/** Install before upgrading any icon-bearing controls. */
export function defineExtraIcons(): void {
  Object.assign(iconPaths, extraIcons)
}

const definitions = {
  'kc-line-chart': KcLineChart,
  'kc-area-chart': KcAreaChart,
  'kc-sparkline': KcSparkline,
  'kc-donut-chart': KcDonutChart,
  'kc-pie-chart': KcPieChart,
  'kc-scatter-chart': KcScatterChart,
  'kc-gauge': KcGauge,
  'kc-graph': KcGraph,
  'kc-chat': KcChat,
  'kc-chat-message': KcChatMessage,
  'kc-chat-composer': KcChatComposer,
  'kc-presence': KcPresence,
  'kc-typing-indicator': KcTypingIndicator,
  'kc-reactions': KcReactions,
  'kc-stat': KcStat,
  'kc-empty-state': KcEmptyState,
  'kc-code-block': KcCodeBlock,
  'kc-highlight': KcHighlight,
}

export type KencanaPlusTag = keyof typeof definitions
export type KencanaPlusElements = {
  [Tag in KencanaPlusTag]: InstanceType<(typeof definitions)[Tag]>
}
declare global {
  // The DOM combines this augmentation with the built-in element types.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface HTMLElementTagNameMap extends KencanaPlusElements {}
}

function names() {
  return Object.freeze(Object.keys(definitions) as KencanaPlusTag[])
}
export const plusTagNames: readonly KencanaPlusTag[] = /* @__PURE__ */ names()

function register<T extends KencanaPlusTag>(tag: T, element: (typeof definitions)[T]) {
  const registry = globalThis.customElements
  if (registry && !registry.get(tag)) registry.define(tag, element)
}

/** Call once in a browser entry point. Importing in Node doesn't register elements. */
export function defineKencanaPlus(): void {
  defineExtraIcons()
  for (const tag of plusTagNames) register(tag, definitions[tag])
}

export const defineLineChart = () => register('kc-line-chart', KcLineChart)
export const defineAreaChart = () => register('kc-area-chart', KcAreaChart)
export const defineSparkline = () => register('kc-sparkline', KcSparkline)
export const defineDonutChart = () => register('kc-donut-chart', KcDonutChart)
export const definePieChart = () => register('kc-pie-chart', KcPieChart)
export const defineScatterChart = () => register('kc-scatter-chart', KcScatterChart)
export const defineGauge = () => register('kc-gauge', KcGauge)
export const defineGraph = () => register('kc-graph', KcGraph)
export const defineChat = () => register('kc-chat', KcChat)
export const defineChatMessage = () => register('kc-chat-message', KcChatMessage)
export const defineChatComposer = () => register('kc-chat-composer', KcChatComposer)
export const definePresence = () => register('kc-presence', KcPresence)
export const defineTypingIndicator = () => register('kc-typing-indicator', KcTypingIndicator)
export const defineReactions = () => register('kc-reactions', KcReactions)
export const defineStat = () => register('kc-stat', KcStat)
export const defineEmptyState = () => register('kc-empty-state', KcEmptyState)
export const defineCodeBlock = () => register('kc-code-block', KcCodeBlock)
export const defineHighlight = () => register('kc-highlight', KcHighlight)
