<script setup lang="ts">
import { useId } from 'vue'
import TimberBench from '../backdrops/TimberBench.vue'
defineOptions({ name: 'CengkihScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g transform="translate(330 252)">
    <defs>
      <linearGradient :id="id + '-brass'">
        <stop stop-color="#a55e28" /><stop offset=".36" stop-color="#ffe8a2" /><stop
          offset=".67"
          stop-color="#d78e3b"
        /><stop offset="1" stop-color="#a25323" />
      </linearGradient>
      <linearGradient :id="id + '-port'" x2="0" y2="1">
        <stop :stop-color="night ? '#18213f' : '#f5b578'" />
        <stop offset="1" :stop-color="night ? '#735065' : '#fff0c8'" />
      </linearGradient>
      <pattern :id="id + '-woven'" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M0 1H9V7H0ZM9 10H18V16H9Z" fill="#f2b862" />
        <path d="M9 1H18V7H9ZM0 10H9V16H0Z" fill="#c78439" />
      </pattern>
      <g :id="id + '-spice'">
        <path
          v-for="i in 8"
          :key="i"
          :transform="'rotate(' + i * 45 + ')'"
          d="M0 0Q-16-8 0-26Q14-8 0 0"
          stroke="#e7944b"
          stroke-width="2.5"
          fill="#692e20"
        />
        <circle r="4" fill="#e0aa4f" />
      </g>
      <g :id="id + '-clove'" stroke="#45251a" stroke-width="1.6">
        <path d="M-2 15L-3-5L-8-12L0-9L8-12L3-5L2 15Q0 17-2 15Z" fill="#854230" />
        <circle r="5.3" cy="-12" fill="#5a2b22" />
        <path d="M-3-13L-1-14M0 8V-3" stroke="#cf8048" stroke-linecap="round" />
      </g>
      <g :id="id + '-pan'">
        <path d="M-61 129L0 0L60 129M0 0V136" fill="none" stroke="#75432b" stroke-width="4" />
        <path d="M-61 129L0 0L60 129M0 0V136" fill="none" stroke="#f5c966" stroke-width="1.6" />
        <circle r="6" stroke="#efbd65" stroke-width="3" fill="#643228" />
        <ellipse cy="130" rx="68" ry="11" fill="#814127" stroke="#e4b14e" stroke-width="3" />
        <path
          d="M-68 129Q0 144 68 129Q56 159 0 159Q-56 159-68 129Z"
          :fill="'url(#' + id + '-brass)'"
          stroke="#8c4926"
          stroke-width="2"
        />
        <path d="M-51 141Q4 153 51 141" stroke="#ffdf88" stroke-width="3" fill="none" />
      </g>
    </defs>
    <path d="M-3350-623H3000V156H-3350Z" :fill="night ? '#391a2e' : '#873034'" />
    <path
      d="M-242 134V-122Q-211-223 0-223Q211-223 242-122V134Z"
      :fill="'url(#' + id + '-port)'"
      stroke="#d28049"
      stroke-width="16"
    />
    <circle cx="-94" cy="-114" r="45" fill="#fff5c4" />
    <path
      d="M-265 24L-195-15L-135 21L-100-1L-45 34L42-12L133 29L191 8L245-16V118H-265Z"
      fill="#9c4340"
      opacity=".4"
    />
    <path d="M-265 51H275V127H-265Z" :fill="night ? '#401c39' : '#c87956'" />
    <path
      d="M-211 56H-22M-142 68H-80M24 55H199M151 76H200M-180 46H-118"
      stroke="#ffcc7f"
      stroke-width="3"
    />
    <g transform="translate(-176 5) scale(.7)" fill="#723432">
      <path d="M-54 39H59L39 65H-32ZM-16-67H-11V44H-16ZM8-41L52 23H8Z" />
      <path d="M-24-55L-63 30H-24Z" fill="#fff4c7" />
    </g>
    <g v-for="d in [-1, 1]" :key="d" :transform="'scale(' + d + ' 1)'">
      <path d="M212-650H465V160H212Z" fill="#55222a" />
      <path
        v-for="i in 26"
        :key="i"
        :d="'M236 ' + (i * 24 - 458) + 'H449L444 ' + (i * 24 - 440) + 'H232Z'"
        :fill="night ? '#682935' : '#af4539'"
        stroke="#dd8251"
        stroke-width="2"
      />
      <path d="M202-545V150M476-545V150" stroke="#c16842" stroke-width="13" />
      <path d="M219-536V150M464-519V150" stroke="#8b4032" stroke-width="12" />
    </g>
    <TimberBench :night="night" transform="translate(-330 107)" />
    <ellipse cy="159" rx="131" ry="22" fill="#4c1a24" opacity=".77" />
    <g transform="translate(296 159)">
      <path d="M-120-61Q-16-172 123-60Z" fill="#371e22" />
      <use
        v-for="i in 36"
        :key="i"
        :href="'#' + id + '-clove'"
        :transform="
          'translate(' +
          ((i % 13) * 15 - 90) +
          ' ' +
          (-66 - (i % 5) * 5 + Math.abs((i % 13) - 6) * 3) +
          ') rotate(' +
          i * 57 +
          ') scale(.8)'
        "
      />
      <path
        d="M-125-68H126L86 36Q1 66-76 38Z"
        :fill="'url(#' + id + '-woven)'"
        stroke="#5c271f"
        stroke-width="5"
      />
      <path d="M-123-57Q0-32 121-59" stroke="#562525" stroke-width="19" fill="none" />
      <path
        d="M-123-57Q0-32 121-59"
        stroke="#e29b48"
        stroke-width="12"
        stroke-dasharray="7 2"
        fill="none"
      />
    </g>
    <g
      v-for="i in 3"
      :key="i"
      :transform="'translate(-340 ' + (172 + i * 24) + ') rotate(' + (i * 4 - 14) + ')'"
    >
      <path
        d="M-118-13H109Q124 1 109 13H-118Z"
        fill="#9a4026"
        stroke="#5b261e"
        stroke-width="3"
      />
      <path d="M-106-7H99M-14-12V10M1-12V10" fill="none" stroke="#ec944a" stroke-width="4" />
      <ellipse cx="108" rx="8" ry="13" fill="#4b1c18" stroke="#df8846" stroke-width="3" />
    </g>
    <use
      v-for="(xy, i) in [
        '-231 224',
        '-82 212',
        '67 238',
        '238 230',
        '-673 258',
        '-718 242',
        '-968 261',
        '-455 214',
      ]"
      :key="i"
      :href="'#' + id + '-spice'"
      :transform="'translate(' + xy + ') rotate(' + i * 33 + ') scale(1 .68)'"
    />
    <use
      v-for="i in 30"
      :key="i"
      :href="'#' + id + '-clove'"
      :transform="
        'translate(' +
        (i * 55 - 1311) +
        ' ' +
        (214 + Math.sin(i * 8) * 32) +
        ') rotate(' +
        i * 148 +
        ') scale(.9)'
      "
    />
    <g :fill="'url(#' + id + '-brass)'" stroke="#773724" stroke-width="2.6">
      <path d="M-6-87H6L10 99Q36 128 61 140L62 152H-62V140Q-36 128-10 99Z" />
      <path d="M-14-82Q-24-104 0-123Q24-104 14-82ZM-19-86H19V-76H-19ZM-17 82H17V99H-17Z" />
      <path d="M-32 134H32M-58 145H58" stroke="#84462a" stroke-width="4" />
    </g>
    <g transform="translate(0 -56)">
      <g class="balance">
        <path
          d="M-126 0Q-76 10-21-13Q0-22 21-13Q76 10 126 0Q86 23 0 4Q-86 23-126 0Z"
          fill="#d0913f"
          stroke="#79432c"
          stroke-width="3"
        />
        <circle r="15" fill="#ffe7a4" stroke="#955221" stroke-width="4" />
        <circle r="6" fill="#713338" />
        <g transform="translate(-119)">
          <g class="level">
            <use :href="'#' + id + '-pan'" />
            <path
              d="M-23 130L-15 92H15L23 130ZM-10 82H10V91H-10Z"
              :fill="'url(#' + id + '-brass)'"
              stroke="#673926"
              stroke-width="2.5"
            />
            <path d="M-17 118H18M-16 111H16" stroke="#8a472c" stroke-width="3" />
          </g>
        </g>
        <g transform="translate(119)">
          <g class="level">
            <use :href="'#' + id + '-pan'" />
            <use
              v-for="n in 14"
              :key="n"
              :href="'#' + id + '-clove'"
              :transform="
                'translate(' +
                ((n % 7) - 3) * 11 +
                ' ' +
                (109 + (n % 3) * 5) +
                ') rotate(' +
                n * 67 +
                ') scale(.79)'
              "
            />
          </g>
        </g>
      </g>
    </g>
    <g transform="translate(98 -111)">
      <g class="scoop">
        <path
          d="M63-36L153-97Q170-99 164-81L81-17Z"
          fill="#96422b"
          stroke="#622d22"
          stroke-width="3"
        />
        <path d="M103-60L145-88" stroke="#e09659" stroke-width="4" />
        <path
          d="M-3 1Q39-78 94-57C124-33 74 11-3 1"
          fill="#683124"
          stroke="#ebb551"
          stroke-width="3"
        />
        <use
          v-for="n in 11"
          :key="n"
          :href="'#' + id + '-clove'"
          :transform="
            'translate(' +
            (15 + 6 * n) +
            ' ' +
            (-7 - n * 3) +
            ') rotate(' +
            n * 41 +
            ') scale(.7)'
          "
        />
        <path
          d="M-3 1Q64-13 94-57C124-33 74 11-3 1"
          :fill="'url(#' + id + '-brass)'"
          stroke="#8c5029"
          stroke-width="2.3"
        />
      </g>
      <g v-for="n in 4" :key="n" class="fall" :style="{ animationDelay: n * 0.24 - 1.3 + 's' }"
        ><use :href="'#' + id + '-clove'" transform="scale(.78)"
      /></g>
    </g>
  </g>
</template>
<style scoped>
.balance {
  animation: weigh 4.6s ease-in-out infinite;
}
.level {
  animation: level 4.6s ease-in-out infinite;
}
.scoop {
  animation: tip 4.6s ease-in-out infinite;
}
.fall {
  animation: spill 4.6s infinite;
  opacity: 0;
}
@keyframes weigh {
  0%,
  100% {
    transform: rotate(-5deg);
  }
  15% {
    transform: rotate(4deg);
  }
  35% {
    transform: rotate(7deg);
  }
  58% {
    transform: rotate(2deg);
  }
  74% {
    transform: rotate(5deg);
  }
}
@keyframes level {
  0%,
  100% {
    transform: rotate(5deg);
  }
  15% {
    transform: rotate(-4deg);
  }
  35% {
    transform: rotate(-7deg);
  }
  58% {
    transform: rotate(-2deg);
  }
  74% {
    transform: rotate(-5deg);
  }
}
@keyframes tip {
  0%,
  100% {
    transform: rotate(-10deg);
  }
  32%,
  63% {
    transform: rotate(8deg);
  }
}
@keyframes spill {
  0% {
    transform: translate(5px, 2px);
    opacity: 0;
  }
  3% {
    opacity: 1;
  }
  16% {
    opacity: 1;
  }
  18%,
  100% {
    transform: translate(41px, 186px) rotate(270deg);
    opacity: 0;
  }
}
</style>
