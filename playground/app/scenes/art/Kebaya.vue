<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'KebayaScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g transform="translate(330 0)" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <radialGradient :id="id + '-wall'" gradientUnits="userSpaceOnUse" cx="24" cy="182" r="519">
        <stop :stop-color="night ? '#338f88' : '#bcefd0'" />
        <stop offset=".53" :stop-color="night ? '#174a56' : '#39b1a0'" />
        <stop offset="1" :stop-color="night ? '#101f39' : '#0c6466'" />
      </radialGradient>
      <linearGradient :id="id + '-cloth'">
        <stop stop-color="#73cfc2" />
        <stop offset=".23" :stop-color="night ? '#b5e1dc' : '#fffff5'" />
        <stop offset=".54" :stop-color="night ? '#7bbdbf' : '#b4eae1'" />
        <stop offset=".82" :stop-color="night ? '#c4eeea' : '#fffdec'" />
        <stop offset="1" stop-color="#5dbeb9" />
      </linearGradient>
      <linearGradient :id="id + '-gold'" x2=".16" y2="1">
        <stop stop-color="#fff5b9" />
        <stop offset=".42" stop-color="#ffa834" />
        <stop offset=".67" stop-color="#ffed8f" />
        <stop offset="1" stop-color="#b05118" />
      </linearGradient>
      <pattern :id="id + '-panel'" patternUnits="userSpaceOnUse" width="68" height="68">
        <path
          d="M34 0L68 34L34 68L0 34ZM34 16Q35 32 52 34Q35 35 34 52Q32 35 16 34Q32 32 34 16Z"
          fill="none"
          stroke="#ffffc1"
          stroke-width="2"
        />
      </pattern>
      <g :id="id + '-sprig'">
        <path
          d="M-6 49Q27 4-8-53M5 27Q-13 15-19 2M4-27L20-44"
          fill="none"
          stroke="#156e5f"
          stroke-width="3"
        />
        <path
          d="M-4 45Q1 23 24 20Q22 39-4 45M-3 22Q-26 25-30 10Q-9 7-3 22M-1-39Q-21-44-14-63Q3-58-1-39M10-33Q9-54 28-53Q31-36 10-33"
          fill="#008372"
        />
        <path d="M-2 30Q-16 26-21 38Q-5 41-2 30M3-22Q-7-44-27-34Q-17-17 3-22" fill="#7db948" />
        <g v-for="i in 5" :key="i" :transform="'rotate(' + i * 72 + ')'">
          <path
            d="M0 3C-6-3-16-21-4-23Q0-25 2-21Q16-24 9-9Z"
            fill="#ed3782"
            stroke="#ac285a"
            stroke-width="1.5"
          />
          <path d="M0-3Q-6-10-3-18Q0-13 0-3" fill="#ffb8c6" />
        </g>
        <circle r="6" fill="#ffcf45" stroke="#ac285a" stroke-width="2" />
        <circle cx="1" cy="-2" r="2" fill="#fffbe6" />
      </g>
      <!-- One half of the garment, mirrored at the center seam. -->
      <g :id="id + '-front'">
        <path
          d="M62 101L132 128Q150 135 162 183L226 387L153 411Q128 355 106 237L78 216Z"
          :fill="'url(#' + id + '-cloth)'"
          stroke="#216d70"
          stroke-width="3"
        />
        <path
          d="M111 207Q150 264 160 359Q134 297 113 271M121 180L151 247L136 229L167 312Z"
          fill="#087d76"
          opacity=".34"
        />
        <path
          d="M142 379L216 355L226 387Q225 399 212 392Q208 405 197 398Q190 410 179 403Q172 416 160 409L153 411Z"
          fill="#fff7df"
          stroke="#1c9187"
          stroke-width="2"
        />
        <use :href="'#' + id + '-sprig'" transform="translate(185 378) rotate(71) scale(.59)" />
        <path
          d="M55 97L137 130C99 148 126 201 93 278Q80 316 126 430L18 480L0 354V243Q10 151 55 97Z"
          :fill="'url(#' + id + '-cloth)'"
          stroke="#207972"
          stroke-width="3"
        />
        <path
          d="M86 187Q115 182 113 141Q83 167 86 187M100 234Q82 260 78 307L85 379L95 392L88 307ZM69 355L58 455L75 443Z"
          fill="#338f90"
          opacity=".38"
        />
        <path
          d="M58 101Q4 157 0 254Q2 418 18 480L126 430L116 401Q65 437 38 435Q11 287 33 226Q31 164 80 106Z"
          fill="#fff8dc"
          stroke="#168273"
          stroke-width="2"
        />
        <path
          d="M52 103Q-16 199 8 389L18 480Q33 489 42 470Q59 476 67 459Q86 464 94 445Q110 456 126 430"
          fill="none"
          stroke="#fff4d9"
          stroke-width="6"
        />
        <path
          d="M55 103Q-8 203 9 358L25 462Q65 456 120 421"
          stroke="#0a897a"
          stroke-dasharray="1 6"
          stroke-width="4"
          fill="none"
        />
        <use :href="'#' + id + '-sprig'" transform="translate(52 161) rotate(23) scale(.74)" />
        <use :href="'#' + id + '-sprig'" transform="translate(36 231) rotate(6) scale(.58)" />
        <use :href="'#' + id + '-sprig'" transform="translate(34 303) scale(.66)" />
        <use :href="'#' + id + '-sprig'" transform="translate(44 393) rotate(-13) scale(1.04)" />
        <use :href="'#' + id + '-sprig'" transform="translate(84 420) rotate(65) scale(.65)" />
      </g>
      <g :id="id + '-pin'" stroke="#9c4a1a" stroke-width="1.6">
        <path
          d="M-23 0L-14-4L-14-10L-4-8L0-14L5-8L14-10L14-4L23 0L14 4L14 10L5 8L0 14L-4 8L-14 10L-14 4Z"
          :fill="'url(#' + id + '-gold)'"
        />
        <circle r="6" fill="#097d7d" stroke="#fff3a0" stroke-width="2" />
      </g>
    </defs>
    <path d="M-3000-480H3000V800H-3000Z" :fill="'url(#' + id + '-wall)'" />
    <path d="M-3000-480H3000V800H-3000Z" :fill="'url(#' + id + '-panel)'" opacity=".17" />
    <g v-for="side in [-1, 1]" :key="side" :transform="'scale(' + side + ' 1)'">
      <path
        d="M0 30H260V570H0M0 39H251V562H0"
        stroke="#ffe4a0"
        stroke-width="2"
        fill="none"
        opacity=".59"
      />
      <path d="M208 803V230Q200 55 0 51V803Z" fill="#006061" opacity=".22" />
      <path
        d="M167 589Q230 459 339 393Q300 427 281 459Q285 385 382 304Q341 331 316 388Q355 353 420 357Q346 398 300 427Q377 390 444 451Q343 414 244 486Q328 443 381 481Q307 469 262 515Q318 479 466 496Q378 507 323 564L3000 472V830H0Z"
        :fill="night ? '#0b2d3a' : '#156560'"
      />
    </g>
    <path d="M-3000 42H3000V54H-3000Z" :fill="'url(#' + id + '-gold)'" />
    <path
      d="M-16 56C-16 31 15 31 15 49Q16 60 5 67Q0 70 0 90"
      fill="none"
      stroke="#834226"
      stroke-width="8"
    />
    <path
      d="M-16 56C-16 31 15 31 15 49Q16 60 5 67Q0 70 0 90"
      fill="none"
      stroke="#ffe18e"
      stroke-width="4"
    />
    <path
      d="M-135 144Q-10 65 15 85L135 144L0 109Z"
      fill="#a34c2a"
      stroke="#76301f"
      stroke-width="4"
    />
    <path
      d="M-54 96Q0 125 54 96L48 395Q0 427-48 395Z"
      fill="#227b79"
      stroke="#ecfff0"
      stroke-width="4"
    />
    <use
      v-for="side in [-1, 1]"
      :key="side"
      :href="'#' + id + '-front'"
      :transform="'scale(' + side + ' 1)'"
    />
    <path
      d="M-11 250Q-24 278-10 302Q-19 335-9 350M10 250Q24 278 10 302Q19 335 9 350"
      stroke="#954c20"
      stroke-width="4"
      fill="none"
    />
    <path
      d="M-11 250Q-24 278-10 302Q-19 335-9 350M10 250Q24 278 10 302Q19 335 9 350"
      stroke="#ffdf68"
      stroke-width="2.5"
      stroke-dasharray="2 3"
      fill="none"
    />
    <g v-for="i in 3" :key="i" :transform="'translate(0 ' + (i * 52 + 196) + ')'">
      <use :href="'#' + id + '-pin'" />
      <path
        d="M0-24Q2-5 20 0Q2 3 0 24Q-2 4-20 0Q-2-4 0-24Z"
        fill="#fffdeb"
        class="sparkle"
        :style="{ animationDelay: (i - 1) * 0.6 + 's' }"
      />
    </g>
  </g>
</template>

<style scoped>
.sparkle {
  opacity: 0;
  animation: glint 6s ease-in-out infinite;
}
@keyframes glint {
  0%,
  34%,
  100% {
    opacity: 0;
    transform: scale(0.25);
  }
  17% {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
