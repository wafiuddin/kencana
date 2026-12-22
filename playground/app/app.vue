<script setup lang="ts">
import ShowcasePage from '../../stories/ui/ShowcasePage.vue'
import ThemeIllustration from './scenes/ThemeIllustration.vue'
import SceneGuide from './scenes/SceneGuide.vue'
import '../../assets/styles.css'
import mark from '../../assets/brand/mark.svg'
import { useHead } from 'nuxt/app'
useHead({ link: [{ rel: 'icon', type: 'image/svg+xml', href: mark }] })
</script>
<template>
  <ShowcasePage standalone>
    <template #scene="{ theme, mode }">
      <ThemeIllustration :theme="theme" :night="mode === 'purnama'" />
    </template>
    <template #sceneGuide="{ theme, collection, select }">
      <SceneGuide :theme="theme" :collection="collection" @select="select" />
    </template>
  </ShowcasePage>
</template>
<style>
body {
  margin: 0;
}
</style>
