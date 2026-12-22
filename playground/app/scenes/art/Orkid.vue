<script setup lang="ts">
import { useId } from 'vue'
import OrchardGarden from '../backdrops/OrchardGarden.vue'

defineOptions({ name: 'OrkidScene' })
defineProps<{ night: boolean }>()
const id = useId()
const blooms = [
  [78, 374, 0.51, 21],
  [634, 397, 0.46, -23],
  [722, 315, 0.32, 12],
  [392, 133, 0.73, 18],
  [430, 302, 0.99, 22],
  [236, 227, 1.13, -21],
]
</script>
<template>
  <g>
    <defs>
      <radialGradient :id="id + '-petal'" cx="0" cy=".5" r="1">
        <stop stop-color="#570e53" />
        <stop offset=".46" :stop-color="night ? '#b1279a' : '#b91576'" />
        <stop offset=".83" :stop-color="night ? '#f472c8' : '#ee67aa'" />
        <stop offset="1" stop-color="#ffd7eb" />
      </radialGradient>
      <g :id="id + '-lobe'" stroke-linecap="round">
        <path
          d="M-6 1C2-94 81-106 112-59C133-28 131 18 99 31C65 47 35 14-6 1Z"
          :fill="'url(#' + id + '-petal)'"
          stroke="#ffe4ea"
          stroke-width="3"
        />
        <path
          d="M5-1Q45-39 104-48M14-5Q64-29 115-23M19-5Q71-12 112 6M37-2Q78 4 94 22M12-11Q31-48 71-73M24-24Q49-62 85-65M45-34L62-50"
          fill="none"
          stroke="#ffb1e0"
          opacity=".76"
          stroke-width="1.7"
        />
        <path
          d="M22-18Q62-19 92-44M42-6Q71-13 88-8"
          fill="none"
          stroke="#fff0dc"
          stroke-width="3"
          stroke-linecap="round"
          stroke-dasharray=".1 8"
        />
      </g>
      <g :id="id + '-sepal'">
        <path
          d="M0 7C-15-24-46-76-9-99C18-112 43-80 30-44Q23-17 0 7"
          fill="#cc398d"
          stroke="#ffcfe0"
          stroke-width="3"
        />
        <path d="M0 0Q2-66-8-97Q13-72 0 0" fill="#ff97c9" />
        <path
          d="M3-20Q22-55 17-84M-5-13Q-22-55-19-73"
          fill="none"
          stroke="#86136a"
          stroke-width="2"
        />
      </g>
      <g :id="id + '-leaf'">
        <path
          d="M0 0C-53-94-22-167 74-208C47-164 76-67 0 0"
          fill="currentColor"
          stroke="#92af7a"
          stroke-width="2"
        />
        <path d="M0 0Q-14-136 74-208Q-5-117 0 0" fill="#b9ce88" />
        <path
          d="M8-45Q26-115 53-148M17-49Q32-86 40-94"
          fill="none"
          stroke="#a1b184"
          stroke-width="1.6"
        />
      </g>
      <g :id="id + '-bud'">
        <path
          d="M0 0C-15-24 5-52 19-54C44-50 32-2 0 0Z"
          fill="#ffb2cc"
          stroke="#851661"
          stroke-width="2"
        />
        <path d="M0 0Q19-29 19-51Q32-19 0 0" fill="#cd3d8b" />
        <path d="M0 2Q-13-9-11-30L2-13L18-17Z" fill="#6c984b" />
      </g> </defs
    ><OrchardGarden :night="night" tree="orkid" />
    <g
      v-for="[x, y, size] in [
        [-919, 550, 1.4],
        [-713, 572, 0.93],
        [4, 542, 1.01],
        [128, 567, 0.67],
        [304, 556, 0.92],
        [536, 566, 0.87],
        [689, 537, 1.14],
      ]"
      :key="x"
      :transform="'translate(' + x + ' ' + y + ') scale(' + size + ')'"
    >
      <use
        v-for="(angle, i) in [-84, -51, -27, 7, 48]"
        :key="angle"
        :href="'#' + id + '-leaf'"
        :transform="'rotate(' + angle + ') scale(' + (i % 2 ? 0.85 : 1) + ')'"
        :color="i % 2 ? '#31755d' : '#144e48'"
      />
    </g>
    <path
      d="M76 373Q49 396 104 498M635 394L674 417M653 465Q748 215 569 250M701 367Q751 214 790 291M30 502Q79 299-35 231"
      stroke="#375b38"
      fill="none"
      stroke-width="5"
    />
    <use :href="'#' + id + '-bud'" transform="translate(570 250) rotate(130)" />
    <use :href="'#' + id + '-bud'" transform="translate(623 248) rotate(-119) scale(.8)" />
    <use :href="'#' + id + '-bud'" transform="translate(666 271) rotate(-88)" />
    <use :href="'#' + id + '-bud'" transform="translate(5 278) rotate(-124)" />
    <g transform="translate(258 441)">
      <use :href="'#' + id + '-leaf'" color="#184a41" transform="rotate(-77) scale(.88)" />
      <use :href="'#' + id + '-leaf'" color="#347764" transform="rotate(-44) scale(1.2)" />
      <use :href="'#' + id + '-leaf'" color="#164f42" transform="rotate(47) scale(1.15)" />
      <use :href="'#' + id + '-leaf'" color="#629550" transform="rotate(71) scale(.85)" />
    </g>
    <path
      d="M252 439C216 200 371 36 512 157Q561 207 523 262"
      fill="none"
      stroke="#405a32"
      stroke-width="8"
    />
    <path
      d="M249 439C213 200 370 36 511 157Q557 207 521 262"
      fill="none"
      stroke="#a9c276"
      stroke-width="2"
    />
    <use :href="'#' + id + '-bud'" transform="translate(507 155) rotate(8)" />
    <use :href="'#' + id + '-bud'" transform="translate(539 209) rotate(51) scale(.82)" />
    <g
      v-for="([x, y, scale, angle], i) in blooms"
      :key="x"
      :transform="'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + scale + ')'"
    >
      <g class="bloom" :style="{ animationDelay: -i * 1.6 + 's' }">
        <use :href="'#' + id + '-sepal'" />
        <use :href="'#' + id + '-sepal'" transform="rotate(130)" />
        <use :href="'#' + id + '-sepal'" transform="rotate(230)" />
        <g v-for="side in [-1, 1]" :key="side" :transform="'scale(' + side + ' 1)'">
          <use
            :href="'#' + id + '-lobe'"
            class="unfurl"
            :style="{ animationDelay: -i * 1.6 + 's' }"
          />
        </g>
        <path
          d="M0-19C-42-28-51 9-26 17Q-44 56-15 67L0 60L15 67Q44 56 26 17C51 9 42-28 0-19Z"
          fill="#541047"
          stroke="#ffcfcc"
          stroke-width="3"
        />
        <path d="M0 0Q-15 19-25 26Q-14 22 0 46Q14 22 25 26Z" fill="#ffcb70" />
        <path d="M-15 29L-13 39M15 29L13 39M0 19V34" stroke="#ad3a47" stroke-width="3" />
        <path d="M0 5C-42-20-14-49 0-28C14-49 42-20 0 5" fill="#ffdad9" />
        <circle r="9" fill="#f8bc5d" stroke="#fff1ce" stroke-width="3" />
      </g>
    </g>
  </g>
</template>

<style scoped>
.bloom {
  animation: nod 9s ease-in-out infinite;
}
.unfurl {
  animation: unfurl 9s ease-in-out infinite;
}
@keyframes nod {
  50% {
    transform: rotate(5deg);
  }
}
@keyframes unfurl {
  50% {
    transform: rotate(-8deg) scale(1.05, 1.1);
  }
}
</style>
