<template>
  <div class="bg-transparent text-[#20201D] dark:text-[#F6F2EA] font-sans transition-colors duration-300">

    <!-- Centered Editorial Page Header (sadesigns.com.pk/blog style) -->
    <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pb-12 pt-16 text-center md:pt-24">
      <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
        Journal
      </span>
      <h1 class="mx-auto mt-5 max-w-4xl font-display text-4xl font-normal leading-[1.05] text-[#20201D] dark:text-[#F6F2EA] sm:text-6xl md:text-7xl">
        Notes on design
      </h1>
      <p class="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#6B655C] dark:text-[#A49C8F] md:text-lg">
        Thoughts on timeless interiors, contemporary architecture, DHA &amp; LDA bylaws, and the materials behind our work.
      </p>
    </section>

    <!-- Filter Toolbar, Uniform 3-Column Grid & Circular Pagination -->
    <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pb-20 md:pb-28">
      <div id="journal-grid" class="scroll-mt-28">

        <!-- Category Filter Pills & Search Toolbar -->
        <div class="mb-12 flex flex-col gap-5 border-b border-[#E2D8C5] dark:border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex flex-wrap items-center gap-2">
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              @click="selectCategory(cat)"
              :class="[
                'cursor-pointer rounded-full border px-5 py-2 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-all duration-300',
                selectedCat === cat
                  ? 'border-[#20201D] bg-[#20201D] text-[#F6F2EA] dark:border-[#F9E6B3] dark:bg-[#F9E6B3] dark:text-[#20201D]'
                  : 'border-[#E2D8C5] dark:border-white/15 bg-transparent text-[#6B655C] dark:text-[#A49C8F] hover:border-[#20201D] hover:text-[#20201D] dark:hover:border-[#F9E6B3] dark:hover:text-[#F6F2EA]'
              ]"
            >
              {{ cat }}
            </button>
          </div>

          <div class="relative flex items-center lg:w-72">
            <i class="fa-solid fa-magnifying-glass pointer-events-none absolute left-3.5 text-xs text-[#A49C8F]"></i>
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search articles…"
              @input="currentPage = 1"
              class="w-full rounded-full border border-[#E2D8C5] dark:border-white/15 bg-transparent py-2.5 pl-9 pr-4 text-sm text-[#20201D] dark:text-[#F6F2EA] outline-none transition-colors placeholder:text-[#A49C8F] focus:border-[#20201D] dark:focus:border-[#F9E6B3]"
            />
          </div>
        </div>

        <!-- Uniform 3-Column Editorial Article Grid -->
        <div v-if="paginatedPosts.length > 0" class="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(post, idx) in paginatedPosts"
            :key="post.id"
          >
            <router-link :to="`/blog/${post.slug}`" class="group block">
              <div class="relative aspect-[16/11] overflow-hidden rounded bg-[#EFE7D9] dark:bg-[#2A2723]">
                <img
                  :src="post.image"
                  :alt="post.title"
                  :loading="idx < 3 ? 'eager' : 'lazy'"
                  decoding="async"
                  @error="onImgError"
                  class="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>

              <div class="mt-5">
                <div class="flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.2em]">
                  <span class="text-[#9C7A4C] dark:text-[#F9E6B3]">{{ post.category }}</span>
                  <span class="text-[#A49C8F]">·</span>
                  <span class="text-[#6B655C] dark:text-[#A49C8F]">{{ post.readTime }}</span>
                </div>

                <h2 class="mt-3 font-display text-xl font-normal leading-snug text-[#20201D] dark:text-[#F6F2EA] md:text-2xl">
                  <span class="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                    {{ post.title }}
                  </span>
                </h2>

                <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
                  {{ post.excerpt }}
                </p>

                <div class="mt-4 text-xs uppercase tracking-[0.18em] text-[#A49C8F]">
                  {{ post.date }}
                </div>
              </div>
            </router-link>
          </article>
        </div>

        <!-- Empty State -->
        <div v-else class="border border-[#E2D8C5] dark:border-white/10 bg-[#EFE7D9]/40 dark:bg-[#2A2723] py-16 px-6 text-center">
          <i class="fa-solid fa-magnifying-glass mb-3 text-2xl text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
          <h3 class="font-display text-2xl font-normal text-[#20201D] dark:text-[#F6F2EA]">
            No guides found matching “{{ searchQuery }}”
          </h3>
          <p class="mx-auto mt-2 max-w-md text-sm text-[#6B655C] dark:text-[#A49C8F]">
            Try searching for “5 Marla”, “10 Marla”, “DHA Phase 6”, “Interior”, or reset filters to browse all architecture notes.
          </p>
          <button
            type="button"
            @click="searchQuery = ''; selectedCat = 'All'; currentPage = 1"
            class="tecture-btn-gold mt-6 cursor-pointer rounded-full px-6 py-2.5 text-xs"
          >
            Reset Filters
          </button>
        </div>

        <!-- Circular Editorial Pagination Bar -->
        <nav
          v-if="totalPages > 1"
          aria-label="Journal pagination"
          class="mt-16 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            @click="goToPage(currentPage - 1)"
            :disabled="currentPage === 1"
            aria-label="Previous page"
            class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-xs text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:border-[#20201D] hover:text-[#20201D] dark:hover:border-[#F9E6B3] dark:hover:text-[#F6F2EA] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <i class="fa-solid fa-chevron-left"></i>
          </button>

          <template v-for="page in visiblePages" :key="page">
            <span v-if="page === '...'" class="px-2 text-xs text-[#A49C8F]">…</span>
            <button
              v-else
              type="button"
              @click="goToPage(page)"
              :class="[
                'flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-xs font-medium transition-colors',
                currentPage === page
                  ? 'bg-[#20201D] text-[#F6F2EA] dark:bg-[#F9E6B3] dark:text-[#20201D]'
                  : 'border border-[#E2D8C5] dark:border-white/15 text-[#6B655C] dark:text-[#A49C8F] hover:border-[#20201D] hover:text-[#20201D] dark:hover:border-[#F9E6B3] dark:hover:text-[#F6F2EA]'
              ]"
            >
              {{ page }}
            </button>
          </template>

          <button
            type="button"
            @click="goToPage(currentPage + 1)"
            :disabled="currentPage === totalPages"
            aria-label="Next page"
            class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-xs text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:border-[#20201D] hover:text-[#20201D] dark:hover:border-[#F9E6B3] dark:hover:text-[#F6F2EA] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <i class="fa-solid fa-chevron-right"></i>
          </button>
        </nav>

      </div>

      <!-- AdSense Banner Integrated Below Grid -->
      <div class="mt-16">
        <AdSenseUnit format="horizontal" />
      </div>
    </section>

    <!-- Comprehensive Internal Linking Network -->
    <InternalLinkingHub />

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { allBlogs } from '../data/blogData.js'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'
import AdSenseUnit from '../components/AdSenseUnit.vue'

const searchQuery = ref('')
const selectedCat = ref('All')
const currentPage = ref(1)
const itemsPerPage = 9

const categories = [
  'All',
  'House Sizes & Layout Plans',
  'Architectural Styles & 3D',
  'Luxury Interior Design',
  'Housing Societies & Bylaws',
  '2026 Construction Rates & Costs'
]

const selectCategory = (cat) => {
  selectedCat.value = cat
  currentPage.value = 1
}

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    const el = document.getElementById('journal-grid')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.scrollTo({ top: 280, behavior: 'smooth' })
    }
  }
}

