<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'SelatScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <defs>
      <clipPath :id="id"><circle cx="330" cy="252" r="205" /></clipPath>

      <linearGradient :id="id + '-sky'" x2="0" y2="1">
        <stop :stop-color="night ? '#101a3f' : '#7194bd'" />
        <stop offset=".68" :stop-color="night ? '#364b73' : '#ffc993'" />
        <stop offset="1" :stop-color="night ? '#b16a55' : '#ed8051'" />
      </linearGradient>
      <linearGradient :id="id + '-canvas'">
        <stop :stop-color="night ? '#754034' : '#a53720'" /><stop
          offset=".56"
          :stop-color="night ? '#ba694c' : '#dc5f2c'"
        /><stop offset="1" stop-color="#ffc36a" />
      </linearGradient>
      <g :id="id + '-sail'">
        <path
          d="M-44 5Q-6 -70 -10 -164Q76 -143 91 -76L108 0Q37 -26 -44 5Z"
          :fill="'url(#' + id + '-canvas)'"
          stroke="#70352c"
          stroke-width="2"
        />
        <path d="M-8-153Q53-125 64-86L88-14Q47-98 -8-153" fill="#f7bb6e" opacity=".35" />
        <path
          stroke="#753925"
          stroke-width="2.7"
          d="M-18-134L45-137M-20-112L72-119M-25-90L86-101M-29-68L96-78M-33-46L101-54M-41-21L107-30M-51 10L112 1"
        />
        <path
          stroke="#ffd191"
          stroke-width="1.5"
          d="M-12-160Q77-140 90-72L106-4M-47 7L108-2M-28-61L93-72M-21-104L74-113"
        />
      </g>
      <path :id="id + '-spark'" d="M0-16Q1-1 12 0Q1 1 0 16Q-1 1-12 0Q-1-1 0-16" fill="#fffbd5" />
    </defs>
    <g :clip-path="'url(#' + id + ')'">
      <path d="M110 40H550V300H110Z" :fill="'url(#' + id + '-sky)'" />
      <circle cx="444" cy="194" r="40" :fill="night ? '#fff2d9' : '#ffecaa'" />
      <circle cx="444" cy="194" r="47" stroke="#fff4c0" opacity=".6" />
      <g v-if="night" fill="#ffe4ac"
        ><circle
          v-for="i in 34"
          :key="i"
          :cx="132 + ((i * 137) % 400)"
          :cy="50 + ((i * 63) % 133)"
          r="1.3"
      /></g>
      <path
        stroke="#ffe5b5"
        d="M127 161H234M184 151H266M444 205H523M488 195H553M455 211H481"
        opacity=".65"
        stroke-width="2"
      />
      <path
        d="M96 225L151 202L174 218L191 214L241 265H391L452 233L466 236L506 202L562 185V300H100Z"
        fill="#475377"
      />
      <path
        d="M123 280L153 261L166 268L188 261L214 273L385 290Q453 245 463 257L481 246L505 258L553 232V306H120"
        fill="#222f54"
      />
      <g
        v-for="x in [152, 184, 455, 483, 516]"
        :key="x"
        :transform="'translate(' + x + ' ' + (276 - (x % 11)) + ')'"
      >
        <path d="M-12 22V-2H-18L-6-13H10L18-2H13V22" fill="#0f1d3d" />
        <path stroke="#ffd690" stroke-width="3" d="M-7 3V8M0 3V8M7 3V8" />
      </g>
      <path d="M115 286H545V473H115Z" :fill="night ? '#0d1e42' : '#132f61'" />
      <path
        stroke="#547fa4"
        stroke-width="2"
        d="M119 292H215M129 301H176M475 294H545M172 352H216M177 358H262M330 362H375M245 370H341M359 383H438M187 400H296M204 406H240M286 420H383M356 426H427M266 440H323"
      />
      <g class="glitter" stroke="#eab668" stroke-width="3">
        <path
          d="M436 302H502M461 312H520M435 322H484M411 344H471M459 353H495M404 361H458M393 372H431M466 364H494M431 386H465M412 397H449"
        />
      </g>
      <g class="merchant">
        <path stroke="#4f342a" stroke-width="4" d="M231 298V152M309 292V76M394 284V170" />
        <path
          stroke="#132747"
          stroke-width="1.6"
          d="M162 266L231 152L309 87L394 175L478 258M229 159L309 277L391 179M301 89L180 289"
        />
        <path fill="#972b24" d="M307 80Q287 66 256 91L265 91L255 99Q278 83 307 94" />
        <use :href="'#' + id + '-sail'" transform="translate(392 267) scale(.54)" />
        <use :href="'#' + id + '-sail'" transform="translate(310 259) scale(.89 1)" />
        <use :href="'#' + id + '-sail'" transform="translate(226 257) scale(.57 .59)" />
        <path
          d="M174 281V257H168L186 240H239L258 256H251V290Z"
          fill="#753623"
          stroke="#3f2322"
          stroke-width="2"
        />
        <path
          stroke="#ffcf76"
          stroke-width="5"
          d="M184 261V269M198 261V270M212 261V272M226 261V274M240 261V276"
        />
        <path d="M177 260L246 255M167 256H258" stroke="#fbd08c" stroke-width="2" />
        <path
          d="M146 260Q312 314 497 247Q465 298 423 328H217Q177 322 146 260Z"
          fill="#673122"
          stroke="#201c31"
          stroke-width="4"
        />
        <path
          d="M147 261Q312 315 496 247M160 277Q320 324 476 268"
          stroke="#ebb85a"
          stroke-width="5"
        />
        <path stroke="#b7653d" stroke-width="3" d="M198 309Q319 337 450 298M208 318H428" />
        <circle
          v-for="i in 9"
          :key="i"
          :cx="194 + i * 25"
          :cy="309 - (i - 5) ** 2 * 0.8"
          r="5"
          fill="#142344"
          stroke="#e6b760"
          stroke-width="2"
        />
        <path d="M247 278H396" stroke="#d6a653" stroke-width="3" />
        <path
          v-for="i in 11"
          :key="i"
          :d="'M' + (247 + 12 * i) + ' 278v' + (8 - (i - 6) ** 2 * 0.26)"
          stroke="#e4b866"
          stroke-width="3"
        />
        <circle cx="449" cy="283" r="7" stroke="#ffdc83" fill="#32232d" stroke-width="3" />
        <g stroke="#fccc71" transform="translate(449 283)">
          <path stroke-width="3" stroke-dasharray="2 4" class="chain" d="M0 0V62" />
          <g class="anchor" stroke-width="5" fill="#132f61">
            <circle r="6" />
            <path
              d="M0 6V42M-12 14H12M-20 25Q-19 36 0 42Q19 36 20 25M-23 31L-20 24L-14 29M23 31L20 24L14 29"
            />
          </g>
        </g>
        <g transform="translate(387 278)"><use class="glint" :href="'#' + id + '-spark'" /></g>
      </g>
      <path
        d="M200 330H299M317 330H428M259 337H358M327 350H370M240 345H262"
        stroke="#b6e4f5"
        stroke-width="3"
      />
      <path fill="#080f29" d="M130 354Q220 451 324 433T537 373V480H119Z" opacity=".44" />
    </g>
  </g>
