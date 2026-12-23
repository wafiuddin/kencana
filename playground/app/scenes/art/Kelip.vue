<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'KelipScene' })
defineProps<{ night: boolean }>()
const id = useId()

const lights = [
  [55, 251, 0.7],
  [104, 174, 0.36],
  [133, 208, 1],
  [169, 190, 0.48],
  [191, 89, 0.9],
  [241, 109, 0.4],
  [240, 304, 0.74],
  [272, 334, 1.18],
  [309, 315, 0.43],
  [366, 377, 0.66],
  [410, 285, 0.42],
  [459, 227, 0.94],
  [451, 155, 0.5],
  [536, 294, 1.26],
  [570, 223, 0.6],
  [613, 268, 0.75],
  [593, 407, 1.1],
  [207, 444, 0.88],
  [322, 473, 0.55],
]

const fireflies = [
  [160, 324, -44, 0.85],
  [398, 123, -26, 0.56],
  [463, 365, 31, 0.95],
  [321, 246, 52, 1.55],
]
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <radialGradient :id="id + '-mist'" gradientUnits="userSpaceOnUse" cx="267" cy="186" r="348">
        <stop :stop-color="night ? '#67a7a5' : '#e1f8b0'" />
        <stop offset=".55" :stop-color="night ? '#164362' : '#2b9386'" />
        <stop offset="1" :stop-color="night ? '#071632' : '#104454'" />
      </radialGradient>
      <linearGradient
        :id="id + '-stream'"
        gradientUnits="userSpaceOnUse"
        x2="0"
        y1="325"
        y2="510"
      >
        <stop :stop-color="night ? '#298889' : '#7ec89b'" />
        <stop offset="1" stop-color="#082938" />
      </linearGradient>
      <radialGradient :id="id + '-glow'">
        <stop stop-color="#ffff86" />
        <stop offset=".22" stop-color="#efff35" stop-opacity=".6" />
        <stop offset=".52" stop-color="#c4fe36" stop-opacity=".24" />
        <stop offset="1" stop-color="#bef331" stop-opacity="0" />
      </radialGradient>
      <g :id="id + '-light'">
        <circle r="32" :fill="'url(#' + id + '-glow)'" />
        <circle r="5" fill="#ebff4c" />
        <circle r="3" fill="#ffffde" />
      </g>
      <g :id="id + '-beetle'" stroke="#082738" stroke-width="1.6">
        <path
          d="M-2-35Q-4-43-9-43M2-35Q4-43 9-43M-8-17L-15-15L-17-8M8-17L15-15L17-8"
          fill="none"
        />
        <ellipse cy="-14" rx="9" ry="19" fill="#0c3742" />
        <path d="M-9-12Q0-8 9-12C9 10-9 10-9-12" fill="#ffff96" stroke="#edff46" />
        <path d="M-8-6Q0-2 8-6" fill="none" stroke="#f6c646" />
        <circle cy="-32" r="5" fill="#082738" />
        <path d="M-7-23Q-8-33 0-33T7-23Z" fill="#ffb551" />
        <g v-for="sign in [1, -1]" :key="sign" :transform="`scale(${sign} 1)`">
          <path
            d="M3-24C20-41 56-35 36-24Q23-17 3-24"
            fill="#b0f5d3"
            fill-opacity=".81"
            stroke="#f7ffb2"
          />
          <path d="M5-24L34-30M22-27L29-24" fill="none" stroke="#4b968c" stroke-width="1" />
          <path d="M0-24Q9-29 24-5Q7-4 0-24" fill="#125062" />
          <path d="M5-22L18-9" stroke="#73c1a0" />
        </g>
      </g>
      <g :id="id + '-bough'">
        <path
          d="M-28-530Q15-330-7-212Q-25-281-106-335Q-31-263-17-173Q-6-31-56 10L-6-6L13 13L11-7L64 2Q15-27 12-130Q18-274 134-392Q48-326 19-232L26-530Z"
        />
        <path
          d="M-171-342Q-200-427-109-434Q-48-494 61-448Q145-450 153-394Q217-338 111-338Q83-305 30-336Q-32-290-98-320Q-138-299-171-342"
        />
      </g>
      <g :id="id + '-vine'">
        <path
          d="M0 0Q57 44 162-9M60 16Q49 50 81 92M104 13Q96 49 126 68"
          stroke="currentColor"
          stroke-width="3"
          fill="none"
        />
        <path
          d="M81 92Q44 99 40 76Q60 68 81 92Q69 70 94 54Q103 72 81 92M65 63Q35 66 22 43Q55 36 65 63Q60 38 82 30Q93 49 65 63M126 68Q104 73 84 57Q107 49 126 68Q124 43 144 43Q150 58 126 68M105 40Q94 17 75 24Q80 45 105 40Q108 23 126 17Q134 34 105 40"
          fill="currentColor"
        />
      </g>
      <g :id="id + '-frond'">
        <path
          d="M0 0C17-91-58-156-10-183C22-201 36-161 14-157C-2-154-2-173 10-170"
          stroke="currentColor"
          stroke-width="5"
          fill="none"
        />
        <g
          v-for="i in 6"
          :key="i"
          :transform="`translate(${3 - i * 4} ${-i * 23}) scale(${1.2 - i * 0.13})`"
        >
          <path
            d="M0 0C6-40 28-29 47-60Q48-13 0 0Q-50 6-65-36C-38-19-25-39 0 0"
            fill="currentColor"
          />
          <path
            d="M-48-23Q-15-14 0 0Q25-18 38-40"
            stroke="#a4d782"
            stroke-width="1.8"
            fill="none"
            opacity=".53"
          />
        </g>
      </g>
      <g :id="id + '-leaf'">
        <path d="M0 0C-94-82 7-123-1-187C13-134 97-59 0 0" fill="currentColor" />
        <path d="M0 0C32-92-5-123-1-187C13-134 97-59 0 0" fill="#022033" opacity=".45" />
        <path
          d="M0 0Q19-51 1-139M-30-81L5-44L34-94M-18-105L5-78L22-113M-20-46L4-23L31-61"
          fill="none"
          stroke="#83c891"
          stroke-width="2"
          opacity=".6"
        />
      </g>
    </defs>

    <path d="M-3000-500H3000V800H-3000Z" :fill="'url(#' + id + '-mist)'" />
    <g :fill="night ? '#092644' : '#11706d'" opacity=".54">
      <use
        v-for="i in 10"
        :key="i"
        :href="'#' + id + '-bough'"
        :transform="`translate(${i * 88 - 125} 315) scale(.52 ${0.58 + (i % 4) * 0.085})`"
      />
    </g>
    <path
      d="M279-142L14 387H92L330-142ZM350-142L133 387H161L372-142Z"
      fill="#deffd2"
      opacity=".13"
    />
    <path
      d="M-3000 230H79Q113 203 155 245Q199 225 227 264Q258 254 284 290Q311 253 339 268Q361 207 411 232Q438 176 495 191L692 214H3000V800H-3000Z"
      :fill="night ? '#0b2d41' : '#12605c'"
    />
    <path
      d="M239 325H367L308 341L414 359L328 391L582 459L303 635L69 484L332 411L209 375L321 358Z"
      :fill="'url(#' + id + '-stream)'"
    />
    <path
      d="M253 328H320M297 345H318M318 354H374M231 376H269M268 384H316M305 395H332M275 433H345M335 448H409M239 460H291M325 484H387"
      fill="none"
      stroke="#c8fba3"
      opacity=".62"
      stroke-width="2"
    />
    <g :fill="night ? '#071b33' : '#0b404a'">
      <use :href="'#' + id + '-bough'" transform="translate(130 337) scale(.9 1.1)" />
      <use :href="'#' + id + '-bough'" transform="translate(481 326) scale(-.98 1.16)" />
      <path
        d="M-3000 266H5Q29 212 110 288Q177 258 215 331Q250 332 278 364L187 375L282 401L-87 553H-3000ZM3000 193H623Q536 172 514 265Q434 254 392 320L351 339L445 355L367 386L702 524H3000Z"
      />
    </g>
    <g fill="#061e2a">
      <use :href="'#' + id + '-bough'" transform="translate(18 423) scale(2.45 1.41)" />
      <use :href="'#' + id + '-bough'" transform="translate(632 414) scale(-2.6 1.31)" />
      <use :href="'#' + id + '-vine'" transform="translate(68 4) scale(.88)" color="#062e37" />
      <use
        :href="'#' + id + '-vine'"
        transform="translate(552 -6) scale(-1.02 1.14)"
        color="#062e37"
      />
      <use
        :href="'#' + id + '-vine'"
        transform="translate(660 3) scale(-1.04 1.21)"
        color="#061e2a"
      />
    </g>
    <g color="#097064">
      <use :href="'#' + id + '-frond'" transform="translate(90 459) rotate(-8) scale(.98)" />
      <use :href="'#' + id + '-frond'" transform="translate(142 510) rotate(33) scale(.91)" />
      <use
        :href="'#' + id + '-frond'"
        transform="translate(518 488) scale(-1 1) rotate(-20) scale(1.17)"
      />
      <use :href="'#' + id + '-frond'" transform="translate(481 503) scale(-.8 .8) rotate(34)" />
    </g>
    <path
      d="M-3000 423H-980Q-325 469-94 388Q1 372 63 407L44 373L90 414L76 391L119 419L112 398L145 426Q204 447 274 525Q360 549 440 462L447 439L454 450L486 420L478 442L507 430L508 411L520 421Q608 358 717 357H3000V800H-3000Z"
      fill="#051a28"
    />
    <g v-for="i in 13" :key="i" :transform="`translate(${i * 181 - 1324} ${567 - (i % 3) * 24})`">
      <use
        :href="'#' + id + '-leaf'"
        :transform="`rotate(-53) scale(${0.59 + (i % 4) * 0.12})`"
        color="#13575a"
      />
      <use
        :href="'#' + id + '-leaf'"
        :transform="`rotate(${-23 + (i % 2) * 33}) scale(${0.59 + (i % 3) * 0.12})`"
        color="#0c4348"
      />
      <use :href="'#' + id + '-leaf'" transform="rotate(58) scale(.8)" color="#082e3c" />
    </g>

    <g
      v-for="([x, y, size], i) in lights"
      :key="x"
      :transform="`translate(${x} ${y}) scale(${size})`"
    >
      <g class="drift" :style="{ animationDelay: -i * 2.7 + 's' }">
        <use
          class="pulse"
          :style="{ animationDelay: -i * 0.71 + 's' }"
          :href="'#' + id + '-light'"
        />
      </g>
    </g>
    <g
      v-for="([x, y, turn, size], i) in fireflies"
      :key="x"
      :transform="`translate(${x} ${y}) rotate(${turn}) scale(${size})`"
    >
      <g class="drift" :style="{ animationDelay: -i * 3.3 + 's' }">
        <circle
          class="pulse"
          :style="{ animationDelay: -i * 1.6 - 1.4 + 's' }"
          r="65"
          :fill="'url(#' + id + '-glow)'"
        />
        <use :href="'#' + id + '-beetle'" />
      </g>
    </g>
  </g>
</template>

<style scoped>
.drift {
  animation: drift 13s ease-in-out infinite;
}
.pulse {
  animation: pulse 4.3s ease-in-out infinite;
}
@keyframes drift {
  30% {
    transform: translate(-12px, -14px) rotate(-6deg);
  }
  60% {
    transform: translate(9px, -21px) rotate(8deg);
  }
  85% {
    transform: translate(14px, 3px) rotate(4deg);
  }
}
@keyframes pulse {
  0%,
  100% {
    opacity: 0.36;
    transform: scale(0.72);
  }
  44% {
    opacity: 1;
    transform: scale(1.14);
  }
}
</style>
