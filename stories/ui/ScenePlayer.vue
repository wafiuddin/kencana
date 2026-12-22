<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useTemplateRef } from 'vue'
import { KcIcon } from '../../components'

const props = defineProps<{ subject: string }>()
const stage = useTemplateRef<HTMLDivElement>('stage')
const playing = ref(false)
const visible = ref(false)
const action = computed(() => (playing.value ? 'Pause ' : 'Play ') + props.subject + ' animation')
let preference: MediaQueryList | undefined
let observer: IntersectionObserver | undefined

function followPreference() {
  playing.value = !preference?.matches
}
onMounted(() => {
  preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  followPreference()
  preference.addEventListener('change', followPreference)
  observer = new IntersectionObserver(([entry]) => {
    visible.value = entry.isIntersecting
  })
  observer.observe(stage.value!)
})
onUnmounted(() => {
  preference?.removeEventListener('change', followPreference)
  observer?.disconnect()
})
</script>

<template>
  <div class="flight" ref="stage" :class="{ resting: !playing || !visible }">
    <Transition name="page" :css="playing && visible">
      <div class="page-art" :key="subject"><slot /></div>
    </Transition>
    <button type="button" :aria-label="action" :title="action" @click="playing = !playing">
      <KcIcon :name="playing ? 'pause' : 'play'" :size="18" />
    </button>
  </div>
</template>

<style scoped>
.flight {
  position: relative;
  align-self: stretch;
  display: grid;
  align-items: center;
  min-width: 0;
  color: var(--kc-gold);
}

.page-art {
  grid-area: 1 / 1;
}
.page-art :deep(> svg) {
  display: block;
  width: 100%;
  overflow: visible;
  pointer-events: none;
}
.resting :deep(svg *) {
  animation-play-state: paused !important;
}
@media (prefers-reduced-motion: no-preference) {
  .page-leave-active {
    visibility: hidden;
  }
  .page-enter-active {
    animation: unfold 0.48s cubic-bezier(0.22, 0.72, 0.3, 1);
    transform-origin: 15% 50%;
  }
}
@keyframes unfold {
  from {
    opacity: 0;
    transform: perspective(56rem) rotateY(-26deg) translateX(5%);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
button {
  position: absolute;
  top: 1.25rem;
  right: 0;
  cursor: pointer;
  border: 1px solid var(--kc-line);
  color: var(--kc-ink);
  background: var(--kc-paper);
  border-radius: 50%;
  width: 2.5rem;
  height: 2.5rem;
  display: grid;
  place-items: center;
}
button:hover {
  background: var(--kc-tint);
  border-color: var(--kc-brand);
}
button:focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 3px;
}
@media (max-width: 48rem) {
  button {
    top: auto;
    bottom: 20%;
    right: auto;
    left: 0;
    width: 2.25rem;
    height: 2.25rem;
  }
}
</style>
