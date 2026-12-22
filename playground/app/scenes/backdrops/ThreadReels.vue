<script setup lang="ts">
import { useId } from 'vue'
const id = useId()
</script>
<template>
  <g>
    <defs>
      <linearGradient :id="id">
        <stop stop-color="#361321" stop-opacity=".55" />
        <stop offset=".42" stop-color="#fffbd3" stop-opacity=".55" />
        <stop offset=".63" stop-color="#ffcf97" stop-opacity=".02" />
        <stop offset="1" stop-color="#400e28" stop-opacity=".56" />
      </linearGradient>
      <g :id="id + '-spool'">
        <ellipse cy="3" rx="54" ry="12" fill="#211126" opacity=".33" />
        <rect
          x="-40"
          y="-108"
          width="80"
          height="110"
          rx="6"
          fill="#a65329"
          stroke="#602823"
          stroke-width="3"
        />
        <path
          d="M-33-97H33V-11H-33Z"
          fill="currentColor"
          stroke="currentColor"
          stroke-width="5"
        />
        <path d="M-35-96H35V-11H-35Z" :fill="'url(#' + id + ')'" />
        <path
          v-for="i in 17"
          :key="i"
          :d="'M-34 ' + (i * 5 - 97) + 'q31 6 68-1'"
          fill="none"
          stroke="#fff5b3"
          stroke-width="1.4"
          opacity=".66"
        />
        <ellipse cy="-107" rx="40" ry="8" fill="#e58e4d" stroke="#ffd386" stroke-width="2" />
        <ellipse cy="-107" rx="13" ry="3.7" fill="#481930" />
        <path
          d="M-37-7Q7 1 37-7M-35-103Q-35-52-34-14"
          stroke="#ffcc79"
          fill="none"
          stroke-width="2"
        />
      </g>
    </defs>
    <use :href="'#' + id + '-spool'" color="#e8a33b" />
    <use :href="'#' + id + '-spool'" transform="translate(62 18) scale(.82 .72)" />
  </g>
</template>
