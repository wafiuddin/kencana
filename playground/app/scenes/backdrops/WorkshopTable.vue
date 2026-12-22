<script setup lang="ts">
import { useId } from 'vue'

defineProps<{
  night: boolean
  timber: string
  shade: string
  wall: string
  glaze: string
  runner?: string
}>()
const id = useId()
</script>
<template>
  <g>
    <defs>
      <linearGradient :id="id + '-light'" gradientUnits="userSpaceOnUse" x2="0" y2="370">
        <stop offset=".65" :stop-color="wall" />
        <stop offset="1" :stop-color="shade" />
      </linearGradient>
      <linearGradient :id="id + '-vessel'">
        <stop :stop-color="shade" />
        <stop offset=".3" :stop-color="glaze" />
        <stop offset=".88" :stop-color="shade" />
        <stop offset="1" :stop-color="timber" />
      </linearGradient>
      <pattern :id="id + '-boards'" width="454" height="89" patternUnits="userSpaceOnUse">
        <path d="M0 0H454V89H0Z" :fill="timber" />
        <path
          d="M0 3H454M0 40H454M39 66H205Q277 69 372 65H412M244 25H360M4 9H301"
          fill="none"
          stroke="#ffdc9e"
          opacity=".47"
        />
        <path
          d="M0 1H454M0 38H454M117 1V38M387 38V90M33 21H58Q118 16 176 21H208M134 50H369M0 74H82M311 29H415"
          fill="none"
          :stroke="shade"
          stroke-width="2"
          opacity=".58"
        />
        <path
          d="M47 60Q89 53 143 60Q87 68 47 60M220 11H389M296 78H369M11 29H79"
          :fill="shade"
          :stroke="shade"
          opacity=".4"
        />
      </pattern>
      <g :id="id + '-jar'">
        <path
          d="M-21-125H21L17-102C72-92 44-28 35-3Q0 6-35-3C-44-28-72-92-17-102Z"
          :fill="'url(#' + id + '-vessel)'"
          :stroke="shade"
          stroke-width="2"
        />
        <path
          d="M-42-78Q0-71 42-78M-39-28Q0-19 39-28M-21-115H21"
          stroke="#ffe4ad"
          fill="none"
          stroke-width="3"
        />
        <path
          d="M-38-63Q0-48 38-63"
          fill="none"
          stroke="#fff8d2"
          stroke-width="9"
          stroke-dasharray="4 7"
        />
        <ellipse cy="-125" rx="22" ry="4" :fill="shade" :stroke="glaze" stroke-width="3" />
        <path d="M-18-96Q-35-89-36-73Q-27-89-18-96" fill="#fffae1" />
      </g>
      <pattern :id="id + '-rack'" width="354" height="235" patternUnits="userSpaceOnUse">
        <use :href="'#' + id + '-jar'" transform="translate(51 188) scale(.92 1.22)" />
        <use :href="'#' + id + '-jar'" transform="translate(163 188) scale(1.22 .7)" />
        <use :href="'#' + id + '-jar'" transform="translate(266 188) scale(.8)" />
        <path d="M0 188H354V209H0ZM318 0H344V235H318Z" :fill="shade" />
        <path d="M0 188H354V197H0ZM318 0H332V235H318Z" :fill="timber" />
        <path d="M0 188H354M318 0V235" stroke="#ffe7bc" stroke-width="2" />
      </pattern>
    </defs>
    <path d="M-3000-260H3000V370H-3000Z" :fill="'url(#' + id + '-light)'" />
    <g :opacity="night ? 0.43 : 0.56">
      <path d="M-3000-200H86V347H-3000ZM584-200H3000V347H584Z" :fill="'url(#' + id + '-rack)'" />
      <path d="M70-200H98V350H70ZM575-200H603V350H575Z" :fill="shade" />
      <path d="M72-200V350M577-200V350" :stroke="timber" stroke-width="10" />
      <path d="M98 0H244L98 205M305 0H347L98 340V287Z" fill="#fff4cb" opacity=".42" />
    </g>
    <slot />
    <path
      d="M-3000 346H3000V800H-3000Z"
      :fill="'url(#' + id + '-boards)'"
      :stroke="shade"
      stroke-width="5"
    />
    <path d="M-3000 347H3000" stroke="#fff6d4" stroke-width="3" opacity=".75" />
    <g v-if="runner">
      <path d="M215 348H445L716 800H-56Z" :fill="runner" />
      <g
        v-for="side in [1, -1]"
        :key="side"
        :transform="'translate(330 348) scale(' + side + ' 1) skewX(31)'"
      >
        <path d="M48 0H80V452H48Z" :fill="shade" />
        <path d="M34 0V452M94 0V452" :stroke="shade" stroke-width="4" />
        <path d="M64 0V452" stroke="#ffe9b9" stroke-width="11" stroke-dasharray="8 6" />
        <path d="M22 0V452" stroke="#fff1d3" stroke-width="3" />
      </g>
    </g>
    <path d="M-3000 347H3000V800H-3000Z" fill="#1e1020" :opacity="night ? 0.38 : 0.05" />
  </g>
</template>
