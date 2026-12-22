<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ name: 'DelimaScene' })
defineProps<{ night: boolean }>()
const id = useId()
const arils = [
  [-40, -93, -34, 0.91],
  [-16, -101, -14, 0.97],
  [12, -101, 5, 1],
  [39, -94, 31, 0.94],
  [-27, -69, -28, 0.9],
  [0, -69, -6, 1],
  [28, -69, 34, 0.9],
  [-11, -45, -10, 0.73],
  [9, -45, 12, 0.74],
  [0, -26, 0, 0.54],
]
</script>

<template>
  <g>
    <defs>
      <radialGradient :id="id + '-rind'" cx=".42" cy=".29" r=".72">
        <stop :stop-color="night ? '#cf527b' : '#ff786e'" />
        <stop offset=".53" stop-color="#b21843" />
        <stop offset="1" stop-color="#640e36" />
      </radialGradient>
      <radialGradient :id="id + '-ruby'" cx=".34" cy=".26" r=".78">
        <stop stop-color="#ff897e" />
        <stop offset=".55" stop-color="#e41a41" />
        <stop offset="1" stop-color="#920d42" />
      </radialGradient>
      <g :id="id + '-leaf'">
        <path
          d="M0 0C-26-57 20-109 32-123C50-59 47-21 0 0"
          fill="currentColor"
          stroke="#ac9952"
          stroke-width="2"
        />
        <path d="M0 0Q25-58 32-123Q30-53 0 0" fill="#f5d078" />
      </g>
      <g :id="id + '-seed'">
        <path
          d="M-12-9Q-7-17 3-16Q14-14 14-1Q14 10 4 16Q-3 21-11 11Q-17 1-12-9Z"
          :fill="'url(#' + id + '-ruby)'"
          stroke="#fba688"
          stroke-width="1.5"
        />
        <path
          d="M-8-3Q-8-11 1-10"
          stroke="#ffdfb8"
          stroke-width="3"
          fill="none"
          stroke-linecap="round"
        />
      </g>
      <path
        :id="id + '-crown'"
        d="M-23-111L-41-150L-13-136L-4-165L11-135L42-152L24-110L0-103Z"
        fill="#a51e45"
        stroke="#e17056"
        stroke-width="3"
      />
    </defs>
    <circle cx="330" cy="252" r="204" :fill="night ? '#521334' : '#fbdde4'" />
    <circle
      cx="330"
      cy="252"
      r="185"
      fill="none"
      stroke="var(--kc-gold)"
      stroke-width="2"
      stroke-dasharray="1 6"
    />
    <g transform="translate(392 224)">
      <path d="M-38-26Q-90-130-246-87" fill="none" stroke="#7f4a2c" stroke-width="7" />
      <use
        :href="'#' + id + '-leaf'"
        color="#376351"
        transform="translate(-47 -53) rotate(-55)"
      />
      <use
        :href="'#' + id + '-leaf'"
        color="#5e873f"
        transform="translate(-107 -76) rotate(-80) scale(1.2)"
      />
      <use
        :href="'#' + id + '-leaf'"
        color="#355537"
        transform="translate(-196 -92) rotate(-130) scale(.86)"
      />
      <use
        :href="'#' + id + '-leaf'"
        color="#3a612f"
        transform="translate(44 -8) rotate(44) scale(1.3)"
      />
      <use :href="'#' + id + '-leaf'" color="#688737" transform="translate(73 22) rotate(87)" />
      <g transform="rotate(17)">
        <use :href="'#' + id + '-crown'" />
        <path
          d="M0-119C75-120 114-92 123-30C142 99 39 141-38 123Q-135 105-126-32Q-118-121 0-119Z"
          :fill="'url(#' + id + '-rind)'"
          stroke="#df945f"
          stroke-width="3"
        />
        <path
          d="M-77-62Q-55-97-3-99M15-98L23-96"
          stroke="#ffb595"
          stroke-width="5"
          stroke-linecap="round"
          fill="none"
        />
        <circle
          v-for="n in 16"
          :key="n"
          :cx="((n * 7) % 54) + 48"
          :cy="((n * 31) % 103) - 52"
          :r="(n % 3) + 0.5"
          fill="#ffb06d"
          opacity=".64"
        />
      </g>
    </g>
    <g transform="translate(268 306) rotate(-39)">
      <use :href="'#' + id + '-crown'" transform="scale(1.13)" />
      <circle r="142" :fill="'url(#' + id + '-rind)'" stroke="#981033" stroke-width="2" />
      <circle r="133" fill="#f5cd98" />
      <circle r="121" fill="#fff2da" />
      <g v-for="sector in 5" :key="sector" :transform="'rotate(' + sector * 72 + ')'">
        <path
          d="M-10-12C-10-46-88-75-47-103Q-9-132 44-107C95-82 16-52 10-12Z"
          fill="#8b1532"
          stroke="#ffbb7f"
          stroke-width="3"
        />
        <use
          v-for="([x, y, angle, size], index) in arils"
          :key="index"
          :href="'#' + id + '-seed'"
          :transform="'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + size + ')'"
        />
        <path
          class="glint"
          :style="{ animationDelay: -sector * 1.25 + 's' }"
          d="M22-114Q24-97 37-95Q24-93 22-75Q20-93 7-95Q20-97 22-114Z"
          fill="#ffffde"
        />
      </g>
      <circle r="14" fill="#ffe5a9" />
      <path d="M-132 30Q-114 105-33 129" stroke="#ffad68" stroke-width="2" fill="none" />
    </g>
    <g transform="translate(460 422)">
      <path d="M-38 16Q10 7 75 14Q42 20-38 16" fill="var(--kc-gold)" opacity=".58" />
      <use :href="'#' + id + '-seed'" transform="translate(-13 -4) rotate(-52) scale(1.18)" />
      <g transform="translate(16 -3) rotate(27)"
        ><use class="rock" :href="'#' + id + '-seed'"
      /></g>
      <g transform="translate(56 -2)"><use class="fall" :href="'#' + id + '-seed'" /></g>
    </g>
  </g>
</template>

<style scoped>
.glint {
  animation: catch-light 6.25s ease-in-out infinite;
  transform-box: fill-box;
  transform-origin: center;
}
.fall {
  animation: tumble 6s ease-in infinite;
}
.rock {
  animation: rock 6s ease-in-out infinite;
}
@keyframes catch-light {
  0%,
  32%,
  100% {
    opacity: 0;
    transform: scale(0.2);
  }
  15% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes tumble {
  0%,
  12% {
    opacity: 0;
    transform: translate(-35px, -78px) rotate(-135deg);
  }
  22% {
    opacity: 1;
  }
  29% {
    transform: translate(-22px, 0) rotate(-65deg);
  }
  35% {
    transform: translate(-13px, -12px) rotate(-40deg);
  }
  43%,
  83% {
    opacity: 1;
    transform: translate(0, 0) rotate(59deg);
  }
  100% {
    opacity: 0;
    transform: translate(21px, 0) rotate(130deg);
  }
}
@keyframes rock {
  29%,
  51% {
    transform: rotate(0);
  }
  36% {
    transform: rotate(-32deg);
  }
}
</style>
