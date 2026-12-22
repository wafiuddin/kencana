<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'GunungScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <defs>
      <clipPath :id="id"><circle cx="330" cy="252" r="205" /></clipPath>

      <linearGradient :id="id + '-sky'" x2="0" y2="1">
        <stop :stop-color="night ? '#0a2434' : '#9fbcc9'" />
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
    <g :clip-path="'url(#' + id + ')'">
      <path d="M118 36H550V288H118Z" :fill="'url(#' + id + '-sky)'" />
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
        v-for="i in night ? 32 : 0"
        :key="i"
        :cx="165 + ((i * 91) % 320)"
        :cy="50 + ((i * i * 11) % 80)"
        r="1.3"
        fill="#eaf7ff"
      />
      <path
        d="M98 217L191 142L233 162L269 143L346 207L398 171L416 177L460 153L561 181V357H103Z"
        fill="#99aeb3"
      />
      <path d="M116 236L201 180L263 229L388 197L459 167L483 182L548 162V327H97Z" fill="#789699" />
      <g class="haze">
        <use :href="'#' + id + '-mist'" transform="translate(305 208)" opacity=".58" />
        <use :href="'#' + id + '-mist'" transform="translate(40 203) scale(.85)" opacity=".51" />
      </g>
      <path
        d="M97 244L172 212L184 220L235 182L247 159L286 134L297 144L313 136L334 163L351 169L362 202L402 226L471 269L498 224L554 247V368H96Z"
        fill="#496d6a"
      />
      <path
        d="M286 134L297 144L313 136L334 163L351 169L362 202L402 226L424 250L358 221L339 192L321 191L293 158L283 194L253 226L269 190L263 185Z"
        fill="#adc2b5"
      />
      <path
        d="M286 135L297 143L313 136L333 162L307 146L311 163L295 151ZM351 170L362 202L387 219L356 201L326 178Z"
        fill="#f0d6bd"
      />
      <path
        d="M119 246L177 249L253 193L219 247L280 212L307 163L324 195L294 184L280 220L305 204L330 249L307 241L260 269L457 338L140 343Z"
        fill="#31564c"
      />
      <g class="veil" opacity=".77">
        <use :href="'#' + id + '-mist'" transform="translate(198 260) scale(1.36)" />
        <use :href="'#' + id + '-mist'" transform="translate(66 237) scale(.79)" />
      </g>
      <path
        d="M112 234L185 245L207 238L253 251L301 286L333 279L392 253L431 234L465 237L544 201V430H96Z"
        fill="#62877d"
      />
      <path
        d="M544 235L477 241L426 253L379 301L310 322L264 310L180 293L105 213V456H552Z"
        fill="#395348"
      />
      <g class="haze" opacity=".59"
        ><use :href="'#' + id + '-mist'" transform="translate(105 333) scale(1.8 1.2)"
      /></g>
      <g fill="#23473e" color="#23473e">
        <path d="M115 301L223 323L319 373L381 338L485 297L546 289V476H110Z" />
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
        <path d="M108 320Q195 376 266 390Q320 402 390 368Q468 323 530 316V480H100Z" />
        <use :href="'#' + id + '-pine'" transform="translate(197 375) scale(1.5)" />
        <use :href="'#' + id + '-pine'" transform="translate(256 396) scale(1.07)" />
        <use :href="'#' + id + '-pine'" transform="translate(426 380) scale(.97)" />
        <use :href="'#' + id + '-pine'" transform="translate(470 371) scale(1.36)" />
      </g>
      <path
        d="M279 477Q238 451 312 422C364 400 271 387 334 357L355 348Q300 387 354 402T339 469Z"
        fill="#92acac"
      />
      <path
        d="M278 470Q265 446 325 421Q357 396 311 391L284 388Q351 405 305 420T262 461Z"
        fill="#e6c4a6"
      />
      <path
        v-if="night"
        d="M108 224L179 211L234 178L287 135L314 136L351 169L362 202L431 171L549 167V470H108Z"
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
