<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'KarangScene' })
defineProps<{ night: boolean }>()
const id = useId()

const school = [
  [419, 115, 0.62],
  [492, 198, 0.5],
  [320, 188, 1.08],
  [192, 260, 0.68],
]
const branches = [
  [0, 0, 4, 1],
  [12, -51, 67, 0.88],
  [-1, -32, -58, 0.83],
  [10, -81, 29, 0.92],
  [6, -62, -26, 0.82],
]
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient :id="id + '-ocean'" gradientUnits="userSpaceOnUse" y1="-20" x2="0" y2="489">
        <stop :stop-color="night ? '#1789a8' : '#6fe9da'" />
        <stop offset=".45" :stop-color="night ? '#0b4775' : '#0da0b0'" />
        <stop offset="1" :stop-color="night ? '#071e47' : '#095676'" />
      </linearGradient>
      <linearGradient :id="id + '-ray'" x2="0" y2="1">
        <stop stop-color="#edfff0" stop-opacity=".5" />
        <stop offset="1" stop-color="#99fffc" stop-opacity="0" />
      </linearGradient>
      <linearGradient :id="id + '-sunfish'" x2="0" y2="1">
        <stop stop-color="#ffe347" />
        <stop offset=".64" stop-color="#ffac13" />
        <stop offset="1" stop-color="#fa6523" />
      </linearGradient>
      <g :id="id + '-fish'">
        <path d="M45-4L84-33Q74 1 83 30L44 7Z" fill="#ffb612" />
        <path d="M72-23Q67 1 73 22L62 15Q58-1 62-16Z" fill="#193452" />
        <path d="M-29-32Q-12-66 45-65Q21-56 50-15L56 5Q23 25 43 54Q-8 52-31 30Z" fill="#ffba1c" />
        <path d="M-14-39Q-3-57 27-60Q13-50 29-25M-18 33Q-8 46 24 48Q15 36 24 27" fill="#172949" />
        <path
          d="M-75 5L-61-6C-24-63 27-49 58 2C39 37-14 63-59 15Z"
          :fill="'url(#' + id + '-sunfish)'"
        />
        <path d="M-48-22Q-19-51 10-39Q-18 5 14 39Q-8 46-36 32Q-60 2-48-22" fill="#fffddd" />
        <path
          d="M-49-21Q-63 0-46 24L-35 32Q-48 0-37-31ZM-12-42Q-29 2-7 41L6 40Q-16 2 1-41ZM20-35Q5-1 28 33L39 25Q22-4 30-28Z"
          fill="#112846"
        />
        <path
          d="M-28 4Q-4-7 11 5Q-6 7-15 19Q-26 16-28 4"
          fill="#ff9431"
          stroke="#ffe795"
          stroke-width="2"
        />
        <circle cx="-49" cy="-2" r="7.5" fill="#fff7bd" />
        <circle cx="-50" cy="-2" r="5.5" fill="#0a233c" />
        <circle cx="-52" cy="-4" r="1.8" fill="white" />
      </g>
      <g :id="id + '-stem'" fill="none" stroke="currentColor">
        <path d="M0 0Q-5-30 8-58T8-117" stroke-width="17" />
        <path d="M10-63Q-21-84-24-119M10-90Q39-95 42-136M8-110Q2-143 15-156" stroke-width="11" />
        <path
          d="M-24-112Q-44-114-47-132M-24-116Q-28-141-19-146M8-134Q-11-146-7-166M10-145Q27-149 30-168M39-116Q63-123 63-145M41-126Q34-133 35-141"
          stroke-width="7"
        />
        <path
          d="M4-45Q12-59 10-74M14-92Q26-96 32-103M-26-116L-27-130"
          stroke="#ffedbc"
          stroke-width="3"
          opacity=".5"
        />
      </g>
      <g :id="id + '-fan'">
        <use
          v-for="([x, y, turn, size], i) in branches"
          :key="i"
          :href="'#' + id + '-stem'"
          :transform="`translate(${x} ${y}) rotate(${turn}) scale(${size})`"
        />
      </g>
      <path :id="id + '-weed'" d="M0 0C-70-59 13-90-13-153C41-104-21-59 0 0Z" />
      <g :id="id + '-tuft'">
        <use :href="'#' + id + '-weed'" transform="rotate(-43) scale(.7)" />
        <use :href="'#' + id + '-weed'" />
        <use :href="'#' + id + '-weed'" transform="rotate(40) scale(.87)" />
      </g>
    </defs>

    <path d="M-3000-500H3000V900H-3000Z" :fill="'url(#' + id + '-ocean)'" />
    <path
      d="M177-20L-275 487H-16L258-20ZM279-20L42 480H115L305-20ZM337-20L240 429H391L360-20ZM404-20L557 446H722L442-20ZM463-20L762 438H841L482-20Z"
      :fill="'url(#' + id + '-ray)'"
    />
    <g fill="none" stroke="#dffff7" opacity=".5">
      <path
        v-for="i in 5"
        :key="i"
        :d="`M-570 ${i * 12}q45-10 90 0${'t90 0'.repeat(19)}`"
        stroke-dasharray="13 66 55 26 109 74"
        :stroke-dashoffset="i * 109"
        :stroke-width="6 - i"
      />
    </g>
    <g :color="night ? '#0c355b' : '#116384'" fill="currentColor">
      <use :href="'#' + id + '-fan'" transform="translate(67 412) scale(.8)" />
      <use :href="'#' + id + '-fan'" transform="translate(660 406) scale(1.06)" />
      <path
        d="M-3000 291H-401Q-261 252-67 365Q37 292 185 393Q296 351 403 411Q590 284 731 328L931 298H3000V900H-3000Z"
      />
    </g>
    <path
      d="M-3000 451H-63Q146 407 297 414T900 389H3000V900H-3000Z"
      :fill="night ? '#165182' : '#3396a4'"
    />
    <path
      d="M-42 421H280M105 443H402M203 467H501M58 508H317"
      stroke="#9cf1e3"
      stroke-width="4"
      stroke-dasharray="7 17 48 36 24 21"
      opacity=".42"
    />

    <g
      v-for="([x, y, size], i) in school"
      :key="x"
      :transform="`translate(${x} ${y}) scale(${size})`"
    >
      <use :href="'#' + id + '-fish'" class="swim" :style="{ animationDelay: -i * 2 + 's' }" />
    </g>
    <g
      v-for="i in 15"
      :key="i"
      :transform="`translate(${[119, 324, 579][i % 3] + 21 * Math.sin(i)} 435)`"
    >
      <g class="bubble" :style="{ animationDelay: -((i * 2.23) % 11) + 's' }">
        <circle
          :r="(i % 4) + 4"
          stroke="#dcfff9"
          fill="#8fece7"
          fill-opacity=".17"
          stroke-width="1.5"
        />
        <circle cx="-2" cy="-2" r="1.5" fill="#ecfffb" />
      </g>
    </g>

    <use :href="'#' + id + '-tuft'" transform="translate(610 457) scale(1.2)" fill="#199993" />
    <use :href="'#' + id + '-tuft'" transform="translate(139 463) scale(.84)" fill="#0e7774" />
    <use
      :href="'#' + id + '-fan'"
      transform="translate(85 469) scale(-.72 .72)"
      color="#ff8553"
    />
    <use :href="'#' + id + '-fan'" transform="translate(450 472) scale(1.04)" color="#ff5044" />
    <use
      :href="'#' + id + '-fan'"
      transform="translate(536 518) scale(-.69 .69)"
      color="#bd2848"
    />
    <path
      d="M-3000 415H-512Q-198 365 30 438Q97 401 150 459Q192 421 249 512Q305 491 346 515Q370 441 471 446T598 424Q639 379 800 396H3000V900H-3000Z"
      fill="#082d4d"
    />
    <g v-for="i in 14" :key="i" :transform="`translate(${i * 168 - 1240} ${548 + (i % 3) * 13})`">
      <use
        :href="'#' + id + '-tuft'"
        fill="#126566"
        :transform="`rotate(${(i % 4) * 20 - 35}) scale(.71)`"
      />
      <use
        :href="'#' + id + '-tuft'"
        fill="#23ab95"
        transform="translate(68 11) scale(-.65 .56)"
      />
    </g>
  </g>
</template>

<style scoped>
.swim {
  animation: swim 10s ease-in-out infinite;
}
.bubble {
  animation: rise 11s linear infinite;
}
@keyframes swim {
  33% {
    transform: translate(-25px, -7px) rotate(5deg);
  }
  70% {
    transform: translate(20px, 9px) rotate(-4deg);
  }
}
@keyframes rise {
  0% {
    transform: translateY(0);
    opacity: 0;
  }
  14%,
  84% {
    opacity: 0.9;
  }
  50% {
    transform: translate(10px, -181px);
  }
  100% {
    transform: translateY(-398px);
    opacity: 0;
  }
}
</style>
