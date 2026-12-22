<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ name: 'NyonyaScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g>
    <defs>
      <radialGradient :id="id + '-glaze'" cx="42%" cy="40%" r="62%">
        <stop :stop-color="night ? '#f2fae8' : '#fffcf1'" />
        <stop offset=".59" :stop-color="night ? '#a6d6c8' : '#faf6e4'" />
        <stop offset=".72" :stop-color="night ? '#63a99e' : '#b6d7c4'" />
        <stop offset=".83" :stop-color="night ? '#ceece2' : '#fffff2'" />
        <stop offset="1" :stop-color="night ? '#7aac9b' : '#d6e5cb'" />
      </radialGradient>
      <linearGradient :id="id + '-rose'" x2="0" y2="1">
        <stop stop-color="#ffe8d8" />
        <stop offset=".32" stop-color="#f4859c" />
        <stop offset="1" stop-color="#a22050" />
      </linearGradient>
      <g :id="id + '-leaf'">
        <path
          d="M0 0Q7-21 24-22L20-18Q35-23 50-16L42-14L61-7Q41-1 30 5L33 1Q21 9 0 0Z"
          fill="#007048"
        />
        <path
          d="M0 0Q26-12 47-9M12-5l5-9M21-7l9 7M26-8l6-8"
          fill="none"
          stroke="#b3eacf"
          stroke-width="1.5"
        />
      </g>
      <g :id="id + '-petal'">
        <path
          d="M0-5C-35-29-58-64-34-77Q-28-99-10-89Q-1-106 17-90Q46-95 42-68C44-48 16-27 0-5Z"
          :fill="'url(#' + id + '-rose)'"
          stroke="#a62b50"
          stroke-width="2"
        />
        <path
          d="M-25-73Q-23-47 1-20Q-9-46-5-78M7-35Q10-52 28-67"
          fill="none"
          stroke="#ffe1cc"
          stroke-width="1.6"
        />
      </g>
      <linearGradient :id="id + '-wall'" gradientUnits="userSpaceOnUse" x2="0" y2="420">
        <stop :stop-color="night ? '#003b35' : '#69b3a6'" />
        <stop offset=".84" :stop-color="night ? '#003b35' : '#7cc4ae'" />
        <stop offset="1" :stop-color="night ? '#131823' : '#386358'" />
      </linearGradient>
      <pattern :id="id + '-tiles'" width="112" height="112" patternUnits="userSpaceOnUse">
        <path
          d="M2 2H110V110H2Z"
          :fill="night ? '#325d59' : '#b8e0c7'"
          stroke="#1b7c6e"
          stroke-width="4"
        />
        <path
          d="M56 6L106 56L56 106L6 56ZM9 8H29L9 28ZM104 8V28L84 8ZM9 104V84L29 104ZM104 104V84L84 104Z"
          fill="none"
          stroke="#19705b"
          stroke-width="3"
        />
        <g v-for="n in 4" :key="n" :transform="'translate(56 56) rotate(' + n * 90 + ')'">
          <path
            d="M0 0C-46-26-3-47 0-33C3-47 46-26 0 0"
            fill="#fff7da"
            stroke="#6d9c7f"
            stroke-width="3"
          />
          <path d="M0 0Q-16-17 0-28Q16-17 0 0" fill="#ca5876" />
        </g>
        <circle cx="56" cy="56" r="10" fill="#ffcf66" stroke="#b13d48" stroke-width="3" />
      </pattern>
      <pattern :id="id + '-lace'" width="72" height="48" patternUnits="userSpaceOnUse">
        <path
          d="M0 24Q36 0 72 24Q36 48 0 24ZM36 0Q53 24 36 48Q19 24 36 0Z"
          fill="none"
          stroke="#ffd5a9"
          stroke-width="2"
        />
        <circle cx="36" cy="24" r="5" fill="#ffe8b4" />
      </pattern>
      <g :id="id + '-cup'">
        <ellipse cy="1" rx="76" ry="14" fill="#401529" opacity=".5" />
        <ellipse
          cy="-8"
          rx="76"
          ry="14"
          :fill="'url(#' + id + '-glaze)'"
          stroke="#a67835"
          stroke-width="3"
        />
        <path
          d="M-58-82Q-57-22-25-12H25Q57-22 58-82"
          :fill="'url(#' + id + '-glaze)'"
          stroke="#146a56"
          stroke-width="3"
        />
        <ellipse cy="-82" rx="58" ry="11" fill="#fdfedf" stroke="#9b7734" stroke-width="3" />
        <ellipse cy="-80" rx="48" ry="7" fill="#935130" />
        <path
          d="M-47-42Q0-63 47-42M-56-65Q0-56 56-65M-26-21Q0-16 26-21"
          fill="none"
          stroke="#00674e"
          stroke-width="3"
        />
        <g transform="translate(0 -42) scale(.2)">
          <use
            v-for="n in 6"
            :key="n"
            :href="'#' + id + '-petal'"
            :transform="'rotate(' + n * 60 + ')'"
          />
          <circle r="23" fill="#ffd283" />
        </g>
      </g>
    </defs>
    <path d="M-3000-260H3000V420H-3000Z" :fill="'url(#' + id + '-wall)'" />
    <g :opacity="night ? 0.38 : 0.64">
      <path d="M-3000 112H3000V420H-3000Z" :fill="'url(#' + id + '-tiles)'" />
      <path d="M-3000 104H3000M-3000 343H3000" stroke="#086b5e" stroke-width="20" />
      <path d="M-3000 105H3000M-3000 346H3000" stroke="#dfb561" stroke-width="4" />
      <path d="M-3000 85H3000" stroke="#47927d" stroke-width="12" stroke-dasharray="6 5" />
    </g>
    <path d="M-3000 391H3000V800H-3000Z" :fill="night ? '#6e2b47' : '#ac3f55'" />
    <path d="M-3000 391H3000V800H-3000Z" :fill="'url(#' + id + '-lace)'" opacity=".39" />
    <path d="M-3000 396H3000M-3000 518H3000M-3000 533H3000" stroke="#efb360" stroke-width="5" />
    <path d="M-3000 525H3000" stroke="#ffe6a8" stroke-width="5" stroke-dasharray="5 7" />
    <ellipse cx="331" cy="451" rx="173" ry="24" fill="#421a30" opacity=".4" />
    <g v-for="side in [-1, 1]" :key="side" :transform="'translate(330 0) scale(' + side + ' 1)'">
      <path
        d="M0 396Q108 403 113 354L134 350L107 444Q127 443 123 459H83Q64 421 0 419Z"
        fill="#4a231f"
        stroke="#321729"
        stroke-width="4"
      />
      <path d="M5 407Q57 401 97 448L124 357" fill="none" stroke="#b26840" stroke-width="5" />
    </g>
    <g
      v-for="x in [-837, -659, 40, 611]"
      :key="x"
      :transform="'translate(' + x + ' ' + (x === 611 || x === -837 ? 442 : 480) + ')'"
      :opacity="night ? 0.82 : 1"
    >
      <use :href="'#' + id + '-cup'" />
    </g>
    <g v-for="x in [-400, 127, 521]" :key="x" :transform="'translate(' + x + ' 485)'">
      <use :href="'#' + id + '-leaf'" transform="rotate(-35)" />
      <use :href="'#' + id + '-leaf'" transform="rotate(23)" />
      <use :href="'#' + id + '-petal'" transform="rotate(-120) scale(.48)" />
      <use :href="'#' + id + '-petal'" transform="rotate(-70) scale(.42)" />
    </g>
    <g transform="translate(330 252)">
      <circle r="197" cy="6" fill="#043933" opacity=".24" />
      <circle r="195" :fill="'url(#' + id + '-glaze)'" stroke="#b77f37" stroke-width="4" />
      <g stroke="#00684d" fill="none">
        <circle r="186" stroke-width="6" />
        <circle r="179" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round" />
        <circle r="145" stroke-width="4" />
        <circle r="131" stroke="#b38948" stroke-width="2" />
        <path d="M-174-55A183 183 0 0 1 97-155" stroke="#fffbe2" stroke-width="4" />
      </g>
      <g v-for="n in 16" :key="n" :transform="'rotate(' + n * 22.5 + ') translate(0 -162)'">
        <path d="M-32 0Q-20-19-4-1Q-20 13-32 0M32 0Q17 17 5 0Q18-16 32 0" fill="#00785f" />
        <path d="M-29-1L-6 0M29 1L4 0" stroke="#74dab0" stroke-width="2" />
        <path d="M0-14L10 0L0 14L-10 0Z" fill="#ca4569" stroke="#ffdfb3" stroke-width="1.7" />
        <circle r="3.5" fill="#ffeb96" />
      </g>
      <g stroke="#005b42" stroke-width="4" fill="none" stroke-linecap="round">
        <path d="M-25-1C-6 56 65 65 2 122M24 82Q-35 93-79 52M23 63Q103 49 94-35" />
      </g>
      <use
        v-for="stem in [
          'translate(23 82) rotate(-16)',
          'translate(8 111) rotate(191) scale(.8)',
          'translate(-38 77) rotate(-148)',
          'translate(-38 77) rotate(201) scale(.78)',
          'translate(59 51) rotate(-15) scale(.9)',
          'translate(83 25) rotate(-107) scale(.68)',
          'translate(91 12) rotate(-49) scale(.8)',
          'translate(23 -51) rotate(-64)',
          'translate(-67 -11) rotate(162) scale(.9)',
        ]"
        :key="stem"
        :href="'#' + id + '-leaf'"
        :transform="stem"
      />
      <path
        d="M93-26C52-56 78-79 89-73C104-87 132-60 93-26Z"
        :fill="'url(#' + id + '-rose)'"
        stroke="#b33b61"
        stroke-width="2"
      />
      <path d="M93-20L73-48L91-38L97-55L99-37L113-47Z" fill="#005b42" />
      <g transform="translate(-24 -23) rotate(-18)">
        <g class="bloom">
          <use
            v-for="n in 8"
            :key="n"
            :href="'#' + id + '-petal'"
            :transform="'rotate(' + 45 * n + ') scale(.93 .89)'"
          />
        </g>
        <g class="heart">
          <use
            v-for="n in 6"
            :key="n"
            :href="'#' + id + '-petal'"
            :transform="'rotate(' + (60 * n + 19) + ') scale(.84 .64)'"
          />
        </g>
        <g v-for="n in 13" :key="n" :transform="'rotate(' + (n * 360) / 13 + ')'">
          <path d="M0 0Q-3-11 0-22" stroke="#ffcf67" stroke-width="2" />
          <circle cy="-22" r="3" fill="#ffe48c" />
        </g>
        <circle r="11" fill="#ffc253" stroke="#a43d39" stroke-width="3" />
      </g>
      <path d="M-131-114Q-16-212 100-143Q14-176-131-114" fill="#fff" class="reflection" />
    </g>
  </g>
</template>

<style scoped>
.bloom {
  animation: unfurl 9s ease-in-out infinite;
}
.heart {
  animation: open-heart 9s -0.8s ease-in-out infinite;
}
.reflection {
  animation: glaze 9s ease-in-out infinite;
}
@keyframes unfurl {
  0%,
  100% {
    transform: scale(0.69) rotate(-8deg);
  }
  42%,
  65% {
    transform: scale(1);
  }
}
@keyframes open-heart {
  0%,
  100% {
    transform: scale(0.76) rotate(-9deg);
  }
  56%,
  72% {
    transform: scale(1) rotate(7deg);
  }
}
@keyframes glaze {
  0%,
  100% {
    opacity: 0.05;
    transform: rotate(-18deg);
  }
  55% {
    opacity: 0.64;
    transform: rotate(24deg);
  }
}
</style>
