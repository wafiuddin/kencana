<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ name: 'SerambiScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g stroke-linejoin="round">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="466">
        <stop offset=".55" :stop-color="night ? '#173542' : '#ffe4ab'" />
        <stop offset="1" :stop-color="night ? '#9c7050' : '#fff0ca'" />
      </linearGradient>
      <linearGradient :id="id + '-room'" x2="0" y2="1">
        <stop :stop-color="night ? '#763212' : '#391f15'" />
        <stop offset="1" :stop-color="night ? '#ffc352' : '#9a5829'" />
      </linearGradient>
      <linearGradient :id="id + '-teak'">
        <stop stop-color="#562510" />
        <stop offset=".26" :stop-color="night ? '#92401c' : '#d58441'" />
        <stop offset=".61" :stop-color="night ? '#bf7137' : '#f2ad6a'" />
        <stop offset=".97" stop-color="#79401b" />
      </linearGradient>
      <linearGradient :id="id + '-silk'">
        <stop stop-color="#d59648" />
        <stop offset=".5" stop-color="#fffbe5" />
        <stop offset=".71" stop-color="#efd696" />
        <stop offset="1" stop-color="#ffe4ab" />
      </linearGradient>
      <g :id="id + '-curtain'">
        <path
          d="M0 0H56C55 61 27 61 26 90L40 123Q20 135 0 123Z"
          :fill="'url(#' + id + '-silk)'"
        />
        <path
          d="M16 0Q4 47 19 80L13 123M34 0Q34 39 24 69"
          fill="none"
          stroke="#b47b37"
          stroke-width="2"
        />
        <path d="M0 78L27 74L27 82L0 87Z" fill="#ae4e21" stroke="#e2a054" stroke-width="2" />
      </g>
      <g :id="id + '-leaf'">
        <path d="M0 0Q-11-81 42-89Q42-27 0 0Z" fill="#4b652e" />
        <path
          d="M0 0L36-81M8-24L6-43M15-43L33-56"
          stroke="#ddc778"
          fill="none"
          stroke-width="1.5"
        />
      </g>
      <clipPath :id="id + '-boards'"
        ><path d="M181 328H479V351H403L454 435H206L257 351H181Z"
      /></clipPath>
      <g :id="id + '-palm'">
        <path d="M-16 309Q24 125-5 0H6Q43 95 14 309Z" fill="#674126" />
        <path
          d="M-8 309Q25 125 1 0"
          fill="none"
          stroke="#d6a566"
          stroke-dasharray="6 12"
          stroke-width="9"
        />
        <path d="M-10 308L15 306M-5 277L20 275M0 240L24 238" stroke="#472c23" stroke-width="3" />
        <g v-for="side in [1, -1]" :key="side" :transform="'scale(' + side + ' 1)'">
          <g v-for="angle in [-42, -7, 32, 65]" :key="angle" :transform="'rotate(' + angle + ')'">
            <path
              d="M0 0Q74-89 154 24L123 9L134 30L104 9L110 24L87 5L90 19L68 0L67 17L54 0L52 10L41-4Z"
              :fill="angle > 0 ? '#375035' : '#638044'"
            />
            <path d="M0 0Q65-53 140 15" stroke="#e7cc87" stroke-width="2" fill="none" />
          </g>
        </g>
        <circle cx="-14" cy="16" r="13" fill="#756625" /><circle
          cx="11"
          cy="9"
          r="11"
          fill="#b39741"
        />
      </g>
      <g :id="id + '-flower'">
        <path
          v-for="i in 5"
          :key="i"
          :transform="'rotate(' + i * 72 + ')'"
          d="M0 0C-43-20-16-46 0-27C15-48 32-8 0 0"
          fill="#db5a35"
          stroke="#ffb960"
          stroke-width="2"
        />
        <circle r="9" fill="#84371c" />
        <path d="M0 0Q15-11 20-34" fill="none" stroke="#f6cb66" stroke-width="3" />
        <circle cx="20" cy="-34" r="5" fill="#ffcb52" />
      </g>
      <pattern :id="id + '-fence'" width="46" height="116" patternUnits="userSpaceOnUse">
        <path d="M0 26H46V38H0ZM0 88H46V100H0Z" fill="#763c19" />
        <path d="M4 116V23L23 2L42 23V116Z" fill="#b98349" stroke="#5e361e" stroke-width="3" />
        <path d="M11 46V26L23 10M12 81V108" stroke="#ffd980" stroke-width="3" fill="none" />
      </pattern>
      <pattern :id="id + '-grass'" width="252" height="95" patternUnits="userSpaceOnUse">
        <path
          d="M14 39L23 47L30 33M76 71L91 81L100 69M125 6L141 20L145 12M170 51L176 63L189 46M211 27L216 34L227 20"
          fill="none"
          stroke="#435325"
          stroke-width="4"
        />
        <path d="M36 74H69M119 50H154M199 75H217" stroke="#cfca74" stroke-width="3" />
      </pattern>
    </defs>
    <path d="M-3000-260H3000V466H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <circle cx="475" cy="68" r="32" :fill="night ? '#ffffcc' : '#ffd576'" />
    <path
      d="M-3000 168H-1240Q-971 128-737 230T-256 227Q-86 112 141 197T432 220Q619 121 805 210H3000V420H-3000Z"
      :fill="night ? '#253e40' : '#b6bd79'"
    />
    <path
      d="M-3000 234H-1100Q-802 184-551 240T-176 236Q119 160 354 259T773 211H3000V416H-3000Z"
      :fill="night ? '#152d29' : '#647d47'"
    />
    <g :opacity="night ? 0.45 : 0.87">
      <use
        v-for="x in [-968, -760, -266, 32, 664, 844]"
        :key="x"
        :href="'#' + id + '-palm'"
        :transform="
          'translate(' +
          x +
          ' ' +
          (x === 664 ? 93 : 139) +
          ') scale(' +
          (x === 664 ? 1.13 : 0.92) +
          ')'
        "
      />
      <path d="M-3000 232H3000V348H-3000Z" :fill="'url(#' + id + '-fence)'" />
    </g>
    <path d="M-3000 344H3000V800H-3000Z" :fill="night ? '#323c26' : '#93a444'" />
    <path
      d="M-3000 344H3000V800H-3000Z"
      :fill="'url(#' + id + '-grass)'"
      :opacity="night ? 0.21 : 0.78"
    />
    <path d="M226 400H434L826 800H-166Z" :fill="night ? '#886246' : '#ebc283'" />
    <path
      d="M228 430H430M211 440H450M182 470H477M151 506H506M109 549H554"
      stroke="#724728"
      stroke-width="4"
      opacity=".48"
      stroke-linecap="round"
    />
    <path
      d="M211 447H349M198 477H271M409 477H462M271 514H432"
      stroke="#ffe7af"
      stroke-width="4"
      opacity=".7"
      stroke-linecap="round"
    />
    <g :opacity="night ? 0.68 : 1">
      <g
        v-for="x in [-904, -694, -442, -169, 29, 612, 857]"
        :key="x"
        :transform="
          'translate(' + x + ' ' + (x === 29 || x === -442 || x === -904 ? 427 : 453) + ')'
        "
      >
        <ellipse rx="128" ry="24" fill="#223d1b" opacity=".51" />
        <use
          v-for="angle in [-98, -75, -49, -24, -4, 17, 36, 52]"
          :key="angle"
          :href="'#' + id + '-leaf'"
          :transform="'rotate(' + angle + ') scale(' + (angle % 2 ? 1.3 : 1.7) + ')'"
        />
        <use :href="'#' + id + '-flower'" transform="translate(-58 -75) rotate(-38) scale(.73)" />
        <use :href="'#' + id + '-flower'" transform="translate(0 -118)" />
        <use :href="'#' + id + '-flower'" transform="translate(52 -55) rotate(22) scale(.86)" />
      </g>
    </g>
    <ellipse cx="330" cy="429" rx="167" ry="16" fill="#41260f" opacity=".23" />
    <g v-for="side in [1, -1]" :key="side" :transform="'translate(330 0) scale(' + side + ' 1)'">
      <g transform="translate(-145 353)" :opacity="night ? 0.54 : 1">
        <use
          v-for="angle in [-109, -84, -59, -33, -1]"
          :key="angle"
          :transform="'rotate(' + angle + ') scale(1.2)'"
          :href="'#' + id + '-leaf'"
        />
      </g>
      <path d="M-143 330H-119V410H-143ZM-100 330H-81V394H-100Z" fill="#4e2819" />
      <path d="M-143 401L-82 350M-100 390L-139 350" stroke="#714021" stroke-width="8" />
    </g>
    <path d="M181 187H479V329H181Z" :fill="night ? '#5b2e17' : '#8d4825'" />
    <path
      v-for="i in 12"
      :key="i"
      :d="'M181 ' + (185 + i * 11) + 'h298'"
      stroke="#30170d"
      opacity=".58"
      stroke-width="2"
    />
    <path
      d="M266 187H394V317H266Z"
      :fill="'url(#' + id + '-room)'"
      stroke="#4c2817"
      stroke-width="8"
    />
    <g v-for="side in [1, -1]" :key="side" :transform="'translate(330 0) scale(' + side + ' 1)'">
      <g transform="translate(-60 186)">
        <use class="drape" :href="'#' + id + '-curtain'" />
      </g>
      <path
        d="M-159 166H-138V336H-159ZM-78 166H-64V336H-78Z"
        :fill="'url(#' + id + '-teak)'"
        stroke="#4d2513"
        stroke-width="3"
      />
      <path d="M-139 187L-106 187L-139 222ZM-80 187L-105 187L-80 217Z" fill="#eabc76" />
      <path
        d="M-140 202Q-118 202-118 184M-79 202Q-99 202-99 184"
        stroke="#59321e"
        stroke-width="4"
        fill="none"
      />
      <path
        d="M-144 271H-78V285H-144ZM-166 174H-131V188H-166ZM-163 315H-133V330H-163Z"
        fill="#e89d52"
        stroke="#562815"
        stroke-width="2"
      />
      <path
        v-for="n in 4"
        :key="n"
        :transform="'translate(' + (-146 + n * 14) + ' 282)'"
        d="M-4 0H4V11Q11 17 3 28V52H-3V28Q-11 17-4 11Z"
        fill="#e9b570"
        stroke="#5c2a12"
        stroke-width="2"
      />
    </g>
    <path d="M172 330H488V351H172Z" fill="#783413" stroke="#3c2113" stroke-width="3" />
    <path d="M172 328H488V337H172Z" fill="#f1b36c" />
    <path d="M266 315H394L453 435H207Z" fill="#552615" stroke="#461f0d" stroke-width="3" />
    <g
      v-for="n in 5"
      :key="n"
      :transform="'translate(330 ' + (305 + 23 * n) + ') scale(' + (1 + n * 0.145) + ' 1)'"
    >
      <path
        d="M-73 -4H73V14H-73Z"
        :fill="'url(#' + id + '-teak)'"
        stroke="#44200e"
        stroke-width="2"
      />
      <path d="M-69-13H69L75-4H-75Z" :fill="night ? '#d49858' : '#ffdd91'" />
      <path d="M-56 6H22M26 6H48M-37 10H14" stroke="#54240c" opacity=".46" />
    </g>
    <g :clip-path="'url(#' + id + '-boards)'">
      <path
        class="sunlight"
        d="M162 310H239L412 452H268ZM268 310H285L458 452H422Z"
        :fill="night ? '#f2b952' : '#fff8c6'"
      />
    </g>
    <path
      d="M121 156Q257 143 330 54Q403 143 539 156L509 190H151Z"
      :fill="night ? '#512711' : '#814123'"
      stroke="#442615"
      stroke-width="4"
    />
    <path
      d="M202 164Q286 129 330 80Q374 129 458 164Z"
      fill="#472212"
      stroke="#d98a47"
      stroke-width="3"
    />
    <g v-for="n in 9" :key="n" :transform="'translate(' + (230 + n * 20) + ' 155)'">
      <path :d="'M-5 0L0 ' + (-56 + Math.abs(5 - n) * 11) + 'L5 0Z'" fill="#e7a655" />
    </g>
    <path
      d="M330 90V30M115 139L136 167M545 139L524 167M127 153Q259 136 330 54Q401 136 533 153M144 175H516"
      stroke="#69351d"
      stroke-width="10"
      fill="none"
    />
    <path
      d="M128 154Q259 136 330 54Q401 136 532 154M144 175H516"
      stroke="#ffcb78"
      stroke-width="4"
      fill="none"
    />
    <path d="M330 24L338 40L330 57L322 40Z" fill="#ffce73" stroke="#703519" stroke-width="3" />
    <path
      v-for="n in 17"
      :key="n"
      :transform="'translate(' + (150 + n * 20) + ' 189)'"
      d="M-10-6L0 8L10-6L0-2Z"
      fill="#ffdb8f"
    />
  </g>
</template>
<style scoped>
.drape {
  animation: breeze 5s ease-in-out infinite alternate;
}
.sunlight {
  animation: lattice 9s ease-in-out infinite alternate;
}
@keyframes breeze {
  0% {
    transform: skewX(-6deg);
  }
  32% {
    transform: skewX(7deg) scaleY(0.97);
  }
  63% {
    transform: skewX(1deg);
  }
  100% {
    transform: skewX(12deg) scaleY(0.95);
  }
}
@keyframes lattice {
  from {
    transform: translateX(-60px);
    opacity: 0.25;
  }
  to {
    transform: translateX(48px);
    opacity: 0.53;
  }
}
</style>
