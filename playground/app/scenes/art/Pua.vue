<script setup lang="ts">
import { useId } from 'vue'
import TimberBench from '../backdrops/TimberBench.vue'
import ThreadReels from '../backdrops/ThreadReels.vue'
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
      <linearGradient :id="id + '-dawn'" gradientUnits="userSpaceOnUse" x2="0" y2="420">
        <stop :stop-color="night ? '#3d3357' : '#ffd185'" />
        <stop offset=".7" :stop-color="night ? '#624775' : '#ffd791'" />
      </linearGradient>
      <pattern :id="id + '-rail'" width="66" height="102" patternUnits="userSpaceOnUse">
        <path
          fill="#532736"
          d="M5 0H52L38 17L49 30L37 50L47 77L40 84L55 102H4L16 84L9 77L20 50L8 30L18 17Z"
        />
        <path
          fill="#ad6241"
          d="M11 0L24 17L14 30L27 50L14 77L23 84L10 102H6L18 84L10 77L21 50L9 30L20 17L6 0Z"
        />
        <path d="M18 31L29 20L40 31L29 44Z" fill="#c8804d" />
      </pattern>
    </defs>
    <g transform="translate(-330 -252)">
      <path d="M-3000-260H3000V420H-3000Z" :fill="'url(#' + id + '-dawn)'" />
      <circle cx="516" cy="168" r="64" :fill="night ? '#fff3c7' : '#fff2b9'" />
      <path
        d="M-3000 235H-190L-56 162L0 176L62 139L160 184L224 166L380 238L466 209L503 224L624 143L682 138L811 62L945 132L1004 97L1406 184H3000V421H-3000Z"
        fill="var(--kc-brand)"
        opacity=".25"
      />
      <path
        d="M-3000 317H-155L-48 262L-6 286L139 199L235 252L336 271L394 254L457 291L529 264L646 183L713 203L777 171L1000 296H3000V411H-3000Z"
        :fill="night ? '#41223b' : '#c76a47'"
      />
      <path d="M-3000 309H3000V414H-3000Z" :fill="'url(#' + id + '-rail)'" />
      <path d="M-3000 292H3000V312H-3000Z" fill="#66282c" stroke="#ce7f49" stroke-width="4" />
      <g v-for="x in [37, 633, 888]" :key="x" :transform="'translate(' + x + ')'">
        <path d="M-21-670H21V413H-21Z" :fill="night ? '#2c1c2c' : '#864235'" />
        <path d="M14-600V408M-16-680V409" stroke="#ab5d3a" stroke-width="4" />
        <path d="M-25 296H25L18 335H-18Z" fill="#321630" />
        <path d="M-23 300H23M-20 327H20" stroke="#e1a862" stroke-width="4" />
      </g>
      <path
        d="M-88-760H103V229L36 268L-88 243ZM581-760H710V215L646 248L581 216Z"
        fill="#92282b"
      />
      <path
        d="M-88-760H103V229L36 268L-88 243ZM581-760H710V215L646 248L581 216Z"
        :fill="'url(#' + id + '-ikat)'"
        opacity=".56"
      />
      <path
        d="M98-660V227L35 264L-37 245M586-661V213L646 245L704 213V-610"
        fill="none"
        stroke="#f1ab6c"
        stroke-width="5"
      />
      <TimberBench :night="night" transform="translate(0 386)" />
      <path
        d="M-3000 470H-477Q-264 467-171 432Q-60 389 141 484L174 536Q-104 471-195 512T-555 570H-3000Z"
        fill="#251d38"
      />
      <path
        d="M-3000 483H-477Q-264 482-171 447Q-51 403 143 499L159 524Q-104 453-195 494T-555 557H-3000Z"
        fill="#a83425"
      />
      <path
        d="M-3000 483H-477Q-264 482-171 447Q-51 403 143 499L159 524Q-104 453-195 494T-555 557H-3000Z"
        :fill="'url(#' + id + '-ikat)'"
      />
      <ellipse cx="340" cy="470" rx="198" ry="23" fill="#381122" opacity=".45" />
      <ThreadReels transform="translate(563 443)" color="#a51e26" />
      <ThreadReels transform="translate(114 463) scale(-.77 .77)" color="#27253f" />
      <path
        d="M614 447C594 506 753 513 705 471S548 473 436 522M102 445C168 418 114 548 29 504S-115 466-162 539"
        fill="none"
        stroke="#f3cf8d"
        stroke-width="4"
      />
    </g>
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
