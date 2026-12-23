<script setup lang="ts">
import { useId } from 'vue'
import TimberBench from '../backdrops/TimberBench.vue'

defineOptions({ name: 'ManggisScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient :id="id + '-sky'" x2="0" y2="1">
        <stop :stop-color="night ? '#231842' : '#ae91da'" />
        <stop offset="1" :stop-color="night ? '#8c497b' : '#ffe8cf'" />
      </linearGradient>
      <radialGradient :id="id + '-peel'" cx=".36" cy=".24" r=".76">
        <stop :stop-color="night ? '#b66ee0' : '#cb80db'" />
        <stop offset=".46" stop-color="#773484" />
        <stop offset=".84" stop-color="#441550" />
        <stop offset="1" stop-color="#2e113b" />
      </radialGradient>
      <linearGradient :id="id + '-ivory'" x2=".9" y2=".45">
        <stop stop-color="#d2b8d6" />
        <stop offset=".54" stop-color="#fffef3" />
        <stop offset=".85" stop-color="#fff4ed" />
        <stop offset="1" stop-color="#edc7cf" />
      </linearGradient>
      <linearGradient :id="id + '-glaze'">
        <stop stop-color="#24315c" />
        <stop offset=".5" stop-color="#277491" />
        <stop offset="1" stop-color="#241751" />
      </linearGradient>
      <g :id="id + '-fruit'">
        <ellipse rx="108" ry="101" :fill="'url(#' + id + '-peel)'" />
        <path d="M-92 13Q-95-22-75-44M-94 27l1 3" fill="none" stroke="#ed9ec3" stroke-width="4" />
        <g fill="#e7a9b1" opacity=".58">
          <circle
            v-for="n in 25"
            :key="n"
            :cx="((n * 41) % 67) + 15"
            :cy="((n * 37) % 92) - 47"
            :r="(n % 2) + 0.9"
          />
        </g>
        <g stroke="#3d5625" stroke-width="3">
          <path d="M-5-87Q-48-78-51-105Q-38-132-5-100Q25-134 51-106Q48-79 0-85" fill="#5e852d" />
          <path
            d="M-3-90C-34-52-75-82-92-65C-89-99-46-115-3-90C39-119 89-101 92-69C64-84 35-57-3-90Z"
            fill="#99bb40"
          />
          <path d="M-4-90C-44-80-39-42-5-37C23-38 48-70-4-90Z" fill="#799932" />
          <path d="M-6-84L-17-129Q-11-138 1-131L6-86Z" fill="#758135" />
        </g>
        <path
          d="M-73-84Q-56-95-30-90M21-88Q53-98 74-82M-2-77Q-12-71-8-52"
          stroke="#e5ed88"
          stroke-width="3"
          fill="none"
        />
      </g>
      <g :id="id + '-lobe'">
        <path
          d="M0 0C-14-1-42-44-31-66Q-19-86 6-83C58-78 31-10 0 0Z"
          :fill="'url(#' + id + '-ivory)'"
          stroke="#ddafc3"
          stroke-width="2"
        />
        <path d="M-18-54Q-15-70 4-70" fill="none" stroke="white" stroke-width="5" />
      </g>
      <g :id="id + '-wing'">
        <path
          d="M0 0C9-24 48-47 52-28Q54-11 28 2Q47 27 27 30Q10 32 0 0Z"
          fill="#3b2161"
          stroke="#fceadd"
          stroke-width="2"
        />
        <path d="M4-2Q25-32 44-32Q42-8 4-2M7 3Q37 4 30 23Q13 21 7 3" fill="#69e2db" />
        <circle cx="23" cy="12" r="5" fill="#ffdf6d" />
      </g>
    </defs>
    <path d="M-3000-5H3000V233H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <path d="M-3000-600H3000V0H-3000Z" :fill="night ? '#231842' : '#ae91da'" />
    <circle cx="565" cy="142" r="53" :fill="night ? '#fffbea' : '#ffe394'" />
    <path
      d="M-3000 200H-885L-517 101L-103 173L77 146L208 198L437 179L550 205L703 165L843 181H3000V237H-3000Z"
      :fill="night ? '#342346' : '#936999'"
    />
    <path d="M-3000 223H3000V361H-3000Z" :fill="night ? '#193753' : '#5487a3'" />
    <path
      d="M526 232H626M568 241H649M523 253H611M548 264H587M72 276H195M12 239H135M-256 302H105M564 310H910"
      stroke="#ffd199"
      stroke-width="4"
      opacity=".74"
    />
    <g :fill="night ? '#30203c' : '#674167'">
      <path d="M14 236L159 234L133 253H45ZM97 103H101V237H97Z" />
      <path
        d="M91 118V223Q54 211 23 225Q68 183 91 118M107 144L144 224L107 217Z"
        :fill="night ? '#e2add0' : '#fff9dd'"
      />
    </g>
    <path d="M-3000-600H3000V38H-3000Z" :fill="night ? '#431947' : '#802b71'" />
    <g v-for="n in 20" :key="n" :transform="'translate(' + (n * 104 - 1205) + ' 0)'">
      <path d="M0 0H104V36Q52 98 0 36Z" :fill="night ? '#5a2258' : '#943c82'" />
      <path
        d="M0 20Q52 82 104 20M0 31Q52 93 104 31"
        stroke="#efbc77"
        stroke-width="3"
        fill="none"
      />
      <path d="M39 22L52 6L65 22L52 35Z" fill="#ffc779" />
    </g>
    <TimberBench :night="night" transform="translate(0 347)" />
    <ellipse cx="350" cy="454" rx="211" ry="29" fill="#29122c" opacity=".52" />
    <g transform="translate(345 342)">
      <ellipse rx="233" ry="42" fill="#1f1a4d" stroke="#ffc676" stroke-width="6" />
      <use :href="'#' + id + '-fruit'" transform="translate(-126 -56) rotate(-23) scale(.84)" />
      <use :href="'#' + id + '-fruit'" transform="translate(33 -116) rotate(13) scale(1.08)" />
      <use :href="'#' + id + '-fruit'" transform="translate(138 -33) rotate(32) scale(.78)" />
      <path
        d="M-102 84L-111 110Q0 127 111 110L102 84Z"
        fill="#1f254d"
        stroke="#efba69"
        stroke-width="4"
      />
      <path
        d="M-233 0Q0 80 233 0C189 147-189 147-233 0Z"
        :fill="'url(#' + id + '-glaze)'"
        stroke="#f9d490"
        stroke-width="5"
      />
      <path
        d="M-214 23Q0 96 214 23M-188 53Q0 128 188 53"
        fill="none"
        stroke="#98e4cc"
        stroke-width="3"
      />
      <path
        v-for="n in 6"
        :key="n"
        :transform="
          'translate(' + n * 30 + ' ' + (70 - n * n * 0.78) + ') rotate(-' + n * 3 + ')'
        "
        d="M-10 0L0-9L10 0L0 9Z"
        fill="#ffdb84"
      />
    </g>
    <ellipse cx="248" cy="490" rx="92" ry="12" fill="#260c28" opacity=".48" />
    <g transform="translate(242 364) rotate(-14)">
      <circle cy="11" r="118" :fill="'url(#' + id + '-peel)'" />
      <ellipse rx="115" ry="104" fill="#bf527e" stroke="#611c56" stroke-width="5" />
      <ellipse rx="103" ry="93" fill="#f595aa" />
      <ellipse rx="94" ry="86" fill="#ae4669" />
      <g transform="scale(1 .91)">
        <use
          v-for="([width, height], n) in [
            [1.06, 1],
            [0.91, 1.04],
            [1.05, 0.98],
            [0.94, 1],
            [0.97, 1.03],
            [1.04, 1.07],
          ]"
          :key="n"
          :href="'#' + id + '-lobe'"
          :transform="`rotate(${n * 60}) scale(${width} ${height})`"
        />
        <circle r="7" fill="#ffe4d1" />
      </g>
    </g>
    <g transform="translate(207 125)">
      <g class="flutter">
        <path
          d="M0-10Q-2-27-12-28M0-10Q2-27 12-28"
          fill="none"
          stroke="#351935"
          stroke-width="2"
        />
        <g v-for="side in [-1, 1]" :key="side" :transform="'scale(' + side + ' 1)'">
          <use :href="'#' + id + '-wing'" class="wing" />
        </g>
        <ellipse rx="4" ry="19" fill="#2c163b" />
      </g>
    </g>
  </g>
</template>

<style scoped>
.flutter {
  animation: hover-fruit 7s ease-in-out infinite;
}
.wing {
  animation: beat 1.1s ease-in-out infinite alternate;
}
@keyframes hover-fruit {
  34% {
    transform: translate(37px, -14px) rotate(18deg);
  }
  68% {
    transform: translate(18px, 18px) rotate(-14deg);
  }
}
@keyframes beat {
  to {
    transform: scaleX(0.42) skewY(-12deg);
  }
}
</style>
