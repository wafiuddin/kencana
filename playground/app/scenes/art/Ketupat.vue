<script setup lang="ts">
import { useId } from 'vue'
import WorkshopTable from '../backdrops/WorkshopTable.vue'

defineOptions({ name: 'KetupatScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g>
    <defs>
      <linearGradient :id="id + '-leaf'">
        <stop stop-color="#50722c" />
        <stop offset=".12" stop-color="#a3c344" />
        <stop offset=".5" stop-color="#d0d956" />
        <stop offset=".89" stop-color="#89ad31" />
        <stop offset="1" stop-color="#416921" />
      </linearGradient>
      <linearGradient :id="id + '-fold'" x2="0" y2="1">
        <stop stop-color="#84661a" />
        <stop offset=".1" stop-color="#e3b339" />
        <stop offset=".64" stop-color="#fff69c" />
        <stop offset="1" stop-color="#c29e2c" />
      </linearGradient>
      <linearGradient :id="id + '-shade'" x2=".9" y2=".5">
        <stop stop-color="#ffffce" stop-opacity=".38" />
        <stop offset=".46" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="1" stop-color="#153412" stop-opacity=".56" />
      </linearGradient>
      <!-- Two strips run in each direction. The top strip alternates at every crossing. -->
      <pattern :id="id + '-weave'" width="72" height="72" patternUnits="userSpaceOnUse">
        <rect width="72" height="72" fill="#324013" />
        <path d="M0 1H72V35H0ZM0 37H72V71H0Z" :fill="'url(#' + id + '-fold)'" />
        <path d="M0 6H72M0 29H72M0 42H72M0 65H72" stroke="#fffaab" opacity=".75" />
        <g
          v-for="n in 2"
          :key="n"
          :transform="'translate(' + (n - 1) * 36 + ' ' + (n - 1) * 36 + ')'"
        >
          <rect width="36" height="36" :fill="'url(#' + id + '-leaf)'" />
          <path d="M7 0V36M27 0V36M30 0V36" stroke="#f9ef79" opacity=".62" />
          <path d="M3 0V36M33 0V36" stroke="#437c16" opacity=".67" />
        </g>
      </pattern>
      <g :id="id + '-pouch'">
        <path
          d="M-6 0Q-37-72-69-33Q-60-8-6 0Q32-60 58-29Q47-5-6 0Z"
          fill="none"
          stroke="#62812e"
          stroke-width="9"
        />
        <path
          d="M-6 0Q-37-72-69-33Q-60-8-6 0Q32-60 58-29Q47-5-6 0Z"
          fill="none"
          stroke="#dfe475"
          stroke-width="3"
        />
        <g transform="translate(0 199)">
          <g class="tails">
            <path
              d="M-21-11Q-3 37-68 82L-34 75L-37 97Q4 59 12-2Z"
              :fill="'url(#' + id + '-leaf)'"
            />
            <path d="M-10-1Q0 51-48 80" stroke="#f2ec90" stroke-width="2" fill="none" />
            <path
              d="M-8-5Q34 16 28 80L49 63L70 80Q60 11 13-16Z"
              :fill="'url(#' + id + '-fold)'"
            />
            <path d="M4-5Q40 20 49 63" stroke="#906520" stroke-width="2" fill="none" />
          </g>
        </g>
        <g transform="rotate(45)">
          <rect
            width="144"
            height="144"
            rx="10"
            :fill="'url(#' + id + '-weave)'"
            stroke="#39561b"
            stroke-width="4"
          />
          <rect width="144" height="144" rx="10" :fill="'url(#' + id + '-shade)'" />
          <path d="M4 133V12Q4 4 12 4H131" fill="none" stroke="#fffaac" stroke-width="3" />
        </g>
      </g>
    </defs>

    <WorkshopTable
      :night="night"
      timber="#985a32"
      shade="#482816"
      :wall="night ? '#1b403d' : '#ffe7a4'"
      glaze="#87aa77"
      runner="#306044"
    >
      <path d="M104-90H570V323H104Z" :fill="night ? '#14333a' : '#ffeaab'" />
      <circle cx="350" cy="119" r="97" :fill="night ? '#f5f6cd' : '#fffacc'" />
      <circle v-if="night" cx="373" cy="99" r="86" fill="#14333a" />
      <path
        d="M104 242Q204 123 386 227Q520 145 570 192V324H104Z"
        :fill="night ? '#1b4b42' : '#b7c975'"
      />
      <path
        d="M104 259Q250 179 385 267Q528 227 570 248V326H104Z"
        :fill="night ? '#113732' : '#6a9b56'"
      />
      <path
        d="M104 319H570M150-90V320M530-90V320"
        fill="none"
        stroke="#764126"
        stroke-width="16"
      />
    </WorkshopTable>
    <g transform="translate(334 428)">
      <ellipse cy="25" rx="212" ry="33" fill="#171708" opacity=".4" />
      <path d="M-210 0Q-181 40-132 42Q0 63 132 42Q181 40 210 0Z" fill="#97c5b9" />
      <ellipse rx="210" ry="36" fill="#fff7d9" stroke="#ba8524" stroke-width="5" />
      <ellipse
        rx="191"
        ry="29"
        fill="none"
        stroke="#1d5958"
        stroke-width="5"
        stroke-dasharray="8 4"
      />
      <ellipse rx="160" ry="21" fill="#bcd6b8" stroke="#b99124" stroke-width="2" />
    </g>
    <g v-for="(x, i) in [242, 443]" :key="x" :transform="'translate(' + x + ' -26)'">
      <g class="swing" :class="{ second: i }">
        <path :d="'M-3-180V' + (i ? 168 : 117)" fill="none" stroke="#425615" stroke-width="8" />
        <path :d="'M-3-180V' + (i ? 168 : 117)" stroke="#f8dc65" stroke-width="3" />
        <use
          :href="'#' + id + '-pouch'"
          :transform="i ? 'translate(0 166) scale(.8)' : 'translate(0 116)'"
        />
      </g>
    </g>
    <path v-if="night" d="M-3000-300H3000V800H-3000Z" fill="#04283e" opacity=".24" />
  </g>
</template>

<style scoped>
.swing {
  animation: sway 3.4s ease-in-out infinite alternate;
}
.second {
  animation-duration: 3s;
  animation-delay: -1s;
}
.tails {
  animation: sway 1.7s ease-in-out infinite alternate-reverse;
}
@keyframes sway {
  from {
    transform: rotate(-3deg);
  }
  to {
    transform: rotate(3deg);
  }
}
</style>
