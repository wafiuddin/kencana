<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'MahsuriScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <defs>
      <clipPath :id="id"><circle cx="330" cy="252" r="205" /></clipPath>

      <linearGradient :id="id + '-sky'" x2="0" y2="1">
        <stop :stop-color="night ? '#061831' : '#196598'" />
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
    <g :clip-path="'url(#' + id + ')'">
      <path d="M110 44H550V280H110Z" :fill="'url(#' + id + '-sky)'" />
      <circle cx="273" cy="163" r="130" :fill="'url(#' + id + '-halo)'" />
      <g opacity=".5" stroke="#d7f8fc">
        <circle cx="273" cy="163" r="83" stroke-dasharray=".1 6" stroke-width="2" />
        <circle cx="273" cy="163" r="74" />
      </g>
      <circle
        v-for="i in night ? 69 : 21"
        :key="i"
        :cx="123 + ((i * 97) % 418)"
        :cy="45 + ((i * i * 43) % 176)"
        r="1.15"
        fill="#efffff"
      />
      <g
        v-for="(p, i) in [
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
        d="M118 239L169 218L213 246L228 242L244 254L283 270L338 225L394 247L490 202L554 234V278H118Z"
        fill="#265472"
        opacity=".68"
      />
      <path
        d="M315 268Q337 252 342 218Q346 195 367 193Q387 195 397 171Q411 140 426 156Q441 156 451 192Q462 213 484 202Q512 198 550 245V276H315"
        fill="#155654"
      />
      <path
        d="M316 269Q358 242 356 216L364 209L364 238L386 223L404 168L402 201L410 194L398 245L426 220L430 199L452 237L479 213L547 258V270ZM117 233Q146 230 156 250Q208 236 241 271H117Z"
        fill="#062f3b"
      />
      <path d="M101 269H548V475H101Z" :fill="'url(#' + id + '-water)'" />
      <path d="M272 269L389 460H168Z" fill="#cefffa" opacity=".15" />
      <path
        stroke="#b6f9f6"
        stroke-width="2"
        d="M135 275H214M183 280H234M308 274H421M488 280H379M170 297H216M392 301H452M379 340H477M137 331H235M320 376H395M175 344H190M211 380H246"
        opacity=".65"
      />
      <g
        v-for="i in 16"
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
          d="M333 345L378 313L416 316L466 281L556 299V490H278L290 452L312 449L387 410L382 383L430 360L411 348Z"
        />
        <path d="M114 288Q191 362 233 420L291 450L257 480H110Z" />
      </g>
      <g v-for="x in [184, 471]" :key="x" :transform="'translate(' + x + ' 374)'">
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
