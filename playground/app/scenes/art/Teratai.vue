<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'TerataiScene' })
defineProps<{ night: boolean }>()
const id = useId()
const pads = [
  [22, 126, 1.2],
  [202, 57, 0.65],
  [644, 70, 1.24],
  [495, 110, 0.56],
  [625, 268, 0.88],
  [42, 335, 1.32],
  [150, 391, 0.7],
  [585, 398, 1.08],
]
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <radialGradient :id="id + '-pond'" gradientUnits="userSpaceOnUse" cx="330" cy="48" r="530">
        <stop :stop-color="night ? '#657c96' : '#f7edd2'" />
        <stop offset=".51" :stop-color="night ? '#295474' : '#81d1bd'" />
        <stop offset="1" :stop-color="night ? '#082639' : '#116a70'" />
      </radialGradient>
      <g :id="id + '-pad'">
        <path
          d="M0 0L104 24C69 67-110 56-116 7C-122-55 63-63 106-14Q117-3 111 9Z"
          fill="#032f40"
          opacity=".42"
          transform="translate(0 9)"
        />
        <path
          d="M0 0L104 24C69 67-110 56-116 7C-122-55 63-63 106-14Q117-3 111 9Z"
          fill="currentColor"
          :stroke="night ? '#6997a6' : '#b4da94'"
          stroke-width="2"
        />
        <path
          d="M88-21Q38-13 0 0L32-33M0 0Q-9-22-38-36M0 0Q-42-15-91-16M0 0L-98 16M0 0L-45 39M0 0L24 40M0 0L74 34"
          stroke="#caea9d"
          stroke-width="1.6"
          fill="none"
          opacity=".48"
        />
        <ellipse cx="-48" cy="-12" rx="8" ry="4" fill="#eaffed" opacity=".8" />
        <circle cx="-36" cy="-18" r="2.4" fill="#eaffed" />
      </g>
      <linearGradient :id="id + '-petal'" x2="0" y2="1">
        <stop :stop-color="night ? '#f2429d' : '#f33776'" />
        <stop offset=".28" :stop-color="night ? '#ffa2cb' : '#ff92ae'" />
        <stop offset=".76" stop-color="#ffe9dd" />
        <stop offset="1" stop-color="#ffcc69" />
      </linearGradient>
      <linearGradient :id="id + '-face'" x2="0" y2="1">
        <stop stop-color="#fff8dc" />
        <stop offset=".32" stop-color="#ffadbc" />
        <stop offset=".78" :stop-color="night ? '#d72f83' : '#ed4581'" />
        <stop offset="1" stop-color="#9f225c" />
      </linearGradient>
      <g :id="id + '-petalShape'">
        <path
          d="M0 0C-103-36-77-127 0-214C80-144 83-35 0 0Z"
          stroke="#fff6e4"
          stroke-width="2.5"
        />
        <path d="M0-207C66-119 39-50 0 0C81-41 74-140 0-207" fill="#a81661" opacity=".35" />
        <path
          d="M0-193Q-39-80 0-14M0-172Q23-80 5-24M-22-148Q-57-79-17-31"
          fill="none"
          stroke="#fff7e7"
          stroke-width="2"
          opacity=".53"
        />
      </g>
      <g :id="id + '-wing'">
        <use :href="'#' + id + '-petalShape'" transform="rotate(62) scale(.95 1.04)" />
        <use :href="'#' + id + '-petalShape'" transform="rotate(32) scale(.99 1.05)" />
        <use :href="'#' + id + '-petalShape'" transform="rotate(49) scale(.75 .81)" />
      </g>
    </defs>

    <path d="M-3000-540H3000V1000H-3000Z" :fill="'url(#' + id + '-pond)'" />
    <g fill="none" :stroke="night ? '#c6deeb' : '#fffed8'" opacity=".55">
      <path
        d="M72 182H200M10 193H103M190 102H274M306 59H385M344 47H464M397 69H441M452 150H541M468 165H506M608 172H778M76 404H-198M25 431H-46M570 462H655"
        stroke-width="3"
      />
      <ellipse class="ring" cx="320" cy="364" rx="224" ry="71" stroke-width="2" />
      <ellipse cx="320" cy="364" rx="171" ry="49" stroke-width="2.5" />
    </g>
    <path
      d="M209 386H413M248 395H386M292 408H358M260 425H307M311 433H375M274 451H347M302 474H328"
      stroke="#ffc9bd"
      stroke-width="7"
      opacity=".53"
    />
    <use
      v-for="([x, y, size], i) in pads"
      :key="x"
      :href="'#' + id + '-pad'"
      :transform="`translate(${x} ${y}) scale(${x > 320 ? -size : size} ${size})`"
      :color="i % 2 ? (night ? '#14566a' : '#16806a') : night ? '#147078' : '#419b71'"
    />
    <path d="M577 388Q528 306 588 229" stroke="#145349" stroke-width="7" fill="none" />
    <g transform="translate(579 254) rotate(18)">
      <use
        :href="'#' + id + '-petalShape'"
        :fill="'url(#' + id + '-petal)'"
        transform="scale(.46 .53)"
      />
      <path
        d="M0 6Q-29-7-32-54Q-6-39 0-9Q5-41 32-54Q27-9 0 6Z"
        fill="#268260"
        stroke="#a7d78d"
        stroke-width="2"
      />
    </g>
    <ellipse cx="320" cy="355" rx="138" ry="26" fill="#052e44" opacity=".44" />
    <g transform="translate(320 327)">
      <g :fill="'url(#' + id + '-petal)'">
        <g v-for="sign in [-1, 1]" :key="sign" :transform="`scale(${sign} 1)`">
          <use class="fan" :href="'#' + id + '-wing'" />
        </g>
        <use :href="'#' + id + '-petalShape'" transform="scale(.89 1.1)" />
      </g>
      <g v-for="i in 23" :key="i" :transform="`rotate(${(i - 12) * 5})`">
        <path d="M0 0V-102" stroke="#f69b25" stroke-width="3" />
        <ellipse
          cx="0"
          :cy="i % 2 ? -103 : -93"
          rx="4"
          ry="10"
          fill="#ffca39"
          stroke="#fff49f"
          stroke-width="2"
        />
      </g>
      <ellipse cy="-35" rx="48" ry="40" fill="#e4931c" />
      <ellipse cy="-57" rx="53" ry="23" fill="#ffdc61" stroke="#fff8a9" stroke-width="4" />
      <path
        d="M-38-57H39M-20-66H20M-22-47H23"
        stroke="#a66c26"
        stroke-width="6"
        stroke-dasharray=".1 15"
      />
      <g :fill="'url(#' + id + '-face)'">
        <g v-for="sign in [-1, 1]" :key="sign" :transform="`scale(${sign} 1)`">
          <use :href="'#' + id + '-petalShape'" transform="rotate(86) scale(.88 1.07)" />
          <use
            :href="'#' + id + '-petalShape'"
            transform="translate(0 23) rotate(60) scale(.79 .82)"
          />
          <use
            :href="'#' + id + '-petalShape'"
            transform="translate(0 39) rotate(83) scale(.56 .64)"
          />
        </g>
        <use :href="'#' + id + '-petalShape'" transform="translate(0 46) scale(1.1 .49)" />
      </g>
    </g>
    <use
      v-for="i in 9"
      :key="i"
      :href="'#' + id + '-pad'"
      :transform="`translate(${i * 233 - 1134} ${i % 2 ? 548 : 500}) scale(-1.55 1.4)`"
      :color="night ? '#0c4753' : '#0a564e'"
    />
  </g>
</template>

<style scoped>
.fan {
  animation: unfurl 7s ease-in-out infinite alternate;
}
.ring {
  transform-origin: 320px 364px;
  animation: ripple 5s ease-out infinite;
}
@keyframes unfurl {
  from {
    transform: rotate(-7deg);
  }
  to {
    transform: rotate(7deg);
  }
}
@keyframes ripple {
  from {
    transform: scale(0.7);
    opacity: 1;
  }
  to {
    transform: scale(1.42);
    opacity: 0;
  }
}
</style>
