<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ name: 'MutiaraScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g>
    <defs>
      <linearGradient :id="id + '-fan'" x1="0" y1="0" x2="1" y2=".23">
        <stop :stop-color="night ? '#645180' : '#9380ae'" />
        <stop offset=".28" :stop-color="night ? '#beb5e3' : '#ddccef'" />
        <stop offset=".47" :stop-color="night ? '#88d3c5' : '#fff1e2'" />
        <stop offset=".8" :stop-color="night ? '#836798' : '#c3a4d9'" />
        <stop offset="1" stop-color="#66527e" />
      </linearGradient>
      <linearGradient :id="id + '-bowl'" x2="0" y2="1">
        <stop stop-color="#bdffea" />
        <stop offset=".3" stop-color="#76bcaf" />
        <stop offset=".68" stop-color="#5e4779" />
        <stop offset="1" stop-color="#352544" />
      </linearGradient>
      <radialGradient :id="id + '-pearl'" cx=".32" cy=".24" r=".83">
        <stop stop-color="#fff" />
        <stop offset=".29" stop-color="#fff9ec" />
        <stop offset=".49" stop-color="#d8f7e6" />
        <stop offset=".64" stop-color="#91dacf" />
        <stop offset=".79" stop-color="#aa92cc" />
        <stop offset=".92" stop-color="#e6c9ff" />
        <stop offset="1" stop-color="#71577b" />
      </radialGradient>
      <g :id="id + '-rib'">
        <path
          d="M0 0Q-30-112-37-190C-47-238 19-260 35-206Q40-164 0 0Z"
          :fill="'url(#' + id + '-fan)'"
          stroke="#675083"
          stroke-width="2.6"
        />
        <path
          d="M-16-90Q-25-151-28-194Q-29-220-8-225M12-102Q29-161 27-201"
          fill="none"
          stroke="#fff5d8"
          stroke-width="2.5"
        />
        <path d="M-14-74L0-199L11-68" fill="#efecff" opacity=".42" />
      </g>
      <path :id="id + '-shine'" d="M0-20Q2-2 15 0Q2 2 0 20Q-2 2-15 0Q-2-2 0-20Z" fill="#fffdf1" />
    </defs>
    <circle cx="330" cy="252" r="203" :fill="night ? '#34264f' : '#d8efeb'" />
    <g fill="none" stroke="#80c8ba" stroke-width="1.8">
      <circle v-for="i in 3" :key="i" cx="330" cy="252" :r="183 + i * 6" />
    </g>
    <ellipse cx="338" cy="414" rx="171" ry="21" fill="#423557" opacity=".25" />
    <g transform="translate(330 337)">
      <use
        v-for="n in 9"
        :key="n"
        :href="'#' + id + '-rib'"
        :transform="'rotate(' + (n - 5) * 16 + ') scale(1 ' + (1 - (n - 5) ** 2 * 0.008) + ')'"
      />
    </g>
    <ellipse
      cx="330"
      cy="316"
      rx="175"
      ry="53"
      fill="#745387"
      stroke="#ffe4ba"
      stroke-width="5"
    />
    <ellipse cx="330" cy="314" rx="145" ry="39" :fill="night ? '#39294b' : '#503963'" />
    <g transform="translate(330 253)">
      <g class="turn">
        <circle r="82" :fill="'url(#' + id + '-pearl)'" stroke="#fffaea" stroke-width="2.4" />
        <ellipse
          cx="-26"
          cy="-40"
          rx="24"
          ry="14"
          transform="rotate(-22 -26 -40)"
          fill="white"
          opacity=".78"
        />
        <path d="M-14 70A73 73 0 0 0 72-7Q59 51-14 70" fill="#ffedd2" />
        <circle cx="-48" cy="-15" r="7" fill="#fff" />
        <use :href="'#' + id + '-shine'" x="53" y="-46" class="glint" />
      </g>
    </g>
    <path
      d="M155 316C174 359 492 377 505 316Q467 390 445 382Q418 418 391 404Q351 435 330 415Q300 431 270 404Q239 413 217 383Q184 377 155 316Z"
      :fill="'url(#' + id + '-bowl)'"
      stroke="#58406a"
      stroke-width="3"
    />
    <path
      d="M164 327C215 364 451 374 495 327M217 382L238 362M270 405L282 368M330 415V368M391 405L378 368M445 382L422 362"
      fill="none"
      stroke="#ffe6b7"
      stroke-width="3"
    />
    <!-- The strand loops over the lip of the shell. -->
    <g transform="translate(352 309) rotate(12)">
      <ellipse
        rx="218"
        ry="94"
        fill="none"
        stroke="#ba8652"
        stroke-width="2"
        pathLength="100"
        stroke-dasharray="50 50"
      />
      <circle
        v-for="i in 37"
        :key="i"
        :cx="218 * Math.cos(((i - 1) * Math.PI) / 36)"
        :cy="94 * Math.sin(((i - 1) * Math.PI) / 36)"
        r="8"
        :fill="'url(#' + id + '-pearl)'"
        stroke="#73628d"
      />
    </g>
    <g
      v-for="(spot, i) in [
        'translate(174 148)',
        'translate(481 138) scale(.7)',
        'translate(389 90) scale(.6)',
      ]"
      :key="spot"
      :transform="spot"
    >
      <use :href="'#' + id + '-shine'" class="glint" :style="{ animationDelay: -i + 's' }" />
    </g>
  </g>
</template>
<style scoped>
.turn {
  animation: lustre 7s ease-in-out infinite alternate;
}
.glint {
  animation: gleam 4s ease-in-out infinite;
}
@keyframes lustre {
  from {
    transform: rotate(-28deg);
  }
  to {
    transform: rotate(21deg);
  }
}
@keyframes gleam {
  0%,
  100% {
    opacity: 0.18;
  }
  47% {
    opacity: 1;
  }
}
</style>
