<script setup lang="ts">
import { useId } from 'vue'
import WorkshopTable from '../backdrops/WorkshopTable.vue'
defineOptions({ name: 'SayongScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g>
    <defs>
      <radialGradient :id="id + '-earthenware'" cx=".29" cy=".28" r=".75">
        <stop :stop-color="night ? '#907e74' : '#a9a29a'" />
        <stop offset=".32" stop-color="#5b5651" />
        <stop offset=".6" stop-color="#373431" />
        <stop offset=".95" stop-color="#100e0e" />
        <stop offset="1" stop-color="#654334" />
      </radialGradient>
      <linearGradient :id="id + '-lip'">
        <stop stop-color="#30261e" />
        <stop offset=".2" stop-color="#927967" />
        <stop offset=".38" stop-color="#514338" />
        <stop offset=".9" stop-color="#1d1916" />
        <stop offset="1" stop-color="#a57b63" />
      </linearGradient>
      <path
        :id="id + '-belly'"
        d="M291 217C198 241 169 339 259 410Q330 431 401 410C491 339 462 241 369 217Z"
      />
      <clipPath :id="id + '-trim'"><use :href="'#' + id + '-belly'" /></clipPath>
    </defs>
    <WorkshopTable
      :night="night"
      timber="#b37f53"
      shade="#48251c"
      :wall="night ? '#443530' : '#dbbe99'"
      glaze="#c39167"
    >
      <!-- Vertical bamboo slats behind the potter's wheel. -->
      <path d="M99 157H575V346H99Z" :fill="night ? '#533325' : '#a26548'" opacity=".33" />
      <path d="M99 157H575M99 168H575" :stroke="night ? '#43291e' : '#a16240'" stroke-width="5" />
      <path
        v-for="n in 18"
        :key="n"
        :d="'M' + (83 + n * 26) + ' 170v172'"
        stroke="#794528"
        stroke-width="3"
        opacity=".36"
      />
    </WorkshopTable>
    <g :opacity="night ? 0.74 : 1">
      <g
        v-for="x in [-785, 45, 624]"
        :key="x"
        :transform="
          'translate(' +
          x +
          ' ' +
          (x === 624 ? 401 : 444) +
          ') scale(' +
          (x === 45 ? 0.85 : 1) +
          ')'
        "
      >
        <ellipse rx="108" ry="18" fill="#422222" opacity=".44" />
        <path
          d="M-40-201H40L31-151C118-111 90-68 65-6Q0 8-65-6C-90-68-118-111-31-151Z"
          fill="#b2603f"
          stroke="#6d3824"
          stroke-width="3"
        />
        <path
          d="M12-195H38L29-150C103-111 92-80 62-6Q20-1-41-4C45-24 88-109 9-143Z"
          fill="#7b3725"
          opacity=".74"
        />
        <path d="M-24-189V-148Q-97-107-63-64Q-66-120-11-143V-189Z" fill="#f9a966" />
        <ellipse cy="-201" rx="42" ry="8" fill="#6d3727" stroke="#eb955e" stroke-width="5" />
        <path
          d="M-35-161Q0-154 35-161M-72-119Q0-103 72-119M-76-37Q0-18 76-37"
          fill="none"
          stroke="#ffc786"
          stroke-width="3"
        />
        <path
          d="M-83-91Q0-72 83-91"
          fill="none"
          stroke="#f9ba75"
          stroke-width="18"
          stroke-dasharray="4 9"
        />
        <g transform="translate(-86 20) scale(.8)">
          <path
            d="M-94-65Q-80 10-27 9H27Q80 10 94-65"
            fill="#975036"
            stroke="#5b301d"
            stroke-width="4"
          />
          <ellipse cy="-65" rx="94" ry="19" fill="#602e1d" stroke="#f6a265" stroke-width="6" />
          <path
            d="M-83-40Q0-15 83-40M-75-29Q0-4 75-29"
            fill="none"
            stroke="#ffbe84"
            stroke-width="4"
          />
        </g>
      </g>
      <g
        v-for="x in [-511, -277, 451]"
        :key="x"
        :transform="'translate(' + x + ' 491) rotate(' + (x === -277 ? 18 : -12) + ')'"
      >
        <ellipse rx="101" ry="16" fill="#482516" opacity=".3" />
        <path
          d="M-23-4L-80-22Q-107-26-94-4L-83 10Q-79 15-69 14L-23 1"
          fill="none"
          stroke="#32241e"
          stroke-width="7"
        />
        <path
          d="M-23-4L-80-22Q-107-26-94-4L-83 10Q-79 15-69 14L-23 1"
          fill="none"
          stroke="#f5ddad"
          stroke-width="3"
        />
        <path
          d="M-32-7Q15-25 104-3Q74 10-32 5Z"
          fill="#663621"
          stroke="#442318"
          stroke-width="3"
        />
        <path d="M-26-5L84-6Q7-20-26-5Z" fill="#ffbd7f" />
        <path d="M-27-2H-4" stroke="#ddb36a" stroke-width="16" stroke-dasharray="2 2" />
      </g>
    </g>
    <ellipse cx="332" cy="430" rx="139" ry="16" fill="#231912" opacity=".21" />
    <!-- The jar spins around its axis. Flatten the concentric marks on the wheel into perspective. -->
    <g transform="translate(330 407) scale(1 .19)">
      <ellipse cy="55" rx="148" ry="130" fill="#694330" />
      <circle r="149" fill="#b0764f" stroke="#f4c798" stroke-width="4" />
      <g class="wheel" fill="none">
        <circle r="129" stroke="#572e1e" stroke-width="7" stroke-dasharray="62 3 11 5" />
        <circle r="117" stroke="#ffdcab" stroke-width="7" stroke-dasharray="146 15 24 2" />
      </g>
    </g>
    <path
      d="M260 395V416Q330 437 400 416V395Z"
      :fill="'url(#' + id + '-lip)'"
      stroke="#231710"
      stroke-width="3"
    />
    <use
      :href="'#' + id + '-belly'"
      :fill="'url(#' + id + '-earthenware)'"
      stroke="#221a14"
      stroke-width="3"
    />
    <g :clip-path="'url(#' + id + '-trim)'">
      <path d="M204 290Q330 334 456 290V334Q330 377 204 334Z" fill="#171615" />
      <path
        d="M209 281Q330 325 451 281M206 287Q330 331 454 287M206 334Q330 378 454 334M209 340Q330 384 451 340"
        fill="none"
        stroke="#d28b5b"
        stroke-width="2"
      />
      <path
        d="M230 362Q330 397 430 362M230 254Q330 296 430 254"
        stroke="#c99873"
        fill="none"
        stroke-width="5"
        stroke-dasharray="2 7"
      />
      <g class="band">
        <g v-for="n in 10" :key="n" :transform="'translate(' + (330 + (n - 6) * 34) + ' 324)'">
          <path d="M0-12L11 0L0 12L-11 0Z" fill="#d88d5a" />
          <path d="M0-5L4 0L0 5L-4 0Z" fill="#532511" />
          <circle cx="17" r="2.4" fill="#f3cd97" />
        </g>
      </g>
      <path d="M194 295Q212 332 254 375Q200 298 298 217H194Z" fill="#171311" opacity=".19" />
      <path d="M367 217Q470 328 356 423H467V217Z" fill="#0d0c0b" opacity=".34" />
    </g>
    <path
      d="M293 181V215Q277 220 282 227Q330 243 378 227Q383 220 367 215V181Z"
      :fill="'url(#' + id + '-lip)'"
      stroke="#161412"
      stroke-width="3"
    />
    <path
      d="M300 101C301 122 272 122 269 155Q267 182 295 196Q330 203 365 196Q393 182 391 155C388 122 359 122 360 101Z"
      :fill="'url(#' + id + '-earthenware)'"
      stroke="#271c14"
      stroke-width="3"
    />
    <g fill="none" stroke="#cd8856" stroke-width="2.3">
      <path
        d="M270 150Q330 168 390 150M270 164Q330 182 390 164M292 203Q330 211 368 203M287 225Q330 239 373 225"
      />
      <path
        d="M271 157Q330 175 389 157M297 211Q330 218 363 211"
        stroke-width="4"
        stroke-dasharray="2 4"
      />
    </g>
    <path
      d="M292 87Q308 62 321 63L326 50H334L339 63Q352 62 368 87Z"
      :fill="'url(#' + id + '-earthenware)'"
      stroke="#30231d"
      stroke-width="3"
    />
    <path
      d="M284 86Q330 81 376 86V104Q330 111 284 104Z"
      :fill="'url(#' + id + '-lip)'"
      stroke="#271a10"
      stroke-width="3"
    />
    <path
      d="M284 96Q330 101 376 96M288 88Q330 83 372 88"
      fill="none"
      stroke="#ca8456"
      stroke-width="2"
    />
  </g>
</template>
<style scoped>
.wheel {
  animation: spin 36s linear infinite;
}
/* The 34-unit repeat crosses the front of the jar at the speed of its rim. */
.band {
  animation: turn 1.65s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(-360deg);
  }
}
@keyframes turn {
  to {
    transform: translateX(34px);
  }
}
</style>
