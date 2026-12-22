<script setup lang="ts">
import { useId } from 'vue'
import WorkshopTable from '../backdrops/WorkshopTable.vue'
defineOptions({ name: 'TanahScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g>
    <defs>
      <radialGradient :id="id + '-pot'" cx=".3" cy=".17" r=".83">
        <stop :stop-color="night ? '#ffc27e' : '#f39758'" />
        <stop offset=".46" stop-color="#ca5c2e" />
        <stop offset=".82" stop-color="#843019" />
        <stop offset=".96" stop-color="#4f1d15" />
        <stop offset="1" stop-color="#9c4c24" />
      </radialGradient>
      <linearGradient :id="id + '-rim'">
        <stop stop-color="#8a3d1a" />
        <stop offset=".26" stop-color="#ffa961" />
        <stop offset=".63" stop-color="#c95528" />
        <stop offset=".94" stop-color="#8e3219" />
        <stop offset="1" stop-color="#ef9252" />
      </linearGradient>
      <g :id="id + '-handle'">
        <path
          d="M0 0C-42-65-139-6-58 42L-17 61L-6 30C-51 25-82 6-57-5Q-25-9-19 5Z"
          :fill="'url(#' + id + '-rim)'"
          stroke="#712610"
          stroke-width="4"
        />
        <path d="M-80 9Q-75-34-32-18" fill="none" stroke="#ffce82" stroke-width="3" />
      </g>
      <path
        :id="id + '-vapor'"
        d="M0 0C-44-38 32-56 2-92C-22-116 1-127 3-145C20-121-8-117 17-94C53-52-21-29 0 0"
      />
    </defs>
    <WorkshopTable
      :night="night"
      timber="#a9623d"
      shade="#662911"
      :wall="night ? '#70342a' : '#edc490'"
      glaze="#e89d5d"
      runner="#edc393"
    >
      <!-- Bunches of bird's eye chillies hung to dry. -->
      <g
        v-for="x in [106, 535]"
        :key="x"
        :transform="'translate(' + x + ' ' + (x === 106 ? 27 : 87) + ')'"
        :opacity="night ? 0.55 : 0.9"
      >
        <path d="M0-260V87M-6 4L7-1M-6 8L6 4" stroke="#805022" stroke-width="3" fill="none" />
        <g
          v-for="n in 7"
          :key="n"
          :transform="
            'translate(0 ' + n * 11 + ') rotate(' + (n % 2 ? 67 - n * 7 : n * 7 - 70) + ')'
          "
        >
          <path
            d="M0 9C23 10 7 46 14 59C3 55-19 16 0 9"
            :fill="n % 3 ? '#b33618' : '#eb6b24'"
            stroke="#813618"
            stroke-width="1.5"
          />
          <path d="M-5 20Q-3 33 6 45" stroke="#ffd28b" stroke-width="2" fill="none" />
          <path d="M0-4L4 7L10 15Q1 10-8 15L-1 5Z" fill="#424f1c" />
        </g>
      </g>
    </WorkshopTable>
    <g :opacity="night ? 0.82 : 1">
      <!-- Fresh leaves and shallots on the table. -->
      <g
        v-for="x in [-874, 56, 568]"
        :key="x"
        :transform="'translate(' + x + ' ' + (x === 568 ? 412 : 482) + ')'"
      >
        <ellipse cx="16" rx="89" ry="14" fill="#452211" opacity=".38" />
        <g v-for="angle in [-60, -28, 6, 46]" :key="angle" :transform="'rotate(' + angle + ')'">
          <path
            d="M0 0Q-47-71 8-124Q46-50 0 0"
            :fill="angle > 0 ? '#466632' : '#6e8235'"
            stroke="#2d431a"
            stroke-width="2"
          />
          <path
            d="M0 0L6-113M2-39L-12-68M3-56L16-77"
            fill="none"
            stroke="#ffe593"
            stroke-width="1.5"
          />
        </g>
        <g
          v-for="n in [1, 2, 3]"
          :key="n"
          :transform="
            'translate(' +
            (n * 34 - 42) +
            ' ' +
            (n === 2 ? -8 : 6) +
            ') rotate(' +
            (n * 18 - 43) +
            ')'
          "
        >
          <path
            d="M0-69C1-33 32-43 28-14C25 7-25 8-29-15C-34-42-5-33 0-69"
            fill="#9e3544"
            stroke="#5b2021"
            stroke-width="3"
          />
          <path
            d="M0-53C0-26-26-35-15-8M-1-46Q15-23 4-9"
            stroke="#ffb47c"
            stroke-width="3"
            fill="none"
          />
        </g>
      </g>
      <g
        v-for="x in [-684, -220, 473]"
        :key="x"
        :transform="'translate(' + x + ' 490) rotate(' + (x === -220 ? -22 : 12) + ')'"
      >
        <ellipse rx="66" ry="8" fill="#4b1713" opacity=".4" />
        <path
          d="M-48-13C-36-36-4-9 69-19Q0 7-44-2Z"
          fill="#b62010"
          stroke="#6a2416"
          stroke-width="2"
        />
        <path d="M-36-15Q0-7 31-13" fill="none" stroke="#f99149" stroke-width="3" />
        <path d="M-73-27Q-53-28-47-17L-32-20L-41-12L-38-2L-50-7Q-58-23-73-27" fill="#54662a" />
      </g>
    </g>
    <ellipse cx="342" cy="386" rx="160" ry="29" opacity=".3" fill="#451d12" />
    <path
      d="M238 355V385C240 409 420 409 422 385V355Z"
      :fill="'url(#' + id + '-rim)'"
      stroke="#733017"
      stroke-width="3"
    />
    <use :href="'#' + id + '-handle'" transform="translate(222 241)" />
    <use :href="'#' + id + '-handle'" transform="translate(438 241) scale(-1 1)" />
    <path
      d="M221 200C214 248 172 232 183 307C194 415 466 415 477 307C488 232 446 248 439 200Z"
      :fill="'url(#' + id + '-pot)'"
      stroke="#632211"
      stroke-width="3"
    />
    <g fill="none" stroke="#ffc176" stroke-width="2">
      <path
        d="M203 239Q315 286 457 239M199 245Q328 292 461 245M189 321Q330 377 471 321M191 327Q330 383 469 327"
      />
      <path
        d="M198 335Q330 390 462 335"
        stroke-dasharray="1 7"
        stroke-width="4"
        stroke-linecap="round"
      />
    </g>
    <g
      v-for="n in 7"
      :key="n"
      :transform="
        'translate(' +
        (330 + (n - 4) * 41) +
        ' ' +
        (306 - 2.65 * (n - 4) ** 2) +
        ') rotate(' +
        (4 - n) * 7 +
        ')'
      "
    >
      <path d="M-21 0L0-23L21 0L0 23Z" fill="#862f18" stroke="#ffc878" stroke-width="2.5" />
      <path d="M-10 0L0-12L10 0L0 12Z" fill="#fabb68" />
      <circle r="3" fill="#873620" />
    </g>
    <path
      d="M205 190V207C205 250 455 250 455 207V190Z"
      :fill="'url(#' + id + '-rim)'"
      stroke="#652319"
      stroke-width="3"
    />
    <ellipse
      cx="330"
      cy="190"
      rx="125"
      ry="33"
      fill="#743019"
      stroke="#ed9653"
      stroke-width="6"
    />
    <ellipse
      cx="330"
      cy="193"
      rx="112"
      ry="24"
      fill="#b5461e"
      stroke="#572316"
      stroke-width="3"
    />
    <path
      d="M246 197q16-17 39-8t34-1q10-7 33-3t37 2q17-2 28 10"
      fill="none"
      stroke="#f49c3d"
      stroke-width="4"
    />
    <g
      v-for="(x, i) in [269, 327, 383]"
      :key="x"
      :transform="'translate(' + x + ' 193) scale(1 ' + (i === 1 ? 0.95 : 0.72) + ')'"
    >
      <use
        class="steam"
        :href="'#' + id + '-vapor'"
        :style="{ animationDelay: -i * 1.7 + 's' }"
        fill="#fff5d7"
      />
    </g>
  </g>
</template>
<style scoped>
.steam {
  animation: steam 5s ease-out infinite;
}
@keyframes steam {
  0% {
    opacity: 0.1;
    transform: scale(0.7, 0.42);
  }
  32% {
    opacity: 0.95;
    transform: skewX(-7deg) scale(1, 0.74);
  }
  69% {
    opacity: 0.74;
    transform: translateY(-5px) skewX(3deg) scale(0.9, 1);
  }
  100% {
    opacity: 0;
    transform: translateY(-48px) skewX(-5deg) scale(1.1, 1);
  }
}
</style>
