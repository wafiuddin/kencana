<script setup lang="ts">
import { useId } from 'vue'

defineProps<{ night: boolean; tree: 'delima' | 'orkid' | 'kenanga' }>()
const id = useId()
const palettes = {
  delima: ['#efb3b4', '#5c2336', '#946255', '#66383e', '#381b25'],
  orkid: ['#e1b4dd', '#481938', '#6b887c', '#235c56', '#0b3f42'],
  kenanga: ['#f7df85', '#2a301e', '#92a355', '#426334', '#173b2e'],
}
</script>

<template>
  <g>
    <defs>
      <linearGradient :id="id + '-light'" gradientUnits="userSpaceOnUse" x2="0" y2="488">
        <stop offset=".36" :stop-color="palettes[tree][night ? 1 : 0]" />
        <stop offset="1" :stop-color="night ? '#505541' : '#fff3c4'" />
      </linearGradient>
      <g :id="id + '-sprig'" fill="currentColor">
        <path d="M0 0Q26-137 122-179Q41-134 10 0Z" />
        <path
          d="M32-75Q-26-113-8-166Q22-158 32-75M63-118Q33-141 56-195Q81-167 63-118M31-74Q79-121 158-91Q129-50 31-74M62-117Q125-166 172-137Q128-103 62-117M109-170Q138-225 199-216Q189-179 109-170"
        />
        <path
          d="M31-74L-2-146M62-118L56-170M31-74L126-88M62-118L148-133M109-170L174-204"
          stroke="#eddf92"
          opacity=".46"
          stroke-width="2"
        />
      </g>
      <g :id="id + '-shrub'">
        <use :href="'#' + id + '-sprig'" transform="scale(-.88 .88)" />
        <use :href="'#' + id + '-sprig'" transform="rotate(-21) scale(.75)" />
        <use :href="'#' + id + '-sprig'" transform="rotate(31)" />
        <g :fill="palettes[tree][0]">
          <circle cx="132" cy="-85" r="7" />
          <circle cx="125" cy="-101" r="5" />
          <circle cx="146" cy="-95" r="6" />
        </g>
      </g>
    </defs>
    <path d="M-3000-260H3000V488H-3000Z" :fill="'url(#' + id + '-light)'" />
    <circle
      :cx="tree === 'delima' ? 592 : 83"
      :cy="tree === 'kenanga' ? 139 : 190"
      :r="tree === 'orkid' ? 70 : 52"
      :fill="night ? '#fff8e0' : '#fff1c4'"
    />
    <path
      d="M-173 176H88M-61 186H23M79 205H187M547 126H729M624 114H780"
      stroke="#fff6d7"
      opacity=".68"
      stroke-width="3"
      stroke-linecap="round"
    />
    <path
      d="M-3000 271H-963Q-810 160-657 240T-155 237Q-37 194 96 282T467 275Q712 180 911 254H3000V480H-3000Z"
      :fill="palettes[tree][2]"
      opacity=".44"
    />
    <path
      d="M-3000 349H-1124Q-981 211-789 301T-186 297Q-65 254 149 345T490 328Q776 138 996 284H3000V533H-3000Z"
      :fill="palettes[tree][2]"
    />
    <g :color="palettes[tree][3]">
      <use
        v-for="[x, y, size] in [
          [-1061, 412, 1.5],
          [-863, 452, 0.86],
          [-626, 446, 0.65],
          [-63, 444, 1.11],
          [102, 447, 0.62],
          [480, 432, 0.59],
          [686, 438, 1.22],
          [957, 435, 1.62],
        ]"
        :key="x"
        :href="'#' + id + '-shrub'"
        :transform="'translate(' + x + ' ' + y + ') scale(' + size + ')'"
      />
    </g>
    <path
      d="M-3000 362H-989Q-714 451-412 398T163 410Q310 460 521 390T1073 371H3000V800H-3000Z"
      :fill="palettes[tree][3]"
    />
    <path
      d="M-3000 415H-989Q-786 395-680 453T-93 442Q64 405 263 472T671 439Q808 365 1326 406H3000V800H-3000Z"
      :fill="palettes[tree][4]"
    />
    <g :color="palettes[tree][4]">
      <use
        v-for="n in 10"
        :key="n"
        :href="'#' + id + '-shrub'"
        :transform="
          'translate(' + (n * 221 - 1314) + ' 571) scale(' + ((n % 3) * 0.2 + 0.71) + ')'
        "
      />
    </g>
    <g :color="palettes[tree][2]">
      <use
        v-for="n in 10"
        :key="n"
        :href="'#' + id + '-sprig'"
        :transform="
          'translate(' + (n * 221 - 1194) + ' 573) rotate(' + ((n % 4) * 23 - 60) + ') scale(.58)'
        "
      />
    </g>
    <path
      v-if="night"
      d="M-3000 258Q-722 373-3 298T823 249H3000V800H-3000Z"
      fill="#150a24"
      opacity=".24"
    />
  </g>
</template>
