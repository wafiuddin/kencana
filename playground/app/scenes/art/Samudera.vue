<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'SamuderaScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="244">
        <stop offset=".31" :stop-color="night ? '#091a3c' : '#639fca'" />
        <stop offset="1" :stop-color="night ? '#366b9c' : '#f2f0ce'" />
      </linearGradient>
      <linearGradient
        :id="id + '-sea'"
        gradientUnits="userSpaceOnUse"
        x1="268"
        y1="227"
        x2="74"
        y2="507"
      >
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
        d="M880 271Q691 303 586 243C451 212 476 258 421 264C392 268 382 258 361 260C332 263 333 282 370 286Q520 300 404 358Q373 409 492 438T753 605"
      />
    </defs>
    <g>
      <path d="M-3000-260H3000V244H-3000Z" :fill="'url(#' + id + '-sky)'" />
      <circle cx="266" cy="138" r="37" :fill="night ? '#d8eeff' : '#ffda81'" />
      <g v-if="night" fill="#d8eeff">
        <circle
          v-for="n in 82"
          :key="n"
          :cx="-984 + ((n * 71) % 1813)"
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
        d="M-3000 200H-1120L-911 131L-774 183L-722 167L-421 219L-178 179L-62 141L3 165L37 144L120 231L156 179L208 211L228 201L266 220L335 186L370 198L435 176L506 194L563 222L597 178L676 190L709 184L782 134L859 194H3000V251H-3000Z"
        fill="#44828d"
      />
      <path d="M-3000 222H3000V800H-3000Z" :fill="'url(#' + id + '-sea)'" />
      <path
        v-for="i in 33"
        :key="i"
        :d="'M-1230 ' + (226 + i * 4 + i * i * 0.24) + 'l1660 ' + i * 1.85"
        stroke="#b6ffef"
        :stroke-width="i * 0.123"
        :stroke-dasharray="[14 + i, 26 + i * 2, 7 + i, 29 + i * 3, 15, 36].join(' ')"
        :stroke-dashoffset="i * i * 54"
        opacity=".54"
      />
      <path
        d="M3000 212H754Q674 227 555 210Q474 209 449 242Q444 249 392 252Q316 269 406 276Q518 281 420 354Q387 402 495 428T741 573L3000 800Z"
        :fill="night ? '#9c845f' : '#ffdda1'"
      />
      <path
        d="M3000 217H765Q728 221 691 237Q608 259 558 209Q503 209 457 243L423 245Q430 235 444 232Q450 220 465 228Q477 205 494 207Q523 191 534 192Q589 173 606 185Q644 162 653 192Q687 176 716 170Q767 147 798 184H3000Z"
        :fill="night ? '#15494e' : '#348960'"
      />
      <path
        d="M629 280H751M548 314H603M658 405H715M498 375H555M421 259H515M467 252H499M472 294H531M462 315H490"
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
      <use :href="'#' + id + '-palm'" transform="translate(607 257) scale(1.14)" />
      <use :href="'#' + id + '-palm'" transform="translate(586 252) scale(-.74 .82)" />
      <use :href="'#' + id + '-palm'" transform="translate(666 247) scale(-.93 1.14)" />
      <use :href="'#' + id + '-palm'" transform="translate(774 231) scale(.97)" />
      <path
        d="M-3000 249H-916Q-808 225-698 261Q-651 282-829 306T-1103 472H-3000Z"
        :fill="night ? '#9c845f' : '#ffdda1'"
      />
      <use :href="'#' + id + '-palm'" transform="translate(-821 250) scale(.95)" />
      <use :href="'#' + id + '-palm'" transform="translate(-901 291) scale(-1.45 1.4)" />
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
      <g
        v-for="([x, y, s], i) in [
          [297, 247, 1],
          [-616, 287, 1.7],
          [-546, 253, 0.84],
          [71, 278, 1.56],
        ]"
        :key="i"
        :transform="'translate(' + x + ' ' + y + ') scale(' + s + ')'"
      >
        <path d="M-47 3H34M-21 8H18M-10 12H27" stroke="#ecf7d6" stroke-width="1.7" />
        <path fill="#fcf4d7" d="M3-6L0-57L-32-9Q-6-11 3-6M7-8L5-42L24-11Z" />
        <path d="M-37-9Q0-2 29-8L20 0L-26 0Z" fill="#773f21" />
      </g>
      <g class="bow">
        <path d="M-12 668L312 321L639 668Z" fill="#ae643b" stroke="#562f27" stroke-width="6" />
        <path d="M31 661L313 333L594 661L354 418L213 430Z" fill="#492832" />
        <path d="M50 664L310 363L576 664Z" fill="#b57846" />
        <path
          d="M116 645L312 366L503 645M310 363V645M185 492H433M117 556H504"
          stroke="#794128"
          stroke-width="4"
        />
        <path d="M-1 652L311 323L627 652M283 354H338" stroke="#f5bd70" stroke-width="12" />
        <path d="M310 340V295" stroke="#72311f" stroke-width="12" />
        <path
          d="M304 302H316M304 311H316M304 319H316M304 327H316"
          stroke="#ffd386"
          stroke-width="4"
        />
        <path d="M161 510H461" stroke="#5c3125" stroke-width="26" />
        <path d="M161 498H461" stroke="#e49e56" stroke-width="9" />
        <path
          d="M392 487C449 447 474 489 444 496S412 477 433 474S456 488 437 489Q412 488 401 521Q389 552 352 560"
          stroke="#f3cc88"
          stroke-width="5"
        /><path d="M262 388L366 393" stroke="#de8d51" stroke-width="12" />
        <path d="M253 413Q222 361 300 393T347 474Q268 482 241 458Z" fill="#184560" />
        <path
          d="M248 409Q222 361 300 393T360 474Q268 489 233 458Z"
          :fill="'url(#' + id + '-net)'"
        />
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
