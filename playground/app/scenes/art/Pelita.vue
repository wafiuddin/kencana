<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'PelitaScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient :id="id + '-evening'" x2="0" y2="1">
        <stop :stop-color="night ? '#160d33' : '#482657'" />
        <stop offset=".6" :stop-color="night ? '#422753' : '#be5371'" />
        <stop offset="1" :stop-color="night ? '#9e4172' : '#ffb865'" />
      </linearGradient>
      <radialGradient :id="id + '-light'">
        <stop stop-color="#fff590" stop-opacity=".96" />
        <stop offset=".27" stop-color="#ffaf23" stop-opacity=".7" />
        <stop offset=".6" stop-color="#ff730d" stop-opacity=".27" />
        <stop offset="1" stop-color="#ff5415" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="id + '-brass'">
        <stop stop-color="#7b3718" />
        <stop offset=".05" stop-color="#f7ad3b" />
        <stop offset=".19" stop-color="#b66323" />
        <stop offset=".33" stop-color="#ffce60" />
        <stop offset=".4" stop-color="#fff6b1" />
        <stop offset=".51" stop-color="#fbc458" />
        <stop offset=".72" stop-color="#aa4e1c" />
        <stop offset=".89" stop-color="#612420" />
        <stop offset=".98" stop-color="#ec952f" />
        <stop offset="1" stop-color="#9d4b24" />
      </linearGradient>
      <linearGradient :id="id + '-fire'" x2="0" y2="1">
        <stop stop-color="#f87014" />
        <stop offset=".54" stop-color="#ffbc21" />
        <stop offset="1" stop-color="#fff698" />
      </linearGradient>
      <path :id="id + '-star'" d="M0-15Q1-1 11 0Q1 1 0 15Q-1 1-11 0Q-1-1 0-15" fill="#fff4b7" />
      <g :id="id + '-diamond'">
        <path d="M0-14 14 0 0 14-14 0Z" fill="#72281d" stroke="#ffd570" stroke-width="2" />
        <path d="M0-7 6 0 0 7-6 0Z" fill="#ffbf45" />
      </g>
      <g :id="id + '-frame'">
        <path d="M-3000-500H312V-12Q141 4 127 79Q76 88 76 166V382H-3000Z" fill="currentColor" />
        <path
          d="M273-15Q131 2 119 72Q66 88 66 163V380"
          fill="none"
          stroke="#bb6744"
          stroke-width="5"
        />
        <path d="M41 183V347M41 114V161" stroke="#612d43" stroke-width="14" />
        <path d="M41 125V157M41 185V262" stroke="#ef8d44" stroke-width="3" opacity=".45" />
      </g>
    </defs>

    <path d="M-3000-150H3000V385H-3000Z" :fill="'url(#' + id + '-evening)'" />
    <path v-if="night" d="M507 76 A35 35 0 1 0 542 117 A32 32 0 0 1 507 76" fill="#fff7cd" />
    <g
      v-for="([x, y], i) in [
        [174, 99],
        [257, 33],
        [232, 167],
        [124, 213],
        [430, 59],
        [531, 188],
        [471, 153],
        [551, 243],
      ]"
      :key="i"
    >
      <use
        :href="'#' + id + '-star'"
        :transform="`translate(${x} ${y}) scale(${0.4 + (i % 2) * 0.23})`"
      />
      <circle :cx="x - 22" :cy="y + 16" r="1.8" fill="#fffde3" />
    </g>
    <path
      d="M0 311Q99 319 164 271T347 279Q412 309 514 253T681 234V397H0Z"
      :fill="night ? '#301936' : '#8a3a60'"
    />
    <g :fill="night ? '#1d102f' : '#542443'">
      <path d="M0 314Q130 291 167 327T334 329Q451 352 559 298T670 298V399H0Z" />
      <path d="M97 330V290H78Q116 264 136 240Q153 255 191 279H242L256 302H221V341Z" />
      <path d="M136 240 107 295H163Z" fill="#f39249" opacity=".42" />
      <path d="M115 303H124V317H115ZM138 303H147V317H138ZM173 304H195V318H173Z" fill="#ffd373" />
    </g>
    <g :color="night ? '#140d25' : '#341832'">
      <use :href="'#' + id + '-frame'" />
      <use :href="'#' + id + '-frame'" transform="translate(660) scale(-1 1)" />
    </g>

    <path d="M-3000 373H3000V900H-3000Z" :fill="night ? '#261329' : '#512338'" />
    <path d="M-3000 380H3000V490H-3000Z" :fill="night ? '#4e1e39' : '#864037'" />
    <path d="M-3000 380H3000M-3000 490H3000" stroke="#cf7250" stroke-width="4" />
    <path d="M-3000 497H3000M-3000 514H3000" stroke="#160f25" stroke-width="6" />
    <g class="pool">
      <ellipse cx="347" cy="433" rx="336" ry="87" :fill="'url(#' + id + '-light)'" />
      <path
        d="M133 419H176M149 449H251M220 466H417M309 474H370M441 457H497M515 430H570M118 430H97"
        stroke="#ffc760"
        stroke-width="3"
        opacity=".68"
      />
    </g>
    <ellipse cx="350" cy="435" rx="138" ry="17" fill="#391322" opacity=".8" />

    <g transform="translate(350 196)">
      <circle class="aura" cy="-50" r="194" :fill="'url(#' + id + '-light)'" />
      <g :fill="'url(#' + id + '-brass)'" stroke="#4c2025" stroke-width="3">
        <!-- The reservoir and its loop are cast above a stepped foot. -->
        <path
          d="M96 104C130 14 208 47 202 98Q194 167 92 172L106 150C171 147 201 79 163 75Q139 71 126 119Z"
        />
        <path d="M122 76C147 42 185 55 194 77" fill="none" stroke="#ffda82" stroke-width="5" />
        <path
          d="M-60 175Q-39 202-88 215Q-105 221-97 233Q0 261 97 233Q105 221 88 215Q39 202 60 175Z"
        />
        <path d="M-88 216Q0 240 88 216" stroke="#ffde8b" stroke-width="4" fill="none" />
        <ellipse cy="188" rx="77" ry="18" />
        <path d="M-135 105Q-140 152-90 178Q0 210 90 178Q140 152 135 105Z" />
        <path
          d="M-128 138Q0 178 128 138Q106 194 0 194T-128 138Z"
          fill="#611f15"
          stroke="none"
          opacity=".52"
        />
        <path d="M-129 130Q0 172 129 130M-102 163Q0 202 102 163" fill="none" stroke="#ffbe49" />
        <path
          d="M-135 105Q0 151 135 105Q118 74 45 63Q15 58 24 19H-24Q-15 58-45 63Q-118 74-135 105Z"
        />
        <ellipse cy="103" rx="139" ry="20" />
        <path d="M-135 103Q-124 60 0 58Q124 60 135 103Q0 130-135 103Z" />
        <path d="M-101 80Q-62 63 0 62T101 80Q25 67-101 80" fill="#fff2a0" stroke="none" />
        <ellipse cy="64" rx="51" ry="11" />
        <path d="M-106 98Q-91 82-53 81T-15 86Q-64 87-106 98" fill="#fff6a8" stroke="none" />
        <path d="M-31 34Q0 42 31 34L29 53Q0 61-29 53Z" />
        <rect x="-35" y="22" width="70" height="17" rx="8" />
        <path d="M-12 23V-3H12V23Z" />
        <ellipse cy="-3" rx="12" ry="4" fill="#67301e" />
      </g>
      <g v-for="i in 7" :key="i">
        <use
          :href="'#' + id + '-diamond'"
          :transform="`translate(${(i - 4) * 34} ${138 - (i - 4) ** 2 * 1.45}) rotate(${(4 - i) * 4})`"
        />
      </g>
      <use :href="'#' + id + '-star'" transform="translate(-70 87) scale(1.25)" />
      <path d="M0-3L-2-30" stroke="#251621" stroke-width="9" />
      <g transform="translate(-2 -17)">
        <g class="flicker">
          <path
            d="M0 5C-67-12 0-73-14-127C-4-117 34-83 28-55Q39-61 39-74C60-19 22 9 0 5Z"
            :fill="'url(#' + id + '-fire)'"
          />
          <path d="M-3 5Q-28-7-10-37Q6-58 3-88C44-32 29 7-3 5Z" fill="#fffbc1" />
          <path d="M0 5Q-16 4-2-23Q13-11 10-2T0 5" fill="#ffa43d" />
        </g>
      </g>
    </g>
  </g>
</template>

<style scoped>
.flicker {
  animation: flicker 2.7s ease-in-out infinite;
}
.aura,
.pool {
  animation: glow 2.7s ease-in-out infinite;
}
@keyframes flicker {
  17%,
  64% {
    transform: skewX(6deg) scale(1.05, 0.95);
  }
  34%,
  78% {
    transform: skewX(-7deg) scale(0.92, 1.05);
  }
  50% {
    transform: skewX(-2deg) scale(1.02, 0.96);
  }
}
@keyframes glow {
  17%,
  64% {
    opacity: 0.74;
  }
  34%,
  78% {
    opacity: 1;
  }
}
</style>
