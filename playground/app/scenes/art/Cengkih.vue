<script setup lang="ts">
import { useId } from 'vue'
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
      <clipPath :id="id + '-shop'"><circle r="205" /></clipPath>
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
    <g :clip-path="'url(#' + id + '-shop)'">
      <circle r="205" :fill="night ? '#482131' : '#ffdbac'" />
      <path d="M-104-80Q0-226 104-80V140H-104Z" :fill="night ? '#742f37' : '#ffebc6'" />
      <g v-for="d in [-1, 1]" :key="d" :transform="'scale(' + d + ' 1)'">
        <path d="M94-200H240V150H94Z" fill="#713338" />
        <path
          v-for="n in 20"
          :key="n"
          :d="'M113 ' + (n * 15 - 187) + 'h102l-3 11H113Z'"
          :fill="night ? '#803c41' : '#b95849'"
          stroke="#d5785c"
          stroke-width="1.3"
        />
        <path d="M89-194V157M100-176V137" stroke="#9e4432" stroke-width="8" />
      </g>
      <path d="M-210 111H210V244H-210Z" fill="#89442e" />
      <path
        d="M-208 115H209M-189 140H186M-164 176H170M-120 190H164"
        stroke="#f8be75"
        stroke-width="3"
      />
      <ellipse cy="154" rx="109" ry="20" fill="#602028" />
    </g>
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
