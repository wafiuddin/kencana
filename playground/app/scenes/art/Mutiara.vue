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
      <linearGradient :id="id + '-sea'" gradientUnits="userSpaceOnUse" x2="0" y2="432">
        <stop :stop-color="night ? '#203649' : '#b0f0e6'" />
        <stop offset=".38" :stop-color="night ? '#2b3d63' : '#8ed5d5'" />
        <stop offset="1" :stop-color="night ? '#190e37' : '#3b7792'" />
      </linearGradient>
      <linearGradient :id="id + '-sand'" x2="0" y2="1">
        <stop :stop-color="night ? '#53547a' : '#ecd6d2'" />
        <stop offset="1" :stop-color="night ? '#251841' : '#b391b8'" />
      </linearGradient>
      <g :id="id + '-fish'">
        <path
          d="M0 0C-15-22-43-18-57-4L-76-15L-70 0L-76 15L-57 5Q-28 29 0 0"
          fill="currentColor"
        />
        <circle cx="-12" cy="-3" r="2.3" fill="#f1f6df" />
        <path
          d="M-31-12Q-37 0-30 12M-43-8Q-47 0-42 7"
          stroke="#b9f1dc"
          stroke-width="4"
          fill="none"
        />
      </g>
      <g :id="id + '-kelp'">
        <path
          d="M0 0C-46-57 6-81 0-139C72-70-29-62 0 0"
          fill="currentColor"
          stroke="#254a5d"
          stroke-width="1.5"
        />
        <path d="M-4-13C-27-74 25-79 5-120" stroke="#97d6b3" stroke-width="2" fill="none" />
      </g>
      <g :id="id + '-coral'" stroke-linecap="round">
        <path
          d="M0 0Q-2-40-25-67L-22-110M-5-24Q34-37 32-87M-24-78Q-54-85-46-118M25-56Q11-64 12-82M-24-100Q-6-115-12-133M-15-54Q-50-51-59-74"
          fill="none"
          stroke="#de7481"
          stroke-width="13"
        />
        <path
          d="M-4-5Q-6-40-28-66L-25-106M-2-27Q29-37 29-85M-32-84Q-52-88-49-113M-27-57Q-49-55-58-75"
          fill="none"
          stroke="#ffb5a2"
          stroke-width="3"
        />
      </g>
    </defs>
    <path d="M-3000-260H3000V432H-3000Z" :fill="'url(#' + id + '-sea)'" />
    <g :opacity="night ? 0.065 : 0.22" fill="#fffde3">
      <path
        v-for="x in [-940, -732, -355, 104, 353, 669, 994]"
        :key="x"
        :transform="'translate(' + x + ' 0)'"
        d="M0-50H32L-190 401H-300ZM-39-50H-29L-341 389H-384Z"
      />
    </g>
    <g
      v-for="x in [-863, 76, 570]"
      :key="x"
      :transform="
        'translate(' +
        x +
        ' ' +
        (x === 570 ? 140 : 89) +
        ') scale(' +
        (x === 570 ? -1 : 1) +
        ' 1)'
      "
      color="#345473"
      :opacity="night ? 0.4 : 0.65"
    >
      <g class="shoal">
        <use :href="'#' + id + '-fish'" transform="translate(57 25) rotate(-8) scale(.8)" />
        <use :href="'#' + id + '-fish'" transform="translate(3 62) rotate(-6) scale(.64)" />
        <use :href="'#' + id + '-fish'" transform="translate(-40 17) scale(1.2)" />
        <use :href="'#' + id + '-fish'" transform="translate(-107 57) scale(.6)" />
        <use :href="'#' + id + '-fish'" transform="translate(-141 26) scale(.42)" />
      </g>
    </g>
    <path
      d="M-3000 312H-1000Q-900 262-741 315T-300 323Q-90 269 97 322T427 348Q688 242 809 321H3000V445H-3000Z"
      :fill="night ? '#282847' : '#697e9c'"
    />
    <g
      v-for="x in [-911, -542, -135, 85, 634, 818]"
      :key="x"
      :transform="'translate(' + x + ' 410) scale(1.48)'"
      :opacity="night ? 0.53 : 0.9"
    >
      <use
        v-for="n in 6"
        :key="n"
        :href="'#' + id + '-kelp'"
        :color="n % 2 ? '#367579' : '#304870'"
        :transform="'rotate(' + (n * 23 - 79) + ') scale(' + (n % 3 === 0 ? 1.14 : 0.85) + ')'"
      />
    </g>
    <path
      d="M-3000 390H-1040Q-890 320-730 378T-339 394Q-145 319 94 381T540 383Q644 334 758 365H3000V800H-3000Z"
      :fill="'url(#' + id + '-sand)'"
    />
    <g
      v-for="x in [-910, -621, -322, -12, 274, 551, 811]"
      :key="x"
      :transform="'translate(' + x + ' 458)'"
    >
      <path
        d="M0 0Q49-16 135 3T292-1M51 25Q93 18 127 26T214 28M117 67Q181 55 243 66M-47 46Q0 37 48 46"
        stroke="#fff3dc"
        stroke-width="3"
        opacity=".67"
        fill="none"
      />
      <path
        d="M42-28H73M117 14H128M218 56H279M-6 61H53M178-6H198"
        stroke="#725988"
        opacity=".5"
        stroke-width="5"
        stroke-linecap="round"
      />
    </g>
    <g
      v-for="x in [-804, -328, 42, 627]"
      :key="x"
      :transform="
        'translate(' +
        x +
        ' ' +
        (x === 627 ? 493 : 454) +
        ') scale(' +
        (x === -328 ? -0.75 : 1) +
        ' 1)'
      "
      :opacity="night ? 0.72 : 1"
    >
      <use :href="'#' + id + '-coral'" transform="translate(25 0) scale(1.22)" />
      <use :href="'#' + id + '-coral'" transform="translate(-22 0) scale(.8)" />
      <use
        v-for="n in 5"
        :key="n"
        :href="'#' + id + '-kelp'"
        :color="n % 2 ? '#215577' : '#127579'"
        :transform="'rotate(' + (n * 33 - 93) + ') scale(.62)'"
      />
      <ellipse rx="54" ry="12" fill="#71567e" />
      <circle
        v-for="n in 5"
        :key="n"
        :cx="n * 19 - 68"
        :cy="n % 2 ? -3 : -8"
        :r="n % 2 ? 10 : 14"
        :fill="'url(#' + id + '-pearl)'"
      />
      <g class="bubbles" stroke="#fffef6" stroke-width="1.6" fill="none" opacity=".74">
        <circle cx="20" cy="-134" r="10" /><circle cx="41" cy="-158" r="6" /><circle
          cx="30"
          cy="-177"
          r="4"
        />
      </g>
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
.shoal {
  animation: drift 9s ease-in-out infinite alternate;
}
.bubbles {
  animation: rise 5s ease-in-out infinite;
}
@keyframes drift {
  from {
    transform: translate(-28px, 9px);
  }
  to {
    transform: translate(26px, -5px);
  }
}
@keyframes rise {
  0%,
  100% {
    opacity: 0;
  }
  35%,
  69% {
    opacity: 0.88;
  }
  100% {
    transform: translate(9px, -68px);
  }
}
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
