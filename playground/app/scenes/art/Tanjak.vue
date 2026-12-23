<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'TanjakScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <radialGradient :id="id + '-wall'" cx="324" cy="264" r="470" gradientUnits="userSpaceOnUse">
        <stop :stop-color="night ? '#efa667' : '#fff1bd'" />
        <stop offset=".54" :stop-color="night ? '#693954' : '#e5885b'" />
        <stop offset="1" :stop-color="night ? '#1b1731' : '#923841'" />
      </radialGradient>
      <linearGradient :id="id + '-cloth'">
        <stop stop-color="#480926" />
        <stop offset=".27" :stop-color="night ? '#722241' : '#b92e47'" />
        <stop offset=".66" stop-color="#6c1029" />
        <stop offset=".94" stop-color="#3a0824" />
        <stop offset="1" stop-color="#8f2033" />
      </linearGradient>
      <linearGradient :id="id + '-fold'" x1=".2" y1=".19" x2=".64" y2=".86">
        <stop stop-color="#430a21" />
        <stop offset=".4" :stop-color="night ? '#982044' : '#b82545'" />
        <stop offset=".82" :stop-color="night ? '#671031' : '#80142e'" />
        <stop offset="1" stop-color="#490824" />
      </linearGradient>
      <linearGradient :id="id + '-brass'">
        <stop stop-color="#8b3f26" />
        <stop offset=".34" stop-color="#fff4a9" />
        <stop offset=".68" stop-color="#efa453" />
        <stop offset="1" stop-color="#8f4a27" />
      </linearGradient>
      <linearGradient :id="id + '-light'">
        <stop stop-color="#ffe087" stop-opacity="0" />
        <stop offset=".46" stop-color="#ffda76" stop-opacity=".28" />
        <stop offset=".57" stop-color="#ffffdc" stop-opacity=".51" />
        <stop offset=".7" stop-color="#ffbb63" stop-opacity=".18" />
        <stop offset="1" stop-color="#ffd57f" stop-opacity="0" />
      </linearGradient>
      <g :id="id + '-rosette'">
        <path
          v-for="n in 8"
          :key="n"
          :transform="'rotate(' + n * 45 + ')'"
          d="M0-3L-3-8L0-14L3-8Z"
          fill="#ffc870"
        />
        <circle r="2.5" fill="#fff5ad" />
      </g>
      <pattern
        :id="id + '-brocade'"
        width="68"
        height="68"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(12)"
      >
        <path
          d="M0 34L34 0L68 34L34 68Z"
          stroke="#e28c3f"
          stroke-width="1.5"
          stroke-dasharray="1 4"
          fill="none"
        />
        <use :href="'#' + id + '-rosette'" x="34" y="34" />
        <path
          d="M0 0H68V68H0ZM0 7H7V0M61 0V7H68M68 61H61V68M7 68V61H0"
          stroke="#ebad59"
          stroke-width="2"
          fill="none"
        />
      </pattern>
      <pattern :id="id + '-border'" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M0 14L14 2L28 14L14 26Z" stroke="#f4a650" stroke-width="2" fill="none" />
        <path d="M14 7L20 14L14 21L8 14Z" fill="#ffdf84" />
      </pattern>
      <g :id="id + '-band'">
        <path d="M0 0H480V28H0Z" fill="#72132a" />
        <path d="M0 0H480V28H0Z" :fill="'url(#' + id + '-border)'" />
        <path d="M0 0H480M0 28H480" stroke="#ffca6d" stroke-width="3" />
      </g>
      <path :id="id + '-peak'" d="M102 287Q271 132 468 47L512 220L347 354Z" />
      <path
        :id="id + '-wrap'"
        d="M93 273Q94 247 113 251Q359 286 553 359L548 390Q287 445 98 386Z"
      />
      <path
        :id="id + '-sash'"
        d="M553 237Q564 290 553 361Q363 290 113 251Q395 282 535 221Q548 216 553 237Z"
      />
      <clipPath :id="id + '-trim'">
        <use :href="'#' + id + '-peak'" />
        <use :href="'#' + id + '-sash'" />
        <use :href="'#' + id + '-wrap'" />
      </clipPath>
      <g :id="id + '-arch'">
        <path
          d="M0-225L-50-267L0-375L50-267Z"
          stroke="currentColor"
          stroke-width="6"
          fill="none"
        />
        <path
          d="M0-258Q-39-283 0-335Q39-283 0-258M0-241Q-73-210-84-276Q-36-286 0-241"
          fill="currentColor"
        />
      </g>
    </defs>
    <path d="M-3000-500H3000V800H-3000Z" :fill="'url(#' + id + '-wall)'" />
    <g transform="translate(330 293)" :color="night ? '#fcb575' : '#ffdb97'" opacity=".42">
      <use
        v-for="i in 20"
        :key="i"
        :href="'#' + id + '-arch'"
        :transform="'rotate(' + i * 18 + ')'"
      />
      <circle r="222" stroke="currentColor" stroke-width="3" fill="none" />
      <circle r="211" stroke="currentColor" stroke-width="2" stroke-dasharray="2 6" fill="none" />
    </g>
    <path d="M-3000 388H3000V800H-3000Z" :fill="night ? '#2a142a' : '#80302b'" />
    <path
      d="M-3000 389H3000M-3000 397H3000M-3000 474H3000M-3000 479H3000M-3000 533H3000"
      stroke="#f19c50"
      opacity=".5"
      stroke-width="3"
    />
    <path
      d="M-3000 507H3000"
      stroke="#ffd880"
      stroke-width="19"
      stroke-linecap="butt"
      stroke-dasharray="4 5 1 5"
      opacity=".49"
    />
    <ellipse cx="352" cy="463" rx="314" ry="23" fill="#230e21" opacity=".66" />
    <path
      d="M58 387Q62 454 89 461Q330 505 571 461Q598 454 602 387Z"
      :fill="'url(#' + id + '-brass)'"
    />
    <path d="M61 399Q67 443 94 452Q330 493 566 452Q593 443 599 399Z" fill="#47182a" />
    <ellipse
      cx="330"
      cy="388"
      rx="270"
      ry="42"
      fill="#5a1930"
      stroke="#f4be73"
      stroke-width="6"
    />
    <g
      v-for="i in 11"
      :key="i"
      :transform="
        'translate(' + ((i - 6) * 46 + 330) + ' ' + (449 - (i - 6) ** 2 * 0.8) + ') scale(.74)'
      "
    >
      <use :href="'#' + id + '-rosette'" />
    </g>
    <path
      d="M101 279L119 135L389 278Z"
      :fill="'url(#' + id + '-cloth)'"
      stroke="#420b26"
      stroke-width="4"
    />
    <path d="M109 246L119 135L178 198Z" fill="#bf3c40" />
    <path d="M123 149L134 207M121 162L124 206" stroke="#ffda83" stroke-width="3" />
    <use
      :href="'#' + id + '-peak'"
      :fill="'url(#' + id + '-fold)'"
      stroke="#481029"
      stroke-width="5"
    />
    <use :href="'#' + id + '-sash'" :fill="'url(#' + id + '-cloth)'" />
    <use :href="'#' + id + '-wrap'" :fill="'url(#' + id + '-cloth)'" />
    <g :clip-path="'url(#' + id + '-trim)'">
      <path d="M80 30H580V440H80Z" :fill="'url(#' + id + '-brocade)'" opacity=".85" />
      <path
        d="M180 265Q304 152 468 47L277 274ZM402 257L468 47L513 222Z"
        fill="#3f041e"
        opacity=".65"
      />
      <use :href="'#' + id + '-band'" transform="translate(92 277) rotate(-33)" />
      <path d="M274 273L468 47L323 283Z" fill="#d1444c" />
      <path d="M285 275L468 47L321 274Z" fill="#7e132e" />
      <path d="M546 217Q337 293 111 251Q287 316 541 255Z" fill="#430a25" />
      <path d="M562 320Q314 237 106 246L97 260Q389 305 556 374Z" fill="#450824" />
      <use :href="'#' + id + '-band'" transform="translate(78 259) rotate(13)" />
      <path d="M101 375Q355 241 535 222L545 241Q382 265 222 392Z" fill="#610b29" />
      <path d="M85 370Q319 269 556 220L560 236Q344 280 86 388Z" fill="#c03642" />
      <path d="M88 380Q315 274 556 226" fill="none" stroke="#f7c06c" stroke-width="3" />
      <path d="M93 389Q326 457 553 389" stroke="#47132a" stroke-width="52" fill="none" />
      <path
        d="M93 374Q326 437 553 377M93 383Q326 446 553 386"
        stroke="#ffc979"
        stroke-width="3"
        fill="none"
      />
      <g class="glow">
        <path d="M-88 0H67V450H-88Z" transform="skewX(-26)" :fill="'url(#' + id + '-light)'" />
      </g>
    </g>
    <path d="M452 92L468 47L502 180" fill="none" stroke="#f5b954" stroke-width="3" />
  </g>
</template>

<style scoped>
.glow {
  animation: pass 7.5s ease-in-out infinite;
}
@keyframes pass {
  0%,
  11% {
    transform: translateX(0);
  }
  85%,
  100% {
    transform: translateX(910px);
  }
}
</style>
