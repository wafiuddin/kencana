<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'MahsuriScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="280">
        <stop offset=".31" :stop-color="night ? '#061831' : '#196598'" />
        <stop offset=".74" :stop-color="night ? '#0b4565' : '#4c9fa6'" />
        <stop offset="1" :stop-color="night ? '#377e87' : '#f1dbbe'" />
      </linearGradient>
      <linearGradient :id="id + '-water'" x2="0" y2="1">
        <stop :stop-color="night ? '#257884' : '#65d4c9'" /><stop
          offset="1"
          :stop-color="night ? '#062e3b' : '#007164'"
        />
      </linearGradient>
      <radialGradient :id="id + '-halo'"
        ><stop stop-color="#e7fffc" stop-opacity=".42" /><stop
          offset="1"
          stop-color="#daffff"
          stop-opacity="0"
      /></radialGradient>
      <path :id="id + '-star'" d="M0-9Q0-1 6 0Q0 1 0 9Q0 1-6 0Q0-1 0-9" fill="#fffdec" />
      <g :id="id + '-leaf'" fill="#043b3e">
        <path d="M0 0Q-29-14-16-98Q22-51 0 0" />
        <path d="M-16-81L0 0" stroke="#427b6d" stroke-width="2" />
      </g>
    </defs>
    <g>
      <path d="M-3000-260H3000V280H-3000Z" :fill="'url(#' + id + '-sky)'" />
      <circle cx="273" cy="163" r="130" :fill="'url(#' + id + '-halo)'" />
      <g opacity=".5" stroke="#d7f8fc">
        <circle cx="273" cy="163" r="83" stroke-dasharray=".1 6" stroke-width="2" />
        <circle cx="273" cy="163" r="74" />
      </g>
      <circle
        v-for="i in night ? 200 : 95"
        :key="i"
        :cx="-1210 + ((i * 97) % 2279)"
        :cy="45 + ((i * i * 43) % 176)"
        r="1.15"
        fill="#efffff"
      />
      <g
        v-for="(p, i) in [
          [-938, 116],
          [-859, 178],
          [-711, 124],
          [27, 155],
          [118, 112],
          [551, 149],
          [693, 71],
          [380, 105],
          [320, 148],
          [264, 186],
          [236, 74],
          [153, 199],
          [441, 162],
        ]"
        :key="i"
        :transform="'translate(' + p + ')'"
      >
        <use :href="'#' + id + '-star'" class="spark" :style="{ animationDelay: -i + 's' }" />
      </g>
      <path d="M279 100A63 63 0 1 0 333 183A55 55 0 0 1 279 100Z" fill="#fffef3" />
      <path
        d="M346 159H452M353 167H395M122 197H186M165 205H225M227 239H297M298 245H317"
        stroke="#dffff9"
        opacity=".46"
        stroke-width="3"
      />
      <path
        d="M-3000 204H-979L-828 250L-751 192L-635 247L-541 212L-182 233L-49 139L31 181L70 163L118 239L169 218L213 246L228 242L244 254L283 270L338 225L394 247L490 202L554 234L613 182L689 226L763 172L938 203H3000V278H-3000Z"
        fill="#265472"
        opacity=".68"
      />
      <path
        d="M-3000 190H-1100Q-983 192-955 246L-890 260Q-836 254-821 190T-739 180Q-707 214-652 248Q-499 250-416 210L-192 233Q-48 267-17 190Q14 137 58 151Q92 160 117 223Q148 220 170 271H-3000ZM315 268Q337 252 342 218Q346 195 367 193Q387 195 397 171Q411 140 426 156Q441 156 451 192Q462 213 484 202Q512 198 550 245Q577 262 617 222C653 185 627 140 694 126Q736 122 784 223L986 202H3000V276H315Z"
        fill="#155654"
      />
      <path
        d="M316 269Q358 242 356 216L364 209L364 238L386 223L404 168L402 201L410 194L398 245L426 220L430 199L452 237L479 213L547 258V270ZM-3000 238H-970L-942 260L-809 247L-780 193L-788 240L-738 211L-754 248L-665 253L-504 248L-199 233L-14 208L7 173L2 230L52 172L63 202L82 194L117 233Q146 230 156 250Q208 236 241 271H-3000ZM531 271Q637 263 678 153L672 211L708 188L699 223L725 209L776 247H3000V274Z"
        fill="#062f3b"
      />
      <path d="M-3000 269H3000V800H-3000Z" :fill="'url(#' + id + '-water)'" />
      <path
        v-for="n in 24"
        :key="n"
        :d="'M-1213 ' + (273 + n * 6 + n * n * 0.34) + 'h2300'"
        stroke="#adefdd"
        opacity=".54"
        :stroke-width="n * 0.13"
        :stroke-dasharray="[27 + n, 32 + n, 18, 75 + n, 31 + n, 56, 13, 84].join(' ')"
        :stroke-dashoffset="n * n * 21"
      />
      <path d="M272 269L599 800H-23Z" fill="#cefffa" opacity=".15" />
      <path
        stroke="#b6f9f6"
        stroke-width="2"
        d="M135 275H214M183 280H234M308 274H421M488 280H379M170 297H216M392 301H452M379 340H477M137 331H235M320 376H395M175 344H190M211 380H246"
        opacity=".65"
      />
      <g
        v-for="i in 23"
        :key="i"
        :transform="'translate(' + (278 - (i % 3) * 5) + ' ' + (268 + i * 4 + i * i * 0.46) + ')'"
      >
        <path
          :d="'M' + (-11 - i * 2) + ' 0H' + (12 + i * 2)"
          :stroke="i % 3 ? '#fffde8' : '#b6d5df'"
          :stroke-width="1.8 + i * 0.24"
          class="moonpath"
          :style="{ animationDelay: -i * 0.41 + 's' }"
        />
      </g>
      <g fill="#022e35">
        <path
          d="M333 345L378 313L416 316L466 281L556 299L685 274L772 339L937 327H3000V800H92L404 530L382 472L329 464L312 449L387 410L382 383L430 360L411 348Z"
        />
        <path
          d="M-3000 276H-1035L-899 319L-806 303L-915 356L-833 360L-751 411L-808 438L-552 479L-105 439L108 478L178 449L86 417L162 395L87 378L-63 329L-100 275L24 301L111 284Q191 362 222 410L251 446L171 481L227 521L117 557L-10 800H-3000Z"
        />
      </g>
      <path
        fill="#011f2b"
        d="M-3000 428H-981L-734 467L-856 484L-603 548L-396 493L-187 506L-127 491L190 548L-92 800H-3000ZM3000 401H782L716 357L571 385L504 458L392 494L511 561L470 800H3000Z"
      />
      <g
        v-for="([x, y, s], i) in [
          [-957, 400, 1.65],
          [-802, 520, 1.9],
          [-692, 538, 1.1],
          [-349, 584, 1.22],
          [-72, 516, 1.64],
          [51, 343, 0.95],
          [91, 539, 1.12],
          [184, 374, 0.87],
          [471, 374, 1],
          [545, 517, 1.55],
          [652, 415, 1.4],
          [739, 523, 1.62],
        ]"
        :key="i"
        :transform="'translate(' + x + ' ' + y + ') scale(' + s + ')'"
      >
        <use
          v-for="angle in [-55, -16, 29, 67]"
          :key="angle"
          :href="'#' + id + '-leaf'"
          :transform="'rotate(' + angle + ')'"
        />
      </g>
      <path
        d="M202 417L231 431M182 382H232M346 369H397M328 414L361 402"
        stroke="#66cabe"
        stroke-width="3"
      />
    </g>
  </g>
</template>
<style scoped>
.moonpath {
  animation: tide 3.6s ease-in-out infinite alternate;
}
.spark {
  animation: shine 4.5s ease-in-out infinite alternate;
}
@keyframes tide {
  from {
    transform: scaleX(0.48) translate(-12px, -1px);
    opacity: 0.56;
  }
  to {
    transform: scaleX(1.12) translate(10px, 3px);
    opacity: 1;
  }
}
@keyframes shine {
  from {
    transform: scale(0.48);
    opacity: 0.35;
  }
  to {
    transform: scale(1.16);
    opacity: 1;
  }
}
</style>
