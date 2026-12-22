<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'GambirScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g>
    <defs>
      <clipPath :id="id + '-frame'"><circle cx="330" cy="252" r="205" /></clipPath>
      <linearGradient :id="id + '-sky'" x2="0" y2="1">
        <stop :stop-color="night ? '#173736' : '#a9cf91'" />
        <stop offset="1" :stop-color="night ? '#4c7861' : '#ffe0a1'" />
      </linearGradient>
      <linearGradient :id="id + '-water'" x2="0" y2="1">
        <stop :stop-color="night ? '#446456' : '#9ab678'" />
        <stop offset="1" :stop-color="night ? '#0d3e31' : '#245a35'" />
      </linearGradient>
      <g :id="id + '-pack'">
        <path d="M0 0V-53L27-67H110V-15L85 0Z" fill="#9e4a1e" stroke="#542d18" stroke-width="3" />
        <path d="M0-53H85L110-67H27Z" fill="#ffc76e" />
        <path d="M0-53H85V0H0Z" fill="#df8d2f" />
        <path d="M4-40H81M4-36H81M4-20H81M4-16H81M5-8H78" stroke="#b86822" stroke-width="2" />
        <path
          d="M19 0V-53L46-67M63 0V-53L90-67M0-25H85L110-39"
          fill="none"
          stroke="#703c1e"
          stroke-width="7"
        />
        <path
          d="M19 0V-53L46-67M63 0V-53L90-67M0-25H85L110-39"
          fill="none"
          stroke="#ffdc8e"
          stroke-width="3"
        />
      </g>
      <g :id="id + '-leaf'">
        <path
          d="M0 0Q-50-3-38-65Q-31-101 0-133Q54-78 37-29Q28-3 0 0Z"
          fill="currentColor"
          stroke="#b7cb70"
          stroke-width="2.4"
        />
        <path
          d="M0-2V-129M0-23Q-24-34-31-51M0-46Q-25-58-30-80M0-75Q-16-83-20-98M0-25Q25-34 34-54M0-51Q23-67 26-83M0-79Q17-85 19-100"
          fill="none"
          stroke="#a4bc61"
          stroke-width="2"
        />
      </g>
      <g :id="id + '-flower'">
        <circle r="17" fill="#d49531" />
        <g v-for="n in 17" :key="n" :transform="'rotate(' + n * 21.175 + ')'">
          <path d="M4 6V24" stroke="#ffe8a7" stroke-width="2" />
          <circle cx="4" cy="21" r="3.4" fill="#fff5bf" />
          <circle cx="3" cy="12" r="2.5" fill="#ffce73" />
        </g>
      </g>
    </defs>
    <g :clip-path="'url(#' + id + '-frame)'">
      <path d="M115 40H545V240H115Z" :fill="'url(#' + id + '-sky)'" />
      <circle cx="372" cy="143" r="56" :fill="night ? '#fff8cd' : '#fff0aa'" />
      <circle cx="372" cy="143" r="65" fill="none" stroke="#fff3d4" opacity=".76" />
      <path
        d="M266 127H382M289 137H337M399 139H494M425 148H471"
        stroke="#fff7d5"
        opacity=".8"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        d="M112 98Q209 150 272 129L398 192L481 143L556 128V235H100Z"
        :fill="night ? '#345645' : '#90ae62'"
      />
      <path
        d="M110 128Q173 119 304 182L373 194Q400 193 471 159L550 140V234H100Z"
        fill="#4a7839"
      />
      <g stroke="#aac66c" fill="none" stroke-width="3" opacity=".9">
        <path
          v-for="n in 5"
          :key="n"
          :transform="'translate(0 ' + n * 9 + ')'"
          d="M140 132Q245 146 367 201M415 191Q481 165 550 144"
        />
      </g>
      <path
        d="M116 195Q210 180 273 210Q330 198 360 209Q384 181 419 193Q440 177 466 190Q486 155 502 173Q528 157 544 170V243H116Z"
        fill="#204f20"
      />
      <path
        d="M123 208Q276 195 362 230Q475 218 535 190V471H122Z"
        :fill="'url(#' + id + '-water)'"
      />
      <path
        class="gold"
        d="M351 236H402M356 244H394M334 254H402M369 279H397M344 287H355M252 364H310M236 386H340"
        stroke="#ffe09b"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d="M176 222H277M249 231H323M190 252H245M191 274H216M254 296H356M287 306H337M194 321H279M211 336H257M313 343H342M237 396H340M315 410H365M391 419H467M319 431H366"
        fill="none"
        stroke="#bfd699"
        stroke-width="2"
      />
      <g class="boat">
        <path
          d="M237 257Q291 268 343 254L326 273H254Z"
          fill="#603828"
          stroke="#ffca74"
          stroke-width="2"
        />
        <path
          d="M262 260Q267 221 300 237Q310 242 316 260Z"
          fill="#eaae52"
          stroke="#6e431b"
          stroke-width="2"
        />
        <path d="M278 260Q279 232 298 236Q316 237 316 260Z" fill="#6b3f17" />
      </g>
      <path d="M364 344V428H385V344M494 325V417H517V325" fill="#412d1c" />
      <path d="M371 352V423" stroke="#a36933" stroke-width="3" />
      <path d="M331 428H402M354 434H386" stroke="#a6c788" stroke-width="3" />
      <path
        d="M328 331L443 275H545V344L341 357Z"
        fill="#9c6138"
        stroke="#522d1b"
        stroke-width="3"
      />
      <path
        d="M357 333L463 275M400 334L511 275M454 334L550 285M499 334L543 307"
        stroke="#572d1d"
        stroke-width="3"
      />
      <path d="M328 331H553V351H328Z" fill="#683b20" stroke="#482719" stroke-width="2" />
      <path d="M329 331H547" stroke="#eab25e" stroke-width="4" />
      <use :href="'#' + id + '-pack'" transform="translate(356 322) scale(.93)" />
      <use :href="'#' + id + '-pack'" transform="translate(449 315) scale(.94)" />
      <use :href="'#' + id + '-pack'" transform="translate(398 264) scale(.93)" />
    </g>
    <g class="vine">
      <path
        d="M224 433Q117 221 195 111M171 254Q177 183 254 149M205 382Q199 335 269 317"
        stroke="#d9943c"
        stroke-width="7"
        fill="none"
      />
      <use
        :href="'#' + id + '-leaf'"
        transform="translate(169 194) rotate(-39) scale(.9)"
        color="#295824"
      />
      <use
        :href="'#' + id + '-leaf'"
        transform="translate(187 172) rotate(19) scale(.94)"
        color="#498238"
      />
      <use
        :href="'#' + id + '-leaf'"
        transform="translate(171 273) rotate(-67) scale(.95)"
        color="#386f35"
      />
      <use
        :href="'#' + id + '-leaf'"
        transform="translate(172 252) rotate(36) scale(.76)"
        color="#204f20"
      />
      <use
        :href="'#' + id + '-leaf'"
        transform="translate(200 375) rotate(-48) scale(1.07)"
        color="#19422e"
      />
      <use
        :href="'#' + id + '-leaf'"
        transform="translate(195 378) rotate(39) scale(.87)"
        color="#598233"
      />
      <use
        :href="'#' + id + '-leaf'"
        transform="translate(216 419) rotate(72) scale(.78)"
        color="#275329"
      />
      <use :href="'#' + id + '-flower'" transform="translate(259 149) scale(1.13)" />
      <use :href="'#' + id + '-flower'" transform="translate(267 317) scale(.82)" />
    </g>
  </g>
</template>

<style scoped>
.boat {
  animation: sail 13s ease-in-out infinite alternate;
}
.vine {
  transform-origin: 224px 433px;
  animation: breeze 7s ease-in-out infinite;
}
.gold {
  animation: shimmer 4s ease-in-out infinite;
}
@keyframes sail {
  from {
    transform: translate(-10px, 2px);
  }
  to {
    transform: translate(41px, -4px);
  }
}
@keyframes breeze {
  50% {
    transform: rotate(3deg);
  }
}
@keyframes shimmer {
  50% {
    opacity: 0.46;
    transform: translate(6px, 4px);
  }
}
</style>
