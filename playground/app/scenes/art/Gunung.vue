<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'GunungScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="288">
        <stop offset=".31" :stop-color="night ? '#0a2434' : '#9fbcc9'" />
        <stop offset=".8" :stop-color="night ? '#587f96' : '#ffdab0'" />
        <stop offset="1" :stop-color="night ? '#aac5be' : '#ffe8b6'" />
      </linearGradient>
      <g :id="id + '-pine'">
        <path
          d="M0-131L-18-90L-6-97L-24-64L-10-69L-31-33L-13-41L-36-9Q-8-16 0-11Q15-15 35-7L15-42L32-33L10-70L25-64L5-96L17-90Z"
        />
        <path d="M0-106V0" stroke="currentColor" stroke-width="6" />
        <path
          d="M1-123L1-104L10-96ZM2-91L7-79L17-71ZM7-61L6-53L24-41ZM3-37L9-23L22-18Z"
          fill="#9fbba2"
          opacity=".46"
        />
      </g>
      <g :id="id + '-mist'">
        <path d="M6 0Q51-17 83-12Q126-34 187-16Q246-18 264 0L151 6L54 4Z" fill="#e0eef3" />
        <path d="M50 12H189M208 12H228M21 20H130" stroke="#ebf4f1" stroke-width="2" />
      </g>
    </defs>
    <g>
      <path d="M-3000-260H3000V288H-3000Z" :fill="'url(#' + id + '-sky)'" />
      <circle
        cx="390"
        cy="170"
        r="68"
        fill="none"
        stroke="#ffe7b7"
        stroke-dasharray="2 7"
        stroke-width="2"
        opacity=".8"
      />
      <circle cx="390" cy="170" r="54" :fill="night ? '#d9eff7' : '#ffe3a5'" />
      <circle cx="390" cy="170" r="46" :fill="night ? '#f0fbff' : '#f69e76'" />
      <path
        d="M120 144H257M245 124H316M190 150H240M419 157H476M431 164H554"
        stroke="#f9f4df"
        stroke-width="2"
      />
      <circle
        v-for="i in night ? 97 : 0"
        :key="i"
        :cx="-1078 + ((i * 91) % 2060)"
        :cy="50 + ((i * i * 11) % 80)"
        r="1.3"
        fill="#eaf7ff"
      />
      <path
        d="M-3000 146H-1130L-890 218L-797 166L-772 178L-624 141L-442 216L-225 164L-131 193L-21 121L31 164L51 154L98 217L191 142L233 162L269 143L346 207L398 171L416 177L460 153L561 181L659 108L721 142L755 127L866 196H3000V357H-3000Z"
        fill="#99aeb3"
      />
      <path
        d="M-3000 204H-973L-938 192L-908 130L-860 108L-813 171L-774 166L-719 239L-500 172L-288 211L-142 136L-36 200L38 178L116 236L201 180L263 229L388 197L459 167L483 182L548 162L622 199L652 177L716 167L771 136L892 197H3000V327H-3000Z"
        fill="#789699"
      />
      <g class="haze">
        <use
          :href="'#' + id + '-mist'"
          transform="translate(-1044 172) scale(.9)"
          opacity=".64"
        />
        <use
          :href="'#' + id + '-mist'"
          transform="translate(552 173) scale(1.06)"
          opacity=".71"
        />
        <use :href="'#' + id + '-mist'" transform="translate(305 208)" opacity=".58" />
        <use :href="'#' + id + '-mist'" transform="translate(40 203) scale(.85)" opacity=".51" />
      </g>
      <path
        d="M-3000 240H-1100L-956 155L-766 247L-617 211L-556 244L-221 176L-75 218L-8 166L41 221L97 244L172 212L184 220L235 182L247 159L286 134L297 144L313 136L334 163L351 169L362 202L402 226L471 269L498 224L554 247L661 167L672 138L698 124L727 157L812 251L879 224H3000V368H-3000Z"
        fill="#496d6a"
      />
      <path
        d="M698 124L727 157L784 221L721 187L714 162L701 178L683 183ZM-8 166L41 221L-14 198L-58 231ZM286 134L297 144L313 136L334 163L351 169L362 202L402 226L424 250L358 221L339 192L321 191L293 158L283 194L253 226L269 190L263 185Z"
        fill="#adc2b5"
      />
      <path
        d="M286 135L297 143L313 136L333 162L307 146L311 163L295 151ZM351 170L362 202L387 219L356 201L326 178Z"
        fill="#f0d6bd"
      />
      <path
        d="M-3 236L119 246L177 249L253 193L219 247L280 212L307 163L324 195L294 184L280 220L305 204L330 249L307 241L260 269L457 338L-19 343Z"
        fill="#31564c"
      />
      <g class="veil" opacity=".77">
        <use :href="'#' + id + '-mist'" transform="translate(198 260) scale(1.36)" />
        <use :href="'#' + id + '-mist'" transform="translate(66 237) scale(.79)" />
      </g>
      <path
        d="M-3000 210H-1017L-962 223L-856 178L-726 252L-616 223L-366 240L-216 191L-110 241L32 210L112 234L185 245L207 238L253 251L301 286L333 279L392 253L431 234L465 237L544 201L584 238L693 193L757 186L828 238H3000V430H-3000Z"
        fill="#62877d"
      />
      <path
        d="M3000 210H813L732 246L649 228L597 262L544 235L477 241L426 253L379 301L310 322L264 310L180 293L105 213L4 274L-79 228L-242 249L-546 209L-796 273L-975 190L-1072 249H-3000V456H3000Z"
        fill="#395348"
      />
      <g class="haze" opacity=".59"
        ><use :href="'#' + id + '-mist'" transform="translate(105 333) scale(1.8 1.2)"
      /></g>
      <g class="veil"
        ><use :href="'#' + id + '-mist'" transform="translate(-1214 268) scale(2)" /><use
          :href="'#' + id + '-mist'"
          transform="translate(-174 258) scale(.91)" /><use
          :href="'#' + id + '-mist'"
          transform="translate(485 288) scale(1.41)"
      /></g>
      <g fill="#23473e" color="#23473e">
        <use
          v-for="n in 71"
          :key="n"
          :href="'#' + id + '-pine'"
          :transform="
            'translate(' +
            (-1144 + 27 * n) +
            ' ' +
            (327 + 32 * Math.cos(n * 0.4)) +
            ') scale(' +
            (0.46 + ((n * 13) % 7) * 0.06) +
            ')'
          "
        />
        <path
          d="M-3000 310H-1130L-905 254L-766 310L-489 271L-253 313L-61 285L4 302L73 276L115 301L223 323L319 373L381 338L485 297L546 289L621 272L756 309L819 284H3000V476H-3000Z"
        />
        <use
          v-for="n in 17"
          :key="n"
          :href="'#' + id + '-pine'"
          :transform="
            'translate(' +
            (133 + n * 23) +
            ' ' +
            (368 - Math.abs(n - 8) * 8) +
            ') scale(' +
            ((n % 3) * 0.07 + 0.24) +
            ')'
          "
        />
      </g>
      <g fill="#0e302b" color="#0e302b">
        <path
          d="M-3000 315H-1162Q-926 407-708 330T-189 349T108 320Q195 376 266 390Q320 402 390 368Q468 323 530 316Q714 277 821 354H3000V800H-3000Z"
        />
        <use
          v-for="([x, s], i) in [
            [-969, 1.44],
            [-931, 1.85],
            [-894, 1.28],
            [-762, 1.04],
            [-157, 1.28],
            [-42, 1.22],
            [51, 1.65],
            [113, 1.16],
            [556, 1.45],
            [612, 0.98],
            [662, 1.74],
            [727, 1.07],
          ]"
          :key="i"
          :href="'#' + id + '-pine'"
          :transform="'translate(' + x + ' ' + (361 + (i % 4) * 8) + ') scale(' + s + ')'"
        />
        <use :href="'#' + id + '-pine'" transform="translate(197 375) scale(1.5)" />
        <use :href="'#' + id + '-pine'" transform="translate(256 396) scale(1.07)" />
        <use :href="'#' + id + '-pine'" transform="translate(426 380) scale(.97)" />
        <use :href="'#' + id + '-pine'" transform="translate(470 371) scale(1.36)" />
      </g>
      <path
        d="M-80 800Q-43 587 309 539Q434 520 279 477Q238 451 312 422C364 400 271 387 334 357L355 348Q300 387 354 402T339 469Q608 497 519 550T374 800Z"
        fill="#92acac"
      />
      <path
        d="M398 505Q288 492 278 470Q265 446 325 421Q357 396 311 391L284 388Q351 405 305 420T262 461Q305 502 398 505Z"
        fill="#e6c4a6"
      />
      <path
        fill="#091f24"
        d="M-3000 444H-1060Q-868 366-674 426T-312 455T35 411Q236 423 326 497L257 518Q70 533-80 800H-3000ZM341 456Q572 400 866 363H3000V800H484Q696 529 341 456"
      />
      <g color="#091f24" fill="#091f24">
        <use
          v-for="([x, y, s], i) in [
            [-978, 473, 2.1],
            [-850, 506, 1.08],
            [-733, 523, 1.85],
            [-623, 520, 0.83],
            [-375, 558, 0.81],
            [-422, 507, 0.37],
            [-227, 566, 1.39],
            [-11, 478, 1.69],
            [105, 460, 1.16],
            [161, 499, 0.8],
            [521, 438, 0.95],
            [581, 455, 1.65],
            [702, 471, 2.27],
            [761, 414, 1.32],
          ]"
          :key="i"
          :href="'#' + id + '-pine'"
          :transform="'translate(' + x + ' ' + y + ') scale(' + s + ')'"
        />
      </g>
      <path
        stroke="#ffdfa4"
        stroke-width="2.5"
        d="M303 433H345M271 445H320M315 453H341M363 475H408M419 497H458M426 522H519"
      />
      <path
        v-if="night"
        d="M-3000 232H-1323L-910 125L-324 235L-58 175L108 224L179 211L234 178L287 135L314 136L351 169L362 202L431 171L549 167L630 189L698 124L784 207H3000V800H-3000Z"
        fill="#00132e"
        opacity=".28"
      />
    </g>
  </g>
</template>
<style scoped>
.haze {
  animation: pass 10s ease-in-out infinite alternate;
}
.veil {
  animation: climb 7s ease-in-out infinite alternate;
}
@keyframes pass {
  from {
    transform: translate(-54px, 7px);
  }
  to {
    transform: translate(48px, -4px);
  }
}
@keyframes climb {
  from {
    transform: translate(25px, 14px);
    opacity: 0.72;
  }
  to {
    transform: translate(-51px, -11px);
    opacity: 0.45;
  }
}
</style>
