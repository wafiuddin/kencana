<script setup lang="ts">
import { useId } from 'vue'
defineOptions({ name: 'CengalScene' })
defineProps<{ night: boolean }>()
const id = useId()
</script>
<template>
  <g transform="translate(330 252)">
    <defs>
      <linearGradient :id="id + '-sky'" x2=".33" y2="1">
        <stop :stop-color="night ? '#223e55' : '#fff9c8'" />
        <stop offset="1" :stop-color="night ? '#95827f' : '#ee993c'" />
      </linearGradient>
      <linearGradient :id="id + '-grain'" x2=".67" y2=".89">
        <stop stop-color="#d98935" />
        <stop offset=".38" stop-color="#78431d" />
        <stop offset=".55" stop-color="#a86329" />
        <stop offset=".84" stop-color="#663115" />
        <stop offset="1" stop-color="#a96525" />
      </linearGradient>
      <clipPath :id="id + '-window'"
        ><rect x="-151" y="-151" width="302" height="302" rx="6"
      /></clipPath>
      <g :id="id + '-carving'" stroke-width="1.8" stroke-linejoin="round">
        <path
          d="M8-4C50-23 30-114 101-108C157-102 138-44 104-56C76-65 96-95 109-81C104-70 116-69 117-80C114-109 66-101 62-46C60-27 82-18 105-21Q133-23 149-53L149-6Q97-2 52-14Q37-11 13 7Z"
        />
        <path
          d="M5-21C-15-84-38-90-21-129Q0-151 14-119Q-5-124 5-100Q31-74 5-21ZM13-72Q22-91 12-99Q54-107 61-143L97-147Q59-133 51-110Q26-65 13-72ZM1-142L69-147Q41-139 38-116Q25-108 7-121Q24-130 1-142Z"
        />
        <path
          d="M68-40Q89-74 121-26Q98-41 92-28Q80-19 68-40ZM145-84Q124-120 110-115Q82-103 115-136Q132-139 145-118Z"
        />
        <path
          d="M51-48Q60-121 114-95M1-41Q12-61-8-95Q-26-132-4-132M47-108Q56-125 67-131M71-39Q87-47 105-34M118-118Q128-133 140-115M42-23Q25-5 14-2"
          stroke-width="2.4"
          fill="none"
        />
      </g>
      <g :id="id + '-panel'">
        <path fill-rule="evenodd" d="M-174-174H174V174H-174ZM-143-143V143H143V-143Z" />
        <use
          v-for="n in 4"
          :key="n"
          :href="'#' + id + '-carving'"
          :transform="'rotate(' + n * 90 + ')'"
        />
        <circle r="37" />
      </g>
    </defs>
    <g transform="rotate(45) scale(.98)">
      <rect x="-161" y="-161" width="322" height="322" :fill="'url(#' + id + '-sky)'" />
      <g :clip-path="'url(#' + id + '-window)'">
        <circle :cx="night ? 15 : -54" cy="-94" r="43" fill="#fff7be" />
        <g class="shade" fill="#302123" opacity=".42">
          <path
            d="M-227 152C-202-78 63-21 86-202Q59-101-11-105Q43-81-54-33L-158 6Q-131-93-192-118Q-140-66-179 20Z"
          />
          <path
            v-for="n in 8"
            :key="n"
            :transform="
              'translate(' +
              (n * 45 - 214) +
              ' ' +
              (106 - 18 * n) +
              ') rotate(' +
              (n % 2 ? 25 : 126) +
              ')'
            "
            d="M0 0Q-55-100 46-145Q-11-51 0 0"
          />
        </g>
      </g>
      <use
        :href="'#' + id + '-panel'"
        transform="translate(8 6)"
        stroke="#3c1c11"
        stroke-width="5"
        fill="#54250f"
      />
      <use
        :href="'#' + id + '-panel'"
        :fill="'url(#' + id + '-grain)'"
        stroke="#ecaa51"
        stroke-width="2.5"
      />
      <g v-for="n in 4" :key="n" :transform="'rotate(' + n * 90 + ')'">
        <path
          d="M-173-171H171V-154H-166L-151-148H-142M-153-149H149"
          stroke="#512514"
          fill="none"
          stroke-width="4"
        />
        <path
          d="M-156-162H133"
          stroke="#dc9848"
          stroke-width="4"
          stroke-linecap="round"
          stroke-dasharray="1 9"
        />
        <rect
          width="26"
          height="26"
          x="-172"
          y="-172"
          fill="#773714"
          stroke="#ffce7a"
          stroke-width="3"
        />
        <path d="M-169-159L-159-169L-149-159L-159-149Z" fill="#fbbe64" />
      </g>
      <g v-for="i in 8" :key="i" :transform="'rotate(' + i * 45 + ')'">
        <path
          d="M0-34Q-19-23 0-4Q19-23 0-34Z"
          stroke="#4d210e"
          stroke-width="2.4"
          fill="#ffbf65"
        />
        <path d="M0-33V-10Q16-25 0-33" fill="#b66623" />
      </g>
      <circle r="9" fill="#5e2111" stroke="#fee6a0" stroke-width="3" />
      <g :clip-path="'url(#' + id + '-window)'">
        <path
          class="light"
          d="M-156-175V175H-100V-175ZM-83-175V175H-69V-175Z"
          :fill="night ? '#e3f8ff' : '#fff7ab'"
        />
      </g>
    </g>
  </g>
</template>
<style scoped>
.shade {
  animation: leaves 9s ease-in-out alternate infinite;
}
.light {
  animation: beam 10s ease-in-out alternate infinite;
  opacity: 0.16;
}
@keyframes leaves {
  0% {
    transform: translate(-55px) rotate(-10deg);
  }
  57% {
    transform: translate(25px) rotate(4deg);
  }
  100% {
    transform: translate(61px) rotate(7deg);
  }
}
@keyframes beam {
  0% {
    transform: translateX(-20px);
  }
  60% {
    transform: translateX(184px);
  }
  100% {
    transform: translateX(283px);
  }
}
</style>
