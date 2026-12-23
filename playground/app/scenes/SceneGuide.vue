<script setup lang="ts">
import { computed } from 'vue'
import { KcIcon } from '../../../components'
import {
  collectionNames,
  collections,
  themeCollections,
  type ThemeName,
} from '../../../composables/generated/tokens'
import { collectionGuide, themeGuide } from '../../../stories/ui/themeGuide'
import type { CollectionFilter } from '../../../stories/ui/collection'

const props = defineProps<{ theme: ThemeName; collection: CollectionFilter }>()
const emit = defineEmits<{ select: [theme: ThemeName] }>()
const themes = computed<readonly ThemeName[]>(() =>
  props.collection === 'all'
    ? collectionNames.flatMap((key) => collections[key])
    : collections[props.collection],
)
const index = computed(() => themes.value.indexOf(props.theme))
function step(direction: number) {
  const list = themes.value
  emit('select', list[(index.value + direction + list.length) % list.length])
}
</script>

<template>
  <section aria-label="Theme illustrations">
    <div class="guide">
      <div class="caption" aria-live="polite" aria-atomic="true">
        <div class="title">
          <span>{{ collectionGuide[themeCollections[theme]].name }}</span>
          <strong>{{ themeGuide[theme].name }}</strong>
        </div>
        <p>{{ themeGuide[theme].inspiration }}</p>
      </div>
      <div class="turn">
        <button type="button" aria-label="Previous scene" @click="step(-1)">
          <KcIcon name="arrow-left" :size="19" />
        </button>
        <span
          >{{ String(index + 1).padStart(2, '0') }} /
          {{ String(themes.length).padStart(2, '0') }}</span
        >
        <button type="button" aria-label="Next scene" @click="step(1)">
          <KcIcon name="arrow-right" :size="19" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  background: var(--kc-paper);
  border-bottom: 1px solid var(--kc-line);
}
.guide,
.caption,
.turn,
button {
  display: flex;
  align-items: center;
}
.guide {
  width: min(89%, 75rem);
  margin: auto;
  padding-block: 1.25rem;
  justify-content: space-between;
}
.guide,
.caption {
  gap: clamp(1rem, 3vw, 3rem);
}
.title {
  min-width: 8rem;
}
.title span {
  font: 650 0.6875rem/1.25 var(--kc-font);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--kc-gold-ink);
}
strong {
  display: block;
  color: var(--kc-brand);
  font: 700 1.875rem/1.15 var(--kc-display);
}
p {
  border-left: 1px solid var(--kc-line);
  padding-left: clamp(1rem, 3vw, 3rem);
  margin: 0;
  color: var(--kc-muted);
  font-size: 1rem;
  text-wrap: pretty;
  max-width: 68ch;
}
.turn {
  gap: 0.9rem;
  font: 600 0.8125rem var(--kc-font);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: var(--kc-muted);
}
button {
  cursor: pointer;
  border: 1px solid var(--kc-line);
  color: var(--kc-brand);
  background: transparent;
  border-radius: 50%;
  width: 2.75rem;
  height: 2.75rem;
  justify-content: center;
}
button:hover {
  background: var(--kc-tint);
  border-color: var(--kc-brand);
}
button:focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 3px;
}
/* Reserve three lines for the longest captions on narrow two-column layouts. */
@media (48rem < width <= 64rem) {
  .caption {
    min-height: 4.5rem;
  }
}
@media (max-width: 48rem) {
  .guide {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.75rem 0.25rem;
    padding-block: 1rem;
  }
  .caption {
    display: contents;
  }
  .title {
    min-width: 0;
  }
  p {
    grid-column: 1/-1;
    border: 0;
    padding: 0;
    font-size: 0.9375rem;
  }
  .turn {
    grid-column: 2;
    grid-row: 1;
    gap: 0.5rem;
  }
  strong {
    font-size: 1.625rem;
  }
}
@media (max-width: 23rem) {
  .turn {
    font-size: 0.75rem;
    gap: 0.3rem;
  }
  button {
    width: 2.5rem;
    height: 2.5rem;
  }
}
@container (width < 20rem) {
  .guide {
    grid-template-columns: minmax(0, 1fr);
  }
  .turn {
    grid-column: 1;
    grid-row: 2;
    justify-self: start;
  }
}
</style>
