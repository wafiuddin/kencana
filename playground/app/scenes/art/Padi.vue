<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'PadiScene' })
defineProps<{ night: boolean }>()
const id = useId()
const grains = [
  [3, 9, 22],
  [6, 15, -30],
  [8, 26, 18],
  [10, 34, -27],
  [11, 43, 22],
  [12, 50, -19],
  [11, 60, 16],
  [10, 73, 3],
]
const sprays = [
  [42, -340, -9, 0.63],
  [58, -346, -18, 0.96],
  [74, -349, -25, 0.77],
  [92, -350, -31, 1.05],
  [110, -349, -36, 0.9],
  [127, -346, -50, 0.95],
  [147, -337, -39, 1.13],
  [164, -322, -39, 0.88],
  [175, -306, -29, 1],
  [184, -286, -25, 0.88],
  [190, -261, -5, 0.76],
]
const specks = [
  [124, 295],
  [162, 339],
  [181, 305],
  [426, 369],
  [461, 354],
  [508, 302],
  [556, 310],
  [197, 101],
]
</script>
<template>
  <g>
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="392">
        <stop offset=".4" :stop-color="night ? '#192f2a' : '#e6edbf'" />
        <stop offset="1" :stop-color="night ? '#65733b' : '#fff2c2'" />
      </linearGradient>
      <linearGradient :id="id + '-husk'" x1="0" y1="0" x2=".75" y2=".6">
        <stop stop-color="#fff6be" />
        <stop offset=".58" stop-color="#f9ce4e" />
        <stop offset="1" stop-color="#c7831c" />
      </linearGradient>
      <g :id="id + '-grain'">
        <path
          d="M0 0Q-8 14 0 25Q10 14 0 0"
          :fill="'url(#' + id + '-husk)'"
          stroke="#92551c"
          stroke-width="1.25"
        />
        <path d="M0 25L-1 36" stroke="#a26a1f" stroke-width="1" />
        <path d="M0 6Q-3 15 0 20" stroke="#ffffcb" fill="none" stroke-width="1.25" />
      </g>
      <g :id="id + '-twig'">
        <path d="M0 0Q15 34 10 75" stroke="#986414" fill="none" stroke-width="2" />
        <use
          v-for="([x, y, angle], i) in grains"
          :key="i"
          :href="'#' + id + '-grain'"
          :transform="'translate(' + x + ' ' + y + ') rotate(' + angle + ')'"
        />
      </g>
      <g :id="id + '-panicle'">
        <path
          d="M0 0C7-180-52-320 60-346Q182-375 190-261"
          fill="none"
          stroke="#57681c"
          stroke-width="6"
        />
        <path
          d="M-1 0C4-180-54-320 60-346Q182-375 190-261"
          fill="none"
          stroke="#e6bc48"
          stroke-width="2"
        />
        <use
          v-for="[x, y, angle, size] in sprays"
          :key="x"
          :href="'#' + id + '-twig'"
          :transform="'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + size + ')'"
        />
      </g>
      <g :id="id + '-blade'">
        <path d="M0 0Q-28-234 75-280C10-226 32-93 0 0Z" fill="currentColor" />
        <path d="M0 0Q3-220 75-280C16-211 16-96 0 0Z" fill="#cfda6c" opacity=".6" />
      </g>
      <g :id="id + '-palm'">
        <path d="M0 0Q12-54-9-134Q22-60 10 0Z" />
        <path
          d="M-5-122Q-35-165-73-117L-46-129L-55-119Q-25-132-5-122Q-64-123-57-69L-34-100L-37-87Q-11-116-5-122Q-33-97-13-66Q-11-106-5-122Q11-80 48-86L28-98L42-95Q30-119-5-122Q28-126 56-108Q48-152-5-122Q15-142 37-157Q6-164-5-122Q-16-167-47-158Q-14-141-5-122"
        />
      </g>
      <pattern :id="id + '-field'" width="150" height="125" patternUnits="userSpaceOnUse" y="435">
        <path
          d="M0 125V68L15 106Q14 70 0 54Q23 69 29 99L28 19L36 72Q44 34 69 22Q48 54 48 79L78 49L62 90Q81 87 89 48L90 84Q100 66 85 10Q112 35 108 94Q114 60 136 31L122 90L144 58L128 98L150 68V125Z"
          fill="#577121"
        />
        <path
          d="M0 125Q28 107 38 79L32 112L78 74L61 112Q90 103 96 76L93 105L109 83L107 120L147 89L131 115L150 100V125Z"
          fill="#284c22"
        />
        <path
          d="M6 119Q62 82 59 6M92 118Q116 68 144 69"
          stroke="#fbce5b"
          fill="none"
          stroke-width="3"
        />
      </pattern>
    </defs>
    <path d="M-3000-260H3000V392H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <circle cx="329" cy="201" r="112" :fill="night ? '#fff7d8' : '#f7d679'" />
    <circle cx="329" cy="201" r="121" fill="none" stroke="#fff4b7" />
    <path
      d="M190 183H305M224 192H268M383 203H486M423 194H522M177 275H271M196 286H244"
      fill="none"
      stroke="#ffffea"
      stroke-width="3"
      stroke-linecap="round"
      opacity=".72"
    />
    <path
      d="M-3000 212H-909L-731 151L-561 201L-394 194L-308 240L-42 161L68 205L143 193L309 252L458 231L668 170L777 211L903 174H3000V390H-3000Z"
      :fill="night ? '#354f30' : '#a2b46a'"
    />
    <path
      d="M-3000 230H-920Q-737 204-560 280T-152 257Q26 177 169 248T524 259Q638 191 914 234H3000V407H-3000Z"
      :fill="night ? '#213f2b' : '#637f38'"
    />
    <g :fill="night ? '#0c2825' : '#30582b'">
      <use
        v-for="[x, y, s] in [
          [-857, 302, 1.2],
          [-814, 292, 1.02],
          [-626, 286, 0.72],
          [-22, 301, 0.95],
          [35, 302, 1.23],
          [122, 299, 0.47],
          [540, 293, 0.7],
          [587, 296, 0.88],
          [688, 281, 1.24],
          [738, 276, 0.85],
        ]"
        :key="x"
        :href="'#' + id + '-palm'"
        :transform="'translate(' + x + ' ' + y + ') scale(' + s + ')'"
      />
    </g>
    <path
      d="M-3000 290H-971Q-780 300-525 287T70 292Q520 308 747 275H3000V800H-3000Z"
      :fill="night ? '#838135' : '#e1b646'"
    />
    <g stroke="#49371c" stroke-width="4" fill="#a46023" transform="translate(606 288)">
      <path d="M0 22V-25H58V16M14-23V18M44-22V17" />
      <path d="M-16-23L24-57L63-56L80-23Z" fill="#e2ae56" />
      <path d="M-16-23L24-57L42-23Z" />
    </g>
    <path
      d="M-3000 307H-639Q-289 287 148 312T932 294H3000V315Q927 307 672 322Q141 352-281 321H-3000ZM-3000 381H-821Q-199 314 314 360T941 346H3000V393H788Q559 420 161 375Q-281 336-960 410H-3000Z"
      fill="#789333"
    />
    <path
      d="M-3000 336H-850Q-455 302-153 345M-948 412Q-137 345 82 399T912 405M-187 420Q224 407 440 453M672 342L850 331"
      stroke="#fff1a4"
      stroke-width="6"
      fill="none"
      opacity=".8"
    />
    <path
      d="M-310 349L-760 540H-817L-346 349M112 321L-151 540H-196L86 321M476 322L816 540H741L451 322"
      fill="#829432"
    />
    <path d="M-3000 447H-497Q-231 427 138 449T778 434H3000V800H-3000Z" fill="#a5a034" />
    <path d="M-3000 435H3000V560H-3000Z" :fill="'url(#' + id + '-field)'" />
    <path d="M-3000 559H3000V800H-3000Z" fill="#284c22" />
    <path v-if="night" d="M-3000 287H3000V800H-3000Z" fill="#081e20" opacity=".37" />
    <g
      v-for="[x, size] in [
        [-974, 0.85],
        [-805, 0.56],
        [-641, 0.48],
        [-80, 0.88],
        [38, 0.66],
        [127, 0.45],
        [496, 0.54],
        [626, 0.76],
        [739, 0.86],
      ]"
      :key="x"
      :transform="'translate(' + x + ' 563) scale(' + size + ')'"
    >
      <use :href="'#' + id + '-blade'" transform="rotate(-61)" color="#526315" />
      <use :href="'#' + id + '-blade'" transform="rotate(-27)" color="#718330" />
      <use :href="'#' + id + '-blade'" transform="rotate(12)" color="#2e5722" />
      <use :href="'#' + id + '-blade'" transform="rotate(57)" color="#526315" />
    </g>
    <g transform="translate(311 553) scale(1.17)">
      <use :href="'#' + id + '-blade'" transform="rotate(-58) scale(.98)" color="#7b902c" />
      <use :href="'#' + id + '-blade'" transform="rotate(52) scale(.99)" color="#718330" />
      <use :href="'#' + id + '-blade'" transform="rotate(-8) scale(1.45)" color="#8e9e34" />
      <g transform="rotate(-11) scale(-.92 .92)">
        <use :href="'#' + id + '-panicle'" class="stem west" />
      </g>
      <g transform="rotate(13) scale(.87)">
        <use :href="'#' + id + '-panicle'" class="stem east" />
      </g>
      <g transform="rotate(-9) scale(1.11)">
        <use :href="'#' + id + '-panicle'" class="stem" />
      </g>
      <use :href="'#' + id + '-blade'" transform="rotate(-21) scale(-.78 .87)" color="#526315" />
      <use :href="'#' + id + '-blade'" transform="rotate(25) scale(.83)" color="#425e25" />
      <use :href="'#' + id + '-blade'" transform="rotate(-72) scale(.74)" color="#2e5722" />
      <use :href="'#' + id + '-blade'" transform="rotate(59) scale(.67)" color="#94a036" />
      <path d="M-17-7L-8 11H10L22-8Z" fill="#526315" />
      <path d="M-19-13Q1-8 22-14M-18-7Q1-2 20-8" stroke="#c59228" stroke-width="5" fill="none" />
    </g>
    <g :fill="night ? '#fff4b0' : '#b38e32'">
      <circle
        v-for="([x, y], i) in specks"
        :key="x"
        class="dust"
        :cx="x"
        :cy="y"
        :r="2 + (i % 3)"
        :style="{ animationDelay: -i * 0.72 + 's' }"
      />
    </g>
  </g>
</template>
<style scoped>
.stem {
  animation: bend 6.8s ease-in-out infinite;
}
.west {
  animation-delay: -0.72s;
  animation-direction: reverse;
}
.east {
  animation-delay: -1.25s;
}
.dust {
  animation: drift 5s ease-in-out infinite;
}
@keyframes bend {
  0%,
  100% {
    transform: rotate(-2deg);
  }
  45% {
    transform: rotate(3.5deg);
  }
  73% {
    transform: rotate(0.7deg);
  }
}
@keyframes drift {
  0%,
  100% {
    opacity: 0;
  }
  35% {
    opacity: 0.9;
  }
  100% {
    transform: translate(29px, -41px);
  }
}
</style>
