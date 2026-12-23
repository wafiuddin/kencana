<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'CongkakScene' })
defineProps<{ night: boolean }>()
const id = useId()
const stones = [
  [-26, 2],
  [-16, -12],
  [0, -17],
  [16, -12],
  [26, 1],
  [16, 14],
  [0, 18],
  [-16, 14],
  [-8, 1],
  [8, 1],
]
</script>

<template>
  <g stroke-linejoin="round">
    <defs>
      <radialGradient :id="id + '-rug'" gradientUnits="userSpaceOnUse" cx="308" cy="150" r="535">
        <stop :stop-color="night ? '#28606c' : '#a1e3ce'" />
        <stop offset="1" :stop-color="night ? '#0e2238' : '#228486'" />
      </radialGradient>
      <pattern :id="id + '-cloth'" width="92" height="92" patternUnits="userSpaceOnUse">
        <path d="M0 46L46 0L92 46L46 92Z" fill="none" stroke="white" stroke-width="2" />
        <path d="M46 11L53 39L81 46L53 53L46 81L39 53L11 46L39 39Z" fill="white" />
      </pattern>
      <linearGradient :id="id + '-wood'" x2=".18" y2="1">
        <stop :stop-color="night ? '#af593b' : '#fbb270'" />
        <stop offset=".42" :stop-color="night ? '#6e2d29' : '#bc5c30'" />
        <stop offset="1" :stop-color="night ? '#4b1e27' : '#903819'" />
      </linearGradient>
      <radialGradient :id="id + '-pit'" cx=".5" cy="1" r=".9">
        <stop stop-color="#aa5025" />
        <stop offset=".56" stop-color="#54201c" />
        <stop offset="1" stop-color="#250f1b" />
      </radialGradient>
      <radialGradient :id="id + '-glass'" cx=".35" cy=".27" r=".8">
        <stop stop-color="#cefffd" />
        <stop offset=".33" stop-color="#55ece8" />
        <stop offset=".73" stop-color="#007c9c" />
        <stop offset="1" stop-color="#0b3d73" />
      </radialGradient>
      <radialGradient :id="id + '-shell'" cx=".35" cy=".27" r=".78">
        <stop stop-color="#ffffff" />
        <stop offset=".52" stop-color="#ffecae" />
        <stop offset="1" stop-color="#bf703b" />
      </radialGradient>
      <g :id="id + '-stone'">
        <ellipse cy="4" cx="2" rx="8.4" ry="6.8" fill="#2a111e" opacity=".6" />
        <circle r="8" />
        <circle cx="-3.5" cy="-3" r="1.8" fill="white" />
        <path d="M-3 5Q3 8 6 2Q4 5-3 5" fill="#fff" opacity=".72" />
      </g>
      <g :id="id + '-hole'">
        <ellipse rx="22" ry="19" fill="#61201c" />
        <ellipse cy="2" rx="22" ry="19" fill="#f6b577" />
        <ellipse cy=".5" rx="21.5" ry="18.5" :fill="'url(#' + id + '-pit)'" />
      </g>
      <path
        :id="id + '-face'"
        d="M-308-22Q-292-87-188-82Q0-73 188-82Q292-87 308-22Q288 82 186 76Q0 67-186 76Q-288 82-308-22Z"
      />
      <g :id="id + '-carving'" fill="#c26639" stroke="#35101b" stroke-width="1.8">
        <path
          d="M-32 1C-13 3-24-12-11-10Q-7-10-8-6Q-12-11-14-5Q-15 4-32 1ZM0-13Q12 0 0 13Q-12 0 0-13Z"
        />
        <path d="M32 1C13 3 24-12 11-10Q7-10 8-6Q12-11 14-5Q15 4 32 1Z" />
        <path d="M0-6L3 0L0 6L-3 0Z" fill="#fbcc76" stroke="none" />
      </g>
    </defs>
    <path d="M-3000-500H3000V900H-3000Z" :fill="'url(#' + id + '-rug)'" />
    <g transform="rotate(16 330 270)">
      <path d="M-3000-1400H3000V2000H-3000Z" :fill="'url(#' + id + '-cloth)'" opacity=".13" />
      <path d="M-3000 74H3000M-3000 456H3000" stroke="#073947" stroke-width="64" opacity=".65" />
      <path
        d="M-3000 49H3000M-3000 99H3000M-3000 431H3000M-3000 481H3000"
        stroke="#ffc780"
        stroke-width="3"
      />
      <path
        d="M-3000 74H3000M-3000 456H3000"
        stroke="#ffcf85"
        stroke-dasharray="3 6"
        stroke-width="25"
      />
      <path
        d="M-3000 74H3000M-3000 456H3000"
        stroke="#ffebae"
        stroke-dasharray="12 24"
        stroke-width="14"
      />
    </g>
    <g transform="translate(338 254) rotate(-18)">
      <ellipse cx="6" cy="70" rx="293" ry="83" fill="#171527" opacity=".38" />
      <path d="M-241 79L-207 126H-160L-138 85M241 79L207 126H160L138 85" fill="#2e121c" />
      <path
        d="M-308-22Q-319 134-181 117Q0 109 181 117Q319 134 308-22Z"
        fill="#531e20"
        stroke="#36131d"
        stroke-width="4"
      />
      <path
        d="M-301 11Q-281 118-184 110Q0 100 184 110Q281 118 301 11"
        stroke="#c36837"
        stroke-width="3"
        fill="none"
      />
      <use
        v-for="i in 7"
        :key="i"
        :href="'#' + id + '-carving'"
        :x="(i - 4) * 62"
        :y="89 + Math.abs(i - 4) * 1.4"
      />
      <use
        :href="'#' + id + '-face'"
        :fill="'url(#' + id + '-wood)'"
        stroke="#6b291e"
        stroke-width="5"
      />
      <use
        :href="'#' + id + '-face'"
        transform="scale(.98 .94)"
        stroke="#ffce86"
        stroke-width="2.5"
        fill="none"
      />
      <path
        d="M-181-64Q-49-56 53-65T194-63M-199 60Q-112 51 9 60T184 58M-173 0Q-102-5-64 0T175 0"
        fill="none"
        stroke="#ffa866"
        stroke-width="3"
      />
      <g v-for="side in [-1, 1]" :key="side">
        <g :transform="`translate(${side * 230} -4)`">
          <use :href="'#' + id + '-hole'" transform="scale(1.97)" />
          <use
            v-for="([x, y], i) in stones"
            :key="i"
            :href="'#' + id + '-stone'"
            :x="x"
            :y="y"
            :fill="'url(#' + id + (i % 3 === 0 ? '-shell)' : '-glass)')"
          />
        </g>
        <g v-for="i in 7" :key="i" :transform="`translate(${(i - 4) * 51} ${side * 29})`">
          <use :href="'#' + id + '-hole'" />
          <use
            :href="'#' + id + '-stone'"
            x="7"
            y="4"
            :fill="'url(#' + id + (i % 2 ? '-glass)' : '-shell)')"
          />
          <use
            v-if="i % 3 || side === 1"
            :href="'#' + id + '-stone'"
            x="-8"
            y="5"
            :fill="'url(#' + id + '-glass)'"
          />
          <use
            v-if="side === -1 && i % 2"
            :href="'#' + id + '-stone'"
            y="-10"
            :fill="'url(#' + id + '-shell)'"
          />
        </g>
      </g>
      <g v-for="i in 3" :key="i" :transform="`translate(${(i - 2) * 51} 19)`">
        <use
          class="drop"
          :style="{ animationDelay: (i - 1) * 0.62 - 3.6 + 's' }"
          :href="'#' + id + '-stone'"
          :fill="'url(#' + id + (i === 2 ? '-glass)' : '-shell)')"
        />
      </g>
    </g>
    <g :fill="'url(#' + id + '-glass)'">
      <use :href="'#' + id + '-stone'" transform="translate(499 408) scale(1.9)" />
      <use
        :href="'#' + id + '-stone'"
        transform="translate(475 431) scale(1.85)"
        :fill="'url(#' + id + '-shell)'"
      />
      <use :href="'#' + id + '-stone'" transform="translate(551 427) scale(1.9)" />
      <use :href="'#' + id + '-stone'" transform="translate(155 141) scale(1.75)" />
      <use
        :href="'#' + id + '-stone'"
        transform="translate(191 130) scale(1.8)"
        :fill="'url(#' + id + '-shell)'"
      />
    </g>
  </g>
</template>

<style scoped>
.drop {
  animation: bounce 6.8s infinite;
}
@keyframes bounce {
  0%,
  4% {
    transform: translate(45px, -139px) scale(1.5);
    opacity: 0;
    animation-timing-function: ease-in;
  }
  8% {
    opacity: 1;
  }
  14% {
    transform: translate(2px, 1px);
    animation-timing-function: ease-out;
  }
  17% {
    transform: translate(-2px, -12px);
    animation-timing-function: ease-in;
  }
  20%,
  85% {
    transform: translate(0);
    opacity: 1;
  }
  95%,
  100% {
    transform: translate(0);
    opacity: 0;
  }
}
</style>
