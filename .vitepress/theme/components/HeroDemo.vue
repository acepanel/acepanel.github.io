<script setup lang="ts">
import { useData } from 'vitepress'

const { frontmatter } = useData()
</script>

<template>
  <p v-if="frontmatter.hero?.demo" class="hero-demo" v-html="frontmatter.hero.demo" />
</template>
