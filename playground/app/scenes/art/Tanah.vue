<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ name: 'TanahScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g>
    <defs>
      <linearGradient :id="id + '-wall'" x2="0" y2="1">
        <stop :stop-color="night ? '#372033' : '#dfab7b'" />
        <stop offset="1" :stop-color="night ? '#a4552c' : '#ffe9c9'" />
      </linearGradient>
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
      <clipPath :id="id + '-ground'"><circle cx="330" cy="252" r="204" /></clipPath>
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
    <g :clip-path="'url(#' + id + '-ground)'">
      <path :fill="'url(#' + id + '-wall)'" d="M121 45H540V460H121Z" />
      <path d="M135 350H535V460H124Z" :fill="night ? '#653627' : '#ac6640'" />
      <path
        v-for="n in 6"
        :key="n"
        d="M145 0H510"
        :transform="'translate(0 ' + (350 + n * 16) + ')'"
        stroke="#5c3627"
        opacity=".54"
      />
      <path d="M215 350H445L521 465H137Z" fill="#dfb885" />
      <g
        v-for="side in [1, -1]"
        :key="side"
        :transform="'translate(330 350) scale(' + side + ' 1)'"
      >
        <path d="M53 0L122 115H148L79 0Z" fill="#91381b" />
        <path d="M37 0L106 115M92 0L161 115" stroke="#994826" stroke-width="4" />
        <path d="M66 0L135 115" stroke="#ffdfa5" stroke-width="9" stroke-dasharray="8 5" />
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
