<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ name: 'SerambiScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g stroke-linejoin="round">
    <defs>
      <linearGradient :id="id + '-sky'" x2="0" y2="1">
        <stop :stop-color="night ? '#173542' : '#ffe4ab'" />
        <stop offset="1" :stop-color="night ? '#9c7050' : '#fff0ca'" />
      </linearGradient>
      <linearGradient :id="id + '-room'" x2="0" y2="1">
        <stop :stop-color="night ? '#763212' : '#391f15'" />
        <stop offset="1" :stop-color="night ? '#ffc352' : '#9a5829'" />
      </linearGradient>
      <linearGradient :id="id + '-teak'">
        <stop stop-color="#562510" />
        <stop offset=".26" :stop-color="night ? '#92401c' : '#d58441'" />
        <stop offset=".61" :stop-color="night ? '#bf7137' : '#f2ad6a'" />
        <stop offset=".97" stop-color="#79401b" />
      </linearGradient>
      <linearGradient :id="id + '-silk'">
        <stop stop-color="#d59648" />
        <stop offset=".5" stop-color="#fffbe5" />
        <stop offset=".71" stop-color="#efd696" />
        <stop offset="1" stop-color="#ffe4ab" />
      </linearGradient>
      <g :id="id + '-curtain'">
        <path
          d="M0 0H56C55 61 27 61 26 90L40 123Q20 135 0 123Z"
          :fill="'url(#' + id + '-silk)'"
        />
        <path
          d="M16 0Q4 47 19 80L13 123M34 0Q34 39 24 69"
          fill="none"
          stroke="#b47b37"
          stroke-width="2"
        />
        <path d="M0 78L27 74L27 82L0 87Z" fill="#ae4e21" stroke="#e2a054" stroke-width="2" />
      </g>
      <g :id="id + '-leaf'">
        <path d="M0 0Q-11-81 42-89Q42-27 0 0Z" fill="#4b652e" />
        <path
          d="M0 0L36-81M8-24L6-43M15-43L33-56"
          stroke="#ddc778"
          fill="none"
          stroke-width="1.5"
        />
      </g>
      <clipPath :id="id + '-boards'"
        ><path d="M181 328H479V351H403L454 435H206L257 351H181Z"
      /></clipPath>
    </defs>
    <circle cx="330" cy="252" r="204" :fill="'url(#' + id + '-sky)'" />
    <ellipse cx="330" cy="429" rx="167" ry="16" fill="#41260f" opacity=".23" />
    <g v-for="side in [1, -1]" :key="side" :transform="'translate(330 0) scale(' + side + ' 1)'">
      <g transform="translate(-145 353)" :opacity="night ? 0.54 : 1">
        <use
          v-for="angle in [-109, -84, -59, -33, -1]"
          :key="angle"
          :transform="'rotate(' + angle + ') scale(1.2)'"
          :href="'#' + id + '-leaf'"
        />
      </g>
      <path d="M-143 330H-119V410H-143ZM-100 330H-81V394H-100Z" fill="#4e2819" />
      <path d="M-143 401L-82 350M-100 390L-139 350" stroke="#714021" stroke-width="8" />
    </g>
    <path d="M181 187H479V329H181Z" :fill="night ? '#5b2e17' : '#8d4825'" />
    <path
      v-for="i in 12"
      :key="i"
      :d="'M181 ' + (185 + i * 11) + 'h298'"
      stroke="#30170d"
      opacity=".58"
      stroke-width="2"
    />
    <path
      d="M266 187H394V317H266Z"
      :fill="'url(#' + id + '-room)'"
      stroke="#4c2817"
      stroke-width="8"
    />
    <g v-for="side in [1, -1]" :key="side" :transform="'translate(330 0) scale(' + side + ' 1)'">
      <g transform="translate(-60 186)">
        <use class="drape" :href="'#' + id + '-curtain'" />
      </g>
      <path
        d="M-159 166H-138V336H-159ZM-78 166H-64V336H-78Z"
        :fill="'url(#' + id + '-teak)'"
        stroke="#4d2513"
        stroke-width="3"
      />
      <path d="M-139 187L-106 187L-139 222ZM-80 187L-105 187L-80 217Z" fill="#eabc76" />
      <path
        d="M-140 202Q-118 202-118 184M-79 202Q-99 202-99 184"
        stroke="#59321e"
        stroke-width="4"
        fill="none"
      />
      <path
        d="M-144 271H-78V285H-144ZM-166 174H-131V188H-166ZM-163 315H-133V330H-163Z"
        fill="#e89d52"
        stroke="#562815"
        stroke-width="2"
      />
      <path
        v-for="n in 4"
        :key="n"
        :transform="'translate(' + (-146 + n * 14) + ' 282)'"
        d="M-4 0H4V11Q11 17 3 28V52H-3V28Q-11 17-4 11Z"
        fill="#e9b570"
        stroke="#5c2a12"
        stroke-width="2"
      />
    </g>
    <path d="M172 330H488V351H172Z" fill="#783413" stroke="#3c2113" stroke-width="3" />
    <path d="M172 328H488V337H172Z" fill="#f1b36c" />
    <path d="M266 315H394L453 435H207Z" fill="#552615" stroke="#461f0d" stroke-width="3" />
    <g
      v-for="n in 5"
      :key="n"
      :transform="'translate(330 ' + (305 + 23 * n) + ') scale(' + (1 + n * 0.145) + ' 1)'"
    >
      <path
        d="M-73 -4H73V14H-73Z"
        :fill="'url(#' + id + '-teak)'"
        stroke="#44200e"
        stroke-width="2"
      />
      <path d="M-69-13H69L75-4H-75Z" :fill="night ? '#d49858' : '#ffdd91'" />
      <path d="M-56 6H22M26 6H48M-37 10H14" stroke="#54240c" opacity=".46" />
    </g>
    <g :clip-path="'url(#' + id + '-boards)'">
      <path
        class="sunlight"
        d="M162 310H239L412 452H268ZM268 310H285L458 452H422Z"
        :fill="night ? '#f2b952' : '#fff8c6'"
      />
    </g>
    <path
      d="M121 156Q257 143 330 54Q403 143 539 156L509 190H151Z"
      :fill="night ? '#512711' : '#814123'"
      stroke="#442615"
      stroke-width="4"
    />
    <path
      d="M202 164Q286 129 330 80Q374 129 458 164Z"
      fill="#472212"
      stroke="#d98a47"
      stroke-width="3"
    />
    <g v-for="n in 9" :key="n" :transform="'translate(' + (230 + n * 20) + ' 155)'">
      <path :d="'M-5 0L0 ' + (-56 + Math.abs(5 - n) * 11) + 'L5 0Z'" fill="#e7a655" />
    </g>
    <path
      d="M330 90V30M115 139L136 167M545 139L524 167M127 153Q259 136 330 54Q401 136 533 153M144 175H516"
      stroke="#69351d"
      stroke-width="10"
      fill="none"
    />
    <path
      d="M128 154Q259 136 330 54Q401 136 532 154M144 175H516"
      stroke="#ffcb78"
      stroke-width="4"
      fill="none"
    />
    <path d="M330 24L338 40L330 57L322 40Z" fill="#ffce73" stroke="#703519" stroke-width="3" />
    <path
      v-for="n in 17"
      :key="n"
      :transform="'translate(' + (150 + n * 20) + ' 189)'"
      d="M-10-6L0 8L10-6L0-2Z"
      fill="#ffdb8f"
    />
  </g>
</template>
<style scoped>
.drape {
  animation: breeze 5s ease-in-out infinite alternate;
}
.sunlight {
  animation: lattice 9s ease-in-out infinite alternate;
}
@keyframes breeze {
  0% {
    transform: skewX(-6deg);
  }
  32% {
    transform: skewX(7deg) scaleY(0.97);
  }
  63% {
    transform: skewX(1deg);
  }
  100% {
    transform: skewX(12deg) scaleY(0.95);
  }
}
@keyframes lattice {
  from {
    transform: translateX(-60px);
    opacity: 0.25;
  }
  to {
    transform: translateX(48px);
    opacity: 0.53;
  }
}
</style>
