<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ name: 'BelianScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g transform="translate(330 252)">
    <defs>
      <g :id="id + '-tree'">
        <path d="M-45 22Q-13-21-9-115L-18-315H17L2-202L15-76Q26 5 58 12L22 10L2-19L2 17L-8-13Z" />
        <path d="M-11-146Q-138-227-130-291Q-104-216-4-184M1-132Q29-218 123-282Q39-178 11-97Z" />
        <path
          d="M-124-228Q-213-236-143-301Q-153-339-65-342Q-14-395 51-346Q142-358 126-308Q192-276 128-235Q53-202 14-247Q-66-213-124-228"
        />
      </g>
      <g :id="id + '-fern'">
        <path
          d="M0 0Q-28-41-103-34Q-72-72-11-31Q-52-73-41-103Q-3-93 9-43Q0-115 34-123Q64-83 25-39Q73-93 95-72Q81-35 42-27Q102-46 119-13Q57-18 38 2Z"
        />
        <path
          d="M-81-44Q-43-44 7-13M-32-84L5-29M33-106L17-34M80-65L38-34"
          fill="none"
          stroke="#e59a60"
          stroke-width="2"
          opacity=".37"
        />
      </g>
      <linearGradient :id="id + '-sky'" x2="0" y2="1">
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
    <g>
      <path d="M-3350-550H3000V258H-3350Z" :fill="'url(#' + id + '-sky)'" />
      <circle cx="103" cy="-104" r="44" :fill="night ? '#fff2d8' : '#ffecb2'" />
      <circle
        cx="103"
        cy="-104"
        r="63"
        fill="none"
        stroke="#fff6c9"
        stroke-width="2"
        opacity=".31"
      />
      <path
        d="M-3350 40H-677L-566-45L-389 6L-256-14L-170-63L-71-62L35-19L139-54L220-23L269-53L460-136L727-48L983-93H3000V340H-3350Z"
        fill="#7e3841"
        opacity=".52"
      />
      <g :fill="night ? '#21182c' : '#6d3042'" opacity=".75">
        <use
          v-for="i in 14"
          :key="i"
          :href="'#' + id + '-tree'"
          :transform="
            'translate(' +
            (i * 121 - 812) +
            ' 161) scale(' +
            (0.82 + (i % 3) * 0.1) +
            ' ' +
            (0.49 + (i % 4) * 0.065) +
            ')'
          "
        />
      </g>
      <path
        d="M-3350 28H-760L-683 50Q-472-136-239 24Q-179-51-101 33Q-87-14-10 41Q40-8 97 5Q105-44 136-21Q173-57 240-49Q390-126 672-41H3000V420H-3350Z"
        :fill="night ? '#25182c' : '#4b2936'"
      />
      <g fill="#2f1828">
        <use :href="'#' + id + '-tree'" transform="translate(329 150) scale(1.28 1.32)" />
        <use :href="'#' + id + '-tree'" transform="translate(-302 156) scale(-.9 1.4)" />
      </g>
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
        d="M179-378L-241 199H-161L222-378ZM197-380L-97 201H-74L227-380Z"
        :fill="night ? '#fbe1ca' : '#ffd58b'"
      />
      <path
        fill="#251521"
        d="M-3350 195H-914Q-641 109-534 183Q-432 126-218 136Q-140 131-90 162T210 130Q312 98 440 151H3000V670H-3350Z"
      />
      <path
        fill="#1c101d"
        d="M-339-470L-230-375Q-153-173-254 151L-291 194L-221 177L-204 160L-184 195L-196 153L-168 114Q-95-219-259-440ZM206-537Q310-125 206 128L164 164L205 149L207 166L226 151L302 172L271 125Q242-9 356-541Z"
      />
      <path
        d="M-214-180Q-152-92-206 97Q-132-54-214-180M266-217Q280-3 217 120Q293 0 266-217"
        fill="#bc6737"
        opacity=".48"
      />
      <path
        d="M-55 153L74 156L34 167L63 171L-83 193L62 226L122 276H-157L-235 213L-73 185L-15 171L-43 166Z"
        fill="#a65739"
        opacity=".76"
      />
      <path
        d="M-129 221L14 250M-69 196L-24 202M-208 220L-11 260M-12 166H23"
        fill="none"
        stroke="#e18f52"
        stroke-width="3"
        opacity=".75"
      />
      <g fill="#271621">
        <use
          :href="'#' + id + '-branch'"
          transform="translate(-157 164) rotate(-108) scale(.75)"
        />
        <use :href="'#' + id + '-branch'" transform="translate(186 87) rotate(86) scale(.76)" />
        <g class="boughs">
          <use :href="'#' + id + '-branch'" transform="translate(-210 -246) rotate(-48)" />
          <use :href="'#' + id + '-branch'" transform="translate(-110 -241) rotate(19)" />
          <use
            :href="'#' + id + '-branch'"
            transform="translate(-71 -223) rotate(-32) scale(.76)"
          />
          <use :href="'#' + id + '-branch'" transform="translate(253 -142) scale(-.91 .91)" />
        </g>
      </g>
      <g :fill="night ? '#160e1b' : '#331621'">
        <use
          v-for="i in 7"
          :key="i"
          :href="'#' + id + '-fern'"
          :transform="
            'translate(' +
            (i * 168 - 578) +
            ' ' +
            (231 + (i % 2) * 42) +
            ') scale(' +
            (i % 2 ? 1 : -1) +
            ' ' +
            (0.47 + (i % 3) * 0.25) +
            ')'
          "
        />
      </g>
      <path
        d="M-3350 222H-1208Q-806 76-438 228L-367 186L-137 245L-36 291L89 249Q195 156 524 178H3000V670H-3350Z"
        fill="#140e1a"
      />
      <g fill="#140e1a">
        <use
          v-for="i in 15"
          :key="i"
          :href="'#' + id + '-fern'"
          :transform="
            'translate(' +
            (i * 154 - 1595) +
            ' ' +
            (256 + (i % 3) * 23) +
            ') scale(' +
            (i % 2 ? 1 : -0.9) +
            ' ' +
            (0.46 + (i % 4) * 0.12) +
            ')'
          "
        />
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
