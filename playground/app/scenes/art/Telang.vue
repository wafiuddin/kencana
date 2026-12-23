<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'TelangScene' })
defineProps<{ night: boolean }>()
const id = useId()
const blossoms = [
  [443, 99, 0.75, -17],
  [481, 301, 0.71, -26],
  [285, 172, 1.1, 15],
]
const leaves = [
  [599, 374, 111, 1],
  [593, 343, -115, 1.17],
  [571, 277, 68, 1.05],
  [564, 262, -86, 1.03],
  [531, 211, 19, 0.9],
  [521, 200, 85, 0.73],
  [406, 149, -29, 0.97],
  [374, 149, 145, 0.82],
  [322, 159, -57, 1.11],
  [250, 156, -88, 0.76],
  [156, 165, -68, 0.66],
  [113, 206, -119, 0.65],
]
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="400">
        <stop offset=".12" :stop-color="night ? '#191d50' : '#bbcffa'" />
        <stop offset=".78" :stop-color="night ? '#474f96' : '#fff5dc'" />
        <stop offset="1" :stop-color="night ? '#20456a' : '#a5ddc9'" />
      </linearGradient>
      <g :id="id + '-leaf'">
        <path d="M0 0C-82-40-37-102 0-118C32-106 82-54 0 0Z" fill="currentColor" />
        <path d="M0 0Q14-53 0-118C32-106 82-54 0 0Z" fill="#bdeaa2" opacity=".28" />
        <path
          d="M0 0Q14-53 0-118M4-21Q-17-37-27-38M7-44Q-18-65-31-64M7-68Q-8-84-19-88M7-43Q19-58 34-60M6-65Q15-81 24-81M4-21L32-40"
          fill="none"
          stroke="#c7f8b6"
          stroke-width="1.6"
          opacity=".66"
        />
      </g>
      <g :id="id + '-spray'">
        <path d="M0 0Q-28-95 38-174" fill="none" stroke="currentColor" stroke-width="6" />
        <use :href="'#' + id + '-leaf'" transform="translate(-8 -42) rotate(-64)" />
        <use :href="'#' + id + '-leaf'" transform="translate(-8 -42) rotate(78)" />
        <use :href="'#' + id + '-leaf'" transform="translate(4 -116) rotate(-27) scale(.82)" />
        <use :href="'#' + id + '-leaf'" transform="translate(4 -116) rotate(75) scale(.82)" />
        <use :href="'#' + id + '-leaf'" transform="translate(34 -170) rotate(26) scale(.8)" />
      </g>
      <radialGradient :id="id + '-blue'" cx=".5" cy=".32" r=".69">
        <stop stop-color="#edfaa1" />
        <stop offset=".2" stop-color="#e2fdff" />
        <stop offset=".33" stop-color="#8cb9ff" />
        <stop offset=".55" :stop-color="night ? '#526cff' : '#2851d2'" />
        <stop offset=".84" :stop-color="night ? '#3328a4' : '#292299'" />
        <stop offset="1" stop-color="#6358d8" />
      </radialGradient>
      <g :id="id + '-fold'">
        <path
          d="M4 79Q66 76 114 154Q71 94 4 79M18 88Q70 125 63 184Q59 136 18 88M35 82Q108 89 129 118Q105 77 35 82"
          fill="#21218e"
          opacity=".64"
        />
        <path
          d="M4 79Q52 75 110 89M58 80Q89 67 104 68M24 86Q94 108 115 146M75 111Q101 119 121 135M9 93Q47 140 49 189M38 147L56 166M5 105Q22 149 18 188M34 105Q71 139 77 178M70 157L94 172M8 79Q72 47 86 44"
          fill="none"
          stroke="#adceff"
          stroke-width="1.5"
          opacity=".7"
        />
        <path
          d="M0 79C-6 44 16 0 56 11Q90 21 88 55Q64 33 37 63Q18 84 0 79Z"
          fill="#5265e5"
          stroke="#b5d6ff"
          stroke-width="2.5"
        />
        <path d="M0 79Q37 14 88 55Q63 43 39 69Q26 83 0 79" fill="#221575" />
        <path d="M6 63Q44 6 77 37Q44-6 6 63" fill="#a5d2ff" />
      </g>
      <g :id="id + '-flower'">
        <path
          d="M0 15Q59-4 81 39Q117 45 116 83Q150 110 120 145Q111 178 77 181Q51 208 8 197Q-43 212-68 188Q-111 184-115 153Q-148 138-129 101Q-134 67-91 56Q-83 16-48 24Q-30 5 0 15Z"
          :fill="'url(#' + id + '-blue)'"
          stroke="#b6caff"
          stroke-width="3"
        />
        <use :href="'#' + id + '-fold'" />
        <use :href="'#' + id + '-fold'" transform="scale(-1 1)" />
        <path
          d="M0 67Q-32 82-55 108L-26 96Q-23 106-32 125L-14 108Q0 130 0 158Q3 130 14 108L32 125Q23 106 26 96L55 108Q32 82 0 67Z"
          fill="#f7ffe3"
        />
        <path d="M0 60Q15 71 23 96L9 90L0 118L-9 90L-23 96Q-15 71 0 60Z" fill="#deed68" />
        <path
          d="M0 83C-38 59-42-12 0 0C42-12 38 59 0 83Z"
          fill="#2437b1"
          stroke="#d1e5ff"
          stroke-width="3"
        />
        <path d="M0 81Q20 30 0 0Q43 21 0 81M0 81Q-21 43-17 17Q-8 53 0 81" fill="#91b2ff" />
      </g>
    </defs>

    <path d="M-3000-560H3000V800H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <circle cx="115" cy="105" r="47" :fill="night ? '#fffce7' : '#fff3ba'" />
    <path
      d="M-66 111H118M70 122H167M495 79H694M590 67H747"
      stroke="#fff6e4"
      stroke-width="3"
      opacity=".65"
    />
    <path
      d="M-3000 338H-1030Q-829 192-612 314T-178 290Q-51 196 97 296T480 316Q803 164 952 304H3000V800H-3000Z"
      :fill="night ? '#273463' : '#8fc6bf'"
    />
    <path
      d="M-3000 424H-1170Q-1014 312-813 409T-324 387Q-93 263 114 385T474 401Q729 248 990 361H3000V800H-3000Z"
      :fill="night ? '#132f49' : '#3b8d82'"
    />
    <use
      v-for="n in 14"
      :key="n"
      :href="'#' + id + '-spray'"
      :transform="`translate(${n * 158 - 1260} 545) rotate(${(n % 3) * 27 - 45}) scale(${0.64 + (n % 4) * 0.11})`"
      :color="night ? '#113b47' : '#256a64'"
    />
    <path
      d="M-3000 450H-994Q-807 384-636 440T-84 492Q249 574 476 482T955 442H3000V800H-3000Z"
      :fill="night ? '#0c2639' : '#135551'"
    />
    <g class="vine">
      <path
        d="M591 644C652 322 541 68 285 172Q140 92 80 266M521 200Q475 90 443 99M580 312Q541 248 481 301"
        fill="none"
        :stroke="night ? '#4caa96' : '#16594f'"
        stroke-width="10"
      />
      <path
        d="M588 644C649 322 538 68 285 172Q140 92 80 266M521 200Q475 90 443 99M580 312Q541 248 481 301M549 235Q674 211 656 112C643 39 552 51 584 102C606 137 658 97 609 94"
        fill="none"
        :stroke="night ? '#a4d6a9' : '#679947'"
        stroke-width="3"
      />
      <use
        v-for="([x, y, angle, size], i) in leaves"
        :key="x"
        :href="'#' + id + '-leaf'"
        :transform="`translate(${x} ${y}) rotate(${angle}) scale(${size})`"
        :color="i % 2 ? (night ? '#147271' : '#2e987a') : night ? '#245565' : '#195d56'"
      />
      <g transform="translate(80 266) rotate(21) scale(.83)">
        <path
          d="M0 0C-39 15-26 93 4 82Q53 68 0 0Z"
          fill="#4e50cf"
          stroke="#b7ceff"
          stroke-width="3"
        />
        <path d="M0 0Q-11 31 11 81Q-24 53 0 0" fill="#aec6ff" />
        <path
          d="M0-5Q-22 2-24 39L-7 22L1 42L10 21L24 31Q18 4 0-5Z"
          fill="#338762"
          stroke="#add98d"
          stroke-width="2"
        />
      </g>
      <g
        v-for="([x, y, size, angle], i) in blossoms"
        :key="x"
        :transform="`translate(${x} ${y}) rotate(${angle}) scale(${size})`"
      >
        <use
          :href="'#' + id + '-flower'"
          class="blossom"
          :style="{ animationDelay: -i * 1.8 + 's' }"
        />
      </g>
    </g>
    <g :color="night ? '#19635e' : '#19796a'">
      <use :href="'#' + id + '-spray'" transform="translate(207 606) rotate(-67) scale(.9)" />
      <use :href="'#' + id + '-spray'" transform="translate(273 594) rotate(12) scale(.74)" />
      <use :href="'#' + id + '-spray'" transform="translate(505 625) rotate(-39) scale(.66)" />
      <use :href="'#' + id + '-spray'" transform="translate(616 595) rotate(24)" />
    </g>
  </g>
</template>

<style scoped>
.vine {
  transform-origin: 591px 644px;
  animation: sway 10s ease-in-out infinite;
}
.blossom {
  animation: nod 7s ease-in-out infinite;
}
@keyframes sway {
  50% {
    transform: rotate(1.7deg);
  }
}
@keyframes nod {
  50% {
    transform: rotate(-6deg) scale(1.025, 0.98);
  }
}
</style>
