<script setup lang="ts">
import { useId } from 'vue'
import TimberBench from '../backdrops/TimberBench.vue'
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
      <pattern :id="id + '-fret'" width="252" height="252" patternUnits="userSpaceOnUse">
        <path d="M-4 126L126-4L256 126L126 256Z" fill="none" stroke="#492818" stroke-width="20" />
        <path d="M0 126L126 0L252 126L126 252Z" fill="none" stroke="#dd924e" stroke-width="4" />
        <use
          :href="'#' + id + '-panel'"
          transform="translate(126 126) rotate(45) scale(.48)"
          fill="#703912"
          stroke="#d08f41"
          stroke-width="3"
        />
        <use
          :href="'#' + id + '-panel'"
          v-for="(corner, i) in ['0 0', '252 0', '0 252', '252 252']"
          :key="i"
          :transform="'translate(' + corner + ') rotate(45) scale(.48)'"
          fill="#74361c"
          stroke="#da9750"
          stroke-width="3"
        />
      </pattern>
      <linearGradient :id="id + '-shade'" x2="0" y2="1">
        <stop stop-color="#1f0d0e" stop-opacity=".8" />
        <stop offset=".6" stop-color="#77431b" stop-opacity=".05" />
        <stop offset="1" stop-color="#120c12" stop-opacity=".68" />
      </linearGradient>
      <pattern :id="id + '-inlay'" patternUnits="userSpaceOnUse" width="80" height="42">
        <path
          d="M0 21L20 3L40 21L60 3L80 21L60 39L40 21L20 39Z"
          stroke="#b27033"
          stroke-width="3"
          fill="#45221b"
        />
        <path d="M18 21Q20 7 23 21Q21 34 18 21M53 21L60 15L67 21L60 27Z" fill="#ffcc73" />
      </pattern>
    </defs>
    <path d="M-3350-715H3000V205H-3350Z" :fill="night ? '#53637a' : '#ffc069'" />
    <path d="M-3350-715H3000V205H-3350Z" :fill="'url(#' + id + '-fret)'" />
    <path
      d="M-3350-318H3000V194H-3350Z"
      :fill="'url(#' + id + '-shade)'"
      :opacity="night ? 1 : 0.62"
    />
    <path d="M-3350 110H3000V212H-3350Z" fill="#44221a" stroke="#b97237" stroke-width="6" />
    <path d="M-3350 126H3000V168H-3350Z" :fill="'url(#' + id + '-inlay)'" />
    <TimberBench transform="translate(-330 176)" :night="night" />
    <path d="M-3370 225H3000V295H-3370Z" fill="#32170e" opacity=".36" />
    <path d="M-3300 238H3000V280H-3300Z" :fill="'url(#' + id + '-inlay)'" />
    <ellipse cy="222" rx="165" ry="20" fill="#200b09" opacity=".7" />
    <g transform="translate(0 -5) rotate(45) scale(.93)">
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
    <g fill="none" stroke="#f9bf78" stroke-width="7">
      <path
        v-for="i in 6"
        :key="i"
        :transform="
          'translate(' + (i * 33 + 98) + ' ' + (190 + (i % 3) * 9) + ') rotate(' + i * 35 + ')'
        "
        d="M0 0C-16-9-31 18-15 25Q-1 31-3 14Q-8 3-14 15"
      />
    </g>
    <g transform="translate(-286 220) rotate(-9)">
      <path
        d="M12 0H147L189-13H207L197 6L189 14H12Z"
        fill="#bcc1bc"
        stroke="#412226"
        stroke-width="3"
      />
      <path d="M163 1H192L204-10M22 3H131" stroke="#eee7bf" stroke-width="4" />
      <rect
        x="-31"
        y="-12"
        width="141"
        height="33"
        rx="13"
        fill="#773c1c"
        stroke="#3c190c"
        stroke-width="4"
      />
      <path d="M-22-3H103M80-11V20M91-11V20" fill="none" stroke="#ffbb5a" stroke-width="4" />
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
