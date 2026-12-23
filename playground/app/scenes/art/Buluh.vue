<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'BuluhScene' })
defineProps<{ night: boolean }>()
const id = useId()

const grove = [
  [28, 175, 15, 1.36],
  [145, 338, 4, 1],
  [505, 250, 13, 0.92],
  [604, 432, -6, 1.42],
]
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <radialGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" cx="314" cy="183" r="427">
        <stop :stop-color="night ? '#c6efe3' : '#ffefac'" />
        <stop offset=".33" :stop-color="night ? '#6eb6ba' : '#d6e798'" />
        <stop offset=".76" :stop-color="night ? '#216375' : '#76b479'" />
        <stop offset="1" :stop-color="night ? '#102e4a' : '#23755f'" />
      </radialGradient>
      <linearGradient :id="id + '-beam'" x2="0" y2="1">
        <stop stop-color="#ffface" stop-opacity=".65" />
        <stop offset="1" stop-color="#def5ca" stop-opacity="0" />
      </linearGradient>
      <linearGradient :id="id + '-culm'">
        <stop :stop-color="night ? '#123c48' : '#165b47'" />
        <stop offset=".28" :stop-color="night ? '#227066' : '#418750'" />
        <stop offset=".77" :stop-color="night ? '#569764' : '#a2b638'" />
        <stop offset=".89" :stop-color="night ? '#89b770' : '#e3cf54'" />
        <stop offset="1" :stop-color="night ? '#487354' : '#808e30'" />
      </linearGradient>
      <g :id="id + '-joint'">
        <path d="M-25 0Q-20-82-24-155L24-155Q20-91 25 0Z" :fill="'url(#' + id + '-culm)'" />
        <path
          d="M17-144Q13-75 17-9M9-68V-23"
          fill="none"
          stroke="#fff4a3"
          opacity=".59"
          stroke-width="2"
        />
        <path d="M-25-145Q-19-75-24-4Q-11-14-16-141" fill="#052e35" opacity=".4" />
        <path d="M-26-5Q0-11 27-5L26 5Q0 0-26 5Z" fill="#0c4739" />
        <path d="M-25-5Q1-10 27-5M-18 2Q2-2 11 1" fill="none" stroke="#f2d679" stroke-width="3" />
        <path d="M-20-31L-28-17L-23-6L-16-14Z" fill="#8a5929" />
      </g>
      <g :id="id + '-stalk'">
        <use v-for="n in 9" :key="n" :href="'#' + id + '-joint'" :y="(n - 5) * 155" />
      </g>
      <path :id="id + '-leaf'" d="M0 0Q50-49 108-24Q102-22 76-16Q49-4 0 0Z" />
      <g :id="id + '-spray'">
        <path
          d="M0 0Q57-66 176-66M77-49Q122-44 136 3M46-34Q73-69 70-91"
          fill="none"
          stroke="currentColor"
          stroke-width="4"
        />
        <g fill="currentColor">
          <use :href="'#' + id + '-leaf'" transform="translate(30 -24) rotate(-124) scale(.75)" />
          <use :href="'#' + id + '-leaf'" transform="translate(52 -38) rotate(-79) scale(.82)" />
          <use :href="'#' + id + '-leaf'" transform="translate(68 -85) rotate(-25) scale(.88)" />
          <use :href="'#' + id + '-leaf'" transform="translate(74 -48) rotate(97) scale(.97)" />
          <use
            :href="'#' + id + '-leaf'"
            transform="translate(104 -57) rotate(-38) scale(1.03)"
          />
          <use :href="'#' + id + '-leaf'" transform="translate(116 -29) rotate(66) scale(.88)" />
          <use :href="'#' + id + '-leaf'" transform="translate(124 -20) rotate(26) scale(1.18)" />
          <use
            :href="'#' + id + '-leaf'"
            transform="translate(136 -62) rotate(-15) scale(1.04)"
          />
          <use :href="'#' + id + '-leaf'" transform="translate(155 -65) rotate(12) scale(1.15)" />
          <use :href="'#' + id + '-leaf'" transform="translate(187 -65) rotate(40) scale(.91)" />
        </g>
      </g>
    </defs>

    <path d="M-3000-600H3000V900H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <circle cx="314" cy="183" r="91" :fill="night ? '#e8fcfa' : '#fffbcc'" />
    <path
      d="M-3000 323L-401 288Q-215 134 92 296L165 238L216 265L287 235L343 282L461 209L502 234L660 141L986 305H3000V900H-3000Z"
      :fill="night ? '#39798a' : '#92b564'"
      opacity=".58"
    />
    <path
      d="M-3000 414L-235 352Q-21 251 95 352L209 311L316 346L535 291L973 389H3000V900H-3000Z"
      :fill="night ? '#205a73' : '#56a570'"
    />
    <g :stroke="night ? '#124651' : '#397d62'" opacity=".36">
      <path
        v-for="i in 27"
        :key="i"
        :transform="`translate(${i * 72 - 946} 256) rotate(${11 * Math.sin(i * 11)})`"
        d="M0-866V590"
        :stroke-width="((i % 4) + 1) * 5"
      />
    </g>
    <g :color="night ? '#114d5b' : '#377f5c'" opacity=".57">
      <use
        v-for="i in 23"
        :key="i"
        :href="'#' + id + '-spray'"
        :transform="`translate(${i * 106 - 1385} ${442 + (i % 3) * 32}) scale(${i % 2 ? 1 : -1} .88)`"
      />
    </g>
    <path
      d="M-3000 381H20Q228 323 420 389T855 342H3000V900H-3000Z"
      :fill="night ? '#186177' : '#64ac6e'"
    />
    <path
      d="M155 256H465M257 239H517M152 280H319M26 378H495M229 390H591"
      :stroke="night ? '#97dacf' : '#fffcd1'"
      stroke-dasharray="81 47 108 34 25 37"
      opacity=".48"
      stroke-width="4"
    />
    <path
      d="M384-61L-94 523H52L403-61ZM436-61L141 487H190L452-61ZM476-61L243 509H419L535-61Z"
      :fill="'url(#' + id + '-beam)'"
    />
    <path
      d="M-3000 398H-380Q-195 314 14 400T489 435Q686 374 936 388H3000V900H-3000Z"
      :fill="night ? '#123949' : '#1d785a'"
    />

    <g
      v-for="([x, y, turn, size], i) in grove"
      :key="x"
      :transform="`translate(${x} ${y}) rotate(${turn}) scale(${i > 1 ? -size : size} ${size})`"
    >
      <use :href="'#' + id + '-stalk'" />
      <g
        :transform="`translate(17 ${i === 3 ? -155 : 0}) rotate(${i % 2 ? 32 : -8}) scale(${[0.64, 0.61, 0.44, 0.58][i]})`"
      >
        <use
          :href="'#' + id + '-spray'"
          class="sway"
          :color="night ? '#074b47' : '#11613d'"
          :style="{ animationDelay: -i * 1.4 + 's' }"
        />
      </g>
    </g>
    <g :color="night ? '#082f40' : '#0c4d3e'">
      <use :href="'#' + id + '-spray'" transform="translate(49 39) rotate(19) scale(.89)" />
      <use
        :href="'#' + id + '-spray'"
        transform="translate(544 63) rotate(-22) scale(-.75 .71)"
      />
      <use :href="'#' + id + '-spray'" transform="translate(391 619) rotate(-28) scale(1.41)" />
      <use :href="'#' + id + '-spray'" transform="translate(108 608) rotate(-13) scale(1.12)" />
    </g>
    <g transform="translate(390 101)">
      <g class="fall">
        <use :href="'#' + id + '-leaf'" fill="#e89923" />
        <path d="M0 0Q48-24 96-24L28-9" fill="#fff5a3" />
      </g>
    </g>
    <path
      d="M-3000 478H-450Q-212 399 12 474T476 473Q620 425 966 427H3000V900H-3000Z"
      :fill="night ? '#0b2333' : '#0b4835'"
    />
    <g
      v-for="i in 17"
      :key="i"
      :transform="`translate(${i * 159 - 1333} ${607 + (i % 4) * 12}) scale(${i % 2 ? -1 : 1} 1)`"
    >
      <use :href="'#' + id + '-spray'" :color="night ? '#0e3c3e' : '#317547'" />
      <use
        :href="'#' + id + '-spray'"
        transform="translate(83 12) rotate(-12) scale(.74)"
        :color="night ? '#0b5350' : '#78a443'"
      />
    </g>
  </g>
</template>

<style scoped>
.sway {
  animation: sway 7.6s ease-in-out infinite alternate;
}
.fall {
  animation: drift 10s ease-in-out -4.2s infinite;
}
@keyframes sway {
  35% {
    transform: rotate(5deg);
  }
  72% {
    transform: rotate(-3deg);
  }
}
@keyframes drift {
  0%,
  100% {
    opacity: 0;
  }
  8%,
  80% {
    opacity: 1;
  }
  0% {
    transform: translate(-2px, -8px) rotate(-42deg) scale(0.52);
  }
  24% {
    transform: translate(-118px, 56px) rotate(25deg) scale(0.49);
  }
  46% {
    transform: translate(-52px, 128px) rotate(147deg) scale(0.44);
  }
  72% {
    transform: translate(-155px, 191px) rotate(221deg) scale(0.44);
  }
  100% {
    transform: translate(-113px, 303px) rotate(344deg) scale(0.47);
  }
}
</style>
