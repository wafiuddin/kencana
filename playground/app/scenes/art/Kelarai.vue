<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'KelaraiScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g>
    <defs>
      <linearGradient :id="id + '-bench'" gradientUnits="userSpaceOnUse" x2="0" y2="600">
        <stop :stop-color="night ? '#4e293c' : '#ae633a'" />
        <stop offset=".48" :stop-color="night ? '#775163' : '#f5c27f'" />
        <stop offset="1" :stop-color="night ? '#27172d' : '#995329'" />
      </linearGradient>
      <pattern :id="id + '-grain'" patternUnits="userSpaceOnUse" width="444" height="130">
        <path d="M0 1H444" stroke="#41172b" stroke-width="3" />
        <path
          d="M0 5H444M0 60Q46 54 111 65T310 63Q360 54 444 60M20 84H250M113 108H420M51 22Q142 21 155 28T251 33"
          fill="none"
          stroke="#ffd7a2"
          stroke-width="2"
        />
        <path d="M260 66Q309 54 332 64Q310 69 260 66M10 89H129L53 92Z" fill="#471a1f" />
      </pattern>
      <linearGradient :id="id + '-green'" x2="0" y2="1">
        <stop :stop-color="night ? '#537557' : '#91ac55'" />
        <stop offset=".45" :stop-color="night ? '#184437' : '#397342'" />
        <stop offset="1" stop-color="#12362b" />
      </linearGradient>
      <linearGradient :id="id + '-straw'">
        <stop stop-color="#ad793d" />
        <stop offset=".23" :stop-color="night ? '#c39561' : '#ffe5a6'" />
        <stop offset=".79" :stop-color="night ? '#f2ce86' : '#fff5c5'" />
        <stop offset="1" stop-color="#cb9c56" />
      </linearGradient>
      <linearGradient :id="id + '-plum'">
        <stop stop-color="#50183d" />
        <stop offset=".48" :stop-color="night ? '#d078a2' : '#9a467d'" />
        <stop offset="1" stop-color="#5b1f46" />
      </linearGradient>
      <g :id="id + '-leaf'">
        <rect width="23" height="23" :fill="'url(#' + id + '-straw)'" />
        <path d="M4 0V23M17 0V23M20 0V23" stroke="#986c39" opacity=".27" />
      </g>
      <g :id="id + '-reed'">
        <rect width="276" height="23" :fill="'url(#' + id + '-green)'" />
        <path d="M0 4H276M0 10H276M0 19H276" stroke="#e2ef96" opacity=".26" />
      </g>
      <!-- Mirror one corner of the repeat to form nested diamonds. -->
      <g :id="id + '-corner'">
        <use :href="'#' + id + '-leaf'" x="23" />
        <use :href="'#' + id + '-leaf'" x="69" />
        <use :href="'#' + id + '-leaf'" y="23" />
        <use :href="'#' + id + '-leaf'" x="46" y="23" />
        <use :href="'#' + id + '-leaf'" x="92" y="23" />
        <use :href="'#' + id + '-leaf'" x="23" y="46" />
        <use :href="'#' + id + '-leaf'" x="69" y="46" />
        <use :href="'#' + id + '-leaf'" y="69" />
        <use :href="'#' + id + '-leaf'" x="46" y="69" />
        <use :href="'#' + id + '-leaf'" x="92" y="69" />
        <use :href="'#' + id + '-leaf'" x="23" y="92" />
        <use :href="'#' + id + '-leaf'" x="69" y="92" />
        <rect x="115" width="23" height="92" :fill="'url(#' + id + '-plum)'" />
        <rect x="92" y="92" width="23" height="23" :fill="'url(#' + id + '-plum)'" />
        <rect
          x="115"
          width="23"
          height="92"
          :fill="'url(#' + id + '-plum)'"
          transform="matrix(0 1 1 0 0 0)"
        />
        <use :href="'#' + id + '-leaf'" x="115" y="115" />
      </g>
      <pattern :id="id + '-mat'" width="276" height="276" patternUnits="userSpaceOnUse">
        <use v-for="n in 12" :key="n" :href="'#' + id + '-reed'" :y="(n - 1) * 23" />
        <use
          v-for="n in 4"
          :key="n"
          :href="'#' + id + '-corner'"
          :transform="`rotate(${n * 90} 138 138)`"
        />
      </pattern>
    </defs>
    <path d="M-3000-500H3000V900H-3000Z" :fill="'url(#' + id + '-bench)'" />
    <path d="M-3000-500H3000V900H-3000Z" :fill="'url(#' + id + '-grain)'" opacity=".36" />
    <g transform="translate(271 333) rotate(-40)">
      <path d="M-2500-202H198V2400H-2500Z" fill="#29182a" opacity=".58" />
      <path d="M-2500-208H210V2400H-2500Z" :fill="'url(#' + id + '-mat)'" />
      <path d="M-2500-229H208V-211H-2500Z" :fill="'url(#' + id + '-green)'" />
      <path d="M-2500-225H208M-2500-213H206" stroke="#ffe08b" stroke-width="2" />
      <g v-for="i in 24" :key="i" :transform="`translate(207 ${(i - 10) * 23})`">
        <g :transform="`scale(${0.28 + (i % 5) * 0.081} 1)`">
          <path d="M-1 0H276L253 23H-1Z" :fill="'url(#' + id + '-green)'" />
          <path
            d="M0 3H273M0 16H260M0 19H256"
            stroke="#c5d68e"
            stroke-width="1.8"
            opacity=".58"
          />
        </g>
      </g>
      <g class="plait">
        <path d="M207-268L230-242V970H207Z" :fill="'url(#' + id + '-plum)'" />
        <path d="M211-256V900M225-238V900" stroke="#f99ebe" stroke-width="1.8" />
        <path d="M212-239L219-230L226-222L219-219Z" fill="#ffd78c" />
      </g>
      <g v-for="n in 12" :key="n" :transform="`translate(207 ${(n - 5) * 46})`">
        <rect x="-1" width="28" height="23" :fill="'url(#' + id + '-green)'" />
        <path d="M0 3H27M0 16H27M0 19H27" stroke="#c5d68e" opacity=".58" />
      </g>
    </g>
  </g>
</template>

<style scoped>
.plait {
  animation: weave 6s ease-in-out infinite;
}
@keyframes weave {
  0%,
  13%,
  94%,
  100% {
    transform: translateY(0);
  }
  22%,
  29%,
  85% {
    transform: translateY(79px);
  }
  40%,
  47%,
  77% {
    transform: translateY(170px);
  }
  56%,
  69% {
    transform: translateY(264px);
  }
}
</style>
