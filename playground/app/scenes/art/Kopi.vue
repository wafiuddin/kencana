<script setup lang="ts">
import { useId } from 'vue'
import TimberBench from '../backdrops/TimberBench.vue'

defineOptions({ name: 'KopiScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient :id="id + '-dawn'" gradientUnits="userSpaceOnUse" x2="0" y2="260">
        <stop :stop-color="night ? '#171c39' : '#ae4b25'" />
        <stop offset=".66" :stop-color="night ? '#594053' : '#ef8950'" />
        <stop offset="1" :stop-color="night ? '#ca7054' : '#ffdd89'" />
      </linearGradient>
      <linearGradient :id="id + '-china'">
        <stop stop-color="#6ea897" />
        <stop offset=".12" :stop-color="night ? '#99c6ad' : '#d3eed5'" />
        <stop offset=".28" :stop-color="night ? '#f1f6cf' : '#ffffe9'" />
        <stop offset=".6" :stop-color="night ? '#aed4bf' : '#f9ffdb'" />
        <stop offset=".93" :stop-color="night ? '#40756f' : '#76aa91'" />
        <stop offset="1" stop-color="#add7ac" />
      </linearGradient>
      <linearGradient :id="id + '-coffee'" x2=".22" y2="1">
        <stop stop-color="#160e19" />
        <stop offset=".65" stop-color="#3e1a15" />
        <stop offset="1" stop-color="#883d23" />
      </linearGradient>
      <g :id="id + '-bean'">
        <ellipse rx="19" ry="12" fill="#572319" stroke="#3a1415" stroke-width="3" />
        <path d="M-18 2Q-10 6 1 0T18-1" fill="none" stroke="#260d14" stroke-width="4" />
        <path d="M-14-4Q-8-11 3-8M6 1L13-1" fill="none" stroke="#cb7840" stroke-width="2" />
      </g>
      <g :id="id + '-flower'">
        <path
          v-for="i in 6"
          :key="i"
          :transform="'rotate(' + i * 60 + ')'"
          d="M0-4Q-14-12 0-20Q14-12 0-4"
          fill="#126754"
        />
        <circle r="3" fill="#ad522e" />
      </g>
      <g :id="id + '-boat'">
        <path d="M-72 0Q16 10 73-8L56 14H-56Z M-32 0V-27H11V2Z" fill="#552332" />
        <path d="M-40-24L-29-32H12L19-24Z M-23-19H0V-10H-23Z" fill="#f6a84b" />
        <path d="M24 0V-75L-33-31 M24-75L65-8" fill="none" stroke="#552332" stroke-width="3" />
        <path d="M24-72H51L44-65L51-60H24Z" fill="#992c1b" />
      </g>
    </defs>

    <path d="M-3000-500H3000V375H-3000Z" :fill="'url(#' + id + '-dawn)'" />
    <circle cx="502" cy="136" r="67" fill="#ffc377" opacity=".24" />
    <circle cx="502" cy="136" r="51" :fill="night ? '#ffeace' : '#fff3ae'" />
    <path
      d="M442 144H586M560 152H630M50 127H192M-68 135H87"
      stroke="#ffdda4"
      stroke-width="3"
      opacity=".6"
    />
    <path
      d="M-3000 210H-180Q-70 132 65 194T250 197Q357 132 469 202T726 182H3000V279H-3000Z"
      :fill="night ? '#402638' : '#b55230'"
      opacity=".66"
    />
    <path d="M-3000 255H3000V353H-3000Z" :fill="night ? '#533142' : '#da773e'" />
    <path
      d="M-129 265H124M103 298H210M468 264H605M520 273H723M544 304H685M58 321H132"
      stroke="#ffcc7b"
      stroke-width="4"
    />
    <use :href="'#' + id + '-boat'" transform="translate(532 249) scale(.92)" />
    <use :href="'#' + id + '-boat'" transform="translate(109 266) scale(-.76 .76)" />
    <path d="M-3000-500H3000V30H-3000Z M4 20H46V370H4ZM603 20H657V370H603Z" fill="#50212a" />
    <path d="M-3000 30H3000M43 28V340M606 28V340" stroke="#9b4b2a" stroke-width="11" />
    <path d="M55 116V46H127Q107 105 55 116ZM594 116V46H522Q542 105 594 116Z" fill="#70312a" />
    <path d="M-3000 346H3000" stroke="#4e2023" stroke-width="22" />
    <TimberBench :night="night" transform="translate(0 351)" />

    <ellipse cx="336" cy="437" rx="254" ry="63" fill="#341222" opacity=".59" />
    <path d="M83 405Q100 485 325 485Q550 485 567 405Z" :fill="'url(#' + id + '-china)'" />
    <ellipse
      cx="325"
      cy="402"
      rx="242"
      ry="65"
      :fill="'url(#' + id + '-china)'"
      stroke="#ffeabc"
      stroke-width="5"
    />
    <ellipse cx="325" cy="402" rx="226" ry="55" fill="none" stroke="#126754" stroke-width="4" />
    <ellipse cx="325" cy="404" rx="180" ry="40" fill="#54927a" opacity=".67" />
    <ellipse cx="318" cy="403" rx="130" ry="28" fill="#184539" opacity=".77" />

    <path d="M448 266C543 185 595 343 420 374" stroke="#498574" stroke-width="40" fill="none" />
    <path
      d="M448 260C543 179 595 337 420 368"
      :stroke="'url(#' + id + '-china)'"
      stroke-width="32"
      fill="none"
    />
    <path d="M479 232Q515 224 526 250" stroke="#fff9db" stroke-width="5" fill="none" />
    <ellipse cx="306" cy="396" rx="101" ry="25" :fill="'url(#' + id + '-china)'" />
    <path d="M146 224Q153 404 306 404Q459 404 466 224Z" :fill="'url(#' + id + '-china)'" />
    <path
      d="M151 268C223 313 389 313 461 268M203 370Q306 407 409 370"
      stroke="#126754"
      stroke-width="5"
      fill="none"
    />
    <path d="M154 278C223 323 389 323 458 278" stroke="#126754" stroke-width="2" fill="none" />
    <g v-for="d in [-1, 1]" :key="d" :transform="'translate(306 348) scale(' + d + ' 1)'">
      <path
        d="M26 0Q51 11 78-10 M83 10Q55 24 42 5 M65-2Q70-28 95-23Q91-7 65-2 M34 1Q30-17 50-20Q51-8 34 1"
        fill="#147658"
      />
      <path d="M21 0Q49 14 80-12" fill="none" stroke="#126754" stroke-width="3" />
    </g>
    <use :href="'#' + id + '-flower'" transform="translate(306 348) scale(1.38)" />
    <ellipse
      cx="306"
      cy="224"
      rx="161"
      ry="59"
      fill="#8cb39b"
      stroke="#fffee2"
      stroke-width="8"
    />
    <ellipse
      cx="306"
      cy="227"
      rx="148"
      ry="47"
      :fill="'url(#' + id + '-coffee)'"
      stroke="#8e4623"
      stroke-width="4"
    />
    <path
      d="M174 236C165 201 303 182 385 205S385 263 297 256C202 248 208 215 286 214S355 240 313 238Q279 235 294 225Q259 231 285 242C339 262 412 221 337 210S185 231 227 252Q194 246 207 227T280 200Q206 204 174 236"
      fill="#f2b569"
    />
    <path
      d="M198 217Q245 186 345 202M330 251Q407 251 406 227M248 235Q234 218 285 215"
      fill="none"
      stroke="#fff0b1"
      stroke-width="4"
    />
    <g fill="#dda364">
      <circle cx="386" cy="217" r="5" /><circle cx="399" cy="219" r="2" />
      <circle cx="216" cy="240" r="3" /><circle cx="413" cy="239" r="3" />
    </g>
    <use :href="'#' + id + '-bean'" transform="translate(498 484) rotate(24)" />
    <use :href="'#' + id + '-bean'" transform="translate(536 462) rotate(-34)" />
    <use :href="'#' + id + '-bean'" transform="translate(568 480) rotate(54)" />
    <g fill="#fff9d5">
      <path class="steam" d="M304 197C239 121 345 148 299 45C379 123 270 141 304 197" />
      <path class="steam" d="M246 197C193 160 265 136 228 87C295 142 215 153 246 197" />
      <path class="steam" d="M363 201C314 147 378 141 367 99C409 149 338 157 363 201" />
    </g>
  </g>
</template>

<style scoped>
.steam {
  animation: curl 4s ease-in-out infinite;
}
.steam:nth-child(2) {
  animation-delay: -1.5s;
}
.steam:nth-child(3) {
  animation-delay: -2.7s;
}
@keyframes curl {
  0%,
  100% {
    opacity: 0.52;
    transform: translateY(4px);
  }
  50% {
    opacity: 0.88;
    transform: translate(20px, -30px) skewX(-9deg);
  }
}
</style>
