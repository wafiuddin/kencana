<script setup lang="ts">
import { useId } from 'vue'
import ThreadReels from '../backdrops/ThreadReels.vue'
defineOptions({ name: 'TekatScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g transform="translate(330 252)">
    <defs>
      <radialGradient :id="id + '-velvet'" cx="38%" cy="32%" r="72%">
        <stop :stop-color="night ? '#61276b' : '#9f456f'" />
        <stop offset=".56" :stop-color="night ? '#341043' : '#642183'" />
        <stop offset="1" :stop-color="night ? '#190929' : '#41104e'" />
      </radialGradient>
      <linearGradient :id="id + '-bullion'">
        <stop stop-color="#a25c21" /><stop offset=".27" stop-color="#ffde7b" />
        <stop offset=".47" stop-color="#fff2b2" /><stop offset=".68" stop-color="#e4a234" /><stop
          offset="1"
          stop-color="#b4681f"
        />
      </linearGradient>
      <pattern
        :id="id + '-silk'"
        width="3.5"
        height="3.5"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(25)"
      >
        <path d="M0 0H4" stroke="#623418" stroke-width="1.45" />
      </pattern>
      <path
        :id="id + '-leaf'"
        d="M0-13C-14-32-35-70-12-80Q-1-87 0-98Q1-87 12-80C35-70 14-32 0-13Z"
      />
      <g :id="id + '-petal'">
        <use :href="'#' + id + '-leaf'" y="4" fill="#300d31" stroke="#310b33" stroke-width="5" />
        <use
          :href="'#' + id + '-leaf'"
          :fill="'url(#' + id + '-bullion)'"
          stroke="#ffe89f"
          stroke-width="2"
        />
        <use :href="'#' + id + '-leaf'" :fill="'url(#' + id + '-silk)'" opacity=".65" />
        <path d="M0-21Q-9-50 0-79Q7-47 0-21" fill="#9b551a" />
        <path d="M0-21Q-4-53 0-79" stroke="#fff9cf" stroke-width="2" />
      </g>
      <linearGradient :id="id + '-silhouette'" x2="0" y2="1">
        <stop stop-color="var(--kc-brand)" stop-opacity="0" />
        <stop offset=".92" stop-color="var(--kc-brand)" :stop-opacity="night ? 0.14 : 0.24" />
      </linearGradient>
      <linearGradient :id="id + '-folds'" x2=".05" y2="1">
        <stop stop-color="#461452" /><stop offset=".24" stop-color="#903071" /><stop
          offset=".38"
          stop-color="#5c185b"
        /><stop offset=".65" stop-color="#2c0a46" /><stop offset="1" stop-color="#782768" />
      </linearGradient>
      <g :id="id + '-spray'">
        <path
          d="M0 0Q-35-107 8-218T-30-422M0-41Q-53-144-153-153M-4-186Q32-221 90-222"
          fill="none"
          stroke="currentColor"
          stroke-width="4"
        />
        <path
          d="M-19-96Q-15-192-126-258Q-115-155-19-96M-3-56Q119-99 103-202Q26-179-3-56M9-211Q88-227 77-319Q2-280 9-211M14-268Q-76-294-91-362Q0-367 14-268"
        />
        <g transform="translate(-29 -410)">
          <path
            v-for="i in 10"
            :key="i"
            :transform="'rotate(' + i * 36 + ')'"
            d="M0-18Q-34-63 0-107Q34-63 0-18Z"
          />
          <circle r="15" />
        </g>
      </g>
      <pattern :id="id + '-trim'" width="60" height="44" patternUnits="userSpaceOnUse">
        <path
          d="M0 22L30 2L60 22L30 42ZM18 22Q30 2 42 22Q30 42 18 22"
          fill="none"
          stroke="#ffbe66"
          stroke-width="2"
        />
        <path d="M30 17L35 22L30 27L25 22Z" fill="#fff6c6" />
      </pattern>
    </defs>
    <g transform="translate(-330 -252)">
      <path d="M-3000 0H3000V500H-3000Z" :fill="'url(#' + id + '-silhouette)'" />
      <g fill="currentColor" color="var(--kc-brand)" :opacity="night ? 0.09 : 0.12">
        <use :href="'#' + id + '-spray'" transform="translate(740 476) rotate(-4)" />
        <use :href="'#' + id + '-spray'" transform="translate(38 448) scale(-.72 .72)" />
        <use :href="'#' + id + '-spray'" transform="translate(891 465) rotate(11) scale(.75)" />
      </g>
      <path
        d="M-3000 456H-1080C-778 447-578 538-242 416S116 443 288 421S497 346 693 373T1213 425H3000V800H-3000Z"
        :fill="'url(#' + id + '-folds)'"
      />
      <path
        d="M-1243 454Q-769 574-422 484T115 465Q-80 353-362 474T-1243 454M321 469Q616 294 797 408Q622 336 321 469"
        :fill="night ? '#611350' : '#bb517e'"
        opacity=".69"
      />
      <path
        d="M-3000 497H-740C-383 532-268 405 42 480S473 433 743 434T1155 476H3000V800H-3000Z"
        :fill="night ? '#1f0a30' : '#421454'"
      />
      <path
        d="M-3000 497H-740C-383 532-268 405 42 480S473 433 743 434T1155 476H3000"
        stroke="#ffcf70"
        stroke-width="4"
        fill="none"
      />
      <path
        d="M-3000 506H-740C-383 541-268 414 42 489S473 442 743 443T1155 485H3000"
        stroke="#ffbf68"
        stroke-width="4"
        stroke-linecap="round"
        stroke-dasharray=".2 8"
        fill="none"
      />
      <path
        d="M-3000 528H3000V572H-3000Z"
        :fill="'url(#' + id + '-trim)'"
        transform="translate(0 -5) rotate(-4 211 500)"
      />
      <ellipse cx="304" cy="449" rx="201" ry="19" fill="#230a33" opacity=".5" />
      <ThreadReels transform="translate(34 456)" color="#bb4661" />
      <ThreadReels transform="translate(578 464) scale(.9)" color="#ebc259" />
      <path
        d="M657 444C737 511 371 445 503 507S985 458 1334 519M67 450Q76 482-63 462T-426 507T-1177 469"
        stroke="#e4a03e"
        stroke-width="4"
        fill="none"
      />
      <path
        d="M657 443C737 510 371 444 503 506S985 457 1334 518M67 449Q76 481-63 461T-426 506T-1177 468"
        stroke="#fff5b0"
        stroke-width="1.4"
        fill="none"
      />
    </g>
    <g transform="rotate(-10)">
      <path
        d="M-30-191V-220H-16V-204H16V-220H30V-193M-41-212H42"
        fill="#be8037"
        stroke="#895325"
        stroke-width="5"
      />
      <path d="M35-220H51V-204H35Z" fill="#f7bc5a" stroke="#895325" stroke-width="2" />
      <circle
        r="197"
        :fill="'url(#' + id + '-velvet)'"
        :stroke="'url(#' + id + '-bullion)'"
        stroke-width="14"
      />
    </g>
    <circle r="180" fill="none" stroke="#df974c" stroke-width="2" stroke-dasharray="2 5" />
    <g v-for="i in 32" :key="i" :transform="'rotate(' + i * 11.25 + ') translate(0 -166)'">
      <path d="M-14 0Q0 11 13 0Q0-9-14 0" fill="none" stroke="#faac75" stroke-width="1.7" />
      <circle r="2.8" fill="#ffdba0" />
    </g>
    <path
      d="M-26-37C45 4 22 89-21 149M9 80C-118 68-169-25-117-48Q-92-56-103-34M18 48C114 70 154-25 126-36Q99-47 103-19Q109-9 117-21"
      stroke="#f7bd51"
      stroke-width="5"
      fill="none"
    />
    <g
      v-for="leaf in [
        'translate(15 80) rotate(-57) scale(.8 .98)',
        'translate(8 109) rotate(-79) scale(.69 .93)',
        'translate(-6 136) rotate(75) scale(.63 .73)',
        'translate(10 101) rotate(70) scale(.85 1.2)',
        'translate(41 45) rotate(29) scale(.58 .7)',
        'translate(-75 58) rotate(-78) scale(.6 .69)',
      ]"
      :key="leaf"
      :transform="leaf"
    >
      <use :href="'#' + id + '-petal'" />
    </g>
    <g transform="translate(-23 -51) rotate(-11)">
      <g v-for="i in 10" :key="i" :transform="'rotate(' + i * 36 + ')'">
        <use :href="'#' + id + '-petal'" />
        <path
          class="stitch"
          :style="{ animationDelay: i * 0.38 - 4 + 's' }"
          d="M-8-34Q-32-78-5-84"
          pathLength="1"
          stroke="#fffbd5"
          fill="none"
          stroke-linecap="round"
          stroke-width="3"
        />
        <path d="M15-42Q22-63 39-68Q39-50 15-42" fill="#ffc2be" stroke="#ffd799" />
      </g>
      <circle r="29" fill="#ae4836" stroke="#ffc161" stroke-width="3" />
      <circle
        r="21"
        fill="none"
        stroke="#ffeda9"
        stroke-dasharray=".6 7.65"
        stroke-linecap="round"
        stroke-width="6"
      />
      <circle r="13" :fill="'url(#' + id + '-bullion)'" />
    </g>
    <path
      d="M104-19C206 45 146 121 225 94C281 75 272 143 232 138S219 106 245 112"
      stroke="#ca8839"
      stroke-width="3"
      fill="none"
    />
    <g transform="translate(110 -21)">
      <g class="needle">
        <path
          d="M0 0L119-126Q127-134 122-121Z"
          fill="#fffbea"
          stroke="#847489"
          stroke-width="1.4"
        />
        <path d="M115-118L106-109" stroke="#675456" stroke-width="2.5" stroke-linecap="round" />
        <path
          d="M110-113C61-225 22-48 95-67S238-192 168-139C127-108 181-30 142 15"
          fill="none"
          stroke="#d69233"
          stroke-width="3"
        />
        <path
          d="M110-113C61-225 22-48 95-67S238-192 168-139C127-108 181-30 142 15"
          fill="none"
          stroke="#fff2ab"
          stroke-width="1"
        />
      </g>
    </g>
    <path
      class="light"
      fill="#fffae0"
      d="M-45-118Q-43-103-31-102Q-43-100-45-86Q-47-100-59-102Q-47-104-45-118"
    />
  </g>
</template>
<style scoped>
.stitch {
  stroke-dasharray: 1;
  animation: embroider 5s ease-in-out infinite;
}
.needle {
  animation: sew 3.6s ease-in-out infinite;
}
.light {
  transform-origin: -45px -102px;
  animation: glint 5s ease-in-out infinite;
}
@keyframes embroider {
  0%,
  20% {
    stroke-dashoffset: 1;
  }
  52%,
  88% {
    stroke-dashoffset: 0;
  }
  100% {
    stroke-dashoffset: -1;
  }
}
@keyframes sew {
  0%,
  100% {
    transform: translate(-5px, 6px) rotate(-4deg);
  }
  45% {
    transform: translate(15px, -16px) rotate(4deg);
  }
  75% {
    transform: translate(0, 1px);
  }
}
@keyframes glint {
  0%,
  75%,
  100% {
    transform: scale(0.28);
  }
  88% {
    transform: scale(1.14);
  }
}
</style>
