<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ name: 'NilaScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g transform="translate(330 252)">
    <defs>
      <clipPath :id="id + '-cloth'"><circle r="205" /></clipPath>
      <radialGradient :id="id + '-indigo'">
        <stop :stop-color="night ? '#49329a' : '#7553c1'" />
        <stop offset=".55" :stop-color="night ? '#201354' : '#4334a0'" />
        <stop offset="1" :stop-color="night ? '#0d0938' : '#211b6d'" />
      </radialGradient>
      <g :id="id + '-wax'" stroke="#fff0ce" stroke-linejoin="round">
        <path
          d="M0-15C-25-22-41-59-21-83Q-9-100 0-121Q9-98 21-83C41-59 25-22 0-15Z"
          stroke-width="3"
          fill="#b4b2ff"
          fill-opacity=".26"
        />
        <path
          d="M0-26Q-29-46-10-76L0-101L11-76Q28-45 0-26Z"
          stroke-width="3"
          stroke-dasharray=".1 6"
          stroke-linecap="round"
          fill="none"
        />
        <path d="M0-32Q-22-50 0-81Q20-50 0-32Z" fill="#ccb6ef" stroke-width="2" />
        <path d="M0-37Q-10-50 0-64Q10-50 0-37Z" fill="#282075" />
        <circle r="5" cy="-131" fill="#ffdb80" />
      </g>
      <g :id="id + '-sprig'" stroke="#f0e5fc" fill="none">
        <path
          d="M0-75C-17-136 52-173 66-128C74-99 31-99 39-122C46-135 56-115 46-117M4-117Q14-159-8-176"
          stroke-width="2.8"
        />
        <path
          d="M4-85Q12-127 29-125Q35-104 4-85ZM-2-117Q-5-152-29-149Q-25-128-2-117ZM11-147Q7-176 24-185Q29-159 11-147Z"
          fill="#a0a2ec"
          stroke-width="2"
        />
        <path
          d="M-7-88Q-41-164-24-211M19-155Q61-173 78-133"
          stroke-linecap="round"
          stroke-width="3.5"
          stroke-dasharray=".5 7"
        />
      </g>
    </defs>
    <g :clip-path="'url(#' + id + '-cloth)'">
      <circle r="205" :fill="night ? '#414176' : '#8685cf'" />
      <circle class="wash" r="235" :fill="'url(#' + id + '-indigo)'" />
      <circle
        class="bloom"
        r="125"
        fill="none"
        stroke="#b6b6ff"
        stroke-width="33"
        opacity=".13"
      />
      <g transform="rotate(13)">
        <g v-for="n in 8" :key="n" :transform="'rotate(' + n * 45 + ')'">
          <use :href="'#' + id + '-sprig'" transform="rotate(22.5)" />
          <use :href="'#' + id + '-wax'" />
          <path
            d="M0-146Q-59-185 0-239Q59-185 0-146Z"
            stroke="#f2dcff"
            stroke-width="3"
            fill="#23165e"
          />
          <use :href="'#' + id + '-wax'" transform="translate(0 -145) scale(.58)" />
        </g>
        <circle r="24" fill="#30216a" stroke="#eee4ef" stroke-width="3" />
        <circle
          r="15"
          stroke="white"
          fill="none"
          stroke-width="4"
          stroke-linecap="round"
          stroke-dasharray=".1 8.45"
        />
        <path d="M0-10L10 0L0 10L-10 0Z" fill="#ffdc88" />
      </g>
    </g>
    <g transform="translate(172 -7) rotate(-11)">
      <path
        class="pool"
        d="M-23 45C-10 1 37 5 36 36Q34 66 2 75Q-29 86-23 45"
        fill="#332188"
        stroke="#fef4db"
        stroke-width="2.8"
      />
      <path class="drop" d="M0 0Q-15 21 0 23Q15 21 0 0" fill="#f7d788" />
      <g class="canting">
        <path
          d="M56-42L103-167Q110-180 123-171Q131-166 126-153L79-33Z"
          fill="#85472d"
          stroke="#4d2a17"
          stroke-width="3"
        />
        <path d="M83-104L105-160" stroke="#dd9055" stroke-width="4" />
        <path d="M72-85L99-75M69-77L96-67" stroke="#d69242" stroke-width="5" />
        <path
          d="M0 0Q7-34 31-43L26-64L94-43Q81 1 42-20L34-29Q14-29 5 1Z"
          fill="#c47934"
          stroke="#65371e"
          stroke-width="3"
        />
        <ellipse
          cx="60"
          cy="-54"
          rx="36"
          ry="13"
          transform="rotate(17 60 -54)"
          fill="#683121"
          stroke="#efa758"
          stroke-width="4"
        />
        <path
          d="M35-59Q57-65 85-43Q59-39 35-59M44-37L62-30"
          stroke="#ffdf86"
          fill="#ffc65c"
          stroke-width="3"
        />
      </g>
    </g>
  </g>
</template>
<style scoped>
.wash {
  animation: dye 7s ease-in-out -4s infinite;
}
.bloom {
  animation: spread 7s ease-out infinite;
}
.canting {
  animation: pour 3.5s ease-in-out infinite alternate;
}
.drop {
  animation: drip 3.5s ease-in infinite;
}
.pool {
  animation: pool 3.5s ease-out infinite;
  transform-origin: 0 44px;
}
@keyframes dye {
  0% {
    transform: scale(0.47);
    opacity: 0;
  }
  42%,
  84% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(1.25);
    opacity: 0;
  }
}
@keyframes pour {
  to {
    transform: translate(3px, 7px) rotate(6deg);
  }
}
@keyframes drip {
  0%,
  40% {
    transform: scale(0.1);
  }
  60% {
    transform: scale(0.8);
  }
  79%,
  100% {
    transform: translateY(39px);
    opacity: 0;
  }
}
@keyframes pool {
  0%,
  65%,
  100% {
    transform: scale(0.84);
  }
  84% {
    transform: scale(1.16);
  }
}
@keyframes spread {
  0% {
    transform: scale(0.24);
    opacity: 0;
  }
  25% {
    opacity: 0.16;
  }
  80%,
  100% {
    transform: scale(1.8);
    opacity: 0;
  }
}
</style>
