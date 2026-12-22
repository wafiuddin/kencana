<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'BayuScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="470">
        <stop offset=".31" :stop-color="night ? '#071e42' : '#086fa2'" />
        <stop offset="1" :stop-color="night ? '#137a96' : '#74d9e6'" />
      </linearGradient>
      <g :id="id + '-cloud'">
        <path
          d="M-224 16Q-135 15-110-12Q-78-48-48-33C-21-107 69-63 50-17C39 12 1 9 0-11C-3-28 18-28 16-16Q35-17 29-34C13-73-31-52-31-14Q-65-28-83 2Q51 19 90-16Q144-22 189 14L-201 36Z"
          fill="#fffcf1"
        />
        <path
          d="M-183 16Q-95 14-81-4Q-62-22-43-21M-87 12Q58 28 106-9Q139-29 160-10"
          stroke="#9dcfe5"
          stroke-width="4"
        />
      </g>
      <path
        :id="id + '-gull'"
        d="M0 0Q-12-21-51-15Q-17-10 0 9Q19-18 48-24Q22-27 0 0"
        fill="#082e49"
      />
    </defs>
    <g>
      <path d="M-3000-260H3000V470H-3000Z" :fill="'url(#' + id + '-sky)'" />
      <g transform="translate(281 190)" :fill="night ? '#e4fafb' : '#f9c432'">
        <g class="rays">
          <path
            v-for="i in 32"
            :key="i"
            :transform="'rotate(' + i * 11.25 + ')'"
            :d="'M0-87L-4-98L0-' + (i % 2 ? 107 : 129) + 'L4-98Z'"
            opacity=".8"
          />
        </g>
        <circle r="79" />
        <circle r="69" :fill="night ? '#cad8f1' : '#ffdf58'" stroke="#fff7b6" stroke-width="2" />
        <circle v-if="night" cx="-31" cy="-31" r="17" fill="#879ec7" opacity=".35" />
        <circle r="85" stroke="#fff6c5" fill="none" />
      </g>
      <g :opacity="night ? 0.34 : 0.74">
        <use :href="'#' + id + '-cloud'" transform="translate(-877 197) scale(1.67)" />
        <use :href="'#' + id + '-cloud'" transform="translate(-243 293) scale(1.7)" />
        <use :href="'#' + id + '-cloud'" transform="translate(31 142) scale(.58)" />
        <use :href="'#' + id + '-cloud'" transform="translate(764 248) scale(1.2)" />
      </g>
      <g transform="translate(448 139) scale(.81)">
        <use :href="'#' + id + '-cloud'" class="east" />
      </g>
      <g transform="translate(168 274)">
        <use :href="'#' + id + '-cloud'" class="west" />
      </g>
      <g transform="translate(488 296) scale(.77)">
        <use :href="'#' + id + '-cloud'" class="east" />
      </g>
      <g stroke="#f5fffd" class="gust">
        <path
          d="M88 234C199 242 284 176 366 188C428 195 419 247 390 239C377 236 378 216 392 222M263 271C349 270 452 183 501 215C521 229 503 255 489 237"
          stroke-width="7"
        />
        <path
          d="M149 215C257 205 270 169 365 173M298 278Q368 268 451 235M203 314Q327 304 363 284"
          stroke-width="2.7"
        />
      </g>
      <path d="M-3000 339H3000V800H-3000Z" fill="#075f87" />
      <path
        d="M-3000 350H-1172Q-1028 282-943 346T-715 332T-400 367T-125 336T95 356Q193 315 285 352Q369 393 447 345Q494 319 552 334Q647 356 688 327T830 342T1067 337H3000V800H-3000Z"
        fill="#20a8bc"
      />
      <path
        d="M-3000 375H-1130Q-951 310-859 374T-612 355T-312 373T-94 358T113 349Q194 334 280 369C372 409 413 366 432 348Q472 329 521 352Q462 350 441 376Q422 403 367 423Q300 558 110 495T-223 495T-664 496T-1120 466H-3000Z"
        fill="#073957"
      />
      <path
        d="M-3000 465H-1204Q-918 525-779 420T-473 448T-105 441T229 461C293 400 408 482 454 379Q479 345 564 367Q663 396 755 355T1034 375H3000V800H-3000Z"
        fill="#127797"
      />
      <path
        d="M111 344Q205 318 255 348T340 379M181 367Q276 369 313 412T451 416M410 406Q422 396 441 368T519 351M196 399Q239 388 274 422M269 438L327 453"
        stroke="#88d4e4"
        stroke-width="3"
      />
      <path
        d="M172 361Q206 350 274 383M371 440Q407 438 417 421M420 354Q431 340 436 339"
        stroke="#f5cb66"
        stroke-width="3"
      />
      <g
        v-for="x in [-1210, -610, -10, 590, 1190]"
        :key="x"
        :transform="'translate(' + x + ' 0)'"
      >
        <path
          d="M-2 457Q100 368 240 468C367 555 427 397 506 416Q444 446 470 471Q519 530 600 456V800H-2Z"
          fill="#06466c"
        />
        <path d="M-2 485Q107 390 221 478T451 463Q482 544 600 484V800H-2Z" fill="#17aac0" />
        <path
          d="M-2 530Q134 436 238 525Q283 553 319 561Q474 599 600 529V800H-2Z"
          fill="#083952"
        />
        <path
          d="M0 464Q96 380 234 476T464 440M483 485Q532 520 600 464M18 525Q100 473 195 502M241 512Q352 580 423 516"
          stroke="#90dfde"
          stroke-width="3"
        />
        <path
          d="M27 410Q121 369 181 405M267 464Q324 515 431 429M488 470Q507 491 533 484M60 485Q156 441 246 515"
          stroke="#ffce70"
          stroke-width="3"
        />
      </g>
      <g class="birds">
        <use :href="'#' + id + '-gull'" transform="translate(618 195) rotate(12) scale(.42)" />
        <use :href="'#' + id + '-gull'" transform="translate(-800 239) rotate(15) scale(.8)" />
        <use :href="'#' + id + '-gull'" transform="translate(-852 192) rotate(5) scale(.53)" />
        <use :href="'#' + id + '-gull'" transform="translate(323 246) rotate(-11) scale(.75)" />
        <use :href="'#' + id + '-gull'" transform="translate(377 284) rotate(12) scale(.48)" />
        <use :href="'#' + id + '-gull'" transform="translate(448 243) rotate(-4) scale(.33)" />
      </g>
    </g>
  </g>
</template>
<style scoped>
.rays {
  animation: turn 54s linear infinite;
}
.east {
  animation: breeze 6.3s ease-in-out infinite alternate;
}
.west {
  animation: breeze 8s ease-in-out -4s infinite alternate;
}
.gust {
  animation: move 6s ease-in-out infinite;
}
.birds {
  animation: soar 5s ease-in-out infinite alternate;
}
@keyframes turn {
  to {
    transform: rotate(360deg);
  }
}
@keyframes breeze {
  from {
    transform: translate(-35px, 3px);
  }
  to {
    transform: translate(31px, -5px);
  }
}
@keyframes move {
  0%,
  100% {
    opacity: 0.2;
    transform: translateX(-16px);
  }
  60% {
    opacity: 1;
    transform: translateX(21px);
  }
}
@keyframes soar {
  from {
    transform: translate(-12px, 11px);
  }
  to {
    transform: translate(13px, -7px);
  }
}
</style>
