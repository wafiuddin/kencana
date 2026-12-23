<script setup lang="ts">
import { useId } from 'vue'
import TimberBench from '../backdrops/TimberBench.vue'

defineOptions({ name: 'LadaScene' })
defineProps<{ night: boolean }>()
const id = useId()

const spikes = [
  { x: 374, y: 37, size: 1.2, ripe: 5 },
  { x: 152, y: 105, size: 0.88, ripe: 3 },
  { x: 485, y: 134, size: 0.89, ripe: 1 },
]
const stages = ['#ce2f24', '#f27b1b', '#d5bd22', '#89af29', '#4d922e']
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient :id="id + '-shop'" gradientUnits="userSpaceOnUse" x2="0" y2="380">
        <stop :stop-color="night ? '#15192b' : '#7e3925'" />
        <stop offset=".68" :stop-color="night ? '#8e3d32' : '#ffd57c'" />
        <stop offset="1" :stop-color="night ? '#7a342e' : '#ec8e49'" />
      </linearGradient>
      <linearGradient :id="id + '-leaf'" x2=".54" y2="1">
        <stop :stop-color="night ? '#477641' : '#97b933'" />
        <stop offset=".46" :stop-color="night ? '#174938' : '#417e29'" />
        <stop offset="1" stop-color="#0e3d2c" />
      </linearGradient>
      <linearGradient :id="id + '-wood'" x2=".2" y2="1">
        <stop stop-color="#8d391a" />
        <stop offset=".28" stop-color="#f1b34d" />
        <stop offset=".5" stop-color="#ca6127" />
        <stop offset="1" stop-color="#72331f" />
      </linearGradient>
      <radialGradient :id="id + '-skin'" cx=".34" cy=".28" r=".73">
        <stop stop-color="#ffffa2" stop-opacity=".38" />
        <stop offset=".56" stop-color="#f7ae49" stop-opacity="0" />
        <stop offset=".92" stop-color="#2f0b1b" stop-opacity=".5" />
        <stop offset="1" stop-color="#451320" stop-opacity=".28" />
      </radialGradient>
      <g :id="id + '-blade'">
        <path
          d="M0 0C-53-26-97 48-41 110Q-13 141 0 176Q104 34 45 3Q20-10 0 0Z"
          :fill="'url(#' + id + '-leaf)'"
          stroke="#123f22"
          stroke-width="3"
        />
        <path d="M0 0Q14 64 0 176Q-6 134-43 85Q-83 18 0 0" fill="#d6e85e" opacity=".14" />
        <path
          d="M0 0Q14 68 0 176 M0 0Q48 28 40 90M0 0Q-42 31-32 103 M4 53Q34 66 24 125 M4 58Q-25 75-16 115"
          fill="none"
          stroke="#cee265"
          stroke-width="2.8"
          opacity=".72"
        />
        <path d="M-51 63Q-63 20-18 5Q-55 26-51 63" fill="#f1fda4" opacity=".42" />
      </g>
      <g :id="id + '-berry'">
        <circle r="15.5" fill="currentColor" />
        <circle r="15.5" :fill="'url(#' + id + '-skin)'" />
        <path d="M-10-4Q-9-9-4-10" stroke="#fff4b5" stroke-width="3" fill="none" opacity=".7" />
        <circle r="2.3" cx="5" cy="6" fill="#46240e" opacity=".54" />
      </g>
      <g :id="id + '-grain'">
        <path
          d="M-9 1L-7-6L0-9L7-7L10 1L6 7L-1 10L-7 7Z"
          fill="#312024"
          stroke="#231322"
          stroke-width="1.6"
        />
        <path
          d="M-6 1L-5-4L1-6M4-4L6 0M-1-2L-3 3L1 6"
          stroke="#94715a"
          stroke-width="1.7"
          fill="none"
        />
      </g>
      <pattern :id="id + '-pepper'" width="41" height="32" patternUnits="userSpaceOnUse">
        <rect width="41" height="32" fill="#221319" />
        <use :href="'#' + id + '-grain'" transform="translate(10 7) rotate(20)" />
        <use :href="'#' + id + '-grain'" transform="translate(30 8) rotate(-44)" />
        <use :href="'#' + id + '-grain'" transform="translate(0 24)" />
        <use :href="'#' + id + '-grain'" transform="translate(41 24)" />
        <use :href="'#' + id + '-grain'" transform="translate(20 23) rotate(-17)" />
      </pattern>
    </defs>
    <path d="M-3000-500H3000V400H-3000Z" :fill="'url(#' + id + '-shop)'" />
    <path
      d="M-3000 359Q-92 331 122 311T436 316T781 299H3000V400H-3000Z"
      fill="#863827"
      opacity=".56"
    />
    <path d="M-3000 31H3000M33-480V392M640-480V392" stroke="#502322" stroke-width="41" />
    <path d="M-3000 47H3000M48-480V392M624-480V392" stroke="#ab5828" stroke-width="7" />
    <path d="M-3000-360H3000V57H-3000Z" fill="#973529" />
    <g v-for="i in 22" :key="i" :transform="'translate(' + (i * 84 - 682) + ' 0)'">
      <path
        d="M-42-360H42V56A42 42 0 0 1-42 56Z"
        :fill="i % 2 ? '#b53320' : '#f9c45f'"
        :opacity="night ? 0.47 : 1"
      />
      <path d="M-41 55Q0 104 41 55" stroke="#ec8b38" stroke-width="5" fill="none" />
    </g>
    <g>
      <path
        d="M-125 293Q51 24 152 105Q189-14 374 37Q496 51 485 134Q688 96 817 283M374 37Q310-11 288-217M485 134Q443 307 650 326"
        stroke="#32451c"
        stroke-width="19"
        fill="none"
      />
      <path
        d="M-125 289Q51 20 152 101Q189-18 374 33Q496 47 485 130Q688 92 817 279M374 33Q310-15 288-221"
        stroke="#8da432"
        stroke-width="5"
        fill="none"
      />
      <use :href="'#' + id + '-blade'" transform="translate(365 32) rotate(-98) scale(1.18)" />
      <use :href="'#' + id + '-blade'" transform="translate(333 39) rotate(72) scale(1.39)" />
      <use :href="'#' + id + '-blade'" transform="translate(183 72) rotate(57) scale(1.26)" />
      <use :href="'#' + id + '-blade'" transform="translate(154 98) rotate(20) scale(1.24)" />
      <use :href="'#' + id + '-blade'" transform="translate(376 36) rotate(-42) scale(1.17)" />
      <use :href="'#' + id + '-blade'" transform="translate(348 32) rotate(22) scale(1.43)" />
      <use :href="'#' + id + '-blade'" transform="translate(497 124) rotate(-36) scale(1.34)" />
      <use :href="'#' + id + '-blade'" transform="translate(486 208) rotate(-60) scale(1.41)" />
      <use :href="'#' + id + '-blade'" transform="translate(477 194) rotate(30) scale(1.02)" />
    </g>
    <TimberBench :night="night" transform="translate(0 384)" />
    <g
      v-for="({ x, y, size, ripe }, index) in spikes"
      :key="x"
      :transform="'translate(' + x + ' ' + y + ') scale(' + size + ')'"
    >
      <g class="spike" :style="{ animationDelay: -index * 1.7 + 's' }">
        <path d="M0 0Q-11 23 0 65T-11 192" stroke="#537222" stroke-width="9" fill="none" />
        <path d="M-2 0Q-10 15-4 33" stroke="#dbcc69" stroke-width="3" fill="none" />
        <g
          v-for="i in 8"
          :key="i"
          :color="stages[Math.min(4, Math.max(0, i - ripe))]"
          :transform="
            'translate(' +
            (7 - (i - 3) ** 2 * 0.64) +
            ' ' +
            (12 + i * 21) +
            ') scale(' +
            (1.1 - i * 0.024) +
            ')'
          "
        >
          <use :href="'#' + id + '-berry'" x="-16" />
          <use :href="'#' + id + '-berry'" x="13" y="2" />
          <use :href="'#' + id + '-berry'" :x="i % 2 ? 2 : -3" y="10" />
        </g>
        <use :href="'#' + id + '-berry'" x="-12" y="209" color="#8eaa29" />
      </g>
    </g>
    <ellipse cx="337" cy="462" rx="266" ry="41" fill="#331124" opacity=".56" />
    <path
      d="M302 415L548 363Q586 349 606 367T591 398L323 457Z"
      :fill="'url(#' + id + '-wood)'"
      stroke="#642620"
      stroke-width="3"
    />
    <path d="M390 412L560 372" stroke="#ffd995" stroke-width="4" />
    <path
      d="M69 414Q102 356 218 355Q399 347 410 398L393 437Q212 502 69 414"
      fill="#74301d"
      stroke="#eba653"
      stroke-width="8"
    />
    <path
      d="M79 419Q116 411 170 369Q229 308 312 368Q346 390 394 411L389 441L180 462Z"
      :fill="'url(#' + id + '-pepper)'"
    />
    <use
      v-for="i in 15"
      :key="i"
      :href="'#' + id + '-grain'"
      :transform="
        'translate(' + (i * 17 + 102) + ' ' + (350 + (i - 8) ** 2 * 1.08 + (i % 3) * 3) + ')'
      "
    />
    <path
      d="M68 413Q269 468 409 399Q405 439 359 464Q207 522 68 413"
      :fill="'url(#' + id + '-wood)'"
      stroke="#5f251a"
      stroke-width="4"
    />
    <path d="M68 413Q269 468 409 399" stroke="#ffc873" stroke-width="8" fill="none" />
    <path
      d="M132 450Q206 480 339 447 M289 467Q351 457 375 437"
      stroke="#7b3116"
      stroke-width="3"
      fill="none"
    />
    <use
      v-for="i in 9"
      :key="i"
      :href="'#' + id + '-grain'"
      :transform="
        'translate(' + (391 + i * 20) + ' ' + (431 + ((i * 17) % 61)) + ') rotate(' + i * 43 + ')'
      "
    />
  </g>
</template>

<style scoped>
.spike {
  animation: sway 5s ease-in-out infinite;
}
@keyframes sway {
  0%,
  100% {
    transform: rotate(-5deg);
  }
  50% {
    transform: rotate(6deg);
  }
}
</style>
