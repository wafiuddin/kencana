<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ name: 'PuaScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g transform="translate(330 252)">
    <defs>
      <linearGradient :id="id + '-pole'" x2="0" y2="1">
        <stop stop-color="#75391c" /><stop offset=".24" stop-color="#f3b468" /><stop
          offset=".6"
          stop-color="#a84d23"
        /><stop offset="1" stop-color="#542328" />
      </linearGradient>
      <pattern :id="id + '-warp'" patternUnits="userSpaceOnUse" width="8" height="16">
        <path d="M2 0V16" stroke="#bc432c" stroke-width="2.8" />
        <path d="M6 0V16" stroke="#e8ba85" stroke-width="2.5" />
      </pattern>
      <pattern :id="id + '-ikat'" patternUnits="userSpaceOnUse" width="84" height="88">
        <path
          d="M42 0V7H35V14H28V21H21V28H14V35H7V42H0M42 0V7H49V14H56V21H63V28H70V35H77V42H84M42 88V81H35V74H28V67H21V60H14V53H7V46H0M42 88V81H49V74H56V67H63V60H70V53H77V46H84"
          stroke="#f6d9a0"
          stroke-width="4"
          fill="none"
        />
        <path d="M42 16L68 44L42 72L16 44Z" fill="#242741" stroke="#f7ba6d" stroke-width="3" />
        <path d="M42 22L48 38L62 44L48 50L42 66L36 50L22 44L36 38Z" fill="#ffeed3" />
        <path d="M42 37L49 44L42 51L35 44Z" fill="#a22421" />
        <path d="M0 8H9V17H0ZM75 8H84V17H75ZM0 71H9V80H0ZM75 71H84V80H75Z" fill="#e69b56" />
      </pattern>
      <pattern :id="id + '-border'" patternUnits="userSpaceOnUse" width="28" height="28">
        <path d="M14 1L26 14L14 27L2 14Z" stroke="#ffc396" fill="#972e22" stroke-width="2" />
        <circle r="3.8" cx="14" cy="14" fill="#fff1bd" />
      </pattern>
      <g :id="id + '-roller'">
        <rect x="-212" y="-10" width="424" height="20" rx="9" :fill="'url(#' + id + '-pole)'" />
        <g v-for="d in [-1, 1]" :key="d" :transform="'scale(' + d + ' 1)'">
          <path d="M168-10V10M174-10V10M200-9V9" stroke="#ffcb75" stroke-width="3" />
          <path
            d="M180-10L188 0L180 10M188-10L196 0L188 10"
            stroke="#592321"
            stroke-width="3"
            fill="none"
          />
        </g>
      </g>
    </defs>
    <circle r="204" :fill="night ? '#1d1726' : '#f5c995'" />
    <g transform="rotate(-7)">
      <g fill="none" stroke="#743222" stroke-width="12">
        <path d="M-154-161V173M154-161V173" />
        <path stroke="#c68443" stroke-width="2" d="M-157-161V173M151-161V173" />
      </g>
      <use :href="'#' + id + '-roller'" y="-153" />
      <path d="M-141-163H141V46H-141Z" :fill="night ? '#2f1f30' : '#70352d'" />
      <path d="M-141-163H141V46H-141Z" :fill="'url(#' + id + '-warp)'" />
      <path
        d="M-138-163V18M-101-163V18M100-163V18M137-163V18"
        stroke="#32253b"
        stroke-width="6"
      />
      <g class="beater"
        ><use :href="'#' + id + '-roller'" y="-71" /><path
          d="M-143-61H143V-48H-143Z"
          fill="#eeb067" /><path
          d="M-142-55H141"
          stroke="#74351f"
          stroke-dasharray="2 3"
          stroke-width="13"
      /></g>
      <use :href="'#' + id + '-roller'" y="148" />
      <g transform="translate(0 18)">
        <path d="M-141-5H141V175H-141Z" fill="#25233a" stroke="#efc897" stroke-width="2" />
        <path d="M-96 0H96V175H-96Z" :fill="night ? '#861c27' : '#ae2a20'" />
        <path d="M-96 0H96V175H-96Z" :fill="'url(#' + id + '-ikat)'" />
        <g v-for="d in [-1, 1]" :key="d" :transform="'scale(' + d + ' 1)'">
          <path d="M95 0V176M132 0V176M140 0V176" stroke="#f8c29a" stroke-width="3" />
          <path
            d="M112 0H139V176H112Z"
            transform="translate(-13)"
            :fill="'url(#' + id + '-border)'"
          />
        </g>
        <path d="M-140 175H140" stroke="#f2b770" stroke-width="4" />
        <path d="M-139 2H139" stroke="#ffefc7" stroke-width="4" class="weft" pathLength="1" />
        <g class="fringe">
          <path
            v-for="n in 40"
            :key="n"
            :d="'M' + (n * 7 - 143.5) + ' 177q-1 15 -6 ' + ((n % 3) + 25)"
            :stroke="n % 4 === 0 ? '#e5ae6a' : '#a62b22'"
            stroke-width="4"
          />
        </g>
      </g>
      <g class="shuttle">
        <path
          d="M-94-14Q0-61 94-14Q0 32-94-14Z"
          :fill="'url(#' + id + '-pole)'"
          stroke="#633826"
          stroke-width="3"
        />
        <rect x="-49" y="-27" width="98" height="26" rx="12" fill="#3c2331" />
        <rect x="-35" y="-24" width="70" height="20" rx="7" fill="#ffdc9c" />
        <path d="M-30-14H31" stroke="#b54a2c" stroke-width="18" stroke-dasharray="1 3" />
        <path d="M27-9Q38 9 0 21" stroke="#ffedbf" fill="none" stroke-width="2.5" />
      </g>
    </g>
  </g>
</template>
<style scoped>
.shuttle {
  animation: pass 5.5s ease-in-out infinite;
}
.beater {
  animation: beat 2.75s ease-in-out infinite;
}
.weft {
  stroke-dasharray: 1;
  animation: thread 5.5s ease-in-out infinite;
}
.fringe {
  transform-origin: 0 175px;
  animation: drift 3.5s ease-in-out infinite alternate;
}
@keyframes pass {
  0%,
  12%,
  100% {
    transform: translateX(-137px);
  }
  42%,
  62% {
    transform: translateX(137px);
  }
  92% {
    transform: translateX(-137px);
  }
}
@keyframes beat {
  0%,
  100% {
    transform: translateY(44px);
  }
  18%,
  86% {
    transform: translateY(-7px);
  }
}
@keyframes thread {
  0%,
  12% {
    stroke-dashoffset: 1;
  }
  42%,
  62% {
    stroke-dashoffset: 0;
  }
  92%,
  100% {
    stroke-dashoffset: -1;
  }
}
@keyframes drift {
  from {
    transform: skewX(-7deg);
  }
  to {
    transform: skewX(16deg);
  }
}
</style>