</template>
<style scoped>
.merchant {
  transform-origin: 310px 325px;
  animation: rock 5s ease-in-out infinite alternate;
}
.anchor {
  animation: lower 9s ease-in-out infinite;
}
.chain {
  animation: tether 9s ease-in-out infinite;
}
.glint {
  animation: flash 4.5s ease-in-out infinite;
}
.glitter {
  animation: glow 3s ease-in-out infinite alternate;
}
@keyframes rock {
  from {
    transform: rotate(-1.5deg) translateY(3px);
  }
  to {
    transform: rotate(1deg) translateY(-3px);
  }
}
@keyframes lower {
  0%,
  12%,
  100% {
    transform: translateY(11px);
  }
  48%,
  72% {
    transform: translateY(62px);
  }
}
@keyframes tether {
  0%,
  12%,
  100% {
    stroke-dasharray: 11 100;
  }
  48%,
  72% {
    stroke-dasharray: 62 100;
  }
}
@keyframes flash {
  0%,
  100%,
  65% {
    transform: scale(0.2);
    opacity: 0.2;
  }
  80% {
    transform: scale(1.3);
    opacity: 1;
  }
}
@keyframes glow {
  from {
    opacity: 0.4;
    transform: translateX(-7px);
  }
  to {
    opacity: 1;
    transform: translateX(7px);
  }
}
</style>
