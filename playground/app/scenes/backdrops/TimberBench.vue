<script setup lang="ts">
import { useId } from 'vue'
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g>
    <defs>
      <linearGradient :id="id" x2="0" y2="1">
        <stop :stop-color="night ? '#693441' : '#d78c57'" />
        <stop offset=".38" :stop-color="night ? '#49242f' : '#aa532e'" />
        <stop offset="1" :stop-color="night ? '#1c1124' : '#56291e'" />
      </linearGradient>
      <pattern :id="id + '-boards'" width="440" height="86" patternUnits="userSpaceOnUse">
        <path d="M0 1H440M0 41H440" stroke="#4f2223" stroke-width="3" />
        <path d="M0 4H440M0 44H440" stroke="#ffc483" stroke-width="2" />
        <path
          d="M0 21Q86 21 158 28T350 25L440 21M0 30H84M55 12H183Q246 11 275 17T440 15M0 15H28M70 62H281Q311 62 341 74Q314 60 369 60H440M0 60H25M58 76Q81 59 152 72T293 73M348 80H440"
          stroke="#ffc38b"
          opacity=".55"
          fill="none"
          stroke-width="1.4"
        />
        <path d="M211 22Q252 15 294 26Q251 33 211 22M7 52H131L46 55Z" fill="#5d2324" />
      </pattern>
    </defs>
    <path d="M-3000 0H3000V530H-3000Z" :fill="'url(#' + id + ')'" />
    <path
      d="M-3000 0H3000V530H-3000Z"
      :fill="'url(#' + id + '-boards)'"
      :opacity="night ? 0.27 : 0.55"
    />
    <path d="M-3000 2H3000" stroke="#ffa957" stroke-width="4" opacity=".58" />
  </g>
</template>
