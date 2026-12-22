<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'LepaScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <defs>
      <linearGradient :id="id + '-sky'" gradientUnits="userSpaceOnUse" x2="0" y2="322">
        <stop offset=".31" :stop-color="night ? '#08103c' : '#689ddd'" />
        <stop offset="1" :stop-color="night ? '#485ab2' : '#fff1cd'" />
      </linearGradient>
      <g :id="id + '-standard'">
        <path d="M0-5V187" stroke="#5f3622" stroke-width="4" />
        <circle r="6" cy="-3" fill="#f4bd17" stroke="#ae641a" stroke-width="2" />
        <g class="banner">
          <path
            d="M0 5Q-40-5-70 10L-117 12L-84 24L-118 42Q-57 29-38 40L0 51Z"
            fill="#da2d29"
            stroke="#8f2226"
            stroke-width="1.5"
          />
          <path d="M0 10Q-38-2-66 16L-89 16L-70 23L-91 34Q-52 18-25 34L0 44Z" fill="#ffcf16" />
          <path d="M-5 17L-19 25L-5 36ZM-25 12L-38 20L-25 29L-13 21Z" fill="#e53a26" />
          <path d="M-43 16L-66 24L-42 25Z" fill="#143f83" />
        </g>
      </g>
      <g :id="id + '-rosette'">
        <path
          v-for="i in 8"
          :key="i"
          :transform="'rotate(' + 45 * i + ')'"
          d="M0-15Q-6-8 0-4Q6-8 0-15Z"
          fill="#ffce36"
        />
        <circle r="4" fill="#fdf7bd" />
      </g>
      <path :id="id + '-wave'" :d="'M-1410 0q17-11 34 0' + 't34 0'.repeat(74)" />
    </defs>
    <g>
      <path d="M-3000-260H3000V322H-3000Z" :fill="'url(#' + id + '-sky)'" />
      <g v-if="night" fill="#fff2cb"
        ><circle
          v-for="n in 86"
          :key="n"
          :cx="-995 + ((n * 311) % 1801)"
          :cy="55 + ((n * n * 11) % 109)"
          r="1.4"
      /></g>
      <circle cx="421" cy="146" r="41" :fill="night ? '#fffce7' : '#ffe58e'" />
      <path
        d="M-1020 178Q-953 165-913 171Q-873 125-845 148Q-787 143-770 171L-745 178ZM-94 143Q-65 105-21 117Q7 81 47 111Q94 103 142 143ZM122 227Q133 206 155 211Q166 189 187 207Q221 197 226 227ZM383 198Q395 182 421 181Q440 159 469 168Q480 133 530 156Q572 153 590 174Q624 165 647 198Z"
        fill="#f0f7ff"
        :opacity="night ? 0.22 : 0.78"
      />
      <path
        d="M359 209H487M468 216H540M180 165H218M421 230H461M155 174H190"
        stroke="#f8f1d8"
        stroke-width="2"
      />
      <path
        d="M-3000 232H-1120L-974 180L-849 242L-793 213L-494 244L-106 235L-52 213L-15 224L26 202L82 260L110 272L213 235L252 261L284 244L363 271L399 248L472 265L532 224L591 251L673 173L784 226L915 193L1136 253H3000V316H-3000Z"
        :fill="night ? '#193960' : '#2b788c'"
      />
      <path
        d="M-3000 268H-1056L-930 238L-887 243L-802 270L-100 258L-31 222L52 250L102 235L158 289H486L562 251L579 258L628 213L671 237L722 193L826 254H3000V311H-3000Z"
        fill="#145363"
      />
      <path
        d="M-3000 278H-1178Q-664 305-356 279T122 283Q234 277 310 288T545 282T898 288H3000V800H-3000Z"
        :fill="night ? '#102d78' : '#1543c2'"
      />
      <path
        fill="#4ed9de"
        opacity=".44"
        d="M-3000 301H-1130Q-800 321-500 296T111 302Q180 280 240 300T410 292T551 300T777 291H3000V325H834Q653 301 551 318Q435 310 353 319T121 314T-308 318T-950 312H-3000Z"
      />
      <g
        v-for="x in [-997, -893, -811, -770, -24, 79, 152, 478, 567, 652, 701]"
        :key="x"
        :transform="'translate(' + x + ' 284)'"
      >
        <path d="M-32-11Q0-2 34-15L20 1H-19Z" fill="#673023" />
        <path d="M0-11V-58M-15-9V-43" stroke="#6c3424" stroke-width="2" />
        <path d="M0-58L-21-54L0-49Z" fill="#e23c23" />
        <path d="M-14-43L-35-38L-14-34Z" fill="#ffce23" />
      </g>
      <path
        d="M-3000 441H-1212Q-903 297-658 404T-105 417T475 384T1017 380H3000V800H-3000Z"
        :fill="night ? '#0c2357' : '#0d379c'"
      />
      <path
        d="M-3000 459H-1139Q-928 593-710 484T-260 481T134 516T564 477T1011 462H3000V800H-3000Z"
        fill="#079cb5"
        opacity=".72"
      />
      <g class="waves">
        <use
          v-for="i in 24"
          :key="i"
          :transform="'translate(' + (i % 3) * 14 + ' ' + (314 + i * 6 + i * i * 0.26) + ')'"
          :href="'#' + id + '-wave'"
          :stroke="i % 2 ? '#77e5ff' : '#8bbaff'"
          :opacity="i % 2 ? 0.5 : 0.28"
          stroke-width="2"
        />
      </g>
      <g transform="translate(-63 -14) scale(1.2)">
        <path d="M186 373Q324 352 487 367L396 377L451 383L278 379L313 387Z" fill="#071e5b" />
        <g class="spray" fill="#fffbdb">
          <path
            d="M380 359Q418 348 421 321Q431 328 428 339Q444 313 467 316Q451 322 444 338Q468 326 485 342Q458 333 436 355Q413 367 380 359"
          />
          <circle cx="451" cy="308" r="5" /><circle cx="482" cy="315" r="4" /><circle
            cx="471"
            cy="324"
            r="2.5"
          />
        </g>
        <g class="lepa">
          <use :href="'#' + id + '-standard'" transform="translate(337 73) scale(1.15 1.28)" />
          <use :href="'#' + id + '-standard'" transform="translate(212 164) scale(.73 .88)" />
          <use :href="'#' + id + '-standard'" transform="translate(455 141) scale(.87 .96)" />
          <g transform="translate(337 145)">
            <path
              class="streamer"
              d="M0 0Q-43 6-102-12Q-63 11 0 15M0 22Q-27 39-71 26Q-37 53 0 33"
              fill="#f4bd17"
              stroke="#cb5d26"
            />
          </g>
          <g class="bunting">
            <path
              stroke="#682a21"
              stroke-width="2"
              d="M212 207Q267 231 337 149Q405 215 455 193"
            />
            <path
              v-for="(y, i) in [209, 209, 204, 193, 179, 161, 163, 178, 188, 195, 197]"
              :key="i"
              :d="'M' + (214 + i * 22) + ' ' + y + 'l-4 27 21-25Z'"
              :fill="['#ed4329', '#ffdb37', '#167566'][i % 3]"
              stroke="#f9dc87"
            />
          </g>
          <path d="M239 320V266H400V320" fill="#64301f" stroke="#331c25" stroke-width="4" />
          <path
            v-for="i in 4"
            :key="i"
            :d="'M' + (211 + i * 38) + ' 270h25v46h-25Z'"
            fill="#172040"
            stroke="#e4ad43"
            stroke-width="3"
          />
          <path
            d="M222 264L251 223H387L419 266Z"
            fill="#ae292d"
            stroke="#60231f"
            stroke-width="4"
          />
          <path d="M234 258L254 231H384L403 260Z" fill="#f6c842" />
          <path
            v-for="i in 8"
            :key="i"
            :d="'M' + (226 + i * 20) + ' 257l10-23 10 23Z'"
            :fill="i % 2 ? '#133f9a' : '#d14326'"
          />
          <path
            d="M119 263Q140 291 177 296Q362 354 528 262Q460 365 375 364H232Q170 349 119 263Z"
            fill="#841f22"
            stroke="#421a23"
            stroke-width="5"
          />
          <path
            d="M137 281Q331 372 508 281Q399 408 194 334Z"
            fill="#103985"
            stroke="#f3bc33"
            stroke-width="5"
          />
          <path
            d="M164 309Q204 339 236 337M429 337Q479 321 489 302M242 355H385"
            stroke="#ed7733"
            stroke-width="5"
          />
          <use
            v-for="i in 6"
            :key="i"
            :href="'#' + id + '-rosette'"
            :transform="
              'translate(' + (224 + i * 30) + ' ' + (340 - (i - 3.5) ** 2 * 0.58) + ') scale(.77)'
            "
          />
          <path
            d="M468 303Q512 277 492 258C474 241 467 268 484 266C460 277 454 248 476 243Q515 235 513 268Q530 250 541 230Q551 271 502 308Z"
            fill="#ffc33c"
            stroke="#9d331f"
            stroke-width="3"
          />
          <path
            d="M501 290Q530 276 536 252M483 252Q511 261 490 285M133 278Q153 310 201 318"
            stroke="#fff7c5"
            stroke-width="3"
          />
        </g>
      </g>
    </g>
  </g>
