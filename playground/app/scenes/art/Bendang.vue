<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'BendangScene' })
defineProps<{ night: boolean }>()
const id = useId()
// The rows spread out towards the viewer, leaving the raised banks bare.
const rows = [
  [281, 245, 0.17],
  [351, 245, 0.19],
  [235, 283, 0.28],
  [354, 283, 0.4],
  [175, 339, 0.42],
  [354, 341, 0.62],
]
</script>
<template>
  <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <defs>
      <clipPath :id="id"><circle cx="330" cy="252" r="205" /></clipPath>

      <linearGradient :id="id + '-sky'" x2="0" y2="1">
        <stop :stop-color="night ? '#0b2b48' : '#82cdef'" />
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
        :fill="night ? '#8cd369' : '#327216'"
      />
      <g :id="id + '-bird'">
        <path d="M0 0Q-16-19-28-21Q-7-21 0-8Q11-25 31-27Q17-23 0 0Z" fill="#18393c" />
      </g>
    </defs>
    <g :clip-path="'url(#' + id + ')'">
      <path d="M117 40H555V218H117Z" :fill="'url(#' + id + '-sky)'" />
      <circle :cx="night ? 390 : 255" cy="136" r="42" :fill="night ? '#f2fff7' : '#fff4a0'" />
      <g v-if="night" fill="#f2ffd1"
        ><circle
          v-for="n in 29"
          :key="n"
          :cx="142 + ((n * 67) % 362)"
          :cy="48 + ((n * n * 37) % 85)"
          r="1.3"
      /></g>
      <g class="cloud" fill="#fffdf0" :opacity="night ? 0.33 : 0.84">
        <path
          d="M329 125Q347 108 362 117Q384 89 418 109Q445 103 461 125ZM149 135L166 124Q190 107 217 135Z"
        />
        <path stroke="#fffdf0" stroke-width="3" d="M373 133H445M458 133H492M158 142H263" />
      </g>
      <path
        d="M90 204L173 151L225 179L261 150L326 187L424 146L457 157L555 128V232H90"
        fill="#638f88"
      />
      <path
        d="M117 202L197 168L256 198L301 177L344 196L398 172L440 198L535 165V232H117Z"
        fill="#356953"
      />
      <path
        v-for="n in 21"
        :key="n"
        :d="'M' + (95 + n * 21) + ' 222q0-22 11-21q9-' + ((n % 4) * 7 + 5) + ' 24 2q16-2 16 19Z'"
        fill="#234a34"
      />
      <path d="M117 220H556V476H117Z" :fill="'url(#' + id + '-pools)'" />
      <path d="M115 232H535M125 253H525M129 292H531" stroke="#dbdb70" stroke-width="5" />
      <path
        d="M115 223H557M114 256H554M107 296H580M139 370H536"
        stroke="#498120"
        stroke-width="7"
      />
      <path d="M125 354H540L562 372H133Z" fill="#dbb43d" />
      <path
        d="M142 357H534M140 366H514M143 289H535M129 249H548"
        stroke="#80af2a"
        stroke-width="5"
      />
      <path
        d="M286 216H312L89 389V298ZM366 222H385L554 313V365ZM333 223L348 222L321 467H200Z"
        fill="#286523"
      />
      <path
        d="M286 217H303L100 356V310ZM366 222H377L551 326V350ZM333 222H342L288 470H216Z"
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

      <path v-if="night" d="M120 217H542V470H120Z" fill="#031d2d" opacity=".26" />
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
      <path d="M126 376Q273 473 345 417T523 340V478H121" :fill="night ? '#17473b' : '#6c9c26'" />
      <g
        v-for="i in 18"
        :key="i"
        :transform="'translate(' + (151 + i * 20) + ' ' + (467 - (i - 9) ** 2) + ') scale(1.56)'"
      >
        <use
          :href="'#' + id + '-rice'"
          class="seedling"
          :style="{ animationDelay: -i * 0.18 + 's' }"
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
