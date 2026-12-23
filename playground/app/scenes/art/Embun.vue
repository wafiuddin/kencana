<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'EmbunScene' })
defineProps<{ night: boolean }>()
const id = useId()
const motes = [
  [72, 86, 51],
  [133, 42, 17],
  [217, 61, 35],
  [401, 18, 97],
  [573, 172, 38],
  [634, 102, 69],
  [572, 286, 17],
  [521, 212, 26],
  [123, 334, 53],
  [284, 451, 37],
  [394, 401, 20],
  [35, 391, 81],
]
</script>

<template>
  <g stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <radialGradient :id="id + '-fog'" gradientUnits="userSpaceOnUse" cx="490" cy="80" r="589">
        <stop :stop-color="night ? '#d2f4ff' : '#fffbd5'" />
        <stop offset=".2" :stop-color="night ? '#689ec5' : '#cbefd8'" />
        <stop offset=".65" :stop-color="night ? '#184264' : '#53b4b4'" />
        <stop offset="1" :stop-color="night ? '#061938' : '#1d6672'" />
      </radialGradient>
      <radialGradient :id="id + '-bokeh'">
        <stop stop-color="#e1ffda" stop-opacity=".06" />
        <stop offset=".83" stop-color="#f4ffea" stop-opacity=".34" />
        <stop offset="1" stop-color="#ecfff9" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="id + '-blade'" x1=".76" y1="0" x2=".24" y2="1">
        <stop :stop-color="night ? '#75e2c4' : '#d1ed70'" />
        <stop offset=".35" :stop-color="night ? '#1d9a8d' : '#65b347'" />
        <stop offset=".65" :stop-color="night ? '#00696c' : '#198363'" />
        <stop offset="1" :stop-color="night ? '#092641' : '#105355'" />
      </linearGradient>
      <radialGradient :id="id + '-water'" cx=".43" cy=".76" r=".75">
        <stop stop-color="#f7ffcb" />
        <stop offset=".21" :stop-color="night ? '#bdeaff' : '#c7fddb'" />
        <stop offset=".44" :stop-color="night ? '#42bfc2' : '#3dcaad'" />
        <stop offset=".73" :stop-color="night ? '#0c566c' : '#036875'" />
        <stop offset="1" :stop-color="night ? '#012039' : '#07495b'" />
      </radialGradient>
      <linearGradient :id="id + '-sky'" x2=".24" y2="1">
        <stop :stop-color="night ? '#a2d5fa' : '#def8ed'" />
        <stop offset=".37" :stop-color="night ? '#668cc8' : '#81dbe1'" />
        <stop offset="1" :stop-color="night ? '#195c98' : '#139ba1'" stop-opacity=".14" />
      </linearGradient>
      <g :id="id + '-drop'">
        <ellipse
          cx="-12"
          cy="-5"
          rx="95"
          ry="31"
          fill="#003539"
          opacity=".49"
          transform="rotate(7)"
        />
        <ellipse cx="8" cy="2" rx="52" ry="12" fill="#e4ff93" opacity=".7" />
        <path
          d="M-91-65C-91-116-51-169 0-169C62-169 96-115 96-63C96 21-90 28-91-65Z"
          :fill="'url(#' + id + '-water)'"
          stroke="#bdfff2"
          stroke-width="2"
        />
        <path
          d="M-85-72Q-65-91-44-80Q-18-110 19-78Q49-100 86-64C83-115 56-165 1-165Q-66-164-85-72Z"
          :fill="'url(#' + id + '-sky)'"
        />
        <path
          d="M-67-26Q-20 2 24-8Q57-15 71-35Q29-6-7-28Q-32-39-67-26Z"
          fill="#f7ffd3"
          opacity=".84"
        />
        <path
          d="M-75-79Q-74-128-32-146Q-58-121-62-96Q-66-77-75-79M48-138Q76-119 78-79Q79-54 59-54Q40-59 50-83Q62-107 48-138Z"
          fill="#eaffff"
          opacity=".59"
        />
        <path
          d="M-48-122Q-20-155 18-153Q38-152 37-139C33-125 7-138-18-117Q-52-97-48-122Z"
          fill="white"
        />
        <circle cx="-51" cy="-95" r="6" fill="white" />
        <circle cx="78" cy="-82" r="6" fill="#f4ffff" />
      </g>
      <path
        :id="id + '-bladeShape'"
        d="M-117 120C121-40 422 6 593 377C376 310 233 544-117 120Z"
      />
      <g :id="id + '-grass'">
        <path
          d="M0 0Q-44-198-165-225Q-52-146 0 0M0 0Q-20-186 37-301Q-59-220 0 0M0 0Q33-127 149-189Q18-168 0 0"
          fill="currentColor"
        />
      </g>
    </defs>

    <path d="M-3000-540H3000V1000H-3000Z" :fill="'url(#' + id + '-fog)'" />
    <circle cx="479" cy="90" r="53" :fill="night ? '#eff9ff' : '#fffce4'" />
    <use
      v-for="n in 16"
      :key="n"
      :href="'#' + id + '-grass'"
      :transform="`translate(${n * 144 - 1250} 625) rotate(${(n % 3) * 14 - 15}) scale(${1 + (n % 3) * 0.23})`"
      :color="night ? '#071937' : '#14565e'"
      opacity=".51"
    />
    <circle
      v-for="[x, y, r] in motes"
      :key="x"
      :cx="x"
      :cy="y"
      :r="r"
      :fill="'url(#' + id + '-bokeh)'"
    />
    <g transform="translate(0 5)">
      <use
        :href="'#' + id + '-bladeShape'"
        :fill="'url(#' + id + '-blade)'"
        :stroke="night ? '#91dace' : '#e3fc88'"
        stroke-width="3"
      />
      <path d="M-117 120Q235 98 593 377C376 310 233 544-117 120Z" fill="#002a38" opacity=".24" />
      <g fill="none" :stroke="night ? '#a4e3c1' : '#e3ff94'">
        <path d="M-117 120Q235 98 593 377" stroke-width="5" opacity=".9" />
        <path
          d="M16 123Q102 78 214 66M81 131Q174 85 282 92M182 157Q294 115 353 131M266 187Q376 153 419 184M327 213Q438 191 472 237M403 254Q480 244 508 279M463 291Q512 284 541 325M44 126Q60 194 93 303M90 136Q114 238 184 339M154 149Q212 282 266 366M225 171Q266 261 345 357M303 204Q333 284 406 356M374 237Q413 311 460 350M451 282Q482 330 509 357"
          stroke-width="2.5"
          opacity=".42"
        />
      </g>
      <use :href="'#' + id + '-drop'" transform="translate(108 142) scale(.34)" />
      <use :href="'#' + id + '-drop'" transform="translate(153 165) scale(.15)" />
      <use :href="'#' + id + '-drop'" transform="translate(164 262) scale(.24)" />
      <use :href="'#' + id + '-drop'" transform="translate(280 317) scale(.11)" />
      <use :href="'#' + id + '-drop'" transform="translate(285 247) scale(1.08)" />
      <use :href="'#' + id + '-drop'" transform="translate(357 303) scale(.16)" />
      <g transform="translate(449 291)">
        <use class="roll" :href="'#' + id + '-drop'" />
      </g>
      <path
        class="glint"
        d="M346 96Q347 148 380 148Q347 149 346 193Q344 149 313 148Q344 148 346 96Z"
        fill="#fffde0"
      />
    </g>
    <use
      v-for="n in 17"
      :key="n"
      :href="'#' + id + '-grass'"
      :transform="`translate(${n * 127 - 1347} 595) rotate(${(n % 4) * 12 - 18}) scale(${0.41 + (n % 3) * 0.1})`"
      :color="night ? '#06192a' : '#14464b'"
    />
  </g>
