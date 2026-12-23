<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'EnggangScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <radialGradient :id="id + '-sky'" cx="324" cy="159" r="394" gradientUnits="userSpaceOnUse">
        <stop :stop-color="night ? '#a8d4db' : '#fff9ca'" />
        <stop offset=".54" :stop-color="night ? '#26718c' : '#ffc269'" />
        <stop offset="1" :stop-color="night ? '#152443' : '#eb7c47'" />
      </radialGradient>
      <linearGradient :id="id + '-ivory'" x2=".88" y2=".24">
        <stop stop-color="#f47c1b" />
        <stop offset=".36" stop-color="#ffc337" />
        <stop offset=".75" stop-color="#fff0a7" />
        <stop offset="1" stop-color="#fff9d7" />
      </linearGradient>
      <linearGradient :id="id + '-casque'" x2=".3" y2="1">
        <stop stop-color="#ffca23" />
        <stop offset=".37" stop-color="#fc7520" />
        <stop offset=".72" stop-color="#d3390e" />
        <stop offset="1" stop-color="#841622" />
      </linearGradient>
      <g :id="id + '-leaf'">
        <path d="M0 0Q-12-93 97-112Q89-19 0 0Z" fill="currentColor" />
        <path d="M0 0Q43-73 97-112Q89-19 0 0Z" fill="#92cf8e" opacity=".31" />
        <path
          d="M0 0Q26-38 77-95M19-27L20-54M37-50L46-84M51-64L74-68M27-37L57-42"
          fill="none"
          stroke="#d1ce72"
          stroke-width="1.8"
          opacity=".7"
        />
      </g>
      <g :id="id + '-tuft'">
        <use
          v-for="(angle, i) in [-112, -81, -45, -9, 31]"
          :key="angle"
          :href="'#' + id + '-leaf'"
          :transform="`rotate(${angle}) scale(${i % 2 ? 1 : 0.72})`"
        />
      </g>
      <path
        :id="id + '-ridge'"
        d="M-3000 430H-580Q-222 113-87 220Q-64 172-12 198Q29 155 60 210Q103 193 125 231Q180 207 195 262Q253 244 265 287Q319 256 344 294Q377 266 393 279Q412 237 469 249Q490 214 531 221Q556 185 607 201Q625 156 677 158Q742 88 919 180H3000V900H-3000Z"
      />
    </defs>
    <path d="M-3000-480H3000V900H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <circle cx="305" cy="189" r="174" :fill="night ? '#cae9e8' : '#fff7bd'" />
    <path
      d="M76 132H207M57 145H169M507 88H673M559 76H720"
      fill="none"
      stroke="#ffeebf"
      stroke-width="4"
      opacity=".62"
    />
    <use :href="'#' + id + '-ridge'" :fill="night ? '#17445d' : '#aa6740'" opacity=".72" />
    <use
      :href="'#' + id + '-ridge'"
      transform="translate(657 58) scale(-1 1)"
      :fill="night ? '#153450' : '#486852'"
    />
    <use
      :href="'#' + id + '-ridge'"
      transform="translate(-57 117)"
      :fill="night ? '#092937' : '#1e5248'"
    />
    <g :color="night ? '#163b43' : '#346546'">
      <use :href="'#' + id + '-tuft'" transform="translate(44 -40) rotate(163) scale(1.5)" />
      <use :href="'#' + id + '-tuft'" transform="translate(680 4) rotate(-121) scale(1.04)" />
      <use :href="'#' + id + '-tuft'" transform="translate(6 337) rotate(35)" />
      <use :href="'#' + id + '-tuft'" transform="translate(668 349) rotate(-35) scale(.8)" />
    </g>
    <g transform="translate(205 284) rotate(37)">
      <path
        d="M-11 0H93L87 237Q85 258 66 246Q42 272 24 256Q1 265-5 241Z"
        fill="#fff3cc"
        stroke="#14263a"
        stroke-width="3"
      />
      <path d="M-8 152Q37 167 89 151V202Q43 222-6 202Z" fill="#101c2e" />
      <path d="M19 105L24 253M66 109V244" stroke="#825d37" stroke-width="2.5" opacity=".68" />
    </g>
    <path
      d="M-3000 317Q-845 139-81 289Q-29 320 41 315Q248 303 378 380Q531 392 783 310L1071 407H3000V900H1005Q854 510 754 403Q513 459 365 432Q233 377 93 379Q-11 376-73 343L-3000 377Z"
      :fill="night ? '#351f2b' : '#63331f'"
    />
    <path
      d="M-124 290Q-47 344 69 326Q210 312 360 381Q519 402 730 337"
      fill="none"
      :stroke="night ? '#8b5440' : '#ba6435'"
      stroke-width="15"
    />
    <path
      d="M-28 354Q20 367 86 360M304 386Q371 410 407 407T497 410M493 425Q610 413 661 389"
      fill="none"
      stroke="#cb9860"
      stroke-width="4"
      opacity=".7"
    />
    <g fill="none" stroke="#374353" stroke-width="15">
      <path d="M292 290L271 349L289 366M330 283L318 351L342 383" />
      <g
        v-for="i in [0, 1, 2]"
        :key="i"
        :transform="`translate(${i * 12} ${i * 5})`"
        stroke-width="8"
      >
        <path d="M267 372Q262 341 284 359M324 395Q311 353 342 375" stroke="#1b2531" />
        <path d="M265 362Q266 344 284 359M320 380Q318 361 342 375" stroke="#a6a791" />
      </g>
    </g>
    <path d="M311 166Q413 273 313 339Q281 350 242 329L190 384L134 355L215 268Z" fill="#fff1d4" />
    <path
      d="M269 114Q232 141 192 232L172 315L211 322Q297 266 361 293Q379 258 354 192L325 129Z"
      fill="#0a1627"
    />
    <path
      d="M274 156C174 160 189 258 111 320Q138 318 146 313L90 356Q107 356 132 350L104 377Q305 344 314 230Q319 158 274 156Z"
      fill="#182a40"
      stroke="#0c1626"
      stroke-width="4"
    />
    <path
      d="M123 359Q263 283 273 188Q268 270 187 339Q257 298 286 232Q268 286 230 315Q273 291 299 240Q268 334 123 359M145 330Q204 283 229 212Q218 266 145 330"
      fill="#0a1423"
    />
    <path
      d="M260 173Q211 181 191 268L224 226L211 263L242 232L239 257Q281 223 285 193Z"
      fill="#244455"
    />
    <path
      d="M273 166Q227 169 208 213M250 197Q238 217 216 230M269 209Q261 226 244 235M196 264Q183 292 148 311M237 273Q217 307 178 324"
      stroke="#5b8d96"
      stroke-width="3"
      fill="none"
    />
    <g class="nod">
      <path
        d="M249 157Q274 62 350 96Q388 107 389 158L354 203L355 222L335 209L338 235L310 212L304 230L276 192L255 196Z"
        fill="#0a1627"
      />
      <path
        d="M254 153Q278 77 341 97Q288 103 254 153M270 156Q281 120 308 118Q292 128 270 156"
        fill="#315164"
      />
      <path
        d="M359 180Q352 156 358 132Q449 80 529 133Q575 164 592 239Q544 184 450 192Q387 206 359 180Z"
        :fill="'url(#' + id + '-ivory)'"
        stroke="#71351d"
        stroke-width="2"
      />
      <path
        d="M358 169Q403 179 451 169Q543 155 592 239Q543 184 450 192Q389 206 359 180Z"
        fill="#eba549"
      />
      <path
        d="M357 165Q397 177 443 166Q546 148 592 239Q542 157 446 171Q389 185 357 165"
        fill="#4e2a23"
      />
      <path d="M367 132Q487 74 560 176Q501 121 412 138Z" fill="#fff8cc" />
      <path
        d="M345 114C379 62 443 116 497 29Q522 85 467 116L387 133Q363 140 345 114Z"
        :fill="'url(#' + id + '-casque)'"
        stroke="#843719"
        stroke-width="2.2"
      />
      <path d="M355 121C392 97 461 116 491 45Q469 105 397 111Q364 117 355 121" fill="#ffdc50" />
      <path d="M364 131Q421 120 465 119Q411 118 363 129" fill="#261524" />
      <path
        d="M346 110Q355 119 369 120L355 132L353 151L347 163L352 182L329 189L304 173L298 133Z"
        fill="#111d2c"
      />
      <path
        d="M303 134Q324 113 348 128M307 158Q323 170 340 158"
        stroke="#e9d8a3"
        fill="none"
        stroke-width="3.4"
      />
      <circle cx="326" cy="143" r="17" fill="#e15018" stroke="#ffb131" stroke-width="4" />
      <circle cx="329" cy="142" r="10.5" fill="#080e1a" />
      <circle cx="333" cy="137" r="4" fill="#ffffff" />
    </g>
    <use
      v-for="n in 14"
      :key="n"
      :href="'#' + id + '-tuft'"
      :transform="`translate(${n * 141 - 1130} ${590 - (n % 3) * 18}) rotate(${(n % 4) * 22 - 33}) scale(${0.82 + (n % 3) * 0.16})`"
      :color="night ? '#09262e' : '#0b403a'"
    />
  </g>
</template>
<style scoped>
.nod {
  transform-origin: 304px 186px;
  animation: nod 8s ease-in-out infinite;
}
@keyframes nod {
  18%,
  53%,
  79% {
    transform: rotate(-3deg);
  }
  39% {
    transform: rotate(9deg);
  }
  66% {
    transform: rotate(1deg);
  }
}
</style>
