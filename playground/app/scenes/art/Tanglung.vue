<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'TanglungScene' })
defineProps<{ night: boolean }>()
const id = useId()
const lanterns = [
  [138, 39, 0.65],
  [546, 32, 0.78],
  [339, 64, 1.06],
]
</script>

<template>
  <g stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="387">
        <stop :stop-color="night ? '#08143e' : '#454389'" />
        <stop offset=".63" :stop-color="night ? '#2b3265' : '#cb616f'" />
        <stop offset="1" :stop-color="night ? '#804565' : '#ffd882'" />
      </linearGradient>
      <linearGradient :id="id + '-water'" gradientUnits="userSpaceOnUse" y1="380" x2="0" y2="571">
        <stop :stop-color="night ? '#422d60' : '#ad546a'" />
        <stop offset=".56" :stop-color="night ? '#16204c' : '#493965'" />
        <stop offset="1" :stop-color="night ? '#0b173d' : '#1c2957'" />
      </linearGradient>
      <radialGradient :id="id + '-glow'">
        <stop stop-color="#ff9f16" stop-opacity=".95" />
        <stop offset="1" stop-color="#ffac01" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="id + '-paper'" cx=".48" cy=".48" r=".56">
        <stop stop-color="#ffba47" />
        <stop offset=".4" stop-color="#ff6321" />
        <stop offset=".79" stop-color="#ef291f" />
        <stop offset="1" stop-color="#a60e32" />
      </radialGradient>
      <g :id="id + '-shop'">
        <path d="M-40 0V-65H40V0Z" fill="currentColor" />
        <path d="M-40-60H40L47-67L32-68L19-88H-19L-32-68L-47-67Z" fill="#202142" />
        <path d="M-44-66H44M-37-30H37" stroke="#fa8e47" stroke-width="2" />
        <path
          d="M-31-51H-15V-38H-31ZM-8-51H8V-38H-8ZM15-51H31V-38H15ZM-20 0V-18Q0-33 20-18V0Z"
          fill="#ffb447"
        />
        <path
          d="M-23-51V-38M0-51V-38M23-51V-38M0-24V0M-28-26V0M28-26V0"
          stroke="#262142"
          stroke-width="4"
        />
      </g>
      <g :id="id + '-cap'">
        <rect
          x="-43"
          width="86"
          height="16"
          rx="4"
          fill="#511331"
          stroke="#ffbd46"
          stroke-width="3"
        />
        <path
          d="M-35 7H-17M17 7H35M-6 7L0 2L6 7L0 12Z"
          stroke="#ffd067"
          fill="#f78b1b"
          stroke-width="2"
        />
      </g>
      <g :id="id + '-lamp'">
        <circle cy="143" r="177" :fill="'url(#' + id + '-glow)'" />
        <path d="M0 0V56" stroke="#611327" stroke-width="5" />
        <circle cy="28" r="7" fill="#ffbd39" stroke="#a32324" stroke-width="2" />
        <g transform="translate(0 143)">
          <ellipse
            rx="108"
            ry="92"
            :fill="'url(#' + id + '-paper)'"
            stroke="#ff8e21"
            stroke-width="2"
          />
          <g fill="none" stroke="#9c1326" opacity=".59" stroke-width="2.5">
            <ellipse rx="88" ry="92" />
            <ellipse rx="62" ry="92" />
            <ellipse rx="30" ry="92" />
            <path
              d="M-108 0H108M-103-29Q0-45 103-29M-103 29Q0 45 103 29M-81-60Q0-77 81-60M-81 60Q0 77 81 60"
            />
          </g>
          <path
            d="M-84-56Q0-77 84-56M-84 56Q0 77 84 56"
            stroke="#ffc956"
            fill="none"
            stroke-width="3"
          />
          <g fill="#ffee82">
            <path
              v-for="i in 8"
              :key="i"
              d="M0-8Q-18-22 0-39Q18-22 0-8Z"
              :transform="`rotate(${i * 45})`"
            />
            <path d="M-6 0L0-6L6 0L0 6ZM-61-8L-54 0L-61 8L-68 0ZM61-8L68 0L61 8L54 0Z" />
            <circle r="45" fill="none" stroke="#fff6ae" stroke-width="3" stroke-dasharray="1 8" />
          </g>
          <path d="M-91-22Q-79-26-77-15Q-81 11-92 13Q-103 12-91-22" fill="#ffc788" opacity=".3" />
        </g>
        <use :href="'#' + id + '-cap'" y="42" />
        <use :href="'#' + id + '-cap'" y="228" />
      </g>
      <g :id="id + '-fringe'">
        <path d="M0 0V35" stroke="#ffba42" stroke-width="4" />
        <path d="M-11 16L0 5L11 16L0 27Z" fill="#b01d25" stroke="#ffd458" stroke-width="3" />
        <path d="M-9 36H9L17 104L2 100L0 77L-2 103L-18 106Z" fill="#df1726" />
        <path d="M-5 39L-11 99M-1 38L-4 91M6 44L11 96" stroke="#ff7334" stroke-width="3" />
        <rect x="-11" y="32" width="22" height="8" rx="2" fill="#ffbd46" />
      </g>
    </defs>

    <path d="M-3000-500H3000V420H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <circle
      v-for="n in 39"
      :key="n"
      :cx="6 + ((n * 93) % 814)"
      :cy="12 + ((n * n * 31) % 278)"
      :r="n % 4 ? 1 : 1.9"
      fill="#ffde8a"
    />
    <path
      d="M-3000 239H-129Q-13 212 71 296Q180 241 279 322Q444 234 547 301Q668 225 831 254L1028 214H3000V398H-3000Z"
      :fill="night ? '#22234c' : '#73365d'"
    />
    <path
      d="M-3000 312H-267Q-138 256 121 328Q262 279 365 344Q489 287 590 315L827 274H3000V406H-3000Z"
      :fill="night ? '#151a3c' : '#492452'"
    />
    <g v-for="i in 22" :key="i">
      <use
        :href="'#' + id + '-shop'"
        :transform="`translate(${i * 88 - 985} 381) scale(1 ${0.7 + (i % 3) * 0.11})`"
        :color="['#334773', '#96334a', '#235462'][i % 3]"
      />
    </g>
    <path d="M-3000 379H3000V900H-3000Z" :fill="'url(#' + id + '-water)'" />
    <path d="M-3000 382H3000" stroke="#121936" stroke-width="8" />
    <path
      v-for="n in 22"
      :key="n"
      :d="`M-1400 ${386 + n * 4 + n * n * 0.25}h2600`"
      stroke="#d98380"
      :stroke-width="1 + n * 0.09"
      stroke-dasharray="12 86 55 88 20 108 11 42"
      :stroke-dashoffset="n * n * 23"
      opacity=".58"
    />
    <g
      v-for="([x, , size], i) in lanterns"
      :key="x"
      :transform="`translate(${x} 389) scale(${size})`"
    >
      <path
        d="M-54 1H34M-42 8H50M-57 22H17M14 32H48M-25 48H35M-48 60H7M-12 77H25M-32 92H-3M-5 117H15M-19 152H4"
        stroke="#ff643b"
        stroke-width="6"
      />
      <path
        d="M-18 1H12M-30 15H29M-12 25H5M-28 31H11M-10 41H38M-7 54H10M-27 69H19M-3 92H23M-13 108H15M-3 128H22"
        stroke="#ffc854"
        stroke-width="4"
        class="glints"
        :style="{ animationDelay: -i * 1.4 + 's' }"
      />
    </g>
    <path
      d="M-3000 445H-255L79 478L176 535L188 900H-3000ZM525 900V543L639 473L901 446H3000V900Z"
      fill="#0f1832"
    />
    <path
      d="M-20 468L79 477L176 534M541 534L639 473L691 470"
      stroke="#e25c37"
      stroke-width="3"
      fill="none"
    />

    <path
      d="M-14 490L97 495M-6 504L122 509M4 526L149 530M637 485H727M612 499H754M579 521H822"
      stroke="#3e2541"
      stroke-width="5"
    />
    <g
      v-for="[x, y, size] in [
        [47, 486, 0.72],
        [124, 521, 1],
        [639, 486, 0.79],
        [573, 533, 1.14],
      ]"
      :key="x"
      :transform="`translate(${x} ${y}) scale(${size})`"
    >
      <path d="M-10 0V-64H10V0Z" fill="#15182e" />
      <path d="M-8-62V-12M-10-49H11M-10-43H11" stroke="#943645" stroke-width="3" />
      <ellipse cy="-64" rx="11" ry="3" fill="#e25c37" />
    </g>
    <path
      d="M-200-160Q-15 4 138 39Q250 65 339 64Q434 63 546 32Q676-6 914-178"
      stroke="#2a1934"
      stroke-width="6"
      fill="none"
    />
    <g
      v-for="([x, y, size], i) in lanterns"
      :key="x"
      :transform="`translate(${x} ${y}) scale(${size})`"
    >
      <g class="sway" :style="{ animationDelay: -i * 2.8 + 's' }">
        <use :href="'#' + id + '-lamp'" />
        <g transform="translate(0 244)">
          <use
            :href="'#' + id + '-fringe'"
            class="sway"
            :style="{ animationDelay: -i * 2.8 - 1.5 + 's' }"
          />
        </g>
      </g>
    </g>
  </g>
</template>

<style scoped>
.sway {
  animation: sway 4.7s ease-in-out infinite alternate;
}
.glints {
  animation: glints 3s ease-in-out infinite alternate;
}
@keyframes sway {
  from {
    transform: rotate(-4deg);
  }
  to {
    transform: rotate(4deg);
  }
}
@keyframes glints {
  from {
    opacity: 0.55;
    transform: scaleX(0.77);
  }
  to {
    opacity: 1;
    transform: scaleX(1.1);
  }
}
</style>
