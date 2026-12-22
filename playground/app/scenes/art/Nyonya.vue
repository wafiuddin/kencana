<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ name: 'NyonyaScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>

<template>
  <g transform="translate(330 252)">
    <defs>
      <radialGradient :id="id + '-glaze'" cx="42%" cy="40%" r="62%">
        <stop :stop-color="night ? '#f2fae8' : '#fffcf1'" />
        <stop offset=".59" :stop-color="night ? '#a6d6c8' : '#faf6e4'" />
        <stop offset=".72" :stop-color="night ? '#63a99e' : '#b6d7c4'" />
        <stop offset=".83" :stop-color="night ? '#ceece2' : '#fffff2'" />
        <stop offset="1" :stop-color="night ? '#7aac9b' : '#d6e5cb'" />
      </radialGradient>
      <linearGradient :id="id + '-rose'" x2="0" y2="1">
        <stop stop-color="#ffe8d8" />
        <stop offset=".32" stop-color="#f4859c" />
        <stop offset="1" stop-color="#a22050" />
      </linearGradient>
      <g :id="id + '-leaf'">
        <path
          d="M0 0Q7-21 24-22L20-18Q35-23 50-16L42-14L61-7Q41-1 30 5L33 1Q21 9 0 0Z"
          fill="#007048"
        />
        <path
          d="M0 0Q26-12 47-9M12-5l5-9M21-7l9 7M26-8l6-8"
          fill="none"
          stroke="#b3eacf"
          stroke-width="1.5"
        />
      </g>
      <g :id="id + '-petal'">
        <path
          d="M0-5C-35-29-58-64-34-77Q-28-99-10-89Q-1-106 17-90Q46-95 42-68C44-48 16-27 0-5Z"
          :fill="'url(#' + id + '-rose)'"
          stroke="#a62b50"
          stroke-width="2"
        />
        <path
          d="M-25-73Q-23-47 1-20Q-9-46-5-78M7-35Q10-52 28-67"
          fill="none"
          stroke="#ffe1cc"
          stroke-width="1.6"
        />
      </g>
    </defs>
    <circle r="197" cy="6" fill="#043933" opacity=".24" />
    <circle r="195" :fill="'url(#' + id + '-glaze)'" stroke="#b77f37" stroke-width="4" />
    <g stroke="#00684d" fill="none">
      <circle r="186" stroke-width="6" />
      <circle r="179" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round" />
      <circle r="145" stroke-width="4" />
      <circle r="131" stroke="#b38948" stroke-width="2" />
      <path d="M-174-55A183 183 0 0 1 97-155" stroke="#fffbe2" stroke-width="4" />
    </g>
    <g v-for="n in 16" :key="n" :transform="'rotate(' + n * 22.5 + ') translate(0 -162)'">
      <path d="M-32 0Q-20-19-4-1Q-20 13-32 0M32 0Q17 17 5 0Q18-16 32 0" fill="#00785f" />
      <path d="M-29-1L-6 0M29 1L4 0" stroke="#74dab0" stroke-width="2" />
      <path d="M0-14L10 0L0 14L-10 0Z" fill="#ca4569" stroke="#ffdfb3" stroke-width="1.7" />
      <circle r="3.5" fill="#ffeb96" />
    </g>
    <g stroke="#005b42" stroke-width="4" fill="none" stroke-linecap="round">
      <path d="M-25-1C-6 56 65 65 2 122M24 82Q-35 93-79 52M23 63Q103 49 94-35" />
    </g>
    <use
      v-for="stem in [
        'translate(23 82) rotate(-16)',
        'translate(8 111) rotate(191) scale(.8)',
        'translate(-38 77) rotate(-148)',
        'translate(-38 77) rotate(201) scale(.78)',
        'translate(59 51) rotate(-15) scale(.9)',
        'translate(83 25) rotate(-107) scale(.68)',
        'translate(91 12) rotate(-49) scale(.8)',
        'translate(23 -51) rotate(-64)',
        'translate(-67 -11) rotate(162) scale(.9)',
      ]"
      :key="stem"
      :href="'#' + id + '-leaf'"
      :transform="stem"
    />
    <path
      d="M93-26C52-56 78-79 89-73C104-87 132-60 93-26Z"
      :fill="'url(#' + id + '-rose)'"
      stroke="#b33b61"
      stroke-width="2"
    />
    <path d="M93-20L73-48L91-38L97-55L99-37L113-47Z" fill="#005b42" />
    <g transform="translate(-24 -23) rotate(-18)">
      <g class="bloom">
        <use
          v-for="n in 8"
          :key="n"
          :href="'#' + id + '-petal'"
          :transform="'rotate(' + 45 * n + ') scale(.93 .89)'"
        />
      </g>
      <g class="heart">
        <use
          v-for="n in 6"
          :key="n"
          :href="'#' + id + '-petal'"
          :transform="'rotate(' + (60 * n + 19) + ') scale(.84 .64)'"
        />
      </g>
      <g v-for="n in 13" :key="n" :transform="'rotate(' + (n * 360) / 13 + ')'">
        <path d="M0 0Q-3-11 0-22" stroke="#ffcf67" stroke-width="2" />
        <circle cy="-22" r="3" fill="#ffe48c" />
      </g>
      <circle r="11" fill="#ffc253" stroke="#a43d39" stroke-width="3" />
    </g>
    <path d="M-131-114Q-16-212 100-143Q14-176-131-114" fill="#fff" class="reflection" />
  </g>
</template>

<style scoped>
.bloom {
  animation: unfurl 9s ease-in-out infinite;
}
.heart {
  animation: open-heart 9s -0.8s ease-in-out infinite;
}
.reflection {
  animation: glaze 9s ease-in-out infinite;
}
@keyframes unfurl {
  0%,
  100% {
    transform: scale(0.69) rotate(-8deg);
  }
  42%,
  65% {
    transform: scale(1);
  }
}
@keyframes open-heart {
  0%,
  100% {
    transform: scale(0.76) rotate(-9deg);
  }
  56%,
  72% {
    transform: scale(1) rotate(7deg);
  }
}
@keyframes glaze {
  0%,
  100% {
    opacity: 0.05;
    transform: rotate(-18deg);
  }
  55% {
    opacity: 0.64;
    transform: rotate(24deg);
  }
}
</style>
