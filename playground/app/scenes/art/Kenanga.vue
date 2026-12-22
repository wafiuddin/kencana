<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'KenangaScene' })
defineProps<{ night: boolean }>()
const id = useId()
const flowers = [
  [419, 198, 0.72, -21],
  [405, 314, 1.05, 7],
  [222, 227, 1.09, -17],
]
const petals = [
  [145, 1, 0.89],
  [-144, -0.95, 0.76],
  [77, 1, 1],
  [-71, -1, 0.92],
  [-23, 1, 1],
  [26, -1, 1.1],
]
const pollen = [
  [206, 373],
  [223, 392],
  [245, 375],
  [280, 412],
  [467, 401],
  [495, 381],
  [301, 407],
]
</script>

<template>
  <g>
    <defs>
      <linearGradient :id="id + '-gold'" x1=".18" x2=".65" y2=".95">
        <stop stop-color="#fff19f" />
        <stop offset=".32" :stop-color="night ? '#ffb627' : '#ffcf23'" />
        <stop offset=".76" stop-color="#e99215" />
        <stop offset="1" stop-color="#ffe873" />
      </linearGradient>
      <g :id="id + '-ribbon'">
        <path
          d="M0 2C-33 32-24 69-6 89Q19 113-4 144C53 108 3 87 15 58Q35 16 0 2Z"
          :fill="'url(#' + id + '-gold)'"
          stroke="#aa5b0e"
          stroke-width="2"
        />
        <path d="M-4 144C37 89-30 93 2 8C-16 90 40 102-4 144" fill="#fff4af" />
        <path d="M0 1Q29 15 11 57Q1 77 16 99Q-8 79 6 47Q13 21 0 1" fill="#bf680f" />
      </g>
      <g :id="id + '-leaf'">
        <path
          d="M0 0C-60 61 20 153 36 164C78 65 59 18 0 0Z"
          fill="currentColor"
          stroke="#8aa255"
          stroke-width="2"
        />
        <path d="M1 1Q8 104 36 164Q17 132 1 1" fill="#d5ce74" />
        <path
          d="M8 49Q-9 39-15 25M13 75Q-5 62-20 47M17 99L-11 78M21 120L1 105M6 35Q23 28 27 19M11 62Q36 49 42 33M16 87Q39 75 49 58M23 115Q41 106 48 89M29 133L42 117"
          fill="none"
          stroke="#e2cf71"
          stroke-width="1.5"
        />
      </g>
    </defs>
    <circle cx="330" cy="252" r="205" :fill="night ? '#2a301e' : '#ffedb6'" />
    <path
      d="M151 259Q146 145 280 83M285 430Q467 475 512 280"
      stroke="var(--kc-gold)"
      stroke-dasharray=".1 9"
      stroke-linecap="round"
      stroke-width="3"
      fill="none"
    />
    <path
      d="M502 215C456 121 367 119 276 148Q209 165 164 156M406 133Q336 104 308 66"
      stroke="#5d5820"
      stroke-width="9"
      fill="none"
    />
    <path
      d="M500 218C454 123 367 121 276 151Q209 168 164 159"
      stroke="#af992d"
      stroke-width="2"
      fill="none"
    />
    <use
      :href="'#' + id + '-leaf'"
      transform="translate(339 97) rotate(139) scale(.63)"
      color="#688d2d"
    />
    <use
      :href="'#' + id + '-leaf'"
      transform="translate(379 125) rotate(-110) scale(.95)"
      color="#456c32"
    />
    <use
      :href="'#' + id + '-leaf'"
      transform="translate(463 173) rotate(-93) scale(.91)"
      color="#214937"
    />
    <use :href="'#' + id + '-leaf'" transform="translate(329 134) rotate(106)" color="#639642" />
    <use
      :href="'#' + id + '-leaf'"
      transform="translate(284 149) rotate(133) scale(.9)"
      color="#365f28"
    />
    <use
      :href="'#' + id + '-leaf'"
      transform="translate(230 162) rotate(76) scale(.87)"
      color="#174d34"
    />
    <use
      :href="'#' + id + '-leaf'"
      transform="translate(203 160) rotate(38) scale(.86)"
      color="#627f26"
    />
    <use :href="'#' + id + '-leaf'" transform="translate(472 180) rotate(-33)" color="#547f35" />
    <use
      :href="'#' + id + '-leaf'"
      transform="translate(358 139) rotate(-5) scale(1.34)"
      color="#285929"
    />
    <use
      :href="'#' + id + '-leaf'"
      transform="translate(278 155) rotate(24) scale(1.28)"
      color="#38692f"
    />
    <path
      d="M252 158Q263 199 222 236M386 130Q379 192 413 198M466 175Q494 272 404 315"
      fill="none"
      stroke="#586b1e"
      stroke-width="6"
    />
    <g
      v-for="([x, y, scale, angle], i) in flowers"
      :key="x"
      :transform="'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + scale + ')'"
    >
      <g class="flower" :style="{ animationDelay: -i * 1.9 + 's' }">
        <g
          v-for="([rotation, width, length], index) in petals"
          :key="rotation"
          :transform="'rotate(' + rotation + ') scale(' + width + ' ' + length + ')'"
        >
          <use
            class="petal"
            :href="'#' + id + '-ribbon'"
            :style="{ animationDelay: -(index + i) * 0.7 + 's' }"
          />
        </g>
        <circle r="19" fill="#ba790d" stroke="#ffd84a" stroke-width="4" />
        <circle
          v-for="dot in 10"
          :key="dot"
          r="3.4"
          cx="14"
          :transform="'rotate(' + dot * 36 + ')'"
          fill="#f5b726"
        />
        <circle r="9" fill="#586416" stroke="#ecd647" stroke-width="2" />
      </g>
    </g>
    <g fill="var(--kc-gold)">
      <circle
        v-for="([x, y], i) in pollen"
        :key="x"
        class="pollen"
        :cx="x"
        :cy="y"
        :r="2 + (i % 3)"
        :style="{ animationDelay: -i * 0.83 + 's' }"
      />
    </g>
  </g>
</template>

<style scoped>
.flower {
  animation: sway 7s ease-in-out infinite;
}
.petal {
  animation: curl 5s ease-in-out infinite;
}
.pollen {
  animation: sail 6s ease-in-out infinite;
}
@keyframes sway {
  50% {
    transform: rotate(-8deg);
  }
}
@keyframes curl {
  50% {
    transform: rotate(7deg) scaleX(1.13);
  }
}
@keyframes sail {
  0%,
  100% {
    opacity: 0;
  }
  40% {
    opacity: 1;
  }
  100% {
    transform: translate(-50px, 39px);
  }
}
</style>
