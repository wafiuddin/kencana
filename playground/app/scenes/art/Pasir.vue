<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'PasirScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient
        :id="id + '-sand'"
        gradientUnits="userSpaceOnUse"
        x1="249"
        y1="114"
        x2="342"
        y2="534"
      >
        <stop :stop-color="night ? '#4a332c' : '#c87c47'" />
        <stop offset=".42" :stop-color="night ? '#916247' : '#efb876'" />
        <stop offset="1" :stop-color="night ? '#58412c' : '#ffe2a3'" />
      </linearGradient>
      <linearGradient
        :id="id + '-sea'"
        gradientUnits="userSpaceOnUse"
        x1="352"
        y1="-47"
        x2="318"
        y2="198"
      >
        <stop :stop-color="night ? '#112d37' : '#155d66'" />
        <stop offset=".57" :stop-color="night ? '#1c4d53' : '#269792'" />
        <stop offset="1" :stop-color="night ? '#367d75' : '#99d6c1'" />
      </linearGradient>
      <linearGradient :id="id + '-whorl'" x2=".2" y2="1">
        <stop stop-color="#fff8cc" />
        <stop offset=".35" :stop-color="night ? '#eca562' : '#ffc579'" />
        <stop offset=".76" stop-color="#c05b31" />
        <stop offset="1" stop-color="#733027" />
      </linearGradient>
      <radialGradient :id="id + '-mouth'" cx=".31" cy=".18" r=".77">
        <stop stop-color="#6a1f1e" />
        <stop offset=".42" stop-color="#b33c2d" />
        <stop offset=".73" :stop-color="night ? '#de6750' : '#ff8961'" />
        <stop offset="1" stop-color="#ffc48c" />
      </radialGradient>
      <pattern :id="id + '-grains'" width="162" height="111" patternUnits="userSpaceOnUse">
        <path
          d="M8 10H9 M112 15H113 M24 84H26 M142 62H143 M151 50H154 M67 38H68 M73 45H78 M96 89H97 M135 22H138"
          stroke="#7a501d"
          stroke-width="3"
        />
        <path
          d="M13 14H15 M27 90H28 M59 42H61 M89 17H91M119 62H122 M133 78H134 M109 92H114"
          stroke="#fff6cd"
          stroke-width="3"
        />
      </pattern>
      <path
        :id="id + '-tide'"
        d="M-3000-560H3000V213H901Q788 182 752 223C679 255 653 187 589 208Q523 234 433 182T245 151Q143 180 53 129T-96 112H-3000Z"
      />
      <g :id="id + '-scallop'">
        <path
          d="M-12 7Q-50-26-22-31Q-21-45-9-40Q0-55 10-40Q23-44 22-30Q49-22 12 7L16 15H-15Z"
          :fill="'url(#' + id + '-whorl)'"
          stroke="#9c5230"
          stroke-width="3"
        />
        <path d="M-22-30L-5 5M-9-39L-2 5M10-40L2 5M22-29L6 5" stroke="#ffefd1" stroke-width="3" />
        <path d="M-11 7Q0 14 12 7" fill="none" stroke="#83322d" stroke-width="3" />
      </g>
      <g :id="id + '-spire'">
        <path
          d="M-70 13Q-46-17-33-36L-23-83L-4-59Q53-77 75-14L57 66Q23 102-70 13Z"
          :fill="'url(#' + id + '-whorl)'"
          stroke="#8c4027"
          stroke-width="4"
        />
        <path
          d="M-56 8Q-20-54 15-48M-29-41L-26-66M-37 23Q-13 2-5-29M-28 36Q5 6 14-24"
          stroke="#fff4c2"
          stroke-width="6"
          fill="none"
        />
        <path
          d="M-50 14Q-23-9-18-22M-17 48Q18 16 28-15"
          stroke="#a34b2b"
          stroke-width="6"
          fill="none"
        />
      </g>
    </defs>

    <path d="M-3000-500H3000V860H-3000Z" :fill="'url(#' + id + '-sand)'" />
    <path d="M-3000-500H3000V860H-3000Z" :fill="'url(#' + id + '-grains)'" opacity=".55" />
    <use :href="'#' + id + '-tide'" transform="translate(0 54)" fill="#703724" opacity=".23" />
    <use
      :href="'#' + id + '-tide'"
      transform="translate(0 36)"
      fill="#8e4121"
      opacity=".18"
      stroke="#ffeac4"
      stroke-width="5"
    />
    <g class="swash">
      <use :href="'#' + id + '-tide'" :fill="'url(#' + id + '-sea)'" />
      <use :href="'#' + id + '-tide'" fill="none" stroke="#dcf9dc" stroke-width="13" />
      <use
        :href="'#' + id + '-tide'"
        fill="none"
        stroke="#fffef9"
        stroke-width="24"
        stroke-dasharray="1 15 3 27 2 9 2 24 1 17"
        opacity=".63"
      />
      <use
        :href="'#' + id + '-tide'"
        fill="none"
        stroke="#d9ffeb"
        stroke-width="4"
        stroke-dasharray="45 14 65 46 127 12"
        transform="translate(-8 -22)"
        opacity=".84"
      />
      <use
        :href="'#' + id + '-tide'"
        fill="none"
        stroke="#b1ffe8"
        stroke-width="7"
        transform="translate(128 -109)"
        opacity=".46"
      />
      <path
        d="M-81 77Q51 36 139 90T371 110Q463 94 527 132T732 135"
        fill="none"
        stroke="#d4fff2"
        stroke-dasharray="57 42 11 21"
        stroke-width="3"
        opacity=".5"
      />
      <g fill="none" stroke="#eaffdc" stroke-width="3">
        <circle cx="63" cy="110" r="7" /><circle cx="112" cy="138" r="3" />
        <circle cx="222" cy="119" r="9" /><circle cx="238" cy="121" r="4" />
        <circle cx="481" cy="162" r="6" /><circle cx="522" cy="174" r="11" /><circle
          cx="541"
          cy="178"
          r="4"
        />
        <circle cx="581" cy="164" r="3" /><circle cx="616" cy="187" r="7" />
      </g>
    </g>
    <path
      d="M-80 323Q173 296 133 398T259 461Q413 397 527 506T781 530"
      fill="none"
      stroke="#ffe3a1"
      opacity=".61"
      stroke-width="7"
      stroke-dasharray="1 14"
    />
    <path
      d="M-80 319Q173 292 133 394T259 457Q413 393 527 502T781 526"
      fill="none"
      stroke="#925321"
      stroke-width="7"
      opacity=".74"
      stroke-dasharray="1 14"
    />
    <use :href="'#' + id + '-scallop'" transform="translate(78 308) rotate(-27) scale(.91)" />
    <use :href="'#' + id + '-scallop'" transform="translate(151 444) rotate(48) scale(.73)" />
    <use :href="'#' + id + '-scallop'" transform="translate(463 467) rotate(121)" />
    <g transform="translate(345 302) rotate(15)">
      <path
        d="M-229 19Q-157 2-77-12L200 31L236 44Q158 106 95 105Q-27 172-153 67Z"
        fill="#6d2e20"
        opacity=".47"
      />
      <path d="M-156 0Q-109 64-49 68L-20 0Z" fill="#7e3420" />
      <path
        d="M-232 0L-141-34L-124 43Z"
        :fill="'url(#' + id + '-whorl)'"
        stroke="#87341e"
        stroke-width="4"
      />
      <use :href="'#' + id + '-spire'" transform="translate(-171 -4) scale(.48)" />
      <use :href="'#' + id + '-spire'" transform="translate(-126 -10) scale(.78)" />
      <use :href="'#' + id + '-spire'" transform="translate(-67 -18) scale(1.07)" />
      <path
        d="M-74 38Q-19-39-17-79L-18-134L14-100Q50-112 73-84L103-107L108-65Q140-45 166-3Q198 20 232 17Q208 66 143 66Q17 140-74 38Z"
        :fill="'url(#' + id + '-whorl)'"
        stroke="#85351e"
        stroke-width="5"
      />
      <path
        d="M-55 31Q-9-17-8-79L-12-117L6-93Q34-104 54-83Q4-91 2-61Q-11 0-55 31M89-65L98-94L101-70Z"
        fill="#fff9ce"
      />
      <path d="M16-48Q58-112 128-33Q94-60 69-47L42-17Z" fill="#c45a2d" />
      <path d="M-58 64Q-14-26 46-56Q97-81 143-19Q101-43 75-19Q12 84-58 64" fill="#ffdc9c" />
      <path
        d="M-98 62C-46 31-40-18 1-45Q48-74 97-50L76-28Q58 2 112 23Q157 42 229 17L213 44Q174 69 111 84Q25 148-98 62Z"
        fill="#fff4d1"
        stroke="#b9693e"
        stroke-width="4"
      />
      <path
        d="M-76 60C-25 22-28-9 9-34Q37-50 68-44Q39 0 95 32Q152 60 205 34Q180 57 109 70Q27 118-76 60"
        :fill="'url(#' + id + '-mouth)'"
      />
      <path d="M-48 56Q-24 39 2-3Q21-31 48-29Q-24 42 65 59Q1 67-48 56" fill="#ffb084" />
      <path d="M-32 50Q7 32 27-9Q10 34 50 45Q22 33-32 50" fill="#fdddb6" />
      <path
        d="M-29 93Q30 108 93 77M76-31Q38 6 140 42"
        stroke="#fffef9"
        stroke-width="6"
        fill="none"
      />
      <path
        d="M-53 73L-41 63M-28 81L-19 71M-1 85L2 75M25 86L24 77M51 83L47 72M74 75L69 65M97 66L91 58"
        stroke="#ed925c"
        stroke-width="5"
        fill="none"
      />
    </g>
  </g>
</template>

<style scoped>
.swash {
  animation: roll 7s ease-in-out infinite;
}
@keyframes roll {
  0%,
  100% {
    transform: translate(13px, -22px);
  }
  50% {
    transform: translate(-13px, 24px);
  }
}
</style>
