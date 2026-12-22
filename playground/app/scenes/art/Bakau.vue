<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'BakauScene' })
defineProps<{ night: boolean }>()
const id = useId()
const roots = [
  'M14-61Q-1-9-64-28T-151 170',
  'M17-54C38 24-105-29-63 172',
  'M22-57Q-28 15 60 32T129 129',
  'M2-14C67 29 84 23 66 146',
  'M9-15C-29 25 62 38-18 172',
]
const canopy = [
  [139, 127, -25, 1.35],
  [164, 162, -32, 1.16],
  [232, 112, -26, 1.14],
  [299, 108, 10, 1.2],
  [349, 78, -5, 1.05],
  [414, 88, 16, 1.1],
  [446, 119, 43, 1.2],
  [476, 63, 26, 1.27],
  [560, 86, 36, 1.43],
  [517, 149, 61, 1.32],
]
const lights = [
  [233, 364],
  [352, 401],
  [303, 420],
  [407, 389],
  [194, 332],
]
</script>
<template>
  <g>
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="300">
        <stop offset=".4" :stop-color="night ? '#092e43' : '#6bc7b5'" />
        <stop offset="1" :stop-color="night ? '#12686f' : '#f4f3c4'" />
      </linearGradient>
      <linearGradient :id="id + '-sea'" x2="0" y2="1">
        <stop :stop-color="night ? '#3f918f' : '#66bb9b'" />
        <stop offset=".48" :stop-color="night ? '#124f5b' : '#006771'" />
        <stop offset="1" stop-color="#042d42" />
      </linearGradient>
      <linearGradient :id="id + '-copper'">
        <stop stop-color="#ffc074" />
        <stop offset=".37" stop-color="#c17c4e" />
        <stop offset=".79" stop-color="#86402b" />
        <stop offset="1" stop-color="#522c27" />
      </linearGradient>
      <g :id="id + '-tuft'">
        <g
          v-for="angle in [-69, -37, -5, 26, 62, 94]"
          :key="angle"
          :transform="'rotate(' + angle + ')'"
        >
          <path
            d="M0 0C-10-19-23-55 0-55C19-55 14-26 0 0"
            fill="currentColor"
            stroke="#75b88a"
            stroke-width="1.4"
          />
          <path d="M0 0V-41L-4-23Z" fill="#cdd98d" />
        </g>
      </g>
      <g :id="id + '-trunk'" stroke-linecap="round" stroke-linejoin="round">
        <path
          d="M-19 8Q17-63-19-130L-45-174Q-16-165 6-122Q11-163 38-200L50-169Q14-137 25-92Q39-152 116-160L121-150Q33-131 31-76Q48-32 23 12Z"
          :fill="'url(#' + id + '-copper)'"
          stroke="#562d20"
          stroke-width="3"
        />
        <g fill="none" stroke="#ffcd79" stroke-width="2">
          <path d="M0-7Q35-75-12-134M4-104L15-139M21-88Q34-127 64-138" />
        </g>
        <g v-for="root in roots" :key="root" fill="none">
          <path :d="root" stroke="#522d27" stroke-width="16" />
          <path :d="root" stroke="#b46036" stroke-width="10" />
          <path :d="root" transform="translate(-2 -3)" stroke="#ffa75c" stroke-width="3" />
        </g>
        <path
          d="M-60-24Q-90-18-103 48T-168 171M-57 56Q-114 76-104 174M63 25Q83 67 161 91L172 133M10 58L65 165M-129 43Q-131 79-194 150"
          stroke="#a04d2b"
          stroke-width="6"
          fill="none"
        />
      </g>
    </defs>
    <g>
      <path d="M-3000-260H3000V300H-3000Z" :fill="'url(#' + id + '-sky)'" />
      <circle cx="265" cy="200" r="65" :fill="night ? '#ddfff6' : '#fff0ba'" />
      <circle cx="265" cy="200" r="72" stroke="#f4ffd1" opacity=".8" fill="none" />
      <path
        d="M-3000 169H-981Q-918 123-820 166Q-740 132-688 171T-234 169Q-105 153-57 183Q-9 157 51 180Q98 158 121 190Q168 143 195 198Q235 178 244 222Q280 192 316 210Q334 177 371 199L420 168L538 176Q591 124 669 160T843 142H3000V283H-3000Z"
        fill="#378579"
      />
      <path
        d="M-3000 202H-960Q-784 164-683 234T-215 216Q-93 223-36 195Q71 165 115 212Q158 198 196 226Q238 214 273 255Q287 223 326 228Q341 206 391 209Q441 158 544 172Q618 170 671 195Q781 142 858 198H3000V286H-3000Z"
        fill="#266452"
      />
      <path
        d="M-3000 241H-818Q-530 276-167 222Q-27 192 120 238L190 251L211 267H237L268 279L321 268L418 212L546 240Q609 184 683 214T950 205H3000V297H-3000Z"
        fill="#073f46"
      />
      <path
        d="M-3000 256H-850Q-623 283-315 256T121 266Q220 289 280 280Q414 245 540 265Q702 242 768 266H3000V800H-3000Z"
        :fill="'url(#' + id + '-sea)'"
      />
      <g
        v-for="[x, y, s] in [
          [-950, 218, 1.09],
          [-725, 210, 0.73],
          [-145, 232, 0.94],
          [29, 203, 0.93],
          [674, 174, 0.64],
          [834, 217, 1],
        ]"
        :key="x"
        :transform="'translate(' + x + ' ' + y + ') scale(' + s + ')'"
      >
        <use :href="'#' + id + '-trunk'" />
        <use
          v-for="([a, b], i) in [
            [-100, -130],
            [-51, -155],
            [-28, -115],
            [22, -153],
            [92, -130],
            [151, -121],
          ]"
          :key="i"
          :href="'#' + id + '-tuft'"
          :transform="
            'translate(' + a + ' ' + b + ') rotate(' + (i % 2 ? 25 : -23) + ') scale(1.45)'
          "
          :color="i % 2 ? '#245c36' : '#067055'"
        />
      </g>
      <g class="current" stroke="#a0e5bb" fill="none" stroke-width="2" stroke-linecap="round">
        <path
          d="M186 286H235M219 291H268M261 298H347M356 286H377M162 322H247M258 317H310M329 334H387M314 349H361M183 383H270M225 404H278M312 388H485M385 424H445M240 431H293"
        />
        <path
          d="M243 306H314M226 337H260M274 362H325M197 373H256M313 422H343M245 413H309M363 400H411"
          stroke-width="4"
          stroke="#f0ffc4"
        />
      </g>
      <use :href="'#' + id + '-trunk'" transform="translate(154 212) scale(-.63 .63)" />
      <use :href="'#' + id + '-trunk'" transform="translate(441 219) scale(1.1 1.02)" />
      <g class="tide">
        <path
          d="M-3000 338H-875Q-649 376-367 325T134 306Q169 322 212 304L227 320L286 343L258 362L338 374Q422 358 513 349Q629 338 822 369H3000V800H-3000Z"
          :fill="night ? '#0b3c4b' : '#04626b'"
        />
        <path
          d="M146 314H222M194 320H235M211 342H262M306 374H387M418 369H507M355 381H410M250 368H275M284 378H301"
          stroke="#89dfbc"
          stroke-width="3"
        />
        <path
          d="M179 334Q213 326 246 334M337 364Q361 353 382 364M400 379Q433 366 457 379M247 354H300M264 362H285M308 381H349M331 387H362M348 391H367M410 373H437"
          stroke="#fed798"
          fill="none"
          stroke-width="2"
        />
        <path
          d="M254 393Q315 386 356 390M229 412H294M322 425H407M280 437H337M382 405H454"
          stroke="#62b891"
          stroke-width="2"
          fill="none"
        />
        <path
          d="M-3000 445H-1032Q-770 478-532 432T2 407Q158 409 284 466T687 429H3000V800H-3000Z"
          :fill="night ? '#082e3b' : '#004956'"
        />
        <g
          v-for="n in 9"
          :key="n"
          :transform="'translate(' + (n * 259 - 1271) + ' ' + (367 + (n % 3) * 24) + ')'"
          fill="none"
          stroke-linecap="round"
        >
          <path
            d="M-78 53H-24M-43 65H24M55 56H83M43 71H67M13 109H63M44 116H130M105 132H165M14 16H113M66 20H92M135 9H148"
            stroke="#65baab"
            stroke-width="3"
          />
          <path
            d="M-45 73H41M32 78H66M-72 145H48M-37 154H-6M78 91H132"
            stroke="#e7c381"
            stroke-width="2"
          />
        </g>
        <g v-for="([x, y], i) in lights" :key="x" :transform="'translate(' + x + ' ' + y + ')'">
          <path
            class="spark"
            :style="{ animationDelay: -i * 1.43 + 's' }"
            d="M0-12Q0-1 15 0Q0 1 0 12Q0 2-15 0Q0-2 0-12"
            fill="#f9ffe9"
          />
        </g>
      </g>
    </g>
    <g
      v-for="[x, y, s] in [
        [-903, 325, 1.28],
        [-64, 288, 1.17],
        [676, 286, 1.24],
      ]"
      :key="x"
      :transform="'translate(' + x + ' ' + y + ') scale(' + s + ')'"
    >
      <path
        d="M-170 169L-125 155L-41 162L-5 143L73 142L125 126L157 158L-9 178Z"
        fill="#052e33"
        opacity=".82"
      />
      <use :href="'#' + id + '-trunk'" />
      <use
        v-for="([a, b], i) in [
          [-122, -138],
          [-78, -153],
          [-32, -136],
          [9, -151],
          [49, -166],
          [94, -123],
          [142, -153],
        ]"
        :key="i"
        :href="'#' + id + '-tuft'"
        :transform="
          'translate(' + a + ' ' + b + ') rotate(' + (i % 2 ? 30 : -32) + ') scale(1.54)'
        "
        :color="i % 2 ? '#064e37' : '#22724c'"
      />
      <path
        d="M-201 149H-156M-192 154H-116M-121 171H-68M-93 176H-32M-43 174H12M44 148H100M113 138H163"
        stroke="#ffc886"
        stroke-width="2"
      />
    </g>
    <g
      v-for="([x, y, angle, size], i) in canopy"
      :key="x"
      :transform="'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + size + ')'"
    >
      <use :href="'#' + id + '-tuft'" :color="i % 2 ? '#006756' : '#164a38'" />
    </g>
  </g>
</template>
<style scoped>
.tide {
  animation: tide 10s ease-in-out infinite;
}
.current {
  animation: flow 8s ease-in-out infinite alternate;
}
.spark {
  animation: glint 5s ease-in-out infinite;
}
@keyframes tide {
  50% {
    transform: translateY(12px);
  }
}
@keyframes flow {
  to {
    transform: translateX(19px);
  }
}
@keyframes glint {
  0%,
  55%,
  100% {
    transform: scale(0.18);
    opacity: 0.3;
  }
  27% {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