const onImgError = (e) => {
  const img = e?.target
  if (!img || img.dataset.fallbackApplied) return
  img.dataset.fallbackApplied = '1'
  img.src = '/images/portfolio/hero_landmark_building.webp'
}

const filteredPosts = computed(() => {
  const rawQuery = searchQuery.value.toLowerCase().trim()
  const normalizedQuery = rawQuery.replace(/h&q/g, 'handq').replace(/hs*ands*q/g, 'handq').replace(/hs*q/g, 'handq')
  const isBrandSearch = ['handq', 'hand q', 'h and q', 'h&q', 'hq'].includes(rawQuery) || normalizedQuery.includes('handq')

  return allBlogs.filter(p => {
    const matchesCat = selectedCat.value === 'All' || p.category === selectedCat.value
    if (!rawQuery) return matchesCat

    if (isBrandSearch) {
      return matchesCat
    }

    const matchesSearch = p.title.toLowerCase().includes(rawQuery) ||
                          p.excerpt.toLowerCase().includes(rawQuery) ||
                          (p.keyword && p.keyword.toLowerCase().includes(rawQuery))
    return matchesCat && matchesSearch
  })
})

const totalPages = computed(() => {
  return Math.ceil(filteredPosts.value.length / itemsPerPage)
})

const paginatedPosts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredPosts.value.slice(start, start + itemsPerPage)
})

// Smart sliding window pagination generator
const visiblePages = computed(() => {
  const total = totalPages.value
  const current = currentPage.value
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const pages = []
  if (current <= 4) {
    pages.push(1, 2, 3, 4, 5, '...', total)
  } else if (current >= total - 3) {
    pages.push(1, '...', total - 4, total - 3, total - 2, total - 1, total)
  } else {
    pages.push(1, '...', current - 1, current, current + 1, '...', total)
  }
  return pages
})
</script>
