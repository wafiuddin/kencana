<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'BendangScene' })
defineProps<{ night: boolean }>()
const id = useId()
// The rows spread out towards the viewer, leaving the raised banks bare.
const rows = [
  [-863, 291, 0.35],
  [-994, 339, 0.64],
  [-17, 278, 0.44],
  [48, 278, 0.37],
  [503, 246, 0.26],
  [563, 273, 0.36],
  [665, 328, 0.52],
  [281, 245, 0.17],
  [351, 245, 0.19],
  [235, 283, 0.28],
  [354, 283, 0.4],
  [175, 339, 0.42],
  [354, 341, 0.62],
]
</script>
<template>
  <g
    :color="night ? '#8ec971' : '#327216'"
    stroke-linecap="round"
    stroke-linejoin="round"
    fill="none"
  >
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="218">
        <stop offset=".31" :stop-color="night ? '#0b2b48' : '#82cdef'" />
        <stop offset="1" :stop-color="night ? '#468794' : '#fff8d8'" />
      </linearGradient>
      <linearGradient :id="id + '-pools'" x2="0" y2="1">
        <stop :stop-color="night ? '#468794' : '#fff8d8'" /><stop
          offset="1"
          :stop-color="night ? '#103354' : '#66c0d0'"
        />
      </linearGradient>
      <path
        :id="id + '-rice'"
        d="M0 0Q-9-27-18-27Q-10-27-4-20L-9-45Q0-37 1-14Q4-32 20-39L4-8Q12-21 25-22L5 0Z"
        fill="currentColor"
      />
      <g :id="id + '-bird'">
        <path d="M0 0Q-16-19-28-21Q-7-21 0-8Q11-25 31-27Q17-23 0 0Z" fill="#18393c" />
      </g>
      <g :id="id + '-ear'">
        <path d="M0 0Q12-52-11-75Q-35-97-50-63" stroke="#b9b253" stroke-width="2.5" />
        <path
          d="M-14-77Q-6-87-4-75T-14-77M-20-80Q-24-96-16-89T-20-80M-26-83Q-36-95-27-93T-26-83M-37-80Q-50-88-41-89T-37-80M-45-73Q-66-77-54-81T-45-73M-49-65Q-68-64-62-69T-49-65M-49-64Q-45-50-53-52T-49-64M-43-72Q-30-69-35-64T-43-72M-35-79Q-28-78-27-68Q-35-68-35-79M-24-80Q-15-75-20-69Q-29-70-24-80"
          :fill="night ? '#cabc75' : '#fbd153'"
        />
      </g>
    </defs>
    <g>
      <path d="M-3000-260H3000V218H-3000Z" :fill="'url(#' + id + '-sky)'" />
      <circle :cx="night ? 390 : 255" cy="136" r="42" :fill="night ? '#f2fff7' : '#fff4a0'" />
      <g v-if="night" fill="#f2ffd1"
        ><circle
          v-for="n in 82"
          :key="n"
          :cx="-1140 + ((n * 67) % 2071)"
          :cy="48 + ((n * n * 37) % 85)"
          r="1.3"
      /></g>
      <g class="cloud" fill="#fffdf0" :opacity="night ? 0.33 : 0.84">
        <path
          d="M-926 135Q-901 115-872 119Q-822 67-775 118Q-746 113-721 135ZM-96 119Q-62 94-24 107Q-6 72 53 109L97 119ZM558 104Q597 86 622 91Q670 54 719 104ZM329 125Q347 108 362 117Q384 89 418 109Q445 103 461 125ZM149 135L166 124Q190 107 217 135Z"
        />
        <path stroke="#fffdf0" stroke-width="3" d="M373 133H445M458 133H492M158 142H263" />
      </g>
      <path
        d="M-3000 171H-1160L-1035 140L-899 182L-794 141L-760 158L-687 128L-566 167L-326 123L-82 162L-34 116L12 150L41 145L90 204L173 151L225 179L261 150L326 187L424 146L457 157L555 128L617 159L691 117L801 163H3000V232H-3000Z"
        fill="#638f88"
      />
      <path
        d="M-3000 192H-1058L-985 163L-904 179L-809 155L-709 189L-335 146L-113 178L-51 152L8 174L43 159L117 202L197 168L256 198L301 177L344 196L398 172L440 198L535 165L578 182L651 153L722 185L827 145L974 192H3000V232H-3000Z"
        fill="#356953"
      />
      <path
        v-for="n in 92"
        :key="n"
        :d="
          'M' + (-1133 + n * 21) + ' 222q0-22 11-21q9-' + ((n % 4) * 7 + 5) + ' 24 2q16-2 16 19Z'
        "
        fill="#234a34"
      />
      <path d="M-3000 220H3000V800H-3000Z" :fill="'url(#' + id + '-pools)'" />
      <path d="M-3000 232H3000M-3000 253H3000M-3000 292H3000" stroke="#dbdb70" stroke-width="5" />
      <path
        d="M-3000 223H3000M-3000 256H3000M-3000 296H3000M-3000 370H3000"
        stroke="#498120"
        stroke-width="7"
      />
      <path d="M-3000 354H3000V372H-3000Z" fill="#dbb43d" />
      <path
        d="M-3000 357H3000M-3000 366H3000M-3000 289H3000M-3000 249H3000"
        stroke="#80af2a"
        stroke-width="5"
      />
      <path
        d="M286 216H312L-71 514L-139 442ZM366 222H385L862 472L777 514ZM333 223L348 222L321 467H200Z"
        fill="#286523"
      />
      <path
        d="M286 217H303L-84 483L-96 441ZM366 222H377L817 476L768 489ZM333 222H342L288 470H216Z"
        fill="#d7b443"
      />
      <path
        d="M333 222H341L261 451H227ZM143 282L225 236L150 289ZM406 243L519 309L511 300Z"
        fill="#7ba521"
      />
      <path
        d="M284 366L311 290M243 415L287 323M493 303L444 274M219 271L166 306"
        stroke="#f3de6b"
        stroke-width="4"
      />
      <path
        class="shimmer"
        d="M292 242H326M362 266H407M369 281H402M361 315H405M392 325H470M178 338H212M318 393H441M375 412H407"
        stroke="#fff5bd"
        stroke-width="3"
      />

      <path v-if="night" d="M-3000 217H3000V800H-3000Z" fill="#031d2d" opacity=".26" />
      <g
        v-for="([x, y, size], row) in rows"
        :key="row"
        :transform="'translate(' + x + ' ' + y + ') scale(' + size + ')'"
      >
        <g class="seedling" :style="{ animationDelay: -row * 0.37 + 's' }">
          <use v-for="i in 5" :key="i" :x="(i - 1) * 50" :href="'#' + id + '-rice'" />
        </g>
      </g>
      <path d="M387 224V172H471V224M396 201H461V224H396Z" fill-rule="evenodd" fill="#603a21" />
      <path d="M371 178L398 145H449L484 178Z" fill="#9d542c" stroke="#56351b" stroke-width="3" />
      <path
        d="M385 176L403 149H421L448 176M394 202H471M450 184H462V195H450Z"
        fill="#e7b743"
        stroke="#eac56c"
        stroke-width="2"
      />
      <path d="M412 193H443V198H412ZM409 183H424V189H409Z" fill="#39231f" />
      <g v-if="!night" class="birds">
        <use :href="'#' + id + '-bird'" transform="translate(270 118) rotate(-4) scale(.56)" />
        <use :href="'#' + id + '-bird'" transform="translate(309 102) rotate(13) scale(.74)" />
        <use :href="'#' + id + '-bird'" transform="translate(340 117) scale(.37)" />
      </g>
      <path
        d="M-3000 395H-1040Q-945 475-843 395T-638 395T-433 395T-228 395T-23 395T182 395T387 395T592 395T797 395H3000V800H-3000Z"
        :fill="night ? '#17473b' : '#6c9c26'"
      />
      <!-- Each row bends around its roots with a different phase of the same gust. -->
      <g
        class="seedling"
        :color="night ? '#33634b' : '#548626'"
        style="transform-origin: 0 435px; animation-delay: -1.8s"
      >
        <use
          v-for="i in 92"
          :key="i"
          :href="'#' + id + '-rice'"
          :transform="`translate(${-1130 + i * 21} ${435 + 39 * Math.cos((i - 68) * 0.318)}) scale(1.23)`"
        />
      </g>
      <path
        d="M-3000 505H-1152Q-959 410-681 503T-216 502T231 501T668 462T1193 503H3000V800H-3000Z"
        :fill="night ? '#08352d' : '#3f7819'"
      />
      <g
        class="seedling"
        :color="night ? '#467459' : '#265e24'"
        style="transform-origin: 0 561px; animation-delay: -1.1s"
      >
        <use
          v-for="n in 61"
          :key="n"
          :href="'#' + id + '-rice'"
          :transform="`translate(${-1135 + n * 32} ${561 + 22 * Math.sin(n * 0.43)}) scale(2.1)`"
        />
      </g>
      <g class="seedling" style="transform-origin: 0 560px; animation-delay: -0.6s">
        <use
          v-for="n in 26"
          :key="n"
          :href="'#' + id + '-ear'"
          :transform="`translate(${-1124 + n * 74} ${560 + 27 * Math.sin(n * 0.77)}) scale(${1 + (n % 3) * 0.22})`"
        />
      </g>
    </g>
  </g>
</template>
<style scoped>
.seedling {
  animation: sway 2.6s ease-in-out infinite alternate;
}
.shimmer {
  animation: reflect 3s ease-in-out infinite alternate;
}
.birds {
  animation: glide 7s ease-in-out infinite alternate;
}
.cloud {
  animation: drift 12s ease-in-out infinite alternate;
}
@keyframes sway {
  from {
    transform: skewX(7deg);
  }
  to {
    transform: skewX(-17deg);
  }
}
@keyframes reflect {
  to {
    transform: translateX(-11px);
    opacity: 0.25;
  }
}
@keyframes glide {
  to {
    transform: translate(-72px, 17px);
  }
}
@keyframes drift {
  to {
    transform: translate(32px, -4px);
  }
}
</style>
