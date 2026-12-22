<script setup lang="ts">
import { onMounted, onUnmounted, ref, useId } from 'vue'
import { KcIcon } from '../../index'
import flight from '../../assets/brand/flight.svg'

defineProps<{ night: boolean }>()
const id = useId()
const playing = ref(false)
let preference: MediaQueryList | undefined

function followPreference() {
  playing.value = !preference?.matches
}
onMounted(() => {
  preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  followPreference()
  preference.addEventListener('change', followPreference)
})
onUnmounted(() => preference?.removeEventListener('change', followPreference))
</script>

<template>
  <div class="flight">
    <svg
      class="wau"
      :class="{ playing }"
      viewBox="0 0 660 540"
      fill="none"
      role="img"
      aria-label="A green and gold wau bulan with a crescent tail flying above a riverside village"
    >
      <defs>
        <linearGradient :id="id + '-wash'" x2="0" y2="1">
          <stop stop-color="var(--kc-gold)" stop-opacity=".28" />
          <stop offset=".9" stop-color="var(--kc-gold)" stop-opacity=".03" />
        </linearGradient>
        <g :id="id + '-cloud'" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">
          <path
            d="M-110 14H98M-81 6h24c6-14 24-20 36-12 16-40 61-31 66 1 19-11 33 3 38 11H47M-34 6h21c14-31 47-21 43 0h-11M-15 22h91M-48 22h16M-95 6h6"
          />
        </g>
        <g :id="id + '-tassel'">
          <path d="M0 0Q4 10 0 21" stroke="#aa6424" stroke-width="2" />
          <path
            d="M0 17q-9 9-10 38 10 7 20 0Q9 27 0 17"
            fill="#b44725"
            stroke="#e8ac47"
            stroke-width="1.5"
          />
          <path d="M-2 22-5 53M2 22 4 54M0 26v28" stroke="#ffb168" stroke-width="1.5" />
          <circle cy="15" r="5" fill="#f7c768" stroke="#ae682b" />
        </g>
        <path
          :id="id + '-bird'"
          d="M-19 -2Q-6 -3 0 4Q4 -7 22 -10Q7 -4 1 9Q-6 1 -19 -2"
          fill="var(--kc-ink)"
        />
      </defs>

      <g transform="translate(334 232)">
        <circle r="194" :fill="'url(#' + id + '-wash)'" />
        <g stroke="currentColor" opacity=".6">
          <circle r="194" />
          <circle r="201" stroke-dasharray=".1 6" stroke-linecap="round" stroke-width="2" />
        </g>
        <g opacity=".7">
          <use :href="'#' + id + '-cloud'" transform="translate(-233 -95) scale(.84)" />
          <use :href="'#' + id + '-cloud'" transform="translate(220 93) scale(1.14)" />
          <use :href="'#' + id + '-cloud'" transform="translate(-230 158) scale(.75)" />
        </g>
        <g v-if="night" fill="currentColor">
          <path
            v-for="[x, y, size] in [
              [-277, 18, 0.9],
              [-178, -155, 0.65],
              [201, -123, 1],
              [253, -153, 0.5],
              [258, 40, 0.7],
              [-124, 193, 0.52],
            ]"
            :key="x"
            :transform="'translate(' + x + ' ' + y + ') scale(' + size + ')'"
            d="M0-11Q1-1 9 0Q1 1 0 11Q-1 1-9 0Q-1-1 0-11"
          />
        </g>
        <g v-else opacity=".74">
          <use :href="'#' + id + '-bird'" transform="translate(229 -134) rotate(6) scale(.81)" />
          <use :href="'#' + id + '-bird'" transform="translate(272 -159) rotate(-5) scale(.55)" />
          <use :href="'#' + id + '-bird'" transform="translate(280 -119) scale(.39)" />
        </g>
        <g class="wind">
          <path
            class="thread"
            d="M0 0C-198 142-75 260-410 350Q-725 435-890 555"
            stroke="var(--kc-gold-ink)"
            stroke-width="1.35"
          />
          <g class="kite">
            <image :href="flight" x="-250" y="-200" width="500" height="400" />
            <g transform="translate(-238 1)">
              <use class="fringe left" :href="'#' + id + '-tassel'" />
            </g>
            <g transform="translate(238 1)">
              <use class="fringe" :href="'#' + id + '-tassel'" />
            </g>
            <g transform="translate(0 186) scale(.72)">
              <use class="fringe tail" :href="'#' + id + '-tassel'" />
            </g>
          </g>
        </g>
      </g>
    </svg>
    <button
      type="button"
      :aria-label="playing ? 'Pause wau animation' : 'Play wau animation'"
      :title="playing ? 'Pause wau animation' : 'Play wau animation'"
      @click="playing = !playing"
    >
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
.wau {
  display: block;
  width: 100%;
  overflow: visible;
  pointer-events: none;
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
/* The line and kite swing about the same fixed point on the bank.
   The frame banks at the bridle, while each tassel trails its own wingtip. */
.wind {
  transform-origin: -410px 350px;
  animation: lift 10s ease-in-out infinite;
}
.kite {
  transform: rotate(-14deg);
  animation: bank 7s ease-in-out infinite;
}
.fringe {
  transform: rotate(15deg);
  animation: flutter 2.7s ease-in-out infinite;
}
.left {
  animation-delay: -0.64s;
}
.tail {
  animation-delay: -1.35s;
  animation-duration: 3.3s;
}
.wau:not(.playing) .wind,
.wau:not(.playing) .kite,
.wau:not(.playing) .fringe {
  animation-play-state: paused;
}
@keyframes lift {
  0%,
  100% {
    transform: rotate(0deg);
  }
  27% {
    transform: rotate(-3.2deg);
  }
  45% {
    transform: rotate(-1.4deg);
  }
  62% {
    transform: rotate(-2.4deg);
  }
  85% {
    transform: rotate(2.5deg);
  }
}
@keyframes bank {
  0%,
  100% {
    transform: rotate(-14deg);
  }
  35% {
    transform: rotate(-6deg);
  }
  72% {
    transform: rotate(-21deg);
  }
}
@keyframes flutter {
  0%,
  100% {
    transform: rotate(15deg);
  }
  45% {
    transform: rotate(35deg);
  }
  75% {
    transform: rotate(9deg);
  }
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