</template>

<style scoped>
.roll {
  animation: roll 9s ease-in-out infinite;
}
.glint {
  transform-origin: 346px 148px;
  animation: shine 4.5s ease-in-out infinite;
}
@keyframes roll {
  0%,
  100% {
    transform: scale(0.42);
  }
  48% {
    transform: translate(102px, 62px) scale(0.42);
  }
  53% {
    transform: translate(136px, 87px) scale(0.39, 0.46);
    animation-timing-function: ease-in;
  }
  58% {
    transform: translate(144px, 127px) scale(0.32, 0.55);
    animation-timing-function: cubic-bezier(0.4, 0.17, 0.65, 0.48);
  }
  67% {
    transform: translate(145px, 440px) scale(0.36, 0.5);
    opacity: 1;
  }
  68% {
    transform: translate(145px, 440px) scale(0.36, 0.5);
    opacity: 0;
  }
  69% {
    transform: translate(-26px, -20px) scale(0.05);
    opacity: 0;
  }
  82% {
    transform: translate(-20px, -12px) scale(0.24);
    opacity: 1;
  }
}
@keyframes shine {
  0%,
  60%,
  100% {
    transform: scale(0.35);
    opacity: 0.5;
  }
  80% {
    transform: scale(0.92);
    opacity: 1;
  }
}
</style>
