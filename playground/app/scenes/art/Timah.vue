<script setup lang="ts">
import { useId } from 'vue'
import WorkshopTable from '../backdrops/WorkshopTable.vue'
defineOptions({ name: 'TimahScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g>
    <defs>
      <linearGradient :id="id + '-tin'">
        <stop stop-color="#344656" />
        <stop offset=".09" stop-color="#d2dce5" />
        <stop offset=".19" stop-color="#9cabb8" />
        <stop offset=".36" stop-color="#f4faff" />
        <stop offset=".56" :stop-color="night ? '#80a0c3' : '#b4c5d2'" />
        <stop offset=".82" stop-color="#3b4c5e" />
        <stop offset=".95" stop-color="#a2b3bf" />
        <stop offset="1" stop-color="#455563" />
      </linearGradient>
      <linearGradient :id="id + '-shine'">
        <stop stop-color="white" stop-opacity="0" />
        <stop offset=".35" stop-color="white" stop-opacity=".7" />
        <stop offset=".58" stop-color="white" stop-opacity=".12" />
        <stop offset=".73" stop-color="white" stop-opacity=".64" />
        <stop offset="1" stop-color="white" stop-opacity="0" />
      </linearGradient>
      <radialGradient :id="id + '-inside'" cx=".44" cy="1" r=".89">
        <stop stop-color="#adbccc" />
        <stop offset=".55" stop-color="#4f6378" />
        <stop offset="1" stop-color="#1a2433" />
      </radialGradient>
      <path
        :id="id + '-cup'"
        d="M186 141C186 233 226 302 310 322Q315 348 306 359L230 383Q210 392 231 401C265 417 395 417 429 401Q450 392 430 383L354 359Q345 348 350 322C434 302 474 233 474 141Z"
      />
      <clipPath :id="id + '-edge'">
        <use :href="'#' + id + '-cup'" />
      </clipPath>
      <path :id="id + '-flash'" d="M0-31Q3-2 28 0Q3 2 0 31Q-3 2-28 0Q-3-2 0-31" fill="#ffffff" />
    </defs>
    <WorkshopTable
      :night="night"
      timber="#91705b"
      shade="#433730"
      :wall="night ? '#2b3f56' : '#cadce3'"
      glaze="#b6ccd8"
    >
      <!-- Cool daylight through the leaded workshop windows. -->
      <g :opacity="night ? 0.64 : 0.7">
        <path d="M100-180H574V320H100Z" :fill="night ? '#37526b' : '#bcd9e3'" />
        <path
          d="M100 219L338-30H427L100 299ZM324 320L574 60V126L393 320Z"
          fill="#fff7db"
          :opacity="night ? 0.1 : 0.7"
        />
        <path
          d="M100 224L240 310L370 263L475 288L574 194V320H100Z"
          fill="#4c6d77"
          opacity=".35"
        />
        <path
          d="M100-180V320H574V-180M189-180V320M476-180V320M100 76H574"
          stroke="#3c4852"
          stroke-width="12"
          fill="none"
        />
        <path
          d="M100 147L145 76L189 147L145 218ZM476 147L525 76L574 147L525 218ZM100 88H574M200-180V320M465-180V320"
          stroke="#3c4852"
          stroke-width="3"
          fill="none"
        />
      </g>
    </WorkshopTable>
    <!-- Chasing hammer and punches -->
    <g :opacity="night ? 0.81 : 1">
      <g
        v-for="x in [-816, 63, 574]"
        :key="x"
        :transform="
          'translate(' +
          x +
          ' ' +
          (x === 574 ? 432 : 500) +
          ') rotate(' +
          (x === 574 ? 16 : -21) +
          ')'
        "
      >
        <ellipse rx="129" ry="15" fill="#2b2333" opacity=".32" />
        <path
          d="M-58-22Q-3-15 90-23C120-25 120 7 90 4Q10-2-58-1Z"
          fill="#773e25"
          stroke="#40291e"
          stroke-width="3"
        />
        <path d="M-31-14H94M45-8H83" stroke="#cb8353" stroke-width="3" />
        <path
          d="M-89-58Q-60-54-35-58L-42-33V-7L-27 21Q-62 31-98 21L-81-8V-33Z"
          :fill="'url(#' + id + '-tin)'"
          stroke="#2a3442"
          stroke-width="3"
        />
        <ellipse
          cx="-62"
          cy="-58"
          rx="27"
          ry="5"
          fill="#e7f9ff"
          stroke="#586874"
          stroke-width="2"
        />
        <path d="M-79-32H-43M-81-8H-42" stroke="#2a3442" stroke-width="4" />
        <path d="M-76-28V-12" stroke="#fff" stroke-width="4" />
      </g>
      <g
        v-for="x in [-617, -266, 489]"
        :key="x"
        :transform="'translate(' + x + ' 498) rotate(' + (x === -266 ? -25 : -7) + ')'"
      >
        <g
          v-for="n in 3"
          :key="n"
          :transform="'rotate(' + n * 7 + ') translate(0 ' + (n * 7 - 29) + ')'"
        >
          <path d="M-88 0L-52-6H78V6H-52Z" fill="#526277" stroke="#27384a" stroke-width="2" />
          <path d="M-78-1L-50-4H76V0Z" fill="#dfeced" />
          <path d="M-29 0H38" stroke="#c19661" stroke-width="11" stroke-dasharray="3 2" />
        </g>
      </g>
    </g>
    <ellipse cx="333" cy="403" rx="148" ry="23" fill="#0e1c27" opacity=".28" />
    <use
      :href="'#' + id + '-cup'"
      :fill="'url(#' + id + '-tin)'"
      stroke="#24364a"
      stroke-width="3"
    />
    <!-- Each fluted groove narrows towards the foot of the cup. -->
    <g
      v-for="scale in [-1, -0.8, -0.6, -0.4, -0.2, 0.2, 0.4, 0.6, 0.8, 1]"
      :key="scale"
      :transform="'translate(330 312) scale(' + scale + ' 1)'"
    >
      <path d="M110-92Q96-21 30 0Q77-23 96-92Z" fill="#253643" opacity=".8" />
      <path d="M113-90Q102-30 40-3" fill="none" stroke="#e4f8ff" stroke-width="3" />
    </g>
    <path d="M330 237Q350 269 330 311Q310 269 330 237Z" fill="#526273" />
    <path d="M330 238Q318 267 330 303" stroke="white" stroke-width="2" fill="none" />
    <path d="M190 165Q330 212 470 165L459 209Q330 261 201 209Z" fill="#42536a" />
    <path
      d="M190 171Q330 219 470 171M197 204Q330 255 463 204M202 213Q330 265 458 213M305 323Q330 333 355 323M305 358Q330 369 355 358M236 383Q330 413 424 383"
      fill="none"
      stroke="#eeffff"
      stroke-width="2.5"
    />
    <g
      v-for="n in 13"
      :key="n"
      :transform="
        'translate(' +
        (330 + (n - 7) * 20) +
        ' ' +
        (212 - 0.67 * (n - 7) ** 2) +
        ') rotate(' +
        (7 - n) * 4 +
        ')'
      "
    >
      <path d="M-10 0L0-11L10 0L0 11Z" stroke="#b9d3e8" stroke-width="2" fill="none" />
      <path d="M-4 0L0-5L4 0L0 5Z" fill="white" />
    </g>
    <path
      d="M305 334Q330 341 355 334Q372 345 355 354Q330 363 305 354Q288 345 305 334Z"
      :fill="'url(#' + id + '-tin)'"
      stroke="#26374c"
      stroke-width="3"
    />
    <path
      d="M225 393C266 413 398 413 436 393M224 397C266 418 395 418 436 397"
      fill="none"
      stroke="#303e50"
      stroke-width="2"
    />
    <g :clip-path="'url(#' + id + '-edge)'">
      <path class="sweep" d="M0 136H110L214 408H142Z" :fill="'url(#' + id + '-shine)'" />
    </g>
    <ellipse
      cx="330"
      cy="141"
      rx="146"
      ry="35"
      :fill="'url(#' + id + '-tin)'"
      stroke="#384858"
      stroke-width="3"
    />
    <ellipse
      cx="330"
      cy="138"
      rx="137"
      ry="27"
      :fill="'url(#' + id + '-inside)'"
      stroke="#effbff"
      stroke-width="4"
    />
    <path
      d="M218 141Q279 112 431 133"
      stroke="#e3f1f5"
      opacity=".6"
      stroke-width="2"
      fill="none"
    />
    <path d="M180 142C202 168 302 182 410 166" stroke="white" stroke-width="3" fill="none" />
    <g transform="translate(423 162)">
      <use class="specular" :href="'#' + id + '-flash'" />
    </g>
    <g transform="translate(240 123) scale(.62)">
      <use class="specular glint" :href="'#' + id + '-flash'" />
    </g>
  </g>
</template>

<style scoped>
.sweep {
  animation: polish 6s ease-in-out infinite;
}
.specular {
  animation: sparkle 6s ease-in-out infinite;
}
.glint {
  animation-delay: 3.9s;
}
@keyframes polish {
  0%,
  12% {
    transform: translateX(-45px);
  }
  86%,
  100% {
    transform: translateX(478px);
  }
}
@keyframes sparkle {
  0%,
  44%,
  75%,
  100% {
    transform: scale(0.25);
    opacity: 0.15;
  }
  62% {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
