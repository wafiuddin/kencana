<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'PadiScene' })
defineProps<{ night: boolean }>()
const id = useId()
const grains = [
  [3, 9, 22],
  [6, 15, -30],
  [8, 26, 18],
  [10, 34, -27],
  [11, 43, 22],
  [12, 50, -19],
  [11, 60, 16],
  [10, 73, 3],
]
const sprays = [
  [42, -340, -9, 0.63],
  [58, -346, -18, 0.96],
  [74, -349, -25, 0.77],
  [92, -350, -31, 1.05],
  [110, -349, -36, 0.9],
  [127, -346, -50, 0.95],
  [147, -337, -39, 1.13],
  [164, -322, -39, 0.88],
  [175, -306, -29, 1],
  [184, -286, -25, 0.88],
  [190, -261, -5, 0.76],
]
const specks = [
  [124, 295],
  [162, 339],
  [181, 305],
  [426, 369],
  [461, 354],
  [508, 302],
  [556, 310],
  [197, 101],
]
</script>

<template>
  <g>
    <defs>
      <linearGradient :id="id + '-sky'" x2="0" y2="1">
        <stop :stop-color="night ? '#192f2a' : '#e6edbf'" />
        <stop offset="1" :stop-color="night ? '#65733b' : '#fff2c2'" />
      </linearGradient>
      <linearGradient :id="id + '-husk'" x1="0" y1="0" x2=".75" y2=".6">
        <stop stop-color="#fff6be" />
        <stop offset=".58" stop-color="#f9ce4e" />
        <stop offset="1" stop-color="#c7831c" />
      </linearGradient>
      <g :id="id + '-grain'">
        <path
          d="M0 0Q-8 14 0 25Q10 14 0 0"
          :fill="'url(#' + id + '-husk)'"
          stroke="#92551c"
          stroke-width="1.25"
        />
        <path d="M0 25L-1 36" stroke="#a26a1f" stroke-width="1" />
        <path d="M0 6Q-3 15 0 20" stroke="#ffffcb" fill="none" stroke-width="1.25" />
      </g>
      <g :id="id + '-twig'">
        <path d="M0 0Q15 34 10 75" stroke="#986414" fill="none" stroke-width="2" />
        <use
          v-for="([x, y, angle], i) in grains"
          :key="i"
          :href="'#' + id + '-grain'"
          :transform="'translate(' + x + ' ' + y + ') rotate(' + angle + ')'"
        />
      </g>
      <g :id="id + '-panicle'">
        <path
          d="M0 0C7-180-52-320 60-346Q182-375 190-261"
          fill="none"
          stroke="#57681c"
          stroke-width="6"
        />
        <path
          d="M-1 0C4-180-54-320 60-346Q182-375 190-261"
          fill="none"
          stroke="#e6bc48"
          stroke-width="2"
        />
        <use
          v-for="[x, y, angle, size] in sprays"
          :key="x"
          :href="'#' + id + '-twig'"
          :transform="'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + size + ')'"
        />
      </g>
      <g :id="id + '-blade'">
        <path d="M0 0Q-28-234 75-280C10-226 32-93 0 0Z" fill="currentColor" />
        <path d="M0 0Q3-220 75-280C16-211 16-96 0 0Z" fill="#cfda6c" opacity=".6" />
      </g>
    </defs>
    <circle cx="330" cy="252" r="205" :fill="'url(#' + id + '-sky)'" />
    <circle cx="329" cy="201" r="112" :fill="night ? '#fff7d8' : '#f7d679'" />
    <circle cx="329" cy="201" r="121" fill="none" stroke="#fff4b7" />
    <path
      d="M190 183H305M224 192H268M383 203H486M423 194H522M177 275H271M196 286H244"
      fill="none"
      stroke="#ffffea"
      stroke-width="3"
      stroke-linecap="round"
      opacity=".72"
    />
    <g transform="translate(311 453)">
      <use :href="'#' + id + '-blade'" transform="rotate(-58) scale(.98)" color="#7b902c" />
      <use :href="'#' + id + '-blade'" transform="rotate(52) scale(.99)" color="#718330" />
      <use :href="'#' + id + '-blade'" transform="rotate(-8) scale(1.45)" color="#8e9e34" />
      <g transform="rotate(-11) scale(-.92 .92)">
        <use :href="'#' + id + '-panicle'" class="stem west" />
      </g>
      <g transform="rotate(13) scale(.87)">
        <use :href="'#' + id + '-panicle'" class="stem east" />
      </g>
      <g transform="rotate(-9) scale(1.11)">
        <use :href="'#' + id + '-panicle'" class="stem" />
      </g>
      <use :href="'#' + id + '-blade'" transform="rotate(-21) scale(-.78 .87)" color="#526315" />
      <use :href="'#' + id + '-blade'" transform="rotate(25) scale(.83)" color="#425e25" />
      <use :href="'#' + id + '-blade'" transform="rotate(-72) scale(.74)" color="#2e5722" />
      <use :href="'#' + id + '-blade'" transform="rotate(59) scale(.67)" color="#94a036" />
      <path d="M-17-7L-8 11H10L22-8Z" fill="#526315" />
      <path d="M-19-13Q1-8 22-14M-18-7Q1-2 20-8" stroke="#c59228" stroke-width="5" fill="none" />
    </g>
    <g :fill="night ? '#fff4b0' : '#b38e32'">
      <circle
        v-for="([x, y], i) in specks"
        :key="x"
        class="dust"
        :cx="x"
        :cy="y"
        :r="2 + (i % 3)"
        :style="{ animationDelay: -i * 0.72 + 's' }"
      />
    </g>
  </g>
</template>

<style scoped>
.stem {
  animation: bend 6.8s ease-in-out infinite;
}
.west {
  animation-delay: -0.72s;
  animation-direction: reverse;
}
.east {
  animation-delay: -1.25s;
}
.dust {
  animation: drift 5s ease-in-out infinite;
}
@keyframes bend {
  0%,
  100% {
    transform: rotate(-2deg);
  }
  45% {
    transform: rotate(3.5deg);
  }
  73% {
    transform: rotate(0.7deg);
  }
}
@keyframes drift {
  0%,
  100% {
    opacity: 0;
  }
  35% {
    opacity: 0.9;
  }
  100% {
    transform: translate(29px, -41px);
  }
}
</style>
