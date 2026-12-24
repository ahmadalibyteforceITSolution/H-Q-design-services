<template>
  <BlogPostDetail
    v-if="resolvedType === 'blog'"
    @open-start-project="$emit('open-start-project')"
  />
  <KeywordDetail v-else-if="resolvedType === 'keyword'" />
  <NotFound v-else />
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'
import { allBlogs } from '../data/blogData.js'
import { getKeywordBySlug } from '../data/keywordsData.js'

const BlogPostDetail = defineAsyncComponent(() => import('./BlogPostDetail.vue'))
const KeywordDetail = defineAsyncComponent(() => import('./KeywordDetail.vue'))
const NotFound = defineAsyncComponent(() => import('./NotFound.vue'))

defineEmits(['open-start-project'])

const route = useRoute()

const resolvedType = computed(() => {
  const rawSlug = String(route.params.slug || '').trim()
  if (!rawSlug) return 'not-found'

  const cleanSlug = rawSlug.replace(/^article-\d+-/i, '').replace(/^article-/i, '')
  if (allBlogs.some(b => b.slug === rawSlug || b.slug === cleanSlug)) {
    return 'blog'
  }

  if (getKeywordBySlug(rawSlug) || getKeywordBySlug(cleanSlug)) {
    return 'keyword'
  }

  return 'not-found'
})
</script>
