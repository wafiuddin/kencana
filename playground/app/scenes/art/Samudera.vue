<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'SamuderaScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <defs>
      <clipPath :id="id"><circle cx="330" cy="252" r="205" /></clipPath>

      <linearGradient :id="id + '-sky'" x2="0" y2="1">
        <stop :stop-color="night ? '#091a3c' : '#639fca'" />
        <stop offset="1" :stop-color="night ? '#366b9c' : '#f2f0ce'" />
      </linearGradient>
      <linearGradient :id="id + '-sea'" x1=".75" y1=".26" x2=".28" y2=".69">
        <stop :stop-color="night ? '#2d8c98' : '#5dd7c2'" /><stop
          offset=".33"
          :stop-color="night ? '#146374' : '#19b6ae'"
        /><stop offset="1" :stop-color="night ? '#052748' : '#005e9c'" />
      </linearGradient>
      <pattern :id="id + '-net'" width="16" height="19" patternUnits="userSpaceOnUse">
        <path d="M0 10L8 0L16 10L8 19Z" stroke="#ffdc99" stroke-width="1.8" />
      </pattern>
      <g :id="id + '-palm'">
        <path d="M-4 0Q4-69-30-115Q10-71 4 1Z" fill="#653620" />
        <g transform="translate(-30 -112)" fill="#0b594e">
          <path
            v-for="angle in [0, 38, 75, -58, -28, 148, 190, 222, 121]"
            :key="angle"
            :transform="'rotate(' + angle + ')'"
            d="M0 0Q22-26 59 1L38-3L43 2L29-2L35 4L21 0L27 4L14 1L18 6Z"
          />
          <path
            stroke="#7cbd79"
            d="M0 0Q12-16 45-7M0 0Q24 0 33 24M0 0Q-16-14-40-8M0 0Q-22 4-29 25"
          />
        </g>
      </g>
      <path
        :id="id + '-foam'"
        d="M586 243C451 212 476 258 421 264C392 268 382 258 361 260C332 263 333 282 370 286Q520 300 404 358L350 400"
      />
    </defs>
    <g :clip-path="'url(#' + id + ')'">
      <path d="M110 40H550V244H110Z" :fill="'url(#' + id + '-sky)'" />
      <circle cx="266" cy="138" r="37" :fill="night ? '#d8eeff' : '#ffda81'" />
      <g v-if="night" fill="#d8eeff">
        <circle
          v-for="n in 24"
          :key="n"
          :cx="180 + ((n * 71) % 300)"
          :cy="48 + ((n * n * 19) % 78)"
          r="1.3"
        />
      </g>
      <path
        v-else
        d="M186 136Q207 130 216 143Q219 125 241 119Q224 131 216 150Q194 136 186 136M237 91Q251 85 260 95Q263 82 281 81Q267 85 260 100Q250 90 237 91"
        fill="#24465c"
      />
      <path
        d="M346 132Q363 116 381 125Q384 103 413 112Q429 94 448 114L488 132Z"
        fill="#fff"
        opacity=".64"
      />
      <path
        stroke="#e5f2f7"
        d="M324 138H395M361 147H416M150 184H202M257 164H299"
        stroke-width="2"
      />
      <path
        d="M120 231L156 179L208 211L228 201L266 220L335 186L370 198L435 176L506 194L563 222V251H102"
        fill="#44828d"
      />
      <path d="M113 222H551V470H113Z" :fill="'url(#' + id + '-sea)'" />
      <path
        d="M555 210Q474 209 449 242Q444 249 392 252Q316 269 406 276Q518 281 420 354Q351 390 363 451L537 465Z"
        :fill="night ? '#9c845f' : '#ffdda1'"
      />
      <path
        d="M558 209Q503 209 457 243L423 245Q430 235 444 232Q450 220 465 228Q477 205 494 207Q523 191 534 192Z"
        :fill="night ? '#15494e' : '#348960'"
      />
      <path
        d="M421 259H515M467 252H499M472 294H531M462 315H490"
        stroke="#bd8555"
        stroke-width="3"
      />
      <g stroke="#ecfff6">
        <use :href="'#' + id + '-foam'" class="surf" stroke-width="7" />
        <use
          :href="'#' + id + '-foam'"
          transform="translate(-12 7)"
          stroke-width="1.5"
          stroke-dasharray="1 5"
        />
        <path
          d="M122 242H193M157 251H232M276 234H375M221 268H278M131 308H176M230 304H258M354 303H419M323 282H351M355 330H394M393 339H419"
          stroke-width="2"
          opacity=".78"
        />
      </g>
      <use :href="'#' + id + '-palm'" transform="translate(475 239) scale(.81)" />
      <use :href="'#' + id + '-palm'" transform="translate(490 239) scale(.46 .62)" />
      <g class="ripples" stroke="#a9eff6" stroke-width="3">
        <path
          d="M119 275L207 269H232M124 292L180 283M349 317L396 324M158 352L212 333M183 367L242 344M226 291H246"
        />
      </g>
      <path
        d="M256 237H290M248 249H278M265 259H293M249 278H282M260 297H289"
        stroke="#f8e7ba"
        stroke-width="2.8"
      />
      <g transform="translate(297 247)">
        <path fill="#fcf4d7" d="M3-6L0-57L-32-9Q-6-11 3-6M7-8L5-42L24-11Z" />
        <path d="M-37-9Q0-2 29-8L20 0L-26 0Z" fill="#773f21" />
      </g>
      <g class="bow">
        <path d="M133 493L312 321L471 493Z" fill="#ae643b" stroke="#562f27" stroke-width="6" />
        <path d="M181 479L313 333L435 469L354 418L213 430Z" fill="#492832" />
        <path d="M194 435L310 363L426 438Z" fill="#b57846" />
        <path d="M247 448L312 366L367 450M310 363V475" stroke="#794128" stroke-width="4" />
        <path d="M139 478L311 323L480 482M283 354H338" stroke="#f5bd70" stroke-width="12" />
        <path d="M310 340V295" stroke="#72311f" stroke-width="12" />
        <path
          d="M304 302H316M304 311H316M304 319H316M304 327H316"
          stroke="#ffd386"
          stroke-width="4"
        />
        <path d="M262 388L366 393" stroke="#de8d51" stroke-width="12" />
        <path d="M253 413Q222 361 300 393T347 474H241Z" fill="#184560" />
        <path d="M248 409Q222 361 300 393T360 474H233Z" :fill="'url(#' + id + '-net)'" />
        <circle
          v-for="i in 5"
          :key="i"
          :cx="237 + i * 22"
          :cy="378 + i * i * 1.9"
          r="7"
          fill="#ed7045"
          stroke="#f9c689"
          stroke-width="2"
        />
      </g>
    </g>
  </g>
</template>
<style scoped>
.surf {
  animation: surf 5s ease-in-out infinite alternate;
}
.ripples {
  animation: flow 4s linear infinite;
  transform-origin: 310px 225px;
}
.bow {
  animation: heave 3.9s ease-in-out infinite alternate;
  transform-origin: 310px 452px;
}
@keyframes surf {
  from {
    opacity: 0.25;
    transform: translate(-11px, 4px);
  }
  to {
    opacity: 0.9;
    transform: translate(6px, -5px);
  }
}
@keyframes flow {
  0% {
    opacity: 0;
    transform: scale(0.75);
  }
  50% {
    opacity: 0.56;
  }
  100% {
    opacity: 0;
    transform: scale(1.4);
  }
}
@keyframes heave {
  from {
    transform: rotate(-2deg) translateY(-7px);
  }
  to {
    transform: rotate(3deg) translateY(8px);
  }
}
</style>
