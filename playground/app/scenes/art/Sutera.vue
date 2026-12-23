<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'SuteraScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g>
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="420">
        <stop :stop-color="night ? '#311b45' : '#e28487'" />
        <stop offset="1" :stop-color="night ? '#b96382' : '#fff0c1'" />
      </linearGradient>
      <linearGradient :id="id + '-rod'" x2="0" y2="1">
        <stop stop-color="#68323f" />
        <stop offset=".32" stop-color="#ffe5ae" />
        <stop offset=".47" stop-color="#e8a46b" />
        <stop offset="1" stop-color="#6e2837" />
      </linearGradient>
      <linearGradient :id="id + '-silk'" x1=".11" y1=".23" x2=".8" y2=".8">
        <stop stop-color="#8f2c59" />
        <stop offset=".14" stop-color="#ffc6aa" />
        <stop offset=".33" stop-color="#b04270" />
        <stop offset=".53" stop-color="#6b204e" />
        <stop offset=".78" stop-color="#f29495" />
        <stop offset=".91" stop-color="#ffdbb5" />
        <stop offset="1" stop-color="#873160" />
      </linearGradient>
      <linearGradient :id="id + '-rose'" x2="0" y2="1">
        <stop stop-color="#9b335d" />
        <stop offset=".1" stop-color="#ffcec4" />
        <stop offset=".32" stop-color="#ec808e" />
        <stop offset=".69" :stop-color="night ? '#86275f' : '#c94e78'" />
        <stop offset="1" stop-color="#651e49" />
      </linearGradient>
      <linearGradient
        :id="id + '-glimmer'"
        gradientUnits="userSpaceOnUse"
        x1="-142"
        x2="34"
        gradientTransform="translate(0 64) skewX(-22)"
      >
        <stop stop-color="#ffd5a5" stop-opacity="0" />
        <stop offset=".48" stop-color="#fff3cb" stop-opacity=".45" />
        <stop offset=".6" stop-color="#fff0e4" stop-opacity=".13" />
        <stop offset=".7" stop-color="#ffefda" stop-opacity=".3" />
        <stop offset="1" stop-color="#ffd2d2" stop-opacity="0" />
      </linearGradient>
      <g :id="id + '-tassel'">
        <path d="M0-4V14" stroke="#ffcd7d" stroke-width="4" />
        <path d="M0 11Q12 24 8 54Q0 58-9 54Q-8 22 0 11Z" :fill="'url(#' + id + '-rose)'" />
        <path d="M-5 49L-2 21M1 53V21M5 53L4 26" stroke="#ffb292" fill="none" />
        <circle cy="10" r="5.2" :fill="'url(#' + id + '-rod)'" />
        <path d="M-5 18H5" stroke="#facc82" stroke-width="3" />
      </g>
      <g :id="id + '-border'" fill="none" stroke="#ffe0a1">
        <path d="M-35-2H340M-35-36H340" stroke-width="4" />
        <path d="M-35-7H340M-35-31H340" stroke-width="1.5" />
        <g v-for="n in 13" :key="n" :transform="`translate(${n * 28 - 42} -19)`">
          <path d="M-14 0L0-12L14 0L0 12Z" stroke-width="1.7" />
          <path d="M-8 0Q0-1 0-8Q1-1 8 0Q1 1 0 8Q-1 1-8 0Z" fill="#ffedb5" />
        </g>
      </g>
      <path
        :id="id + '-front'"
        d="M310 106Q311 72 343 72H550Q607 72 589 137C555 262 462 204 424 345Q409 402 378 439L72 357C135 284 201 310 261 227Q295 180 310 106Z"
      />
      <clipPath :id="id + '-hem'">
        <use :href="'#' + id + '-front'" />
      </clipPath>
      <g :id="id + '-sprig'">
        <path
          d="M0 0Q-24-92-78-116Q-20-77 0 0M-33-74Q-79-97-108-80Q-58-90-33-66M-15-39Q-34-122-4-150Q-22-91-15-39"
        />
        <path
          d="M-48-87Q-95-104-108-157Q-55-138-48-87M-29-57Q-70-93-126-58Q-92-42-29-57M-9-88Q-9-146 55-165Q54-109-9-88M-9-28Q33-114 82-85Q67-36-9-28M-13-47Q-58-13-95-18Q-67-54-13-47"
        />
      </g>
    </defs>
    <path d="M-3000-420H3000V800H-3000Z" :fill="'url(#' + id + '-sky)'" />
    <circle cx="148" cy="144" r="65" :fill="night ? '#fff5dd' : '#fff1b5'" />
    <path
      d="M34 163H145M53 172H214M189 113H292M70 205H127"
      stroke="#fff2df"
      opacity=".8"
      stroke-linecap="round"
      stroke-width="3"
    />
    <path
      d="M-3000 253H-290Q-74 310 18 264T277 299T579 248T811 277H3000V750H-3000Z"
      :fill="night ? '#623459' : '#cb7e81'"
    />
    <path
      d="M-3000 362H-442Q-131 397 48 307Q144 285 238 370T541 355T832 323H3000V750H-3000Z"
      :fill="night ? '#382041' : '#974763'"
    />
    <g :fill="night ? '#23173b' : '#712e55'">
      <use
        v-for="i in 18"
        :key="i"
        :href="'#' + id + '-sprig'"
        :transform="`translate(${(i - 10) * 148} 576) rotate(${i % 2 ? -12 : 17}) scale(${1 + (i % 4) * 0.23})`"
      />
      <path d="M-3000 459H-476Q-177 380 100 458T672 421T1406 420H3000V800H-3000Z" />
    </g>
    <g transform="rotate(-4 432 100)">
      <path d="M276 81H3000V106H276Z" :fill="'url(#' + id + '-rod)'" />
      <path d="M227 94Q256 62 279 85L279 103Q256 123 227 94Z" :fill="'url(#' + id + '-rod)'" />
      <path d="M270 75H282V112H270ZM290 79H297V108H290Z" :fill="'url(#' + id + '-rod)'" />
      <g transform="translate(392 331) scale(.65 .82)">
        <path d="M0-286H267L310 0H0Z" :fill="'url(#' + id + '-silk)'" />
        <path d="M163-281Q103-111 205 0H254Q167-156 218-281Z" fill="#66133e" />
        <use :href="'#' + id + '-border'" transform="translate(20 0) scale(.84 1)" />
        <g v-for="n in 10" :key="n" :transform="`translate(${n * 30 - 10})`">
          <use
            :href="'#' + id + '-tassel'"
            class="fringe"
            :style="{ animationDelay: -n * 0.26 + 's' }"
          />
        </g>
      </g>
      <use :href="'#' + id + '-front'" :fill="'url(#' + id + '-rose)'" />
      <g :clip-path="'url(#' + id + '-hem)'">
        <path
          d="M99 419C111 277 443 296 405 98C526 263 215 283 259 413Z"
          :fill="'url(#' + id + '-silk)'"
        />
        <path
          d="M287 436C199 291 546 264 512 98C581 251 302 278 287 436"
          :fill="'url(#' + id + '-silk)'"
          opacity=".68"
        />
        <path
          d="M334 89C401 294 64 287 131 395C201 259 407 359 334 89"
          fill="#ffd3ac"
          opacity=".7"
        />
        <path d="M166 389C219 291 417 311 415 122C393 309 197 272 166 389" fill="#772050" />
        <path
          d="M263 421C203 306 458 290 476 168Q448 237 339 283Q252 319 263 421"
          fill="#ffe3bc"
        />
        <path d="M319 448C277 279 587 246 557 93C559 231 299 284 319 448" fill="#ffcaab" />
        <path d="M360 452C379 251 600 250 592 106L632 400Z" fill="#71204d" opacity=".87" />
        <path
          d="M105 368C159 284 308 293 322 88M358 456C397 301 553 270 580 103"
          fill="none"
          stroke="#ffd6a5"
          stroke-width="5"
        />
        <use :href="'#' + id + '-border'" transform="translate(72 357) rotate(15)" />
        <path class="shine" d="M-142 64H34L-126 455H-302Z" :fill="'url(#' + id + '-glimmer)'" />
      </g>
      <g
        v-for="n in 11"
        :key="n"
        :transform="`translate(${(n - 1) * 28 + 84} ${(n - 1) * 7.5 + 360})`"
      >
        <use
          :href="'#' + id + '-tassel'"
          class="fringe"
          :style="{ animationDelay: -n * 0.21 + 's' }"
        />
      </g>
    </g>
  </g>
</template>

<style scoped>
.shine {
  animation: sheen 8s ease-in-out infinite;
}
.fringe {
  animation: sway 4s ease-in-out infinite alternate;
}
@keyframes sheen {
  0%,
  18% {
    transform: translateX(0);
  }
  83%,
  100% {
    transform: translateX(950px);
  }
}
@keyframes sway {
  from {
    transform: rotate(12deg);
  }
  to {
    transform: rotate(-4deg);
  }
}
</style>
