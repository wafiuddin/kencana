<script setup lang="ts">
import ShowcasePage from '../../stories/ui/ShowcasePage.vue'
import '../../assets/styles.css'
import mark from '../../assets/brand/mark.svg'
import { useHead } from 'nuxt/app'
useHead({ link: [{ rel: 'icon', type: 'image/svg+xml', href: mark }] })
</script>
<template><ShowcasePage standalone /></template>
<style>
body {
  margin: 0;
}
</style>
