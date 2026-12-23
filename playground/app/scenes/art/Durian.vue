<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'DurianScene' })
defineProps<{ night: boolean }>()
const id = useId()

const branches = [
  [15, 26, 3, 1.25],
  [62, 48, 64, 0.76],
  [641, 42, 166, 1.25],
  [505, 7, 115, 0.92],
  [616, 112, 86, 0.86],
]
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <radialGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" cx="417" cy="137" r="437">
        <stop :stop-color="night ? '#bdedca' : '#fffbd0'" />
        <stop offset=".32" :stop-color="night ? '#437c79' : '#eee57a'" />
        <stop offset=".7" :stop-color="night ? '#204049' : '#92bd49'" />
        <stop offset="1" :stop-color="night ? '#102d31' : '#4a8c3a'" />
      </radialGradient>
      <linearGradient :id="id + '-leaf'" x2=".82" y2=".38">
        <stop :stop-color="night ? '#0b3b34' : '#135335'" />
        <stop offset="1" :stop-color="night ? '#377745' : '#a5c62d'" />
      </linearGradient>
      <linearGradient :id="id + '-pith'" x2=".33" y2="1">
        <stop stop-color="#fffde2" />
        <stop offset=".67" stop-color="#fff4be" />
        <stop offset="1" stop-color="#edcb85" />
      </linearGradient>
      <radialGradient :id="id + '-gold'" cx=".37" cy=".29" r=".76">
        <stop stop-color="#ffed80" />
        <stop offset=".49" stop-color="#ffd338" />
        <stop offset=".81" stop-color="#ffab0d" />
        <stop offset="1" stop-color="#db7615" />
      </radialGradient>
      <g :id="id + '-leaflet'">
        <path d="M0 0Q47-55 137 1Q105 4 77 17Q27 40 0 0Z" :fill="'url(#' + id + '-leaf)'" />
        <path d="M0 0Q51-9 137 1Q105 4 77 17Q27 40 0 0Z" fill="#113d2d" opacity=".48" />
        <path
          d="M0 0Q49-9 116 0M34-4L53-17M51-4L77-15M66-4L93-9M25-2L44 15M47-4L64 11"
          fill="none"
          stroke="#eddb6b"
          stroke-width="1.7"
          opacity=".58"
        />
      </g>
      <g :id="id + '-sprig'">
        <path d="M0 0Q38 6 83 4" fill="none" stroke="#593f23" stroke-width="6" />
        <use :href="'#' + id + '-leaflet'" transform="translate(15 2) rotate(-43) scale(.85)" />
        <use :href="'#' + id + '-leaflet'" transform="translate(8 0) rotate(52) scale(.87)" />
        <use :href="'#' + id + '-leaflet'" transform="translate(58 4) rotate(-19) scale(.91)" />
        <use :href="'#' + id + '-leaflet'" transform="translate(70 4) rotate(23)" />
      </g>
      <g :id="id + '-spike'">
        <path d="M-20 7L2-29L20 7L0 17Z" fill="#416126" stroke="#26452b" stroke-width="2.5" />
        <path d="M-18 6L2-29L5 2Z" fill="#b2c338" />
        <path d="M2-29L18 6L5 2Z" fill="#748c2b" />
        <path d="M2-29L3-10L-7-15Z" fill="#e5df78" />
      </g>
      <g :id="id + '-rind'">
        <circle r="173" fill="#294421" />
        <use
          v-for="i in 36"
          :key="i"
          :href="'#' + id + '-spike'"
          :transform="`rotate(${i * 10}) translate(0 -171) scale(1 ${0.85 + ((i * 7) % 5) * 0.08})`"
        />
      </g>
      <g :id="id + '-hanging'">
        <path d="M0-62Q14 56-6 105" fill="none" stroke="currentColor" stroke-width="8" />
        <path
          d="M0 67L13 60L17 72L30 68L33 82L48 84L44 96L54 106L47 114L52 130L40 134L39 148L28 147L21 160L9 156L0 166L-9 155L-21 160L-29 147L-40 148L-40 134L-53 130L-48 115L-55 104L-43 96L-46 83L-34 82L-31 68L-16 71L-12 59Z"
          fill="currentColor"
        />
        <path
          d="M-32 95L-24 78L-17 94L-31 111L-39 101ZM-13 93L-3 72L7 92ZM9 90L20 78L28 101ZM-9 104L-21 128L-1 124Z"
          fill="#d9d854"
          opacity=".42"
        />
      </g>
    </defs>
    <path d="M-3000-600H3000V900H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <circle cx="390" cy="80" r="57" :fill="night ? '#efffe9' : '#fff9b4'" />
    <path
      d="M-3000 255H-410Q-157 115 57 255T406 246Q596 130 765 241T1054 190H3000V900H-3000Z"
      :fill="night ? '#1d4c4b' : '#7fab37'"
    />
    <g :fill="night ? '#153738' : '#457430'" opacity=".45">
      <g
        v-for="n in 18"
        :key="n"
        :transform="`translate(${n * 129 - 1045} ${331 + (n % 4) * 18}) scale(${n % 2 ? 1 : -1} .72)`"
      >
        <path
          d="M-18 245Q24 38-44-86L-199-178L-180-199L-27-130L59-301L73-265L-13-81L8-23L110-131L119-118L17 10L27 245Z"
        />
        <ellipse cx="-67" cy="-114" rx="144" ry="54" />
        <ellipse cx="88" cy="-151" rx="93" ry="64" />
      </g>
    </g>
    <g :color="night ? '#112b2b' : '#28552b'">
      <path
        d="M-56-200H34L58 56Q134 21 285-16L308-11Q214 7 60 99Q88 330 120 413H-96Q18 236 1 116Z M682-180H615L588 50Q562 31 432-7L414 5Q528 36 578 97Q573 283 519 418H701Q612 271 632 146L818-22L780-44L643 48Z"
        fill="currentColor"
      />
      <use :href="'#' + id + '-hanging'" transform="translate(146 104) rotate(8) scale(.84)" />
      <use :href="'#' + id + '-hanging'" transform="translate(488 65) rotate(-11) scale(.54)" />
      <use :href="'#' + id + '-hanging'" transform="translate(564 124) rotate(12) scale(.75)" />
    </g>
    <path
      d="M-3000 325H-409Q-254 259 15 328Q125 289 220 359Q461 308 572 332T917 310H3000V900H-3000Z"
      :fill="night ? '#0c302e' : '#235a31'"
    />
    <g
      v-for="([x, y, angle, size], i) in branches"
      :key="x"
      :transform="`translate(${x} ${y}) rotate(${angle}) scale(${size})`"
    >
      <use class="sway" :href="'#' + id + '-sprig'" :style="{ animationDelay: -i * 2.3 + 's' }" />
    </g>
    <g
      v-for="i in 17"
      :key="i"
      :transform="`translate(${i * 165 - 1388} 467) rotate(${i % 2 ? -59 : -116})`"
    >
      <use :href="'#' + id + '-sprig'" />
    </g>
    <path
      d="M-3000 414H-649Q-227 325 122 416T739 391Q855 362 1185 409H3000V900H-3000Z"
      :fill="night ? '#082621' : '#133f28'"
    />
    <path
      d="M-21 491Q193 327 609 410L583 427L647 435Q482 542 109 514L133 499L81 510Z"
      :fill="night ? '#1e5b45' : '#659531'"
    />
    <path
      d="M-21 491Q170 428 647 435Q482 542 109 514L133 499L81 510Z"
      :fill="night ? '#124033' : '#3e702d'"
    />
    <path
      d="M-36 499Q187 429 638 435M64 471L149 411M99 463L214 399M120 462L208 500M162 454L285 513M484 434L560 410M514 442L575 463"
      fill="none"
      stroke="#d8d95e"
      stroke-width="4"
      opacity=".68"
    />
    <ellipse cx="355" cy="454" rx="200" ry="39" fill="#072318" opacity=".56" />
    <g transform="translate(339 291) rotate(-19)">
      <g transform="scale(.94 1)">
        <use :href="'#' + id + '-rind'" transform="translate(0 10)" />
        <use :href="'#' + id + '-rind'" transform="translate(0 -12) rotate(5) scale(.94)" />
        <use :href="'#' + id + '-rind'" transform="translate(0 -26) scale(.87)" />
      </g>
      <path
        d="M-12-169Q-34-189-24-243Q-12-256 5-247Q-6-212 12-167Z"
        fill="#815024"
        stroke="#4a3928"
        stroke-width="5"
      />
      <path d="M-15-234Q-17-196-7-186L-5-209L-7-234" fill="#e1a447" />
      <ellipse cx="-10" cy="-243" rx="14" ry="6" fill="#ffd992" transform="rotate(-8 -10 -243)" />
      <g transform="translate(0 -25)">
        <path
          d="M-5-163C-84-164-153-91-148 4C-149 91-83 159-6 152C73 167 141 100 148 10C160-83 84-161 6-163Z"
          :fill="'url(#' + id + '-pith)'"
          stroke="#9ba43a"
          stroke-width="8"
        />
        <path
          d="M0-151Q-129-133-135-11M15-151Q112-126 127-59M-122 64Q-74 149-23 139M33 136Q115 106 129 38"
          fill="none"
          stroke="#fffdeb"
          stroke-width="7"
        />
        <path
          d="M-19-130C-148-102-156 91-23 129L-6 92L-8-111Z M10-128Q106-130 120-13C148 68 56 139 8 123L24 14L42-8L19-37Z"
          fill="#bd7629"
        />
        <path
          d="M-7-140L-17-107L-4-19L-22 73L-8 138L3 144L0 31L31 11L2 1L10-87Z"
          fill="#fffdeb"
        />
        <g :fill="'url(#' + id + '-gold)'" stroke="#cf7d15" stroke-width="2.5">
          <path
            d="M-24-135C-52-143-104-95-118-54C-130-24-123 3-118 17C-132 60-94 113-54 117Q-35 124-21 103C-8 90-15 67-23 49C-46 12-51-13-23-58C-10-81-6-117-24-135Z"
          />
          <path
            d="M15-135C62-146 101-100 115-66C130-23 107 14 81 14C56 22 12-9 14-36Q21-60 12-83Q4-117 15-135Z"
          />
          <path
            d="M109-3C131 11 104 91 72 103C40 125 8 117 9 95C-1 80 11 23 33 12Q49 2 65 11Q90 18 109-3Z"
          />
        </g>
        <g fill="#dc8412" opacity=".64">
          <path
            d="M-118 16Q-101 4-98-22Q-87-2-73 0Q-97-2-118 16ZM-98 3Q-85 9-90 40Q-94 14-98 3ZM-38-9Q-44 18-27 46Q-47 35-65 69Q-61 43-49 36Q-71 33-74 20Q-48 34-38-9Z"
          />
          <path
            d="M15-37Q43-53 57-41Q27-41 20-24ZM63 11Q82 2 70-28Q98-16 108-42Q100 9 63 11Z M54 11Q44 31 54 43Q32 29 54 11Z"
          />
        </g>
        <path
          d="M-36-122Q-73-114-89-78M-103-60L-107-49M-113 43Q-109 63-93 74M22-122Q53-130 79-98M88-88L93-79M28 52Q29 29 39 25M67 34L86 29"
          fill="none"
          stroke="#fff3a0"
          stroke-width="8"
        />
        <path
          d="M-56-89Q-82-65-82-40M-20 77Q-30 53-47 54M33-64Q40-82 39-91M25 74Q29 58 41 56M47-39Q65-30 60-20M-116-21L-112-31"
          fill="none"
          stroke="#fff6b8"
          stroke-width="3"
        />
      </g>
    </g>
    <use :href="'#' + id + '-sprig'" transform="translate(-54 550) rotate(-29) scale(1.32)" />
    <use :href="'#' + id + '-sprig'" transform="translate(726 530) rotate(202) scale(1.49)" />
  </g>
</template>

<style scoped>
.sway {
  animation: sway 8s ease-in-out infinite alternate;
}
@keyframes sway {
  0% {
    transform: rotate(-3deg);
  }
  60% {
    transform: rotate(5deg);
  }
  100% {
    transform: rotate(1deg);
  }
}
</style>
