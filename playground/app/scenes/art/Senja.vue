<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'SenjaScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="300">
        <stop :stop-color="night ? '#211935' : '#944868'" />
        <stop offset=".48" :stop-color="night ? '#553057' : '#f37964'" />
        <stop offset=".85" :stop-color="night ? '#ac4b62' : '#ffae6a'" />
        <stop offset="1" :stop-color="night ? '#f48a6a' : '#ffe499'" />
      </linearGradient>
      <radialGradient :id="id + '-glow'">
        <stop offset=".34" :stop-color="night ? '#ff8b5c' : '#ffe988'" stop-opacity=".9" />
        <stop offset="1" stop-color="#ffab5d" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="id + '-sun'" x2="0" y2="1">
        <stop :stop-color="night ? '#ffe7ab' : '#fffee0'" />
        <stop offset="1" :stop-color="night ? '#ff805c' : '#ffbd59'" />
      </linearGradient>
      <linearGradient :id="id + '-sea'" gradientUnits="userSpaceOnUse" y1="297" x2="0" y2="545">
        <stop :stop-color="night ? '#b75566' : '#fc8e65'" />
        <stop offset=".38" :stop-color="night ? '#5d3456' : '#b74e5a'" />
        <stop offset="1" :stop-color="night ? '#201935' : '#502843'" />
      </linearGradient>
      <path
        :id="id + '-frond'"
        d="M0 0C15-37 56-31 77 5L57-9L60-3L43-14L47-7L35-14L39-9L24-14L27-10L14-10Z"
      />
      <g :id="id + '-palm'">
        <path d="M8 3Q-3-102-53-155Q-13-95-7 3Z" />
        <g transform="translate(-52 -152)">
          <use :href="'#' + id + '-frond'" transform="rotate(-46) scale(.74 .65)" />
          <use :href="'#' + id + '-frond'" transform="rotate(-9)" />
          <use :href="'#' + id + '-frond'" transform="rotate(28) scale(.8)" />
          <use :href="'#' + id + '-frond'" transform="scale(-1 1) rotate(-33) scale(.86)" />
          <use :href="'#' + id + '-frond'" transform="scale(-1 1) rotate(11)" />
          <use :href="'#' + id + '-frond'" transform="scale(-1 1) rotate(46) scale(.8)" />
          <use :href="'#' + id + '-frond'" transform="scale(-1 1) rotate(79) scale(.58)" />
          <circle cy="2" r="6" />
        </g>
      </g>
      <path
        :id="id + '-tern'"
        d="M-48-19Q-14-18 1-2Q15-23 46-28Q24-20 14-4L7 0L2 6L-8 2L-15-5Q-32-16-48-19Z"
      />
      <path :id="id + '-star'" d="M0-10Q1-1 7 0Q1 1 0 10Q-1 1-7 0Q-1-1 0-10Z" />
    </defs>

    <path d="M-3000-260H3000V300H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <circle cx="330" cy="230" r="280" :fill="'url(#' + id + '-glow)'" />
    <g v-if="night" fill="#ffdfb7">
      <circle
        v-for="n in 50"
        :key="n"
        :cx="-130 + ((n * 67) % 900)"
        :cy="12 + ((n * n * 13) % 110)"
        :r="n % 2 ? 1 : 1.6"
      />
      <use :href="'#' + id + '-star'" x="153" y="79" />
      <use :href="'#' + id + '-star'" x="420" y="48" />
      <use :href="'#' + id + '-star'" x="520" y="119" />
    </g>
    <g transform="translate(330 230)" stroke="#ffedb0">
      <circle r="123" opacity=".63" />
      <circle r="129" stroke-dasharray="0 8" stroke-width="2.5" opacity=".65" />
      <circle r="110" :fill="'url(#' + id + '-sun)'" stroke-width="2" />
    </g>
    <g :fill="night ? '#bc546d' : '#ff8d60'" opacity=".76">
      <path
        d="M-230 179Q-82 130 68 167Q124 181 203 172Q157 184 78 184ZM390 147Q474 141 516 129T770 115Q657 114 569 135T390 147Z"
      />
      <path
        d="M386 222Q497 217 545 205T834 190Q635 204 563 215T386 222ZM-89 232Q37 210 138 224T280 236Q207 242 140 235T-89 232Z"
      />
    </g>
    <path
      d="M141 190H178M120 200H156M448 155H467M518 143H547M369 227H432M401 235H472M205 245H287M154 251H220M244 259H266"
      stroke="#ffddb0"
      stroke-width="2.5"
      opacity=".76"
    />
    <g class="flock" :fill="night ? '#261630' : '#592640'">
      <use :href="'#' + id + '-tern'" transform="translate(192 146) rotate(12) scale(.75)" />
      <use :href="'#' + id + '-tern'" transform="translate(256 184) rotate(-10)" />
      <use :href="'#' + id + '-tern'" transform="translate(334 161) rotate(9) scale(.46)" />
    </g>
    <path
      d="M-3000 210H-640L-322 160L-94 240Q-42 178 27 203L86 245Q125 219 169 249L184 246L212 264Q236 266 252 281L307 297H377L422 277L440 279Q487 229 519 254Q654 140 726 222L961 198H3000V305H-3000Z"
      :fill="night ? '#83405a' : '#d65d55'"
    />
    <path
      d="M-3000 238H-850Q-530 210-452 249L-162 193L-38 251Q9 200 70 243L103 260L118 257Q151 266 165 280Q212 278 246 300H-3000Z"
      :fill="night ? '#432545' : '#8f4054'"
    />
    <path d="M-3000 297H3000V800H-3000Z" :fill="'url(#' + id + '-sea)'" />
    <path
      v-for="n in 22"
      :key="n"
      :d="'M-1300 ' + (297 + n * 4 + n * n * 0.43) + 'h2500'"
      stroke="#ffc18e"
      :stroke-width="1 + n * 0.12"
      stroke-dasharray="64 42 22 86 8 14 29 120"
      :stroke-dashoffset="n * n * 9"
      opacity=".27"
    />
    <g stroke="#ffad6b">
      <path
        d="M231 298H432M268 306H399M245 313H369M303 321H396M273 331H352M295 344H387M274 354H355M314 369H391M266 388H349M309 410H377M268 442H301M333 462H384"
        stroke-width="5"
      />
      <g class="light" stroke="#fff0af">
        <path
          d="M229 298H436M260 306H384M238 314H315M330 314H373M294 322H363M304 331H359M313 345H374M284 355H340M314 369H355"
          stroke-width="4"
        />
        <path
          d="M296 387H335M322 410H357M243 421H265M292 431H316M341 462H357M280 498H314"
          stroke-width="3"
        />
      </g>
      <g class="light return" stroke="#ffd798" stroke-width="3">
        <path
          d="M237 326H271M283 337H303M350 339H388M245 348H267M357 357H373M273 373H297M319 381H339M367 396H398M289 402H315M351 430H379M305 454H323M269 478H335M399 478H410M314 511H366"
        />
      </g>
    </g>
    <g :fill="night ? '#2f1c3a' : '#69304c'">
      <path d="M-3000 261H-570L-240 217L-87 254Q-53 236 11 259T96 286Q123 283 176 315H-3000Z" />
      <path
        d="M426 307Q465 296 485 265Q503 266 535 239L610 256L675 224L729 261L919 231H3000V307Z"
      />
    </g>
    <path
      d="M448 313H665M490 326H560M35 321H139M132 331H167M469 339H524"
      stroke="#713351"
      stroke-width="4"
    />
    <g :color="night ? '#19152d' : '#40213b'" fill="currentColor">
      <use :href="'#' + id + '-palm'" transform="translate(584 356) scale(1.1)" />
      <use :href="'#' + id + '-palm'" transform="translate(601 345) scale(-.73 .8)" />
      <use :href="'#' + id + '-palm'" transform="translate(-42 350) scale(-.78 .82)" />
      <path
        d="M431 359L462 350L479 352L487 340L498 339Q505 323 516 327Q521 312 549 321Q559 304 568 316Q577 300 603 307Q609 290 636 299Q642 274 686 288Q706 259 752 284H3000V363Z"
      />
      <path
        d="M-3000 333H-1010L-715 254L-438 312Q-335 235-196 302Q-139 271-102 323Q-39 300-3 332L34 347L59 350L73 364H-3000Z"
      />
      <path
        d="M476 366H856M507 376H630M573 389H648M-124 369H93M-88 380H58"
        stroke="currentColor"
        stroke-width="5"
      />
    </g>
    <g fill="#fffad6">
      <use :href="'#' + id + '-star'" x="275" y="314" />
      <use :href="'#' + id + '-star'" x="365" y="344" />
      <use :href="'#' + id + '-star'" x="310" y="387" />
    </g>
  </g>
</template>

<style scoped>
.flock {
  animation: glide 7s ease-in-out infinite alternate;
}
.light {
  animation: shimmer 3.5s ease-in-out infinite alternate;
  transform-origin: 330px 297px;
}
.return {
  animation-delay: -3.5s;
}
@keyframes glide {
  from {
    transform: translate(-28px, 12px);
  }
  to {
    transform: translate(49px, -11px);
  }
}
@keyframes shimmer {
  from {
    opacity: 0.55;
    transform: scaleX(0.85);
  }
  to {
    opacity: 1;
    transform: scaleX(1.08);
  }
}
</style>