</template>
<style scoped>
.lepa {
  animation: sail 3.6s ease-in-out infinite alternate;
  transform-origin: 335px 342px;
}
.banner {
  animation: wave 2.3s ease-in-out infinite alternate;
}
.streamer {
  animation: wave 1.7s ease-in-out -0.8s infinite alternate;
}
.bunting {
  animation: toss 2s ease-in-out infinite alternate;
  transform-origin: 337px 143px;
}
.waves {
  animation: drift 3s linear infinite;
}
.spray {
  animation: splash 3.6s ease-out infinite;
  transform-origin: 421px 352px;
}
@keyframes sail {
  from {
    transform: translate(-6px, 3px) rotate(1.2deg);
  }
  to {
    transform: translate(6px, -4px) rotate(-1.6deg);
  }
}
@keyframes wave {
  from {
    transform: skewY(6deg) scaleX(0.9);
  }
  to {
    transform: skewY(-5deg) scaleX(1.05);
  }
}
@keyframes toss {
  to {
    transform: skewX(-9deg) scaleY(0.9);
  }
}
@keyframes drift {
  to {
    transform: translateX(-68px);
  }
}
@keyframes splash {
  0%,
  100% {
    opacity: 0;
    transform: scale(0.4);
  }
  30% {
    opacity: 1;
  }
  80% {
    transform: scale(1.25);
    opacity: 0;
  }
}
</style>
