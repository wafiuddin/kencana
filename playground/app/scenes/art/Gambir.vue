<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'GambirScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g>
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="300">
        <stop offset=".4" :stop-color="night ? '#173736' : '#a9cf91'" />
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
    <g>
      <path d="M-3000-260H3000V300H-3000Z" :fill="'url(#' + id + '-sky)'" />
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
        d="M-3000 115H-975Q-802 63-729 96T-283 110Q-117 134 112 98Q209 150 272 129L398 192L481 143L556 128L752 62Q876 110 960 107H3000V235H-3000Z"
        :fill="night ? '#345645' : '#90ae62'"
      />
      <path
        d="M-3000 151H-908Q-831 108-656 145T-215 151Q-89 82 110 128Q173 119 304 182L373 194Q400 193 471 159L550 140Q704 81 864 148H3000V234H-3000Z"
        fill="#4a7839"
      />
      <g stroke="#aac66c" fill="none" stroke-width="3" opacity=".9">
        <path
          v-for="n in 5"
          :key="n"
          :transform="'translate(0 ' + n * 9 + ')'"
          d="M-1180 145Q-992 137-821 118Q-609 166-325 137T140 132Q245 146 367 201M415 191Q481 165 550 144Q668 98 744 124T1220 90"
        />
      </g>
      <path
        d="M-3000 160H-970Q-811 133-689 166T-155 151Q-86 128-54 173Q-25 149-5 169Q61 131 116 195Q210 180 273 210Q330 198 360 209Q384 181 419 193Q440 177 466 190Q486 155 502 173Q528 157 544 170Q650 116 702 173Q761 132 821 168H3000V243H-3000Z"
        fill="#204f20"
      />
      <path
        d="M-3000 198H-936Q-614 242-376 188T123 208Q276 195 362 230Q475 218 535 190Q777 176 866 203H3000V800H-3000Z"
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
      <path
        d="M-3000 440H-1356Q-820 492-220 444T588 463Q893 422 1354 441H3000V800H-3000Z"
        :fill="night ? '#153c32' : '#4f804e'"
      />
      <g class="gold" stroke="#e2cd79" stroke-width="3" stroke-linecap="round">
        <path
          v-for="n in 10"
          :key="n"
          :transform="'translate(' + (n * 212 - 1256) + ' ' + (350 + (n % 3) * 28) + ')'"
          d="M-93 45H-23M-74 54H-50M-41 67H16M-17 105H25M-80 134H-8M27 109H64M66 35H89M32 102H103M11 155H36M-22 118H-8"
        />
      </g>
      <g transform="translate(558 270)">
        <path d="M0 11V-139H344V9Z" fill="#9d6530" stroke="#522e18" stroke-width="4" />
        <path
          v-for="n in 13"
          :key="n"
          :transform="'translate(' + n * 14 + ' 0)'"
          d="M0 9V-114"
          stroke="#673e20"
          stroke-width="3"
        />
        <path
          d="M-21-117L63-198H344V-107H-22Z"
          fill="#b34e2a"
          stroke="#703218"
          stroke-width="5"
        />
        <path d="M-22-112L63-198L146-112Z" fill="#e4a951" stroke="#63311e" stroke-width="4" />
        <path d="M12-126L63-178L114-126ZM43 5V-75H86V5Z" fill="#482b1e" />
        <path
          d="M-25-104H316M17-120H110M60-174V-124M28-120L60-151L96-120"
          fill="none"
          stroke="#fac366"
          stroke-width="4"
        />
        <path d="M2-95V10M123-95V10" stroke="#5c3420" stroke-width="9" />
      </g>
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
      <path
        d="M364 344V428H385V344M494 325V417H517V325M646 325V418H671V325M773 325V403H799V325"
        fill="#412d1c"
      />
      <path d="M371 352V423M500 352V412M653 352V412" stroke="#a36933" stroke-width="3" />
      <path
        d="M331 428H402M354 434H386M464 418H551M617 417H724M645 427H705"
        stroke="#a6c788"
        stroke-width="3"
      />
      <path
        d="M328 331L443 275H3000V347L341 357Z"
        fill="#9c6138"
        stroke="#522d1b"
        stroke-width="3"
      />
      <path
        d="M357 333L463 275M400 334L511 275M454 334L550 285M499 334L598 275M569 333L668 275M645 333L744 275M712 332L811 275"
        stroke="#572d1d"
        stroke-width="3"
      />
      <path d="M328 331H3000V351H328Z" fill="#683b20" stroke="#482719" stroke-width="2" />
      <path d="M329 331H3000" stroke="#eab25e" stroke-width="4" />
      <use :href="'#' + id + '-pack'" transform="translate(356 322) scale(.93)" />
      <use :href="'#' + id + '-pack'" transform="translate(449 315) scale(.94)" />
      <use :href="'#' + id + '-pack'" transform="translate(398 264) scale(.93)" />
      <use :href="'#' + id + '-pack'" transform="translate(552 309) scale(.84)" />
      <use :href="'#' + id + '-pack'" transform="translate(706 315)" />
    </g>
    <path
      d="M-3000 376H-993Q-702 418-237 387Q123 344 229 438Q262 492 406 501Q493 505 542 564L153 800H-3000Z"
      fill="#204629"
    />
    <path d="M108 540Q227 489 224 433" stroke="#d9943c" fill="none" stroke-width="8" />
    <g
      v-for="[x, y, s] in [
        [-1027, 501, 1.1],
        [-818, 530, 1.62],
        [-616, 526, 0.89],
        [-367, 558, 0.93],
        [-163, 542, 1.2],
        [14, 473, 1.2],
        [85, 548, 1.33],
        [236, 568, 0.81],
        [413, 576, 0.91],
        [765, 578, 1.14],
      ]"
      :key="x"
      :transform="'translate(' + x + ' ' + y + ') scale(' + s + ')'"
    >
      <use
        v-for="(angle, i) in [-81, -39, -10, 36, 68]"
        :key="angle"
        :href="'#' + id + '-leaf'"
        :transform="'rotate(' + angle + ') scale(' + (i % 2 ? 1.24 : 0.95) + ')'"
        :color="i % 2 ? '#24542a' : '#447b33'"
      />
    </g>
    <use :href="'#' + id + '-flower'" transform="translate(42 453)" />
    <use :href="'#' + id + '-flower'" transform="translate(135 501) scale(.75)" />
    <use :href="'#' + id + '-flower'" transform="translate(-826 413)" />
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
