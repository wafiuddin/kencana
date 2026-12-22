<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ name: 'BelianScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g transform="translate(330 252)">
    <defs>
      <clipPath :id="id + '-canopy'"><circle r="205" /></clipPath>
      <linearGradient :id="id + '-sky'" x2=".3" y2="1">
        <stop :stop-color="night ? '#1a1a3c' : '#ffdda4'" />
        <stop offset="1" :stop-color="night ? '#64405a' : '#c06f47'" />
      </linearGradient>
      <linearGradient :id="id + '-post'">
        <stop stop-color="#180f1a" /><stop offset=".6" stop-color="#3e2121" />
        <stop offset=".64" stop-color="#c37242" /><stop offset="1" stop-color="#8f4323" />
      </linearGradient>
      <g :id="id + '-branch'">
        <path d="M0 0Q24 99 121 171Q38 105-5 0Z" />
        <g
          v-for="n in 7"
          :key="n"
          :transform="
            'translate(' + n * n * 1.8 + ' ' + n * 21 + ') rotate(-' + (24 + n * 3) + ')'
          "
        >
          <path d="M0 0Q-8-27-60-18Q-25 20 0 0Q20-41 56-40Q45-7 0 0" />
          <path d="M-43-12L0 0L41-29" fill="none" stroke="#c77e4e" stroke-width="1.25" />
        </g>
      </g>
    </defs>
    <g :clip-path="'url(#' + id + '-canopy)'">
      <circle r="205" :fill="'url(#' + id + '-sky)'" />
      <circle cx="103" cy="-104" r="44" :fill="night ? '#fff2d8' : '#ffecb2'" />
      <path d="M-235 0L-71-62L35-19L139-54L220-23V218H-215Z" fill="#7e3841" opacity=".4" />
      <path
        d="M-232 62Q-172-51-101 33Q-87-14-10 41Q40-8 97 5Q105-44 136-21Q173-57 240-49V210H-232Z"
        fill="#4b2936"
      />
      <g :fill="'url(#' + id + '-post)'" stroke="#241525" stroke-width="2">
        <path d="M-119 68V187H-101V68M-52 57V197H-32V57M84 55V181H105V55M150 78V165H167V78" />
        <path
          d="M-127 156L-50 73H-38L-121 171ZM-45 166L78 68H93L-36 172ZM92 72L149 128V145L82 84Z"
        />
      </g>
      <g transform="translate(0 -8)">
        <path d="M-132-29H113V92H-132Z" fill="#ab5735" />
        <path d="M-36-44H113V84H-36Z" fill="#542835" />
        <path
          d="M-141-25L-98-95L64-99Q108-74 144-3L-26-29Z"
          fill="#9d4528"
          stroke="#331c21"
          stroke-width="4"
        />
        <path
          v-for="i in 14"
          :key="i"
          :d="'M' + (i * 11 - 91) + '-95l57 72'"
          stroke="#d77b43"
          stroke-width="2"
        />
        <path d="M-143-23L-99-99L-26-21Z" fill="#562d27" />
        <path d="M-151-18L-98-103L-31-22L146-3" fill="none" stroke="#241520" stroke-width="13" />
        <path d="M-156-21L-98-110L-28-28L148-8" fill="none" stroke="#ffa85a" stroke-width="4" />
        <path d="M-121-42H-58L-96-84Z" fill="none" stroke="#e3904d" stroke-width="2" />
        <path
          v-for="i in 21"
          :key="'plank' + i"
          :d="'M' + (i * 11 - 139) + '-12V80'"
          stroke="#3b2024"
          stroke-width="2.25"
        />
        <g v-for="x in [-114, -63, 21, 72]" :key="x" :transform="'translate(' + x + ' 9)'">
          <path
            d="M0 0H26V50H0Z"
            :fill="night ? '#ffb552' : '#29141e'"
            stroke="#e09252"
            stroke-width="3"
          />
          <path d="M13 0V50M0 17H26" stroke="#58241f" stroke-width="3" />
        </g>
        <path
          d="M-136 84H145V96H-136ZM-41 41H141V48H-41Z"
          fill="#26141c"
          stroke="#e09151"
          stroke-width="2"
        />
        <path d="M-39 65H138" stroke="#a0532e" stroke-width="34" stroke-dasharray="4 9" />
        <path d="M-40-21V177H-20V-21ZM117-3V161H139V-3Z" :fill="'url(#' + id + '-post)'" />
      </g>
      <path
        class="rays"
        d="M68-203L-235 191H-161L100-203ZM122-203L-97 201H-74L132-203Z"
        :fill="night ? '#fbe1ca' : '#ffd58b'"
      />
      <path fill="#251521" d="M-218 136Q-140 131-90 158T210 130V233H-236Z" />
      <path
        fill="#190f1b"
        d="M-202 197Q-131-43-183-231H-52Q-200-92-134 212M190 216Q129-42 203-214H246V207Z"
      />
      <g fill="#271621">
        <use
          :href="'#' + id + '-branch'"
          transform="translate(-157 164) rotate(-108) scale(.75)"
        />
        <use :href="'#' + id + '-branch'" transform="translate(186 87) rotate(86) scale(.76)" />
        <g class="boughs">
          <use :href="'#' + id + '-branch'" transform="translate(-171 -163) rotate(-48)" />
          <use :href="'#' + id + '-branch'" transform="translate(-110 -241) rotate(19)" />
          <use
            :href="'#' + id + '-branch'"
            transform="translate(-71 -223) rotate(-32) scale(.76)"
          />
          <use :href="'#' + id + '-branch'" transform="translate(253 -142) scale(-.91 .91)" />
        </g>
      </g>
      <circle
        v-for="n in 13"
        :key="'fleck' + n"
        :cx="n * 23 - 154"
        :cy="146 - (n % 6) * 32"
        :r="night ? 2.8 : 1.8"
        class="mote"
        :style="{ animationDelay: -n * 0.65 + 's' }"
        fill="#ffe3a2"
      />
    </g>
  </g>
</template>
<style scoped>
.boughs {
  transform-origin: -130px -144px;
  animation: sway 6s ease-in-out alternate infinite;
}
.rays {
  opacity: 0.22;
  animation: light 7.5s ease-in-out infinite alternate;
}
.mote {
  animation: rise 6.5s ease-in infinite;
}
@keyframes sway {
  from {
    transform: rotate(-4deg);
  }
  to {
    transform: rotate(6deg);
  }
}
@keyframes light {
  from {
    transform: translateX(-32px);
    opacity: 0.06;
  }
  60% {
    transform: translateX(7px);
    opacity: 0.27;
  }
  to {
    transform: translateX(47px);
    opacity: 0.12;
  }
}
@keyframes rise {
  0%,
  100% {
    opacity: 0;
  }
  48% {
    opacity: 0.95;
    transform: translate(-9px, -26px);
  }
  100% {
    transform: translate(10px, -71px);
  }
}
</style>
