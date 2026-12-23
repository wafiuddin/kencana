<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'SuarScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="364">
        <stop :stop-color="night ? '#09143f' : '#1643a8'" />
        <stop offset=".6" :stop-color="night ? '#223c83' : '#508dce'" />
        <stop offset="1" :stop-color="night ? '#87568b' : '#ffdc9e'" />
      </linearGradient>
      <linearGradient :id="id + '-sea'" gradientUnits="userSpaceOnUse" x2="0" y1="368" y2="596">
        <stop :stop-color="night ? '#21517f' : '#2b99b5'" />
        <stop offset="1" :stop-color="night ? '#081439' : '#0b366c'" />
      </linearGradient>
      <linearGradient :id="id + '-light'">
        <stop stop-color="#fff785" stop-opacity="0" />
        <stop offset=".78" stop-color="#ffdf58" stop-opacity=".65" />
        <stop offset="1" stop-color="#fffdbc" />
      </linearGradient>
      <radialGradient :id="id + '-halo'">
        <stop stop-color="#fffcd9" />
        <stop offset=".25" stop-color="#ffe357" stop-opacity=".85" />
        <stop offset="1" stop-color="#ffd35c" stop-opacity="0" />
      </radialGradient>
      <g :id="id + '-window'">
        <path d="M-7 10V-5A7 7 0 0 1 7-5V10Z" fill="#132e57" />
        <path d="M-4 9V-4A4 4 0 0 1 4-4V9Z" :fill="night ? '#ffd85d' : '#377197'" />
        <path d="M-9 11H9" stroke="#2b4568" stroke-width="3" />
      </g>
      <path :id="id + '-gull'" d="M-33-10Q-10-12 0-2Q13-17 34-13Q13-10 1 5Q-11-6-33-10Z" />
      <path
        :id="id + '-wave'"
        d="M0 0Q39-9 63-31Q88-55 120-43Q93-45 91-32Q102-40 117-25Q103-35 73-14Q43 2 0 0Z"
      />
    </defs>

    <path d="M-3000-500H3000V395H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <g v-if="night" fill="#fffbd5">
      <circle
        v-for="n in 54"
        :key="n"
        :cx="26 + ((n * 173) % 706)"
        :cy="32 + ((n * n * 11) % 231)"
        :r="n % 3 ? 1 : 1.8"
      />
      <path d="M532 57A33 33 0 1 0 577 98A40 40 0 0 1 532 57Z" />
    </g>
    <g :fill="night ? '#505eaa' : '#c5f5ff'" opacity=".57">
      <path
        d="M-62 95Q84 62 189 82L314 108C180 96 159 75-62 95ZM474 207Q499 186 547 187Q650 161 795 188Q677 174 568 205ZM74 273C162 261 190 241 333 263Q231 256 74 273Z"
      />
      <path
        d="M98 68H162M204 98H222M126 281H194M64 286H90M566 214H620M600 219H641"
        stroke="currentColor"
        :color="night ? '#9970a4' : '#d6f4ff'"
        stroke-width="2"
      />
    </g>
    <g :fill="night ? '#111e50' : '#264e89'">
      <use :href="'#' + id + '-gull'" transform="translate(223 193) rotate(6) scale(.84)" />
      <use :href="'#' + id + '-gull'" transform="translate(155 228) rotate(-12) scale(.54)" />
      <use :href="'#' + id + '-gull'" transform="translate(283 220) rotate(13) scale(.42)" />
    </g>
    <path
      d="M-3000 314H-322L-256 355L-165 285Q-66 263 104 361L170 370H3000V800H-3000Z"
      :fill="night ? '#342964' : '#7283a7'"
    />
    <path d="M-3000 367H3000V900H-3000Z" :fill="'url(#' + id + '-sea)'" />
    <path
      v-for="n in 18"
      :key="n"
      :d="`M-1600 ${365 + n * 5 + n * n * 0.52}h3100`"
      stroke="#9ce9e6"
      :stroke-width="1 + n * 0.21"
      stroke-dasharray="44 79 14 20 62 130 11 60"
      :stroke-dashoffset="n * n * 27"
      opacity=".48"
    />
    <g transform="translate(144 367)">
      <path d="M-36-4H33L22 5H-19Z" fill="#102953" />
      <path d="M0-8V-66Q-7-24-29-10ZM5-8V-44L24-8Z" :fill="night ? '#8f9cc7' : '#fff3c9'" />
    </g>

    <g transform="translate(392 141)">
      <path d="M-27 51H27L61 235H-61Z" :fill="night ? '#a6b6dd' : '#fffae7'" />
      <path d="M-36 99H36L46 153H-46Z" :fill="night ? '#ac314c' : '#ee4032'" />
      <path d="M6 51H27L61 235H0Q24 158 6 51" fill="#142756" opacity=".38" />
      <path d="M-27 51H27L30 67H-30Z" fill="#243960" opacity=".45" />
      <use :href="'#' + id + '-window'" x="-8" y="80" />
      <use :href="'#' + id + '-window'" x="-9" y="125" />
      <use :href="'#' + id + '-window'" x="-11" y="176" />
      <path d="M-24 233V211A14 14 0 0 1 4 211V233Z" fill="#15264b" />
      <path d="M-25-22H25V26H-25Z" fill="#192952" />
      <path d="M-21-20H21V19H-21Z" fill="#ffe57f" />
      <g fill="none" stroke="#121f42" stroke-width="3">
        <path d="M-44 20V0H44V20M-35 20V0M35 20V0M0-80V-47" />
      </g>
      <path d="M-44 20H44V27H-44Z" fill="#e53b34" />
      <path d="M-41 27H41L27 40H-27Z" fill="#1c2c4c" />
      <path d="M-27 40H27V52H-27Z" fill="#c92e31" />
      <path d="M-33-22Q-19-44 0-47Q19-44 33-22Z" fill="#e9453a" />
      <path d="M0-47Q15-38 17-22H33Q19-44 0-47Z" fill="#a1283a" />
      <path d="M-34-22H34" stroke="#172a4c" stroke-width="5" />
      <circle cy="-51" r="6" fill="#ffd04a" />
      <path d="M-560-125L0-7V8L-560 108Z" :fill="'url(#' + id + '-light)'" class="beam" />
      <circle r="77" :fill="'url(#' + id + '-halo)'" class="lamp" />
      <circle r="13" fill="#fffdea" />
    </g>

    <g transform="translate(514 335)">
      <path d="M-56-10H53V37H-56Z" :fill="night ? '#6178ac' : '#f9e9c8'" />
      <path d="M-56-10L-26-37L4-10V37H-56Z" :fill="night ? '#aabce2' : '#fff8df'" />
      <path d="M-65-9L-26-42H28L61-9H4L-26-31L-55-9Z" fill="#c32b33" />
      <use :href="'#' + id + '-window'" x="-26" y="8" />
      <use :href="'#' + id + '-window'" x="25" y="9" />
    </g>
    <path
      d="M237 404L316 363L369 359L412 368Q489 338 600 370L719 294L1030 349L3000 306V416H235Z"
      :fill="night ? '#204664' : '#2b8375'"
    />
    <path
      d="M180 444L223 405L276 397L286 381L317 375L402 383L446 367L495 374L514 398L533 381L582 378L632 356L667 364L709 331L891 386H3000V472H632L553 455L469 465L404 446L307 455Z"
      fill="#142851"
    />
    <path
      d="M215 418L276 397L286 381L315 377L289 390L273 421L254 413L230 438ZM320 376L401 383L390 408L352 392L322 409ZM406 382L446 367L496 374L451 382L441 416ZM529 386L582 378L631 356L599 399L560 393L532 426Z"
      :fill="night ? '#28446d' : '#375d80'"
    />
    <g fill="#163c67">
      <path
        d="M-3000 431H-497Q-173 349-23 446T162 457Q221 390 284 417Q220 414 223 443Q272 432 294 470Q345 482 407 447Q482 411 532 463Q617 525 728 426T1269 451H3000V890H-3000Z"
      />
      <g class="foam" :fill="night ? '#7dccde' : '#edffef'">
        <use :href="'#' + id + '-wave'" transform="translate(52 464) scale(1.79 1.08)" />
        <use :href="'#' + id + '-wave'" transform="translate(290 482) scale(1.6 1.13)" />
        <use :href="'#' + id + '-wave'" transform="translate(601 481) scale(-1.1 .79)" />
      </g>
      <path
        d="M-3000 459H-350Q-144 401 33 476T337 492Q459 459 557 494T908 484H3000V900H-3000Z"
        :fill="'url(#' + id + '-sea)'"
      />
      <path
        d="M-132 471Q-12 456 90 492T366 493Q478 471 554 499T860 493M108 516Q204 538 317 519M343 508Q396 486 482 496"
        fill="none"
        stroke="#58aec5"
        stroke-width="6"
      />
    </g>
  </g>
</template>

<style scoped>
.beam {
  animation: sweep 9s ease-in-out infinite alternate;
}
.lamp {
  animation: shine 9s ease-in-out infinite alternate;
}
.foam {
  animation: swell 4s ease-in-out infinite alternate;
}
@keyframes sweep {
  from {
    transform: scaleX(1);
  }
  to {
    transform: scaleX(-1);
  }
}
@keyframes shine {
  50% {
    transform: scale(1.5);
  }
}
@keyframes swell {
  to {
    transform: translate(9px, -6px);
  }
}
</style>
