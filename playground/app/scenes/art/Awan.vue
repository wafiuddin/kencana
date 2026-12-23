<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'AwanScene' })
defineProps<{ night: boolean }>()
const id = useId()

const clouds = [
  [-664, 182, 1.83],
  [-276, 225, 0.86],
  [45, 115, 0.78],
  [601, 70, 0.54],
  [592, 215, 1.12],
  [151, 285, 0.56],
  [414, 337, 0.84],
  [957, 238, 1.12],
]
</script>

<template>
  <g stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="419">
        <stop :stop-color="night ? '#111838' : '#446ab8'" />
        <stop offset=".45" :stop-color="night ? '#233b70' : '#8fc3fb'" />
        <stop offset=".82" :stop-color="night ? '#6b659b' : '#ffe3ca'" />
        <stop offset="1" :stop-color="night ? '#ec988c' : '#ffae7c'" />
      </linearGradient>
      <linearGradient :id="id + '-cloudlight'" x2="0" y2="1">
        <stop :stop-color="night ? '#b2c9f8' : '#fffdf6'" />
        <stop offset=".67" :stop-color="night ? '#727fba' : '#fff2da'" />
        <stop offset="1" :stop-color="night ? '#edab9a' : '#ffb784'" />
      </linearGradient>
      <g :id="id + '-cloud'">
        <path
          d="M-201 3Q-183-6-132-6Q-110-39-73-25C-70-84 3-102 26-43Q61-54 75-23Q107-34 135-8Q176-9 199 3Q146 10 41 10L-53 19L-82 12L-144 13Z"
          :fill="night ? '#fdaf99' : '#ffad75'"
        />
        <path
          d="M-204 2Q-175-8-133-8Q-112-42-73-28C-69-95 5-108 26-47Q62-57 75-27Q108-38 136-9Q177-9 198 2Q65 0 39 6Q-70 22-204 2Z"
          :fill="'url(#' + id + '-cloudlight)'"
        />
        <path
          d="M-87-13C-81-29-69-30-58-19C-55-71-1-70 6-39C-26-57-39-24-44-8Q-61-24-87-13ZM64-4Q83-35 116-11Q93-18 76-4Z"
          :fill="night ? '#5a629d' : '#f3beda'"
          opacity=".5"
        />
        <path
          d="M-156 26H-17M5 23H90M123 16H159M-3 30H50"
          stroke-width="3"
          :stroke="night ? '#FFBDAD' : '#fff7db'"
        />
      </g>
      <g :id="id + '-bloom'">
        <g v-for="i in 8" :key="i" :transform="'rotate(' + i * 45 + ')'">
          <path d="M0-12Q-26-39 0-59Q26-39 0-12Z" :fill="i % 2 ? '#ffd88e' : '#fff6e6'" />
          <path d="M0-21Q-12-37 0-48Q12-37 0-21Z" :fill="i % 2 ? '#e95546' : '#415d9a'" />
          <circle cy="-65" r="3" fill="#fff5c3" />
        </g>
        <circle r="14" fill="#ff7847" stroke="#fff9cd" stroke-width="3" />
        <path d="M0-8L8 0L0 8L-8 0Z" fill="#422950" />
      </g>
      <g :id="id + '-bow'">
        <path
          d="M0 0L-11-24L2-20L13-25L0 0L15 22L1 18L-9 25Z"
          fill="#f65d41"
          stroke="#95374b"
          stroke-width="2"
        />
        <path d="M0-3L3-16M1 4L4 13" stroke="#ffd569" stroke-width="4" />
        <circle r="4" fill="#fff2ba" />
      </g>
    </defs>

    <path d="M-3000-600H3000V900H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <g v-if="night" fill="#fff5da">
      <path
        v-for="i in 109"
        :key="i"
        d="M0-4L1-1L3 0L1 1L0 4L-1 1L-3 0L-1-1Z"
        :transform="`translate(${((i * 197) % 1517) - 441} ${(i * 117) % 276}) scale(${0.35 + (i % 6) / 8})`"
      />
    </g>
    <g transform="translate(130 185)" :fill="night ? '#f6f4ff' : '#fff3be'">
      <circle r="86" opacity=".14" />
      <circle r="67" opacity=".22" />
      <circle r="49" />
      <path v-if="night" d="M-34-35Q-60 28 4 49Q-57 48-34-35Z" fill="#c1cbfe" />
    </g>
    <g
      v-for="([x, y, scale], i) in clouds"
      :key="x"
      :transform="`translate(${x} ${y}) scale(${scale})`"
    >
      <use
        :href="'#' + id + '-cloud'"
        class="drift"
        :style="{ animationDelay: -i * 4.2 + 's' }"
      />
    </g>

    <path
      d="M-3000 362H-872Q-635 188-313 334Q-184 204-37 333C91 387 135 295 228 351C347 425 451 304 501 309Q534 315 578 295Q660 231 777 324T1200 279H3000V900H-3000Z"
      :fill="night ? '#4c4579' : '#ad96c7'"
    />
    <path
      d="M-3000 374H-747Q-527 300-312 377Q-48 234 111 356Q183 410 280 381Q433 300 548 358Q689 406 877 333L1321 256H3000V900H-3000Z"
      :fill="night ? '#383a6c' : '#7f79b8'"
    />
    <path
      d="M-470 353H121M-138 364H153M96 376H176M403 363H758M462 380H842M12 384H97M71 394H253"
      :stroke="night ? '#f8b4af' : '#ffdfd3'"
      stroke-dasharray="92 12 64 33"
      opacity=".6"
      stroke-width="5"
    />
    <path
      d="M-3000 436H-694C-443 189-131 458 99 399Q314 328 500 400Q653 291 801 379T1162 381H3000V900H-3000Z"
      :fill="night ? '#28305f' : '#5565a1'"
    />
    <path
      d="M-3000 425H-615Q-395 346-200 397C85 526 177 382 383 425Q509 466 664 384Q738 336 903 411T1246 359H3000V900H-3000Z"
      :fill="night ? '#1d224c' : '#374887'"
    />

    <g transform="translate(364 179)">
      <g class="float">
        <path
          d="M-49 127C-79 242-202 96-245 210S-460 241-607 392"
          fill="none"
          stroke="#763852"
          stroke-width="5"
        />
        <path
          d="M-49 127C-79 242-202 96-245 210S-460 241-607 392"
          fill="none"
          stroke="#ffd96c"
          stroke-width="2"
        />
        <use :href="'#' + id + '-bow'" transform="translate(-88 172) rotate(-12)" />
        <use :href="'#' + id + '-bow'" transform="translate(-163 161) rotate(14)" />
        <use :href="'#' + id + '-bow'" transform="translate(-231 184) rotate(-48)" />
        <use :href="'#' + id + '-bow'" transform="translate(-281 255) rotate(-32)" />
        <use :href="'#' + id + '-bow'" transform="translate(-365 286) rotate(-9)" />
        <g transform="rotate(21)">
          <path d="M0-113L111 0L0 138L-111 0Z" fill="#f55b3f" stroke="#412856" stroke-width="7" />
          <path d="M0-113L111 0L0 138L-111 0Z" fill="none" stroke="#ffdb89" stroke-width="3" />
          <path d="M0-109L107 0H0V133L-107 0H0Z" fill="#30437d" />
          <path
            d="M0-99L96 0L0 121L-96 0Z"
            fill="none"
            stroke="#ffd272"
            stroke-width="5"
            stroke-dasharray="1 9"
          />
          <path d="M0-83L82 0L0 104L-82 0Z" fill="#422950" stroke="#fff4c6" stroke-width="3" />
          <path d="M-106 0Q0-17 106 0M0-106V132" fill="none" stroke="#ffab4b" stroke-width="2" />
          <use :href="'#' + id + '-bloom'" transform="translate(0 6) scale(.86 .96)" />
          <path d="M0 77L7 86L0 96L-7 86Z" fill="#ffb65c" />
        </g>
      </g>
      <path d="M0 0Q-22 224 222 565" stroke="#fff3c8" stroke-width="1.8" fill="none" />
      <circle r="4" fill="#ffe498" />
    </g>
    <path
      d="M-3000 475H-547Q-269 338-72 438Q142 543 314 472C502 399 607 539 813 441Q924 390 1160 436H3000V900H-3000Z"
      :fill="night ? '#11182e' : '#202e66'"
    />
  </g>
</template>

<style scoped>
.drift {
  animation: clouds 20s ease-in-out infinite alternate;
}
.float {
  animation: lift 7s ease-in-out infinite alternate;
}
@keyframes clouds {
  from {
    transform: translateX(-49px);
  }
  to {
    transform: translateX(49px);
  }
}
@keyframes lift {
  0% {
    transform: rotate(-5deg);
  }
  67% {
    transform: rotate(4deg);
  }
  100% {
    transform: rotate(1deg);
  }
}
</style>
