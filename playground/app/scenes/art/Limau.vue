<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'LimauScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="407">
        <stop :stop-color="night ? '#172636' : '#4fa894'" />
        <stop offset="1" :stop-color="night ? '#376557' : '#ffffb9'" />
      </linearGradient>
      <linearGradient :id="id + '-water'" gradientUnits="userSpaceOnUse" x2="0" y2="609">
        <stop offset=".64" :stop-color="night ? '#2e6f5a' : '#a2e2ab'" />
        <stop offset="1" :stop-color="night ? '#102920' : '#165d59'" />
      </linearGradient>
      <linearGradient :id="id + '-leaf'" x2=".72" y2="1">
        <stop stop-color="#b0ca2e" />
        <stop offset=".54" :stop-color="night ? '#25643e' : '#558c1d'" />
        <stop offset="1" stop-color="#064b37" />
      </linearGradient>
      <radialGradient :id="id + '-peel'" cx=".3" cy=".19" r=".8">
        <stop stop-color="#d4f838" />
        <stop offset=".54" :stop-color="night ? '#599119' : '#7cb712'" />
        <stop offset=".84" stop-color="#2d6c11" />
        <stop offset="1" stop-color="#18441a" />
      </radialGradient>
      <linearGradient :id="id + '-pulp'" x2=".22" y2="1">
        <stop stop-color="#aed421" />
        <stop offset=".42" stop-color="#def24f" />
        <stop offset=".83" stop-color="#f5fb95" />
        <stop offset="1" stop-color="#c4de40" />
      </linearGradient>
      <linearGradient :id="id + '-juice'" x2=".9" y2=".6">
        <stop stop-color="#f4febd" />
        <stop offset=".45" stop-color="#83bf48" />
        <stop offset="1" stop-color="#d8f157" />
      </linearGradient>
      <g :id="id + '-sprout'">
        <path d="M0 0Q-45-82 24-152Q91-41 0 0ZM0 0Q24-98 126-77Q96 5 0 0Z" fill="currentColor" />
        <path d="M0 0L21-128M0 0L98-63" stroke="#e3fc79" stroke-width="4" opacity=".35" />
      </g>
      <g :id="id + '-blade'">
        <path
          d="M0 0C-126-61-39-176-5-209Q12-188 34-166C82-114 77-26 0 0"
          :fill="'url(#' + id + '-leaf)'"
          stroke="#205f31"
          stroke-width="4"
        />
        <path d="M0 0Q36-101-5-209C78-139 89-27 0 0" fill="#0d4e30" opacity=".35" />
        <path
          d="M0 0Q25-77-4-182M11-116Q-3-144-19-149M12-87Q43-125 32-140M12-59Q-19-105-36-105M11-46Q49-65 48-95"
          stroke="#d2e970"
          stroke-width="3"
          opacity=".73"
          fill="none"
        />
        <path d="M-50-84Q-50-130-18-162Q-40-127-50-84" fill="#e8ff9b" />
      </g>
      <g :id="id + '-segment'">
        <path
          d="M-5-22L-36-113Q-40-126-26-129Q0-135 26-129Q40-126 36-113L5-22Q0-9-5-22"
          :fill="'url(#' + id + '-pulp)'"
        />
        <path
          d="M-5-41L-29-112L-14-84 M-6-67L-12-118L-4-99 M1-64L3-122L10-82 M8-48L27-115L12-86"
          fill="#98bd16"
          opacity=".6"
        />
        <path
          d="M-31-115Q-31-122-18-123M-15-119L-13-111M14-116L11-94M17-76L10-54M0-81L-2-54"
          stroke="#faffce"
          stroke-width="4"
          fill="none"
        />
        <circle cx="25" cy="-114" r="4" fill="#fffde0" />
      </g>
    </defs>
    <path d="M-3000-500H3000V420H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <circle cx="131" cy="143" r="89" fill="#fffcbe" opacity=".3" />
    <circle cx="131" cy="143" r="64" :fill="night ? '#fcffd8' : '#fff6a4'" />
    <path
      d="M-3000 246H-226Q-64 186 51 264T419 256Q683 139 801 254H3000V418H-3000Z"
      fill="#1d8054"
      opacity=".43"
    />
    <g :color="night ? '#153f32' : '#328554'">
      <use
        v-for="i in 14"
        :key="i"
        :href="'#' + id + '-sprout'"
        :transform="
          'translate(' +
          (i * 151 - 792) +
          ' 431) rotate(' +
          ((i % 3) * 15 - 36) +
          ') scale(' +
          (1.23 + (i % 4) * 0.16) +
          ')'
        "
      />
    </g>
    <path d="M-3000 388H3000V900H-3000Z" :fill="'url(#' + id + '-water)'" />
    <path
      d="M-218 397H150M-28 410H67M524 409H718M475 421H566M82 438H138M575 465H757M-166 490H154M485 500H630M74 519H248"
      stroke="#c4f4ae"
      stroke-width="4"
      opacity=".48"
    />
    <ellipse cx="344" cy="458" rx="167" ry="23" fill="#234c2b" opacity=".31" />
    <ellipse
      cx="344"
      cy="456"
      rx="100"
      ry="14"
      fill="none"
      stroke="#e8ffae"
      stroke-width="3"
      opacity=".64"
    />
    <g transform="translate(344 456)">
      <ellipse class="ring" rx="166" ry="27" stroke="#f0ffb9" stroke-width="4" fill="none" />
    </g>
    <use :href="'#' + id + '-blade'" transform="translate(510 180) rotate(-10) scale(1.49)" />
    <use :href="'#' + id + '-blade'" transform="translate(493 193) rotate(39) scale(1.34)" />
    <use :href="'#' + id + '-blade'" transform="translate(438 203) rotate(80) scale(1.48)" />
    <use :href="'#' + id + '-blade'" transform="translate(288 154) rotate(-51) scale(1.31)" />
    <use :href="'#' + id + '-blade'" transform="translate(307 134) rotate(-7) scale(1.26)" />
    <path
      d="M425 103C573 32 662 240 526 321Q442 372 334 322Z"
      :fill="'url(#' + id + '-peel)'"
      stroke="#2b6914"
      stroke-width="4"
    />
    <path d="M507 102Q546 109 560 152Q536 121 507 102" fill="#dcf461" />
    <g fill="#d8f590" opacity=".74">
      <circle cx="566" cy="166" r="4" />
      <circle cx="552" cy="174" r="2.5" />
      <circle cx="561" cy="183" r="2" />
      <circle cx="535" cy="144" r="3" />
    </g>
    <g transform="translate(344 208)">
      <circle r="169" :fill="'url(#' + id + '-peel)'" stroke="#2b6914" stroke-width="4" />
      <circle r="154" fill="#ffffc9" stroke="#c5df34" stroke-width="6" />
      <circle r="137" fill="#faffce" stroke="#f2f5a0" stroke-width="5" stroke-dasharray="2 9" />
      <use
        v-for="n in 10"
        :key="n"
        :href="'#' + id + '-segment'"
        :transform="'rotate(' + (n * 36 + 14) + ')'"
      />
      <path
        d="M-149-61Q-118-145-36-156M-25-159L-17-160"
        stroke="#f1ff95"
        fill="none"
        stroke-width="6"
      />
      <path
        d="M-52 32Q-79 43-65 51Q-57 53-52 32M51 52Q58 77 71 71Q78 63 51 52M15-46Q13-64 23-66Q33-61 15-46"
        fill="#fffeda"
        stroke="#cdcc64"
        stroke-width="2"
      />
    </g>
    <g transform="translate(344 370)">
      <g class="drop">
        <path
          d="M0 0C-3 17-18 25-14 38Q-10 50 0 50Q10 50 14 38C18 25 3 17 0 0"
          :fill="'url(#' + id + '-juice)'"
          stroke="#efff9a"
          stroke-width="2"
        />
        <path d="M-8 35L-6 29" stroke="#ffffe2" stroke-width="5" />
      </g>
    </g>
  </g>
</template>

<style scoped>
.drop {
  animation: drip 3.6s ease-in -1.7s infinite;
}
.ring {
  animation: ripple 3.6s ease-out -1.7s infinite;
}
@keyframes drip {
  0% {
    transform: scale(0.34, 0.22);
  }
  62% {
    transform: scale(0.91, 1.04);
  }
  69% {
    transform: translateY(9px) scale(0.89, 1.21);
  }
  80% {
    opacity: 1;
    transform: translateY(52px) scale(1, 0.68);
  }
  82%,
  100% {
    opacity: 0;
    transform: translateY(85px) scale(1, 0.08);
  }
}
@keyframes ripple {
  0%,
  78% {
    opacity: 0;
    transform: scale(0.09);
  }
  82% {
    opacity: 1;
    transform: scale(0.25);
  }
  100% {
    opacity: 0;
    transform: scale(1.2);
  }
}
</style>
