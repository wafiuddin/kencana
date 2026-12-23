<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'PenyuScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <radialGradient :id="id + '-blue'" cx="218" cy="0" r="655" gradientUnits="userSpaceOnUse">
        <stop :stop-color="night ? '#b7e8fa' : '#ffefb9'" />
        <stop offset=".21" :stop-color="night ? '#347aa7' : '#65dfea'" />
        <stop offset=".6" :stop-color="night ? '#143b77' : '#097fb9'" />
        <stop offset="1" :stop-color="night ? '#09173d' : '#114175'" />
      </radialGradient>
      <linearGradient :id="id + '-ray'" x2="0" y2="1">
        <stop :stop-color="night ? '#ccf7ff' : '#fffbc3'" stop-opacity=".54" />
        <stop offset="1" stop-color="#b7fffc" stop-opacity="0" />
      </linearGradient>
      <radialGradient :id="id + '-shell'" cx=".36" cy=".07" r=".84">
        <stop stop-color="#fee59a" /><stop offset=".41" stop-color="#ada84a" />
        <stop offset=".74" stop-color="#55782e" /><stop offset="1" stop-color="#235445" />
      </radialGradient>
      <linearGradient :id="id + '-skin'" x2=".32" y2="1">
        <stop stop-color="#ddf49b" /><stop offset=".35" stop-color="#76cc88" /><stop
          offset="1"
          stop-color="#24857e"
        />
      </linearGradient>
      <path :id="id + '-blade'" d="M0 0C-40-97 36-103 4-181C68-97-7-63 0 0Z" />
      <g :id="id + '-grass'">
        <use
          v-for="(turn, i) in [-54, -28, 2, 25, 46]"
          :key="turn"
          :href="'#' + id + '-blade'"
          :transform="`rotate(${turn}) scale(${i % 2 ? -1 : 1} ${1 - Math.abs(turn) / 92})`"
        />
      </g>
      <g :id="id + '-scute'">
        <path
          d="M0-29L28-16L34 4L20 24L-8 29L-32 12L-28-13Z"
          fill="currentColor"
          stroke="#f6d475"
          stroke-width="3"
        />
        <path
          d="M-22-11L0-21L20-13M-23 9L-7 21L15 17L25 3"
          fill="none"
          stroke="#ffdf70"
          stroke-width="2.5"
          opacity=".58"
        />
        <path d="M-9 0Q-1-9 12-2L1 7Z" fill="#efe373" opacity=".52" />
      </g>
    </defs>
    <path d="M-3000-600H3000V900H-3000Z" :fill="'url(#' + id + '-blue)'" />
    <path
      d="M80-20L-522 555H-247L142-20ZM165-20L-93 559H66L185-20ZM219-20L195 456H336L243-20ZM257-20L404 536H678L318-20ZM348-20L720 473H810L365-20Z"
      :fill="'url(#' + id + '-ray)'"
    />
    <g fill="none" stroke="#effffe" opacity=".6">
      <path
        v-for="i in 5"
        :key="i"
        :d="`M-420 ${i * 11}q42 13 84 0${'t84 0'.repeat(17)}`"
        stroke-dasharray="57 77 110 48 23 29"
        :stroke-width="7 - i"
        :stroke-dashoffset="51 * i"
      />
    </g>
    <path
      d="M-3000 352H-345Q-144 329 21 392T421 435Q610 351 723 371L1012 321H3000V900H-3000Z"
      :fill="night ? '#162f57' : '#17638c'"
    />
    <path
      d="M-3000 461H-122Q255 396 448 450T954 361H3000V900H-3000Z"
      :fill="night ? '#0d2746' : '#145371'"
    />
    <g
      v-for="(x, i) in [64, 166, 535, 627]"
      :key="x"
      stroke="#c7fffd"
      stroke-width="1.8"
      fill="#befcfd"
      fill-opacity=".16"
    >
      <circle
        v-for="n in 4"
        :key="n"
        :cx="x + 23 * Math.sin(n * 5 + i)"
        :cy="(i % 2 ? 54 : 326) + n * 19"
        :r="((n + i) % 5) + 2"
      />
    </g>
    <g transform="translate(317 268) rotate(-11)">
      <g class="glide">
        <!-- The far flipper sweeps behind the dome. -->
        <g class="far">
          <path
            d="M80-25C140-97 135-130 22-190C10-201 27-207 49-203C160-189 215-124 139-18Z"
            fill="#60b089"
            stroke="#183d54"
            stroke-width="3"
          />
          <path d="M27-196Q203-145 126-67Q123-142 27-196" fill="#b0da85" />
          <path
            d="M51-196L83-187L80-177L56-186ZM83-175L88-185L110-176L111-158L94-159ZM116-156L115-173L139-155L135-137L122-141ZM141-130L146-145L160-122L151-107L140-112Z"
            fill="#175862"
          />
        </g>
        <path
          d="M-141-19Q-192-14-241 36L-224 47L-203 44L-195 54Q-148 53-101 17Z"
          :fill="'url(#' + id + '-skin)'"
          stroke="#16445b"
          stroke-width="3"
        />
        <path
          d="M-226 32L-205 15L-195 23L-208 39ZM-190 21L-175 22L-175 35L-192 40ZM-193 11L-175 0L-168 14L-184 16Z"
          fill="#185353"
        />
        <path
          d="M-159-8Q-71 107 89 55L162 6L94-39Z"
          fill="#ebcc83"
          stroke="#154254"
          stroke-width="3"
        />
        <path d="M-124 15Q-46 74 52 57Q-20 48-124 15" fill="#ffefb4" />
        <path
          d="M109-34Q137-32 164-49C198-73 231-64 260-40Q275-28 270-14L256-12C232 26 189 13 155 32L108 40Z"
          :fill="'url(#' + id + '-skin)'"
          stroke="#153e4a"
          stroke-width="3"
        />
        <path
          d="M127 13Q168-8 204-5Q238-1 260-17Q241 7 216 10Q183 12 150 32L117 34Z"
          fill="#ffe4a4"
        />
        <path d="M195-7Q245-3 260-17L270-13" fill="none" stroke="#144344" stroke-width="3" />
        <g fill="#1b5343">
          <path
            d="M159-35L178-49L190-40L183-26L163-24ZM186-51Q201-62 218-55L213-43L195-44ZM185-23L197-37L206-27L198-13ZM143-12L152-20L164-14L156-7ZM219-53L229-53L244-45L238-41L220-43Z"
          />
          <ellipse cx="257" cy="-32" rx="5" ry="3" />
          <circle cx="174" cy="-15" r="5" />
        </g>
        <circle cx="227" cy="-27" r="15" fill="#fff3ad" stroke="#254939" stroke-width="3" />
        <circle cx="230" cy="-28" r="11" fill="#091f31" />
        <circle cx="233" cy="-32" r="4" fill="white" />
        <path
          d="M-183-1C-151-92-70-122 27-115Q122-108 157-10Q149 13 110 19Q76 34 47 34Q6 43-30 36Q-71 37-95 28Q-158 21-183-1Z"
          fill="#efbb55"
          stroke="#183e45"
          stroke-width="4"
        />
        <path
          d="M-177-7Q-118-135 26-114Q119-107 151-13Q38 49-177-7Z"
          :fill="'url(#' + id + '-shell)'"
        />
        <path
          d="M-143-32Q-100-91-39-96L29-112L67-97L101-74L133-28M-138 6L-139 14M-96 11L-95 28M-41 20L-32 35M15 20L17 35M71 13L74 28M118 0L123 15"
          stroke="#8b693d"
          fill="none"
          stroke-width="3"
        />
        <g fill="#f3cc69">
          <use
            :href="'#' + id + '-scute'"
            transform="translate(-119 -31) rotate(-18) scale(.89 .79)"
            color="#66842d"
          />
          <use
            :href="'#' + id + '-scute'"
            transform="translate(-81 -72) rotate(-19) scale(.93 .75)"
            color="#adb147"
          />
          <use
            :href="'#' + id + '-scute'"
            transform="translate(-19 -91) scale(1.19 .78)"
            color="#bdb64e"
          />
          <use
            :href="'#' + id + '-scute'"
            transform="translate(61 -79) rotate(19) scale(1.09 .9)"
            color="#779139"
          />
          <use
            :href="'#' + id + '-scute'"
            transform="translate(-61 -26) scale(1.13 1.17)"
            color="#518340"
          />
          <use
            :href="'#' + id + '-scute'"
            transform="translate(18 -29) scale(1.25 1.42)"
            color="#386939"
          />
          <use
            :href="'#' + id + '-scute'"
            transform="translate(100 -31) rotate(10) scale(1.02 .93)"
            color="#52752e"
          />
        </g>
        <path
          d="M-172-7Q7 50 148-13M-117-75Q-73-113-4-112"
          fill="none"
          stroke="#fff5ac"
          stroke-width="4"
        />
        <g class="near">
          <path
            d="M89 8C38 53 57 96-56 177Q-80 200-35 194C74 176 157 103 140 27Q121-5 89 8Z"
            :fill="'url(#' + id + '-skin)'"
            stroke="#14494e"
            stroke-width="3"
          />
          <path d="M128 19Q147 53 120 105Q127 60 109 46Z" fill="#b2df92" />
          <g fill="#164e52" stroke="#9ada8e" stroke-width="2.8">
            <path
              d="M96 15L118 13L125 29L111 44L91 36ZM72 42L87 29L101 49L93 68L68 64ZM112 48L125 61L119 83L101 79L99 65ZM90 74L97 91L81 108L58 100L65 78ZM102 87L117 89L108 108L87 118L86 104Z"
            />
            <path
              d="M47 97L64 104L63 124L42 136L30 119ZM71 119L83 115L90 129L68 144L57 133ZM25 124L35 142L20 157L0 147ZM45 140L60 150L47 162L29 156ZM-6 150L12 163L-1 176L-26 166ZM-32 172L-23 183L-53 190Z"
            />
          </g>
          <path d="M-43 192Q73 169 121 95" stroke="#ffeda3" fill="none" stroke-width="4" />
        </g>
      </g>
    </g>
    <g v-for="n in 16" :key="n" :transform="`translate(${n * 138 - 1098} ${546 + (n % 3) * 9})`">
      <use
        :href="'#' + id + '-grass'"
        :fill="night ? '#106064' : '#12978a'"
        :transform="`scale(${n % 2 ? 1 : -1} ${[0.83, 0.58, 0.91][n % 3]})`"
      />
      <use
        :href="'#' + id + '-grass'"
        :fill="night ? '#062534' : '#073958'"
        :transform="`translate(59 28) scale(1 ${[0.7, 0.38, 1.08][n % 3]})`"
      />
    </g>
    <path
      d="M-3000 512H-820L-480 452L-142 484Q43 457 187 523Q411 546 576 508L806 465H3000V900H-3000Z"
      :fill="night ? '#091932' : '#092c4f'"
    />
  </g>
</template>

<style scoped>
.glide {
  animation: glide 10s ease-in-out infinite;
}
.far {
  transform-origin: 120px -35px;
  animation: sweep 5s ease-in-out infinite;
}
.near {
  transform-origin: 104px 21px;
  animation: sweep 5s ease-in-out infinite reverse;
}
@keyframes glide {
  50% {
    transform: translate(23px, -10px) rotate(3deg);
  }
}
@keyframes sweep {
  45% {
    transform: rotate(15deg) scaleY(0.87);
  }
}
</style>
