<template>
  <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-10 transition-colors duration-300">

    <!-- Editorial Rating Header -->
    <div class="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
      <div class="space-y-4 max-w-2xl">
        <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
          Client Testimonials
        </span>
        <h2 class="font-display text-3xl sm:text-5xl font-normal leading-tight text-[#20201D] dark:text-[#F6F2EA]">
          What clients say about our studio
        </h2>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <span class="font-display text-3xl font-normal text-[#20201D] dark:text-[#F6F2EA]">5.0</span>
          <div class="flex items-center gap-1 text-sm text-[#9C7A4C] dark:text-[#F9E6B3]">
            <i v-for="i in 5" :key="i" class="fa-solid fa-star"></i>
          </div>
          <span class="text-xs uppercase tracking-[0.18em] text-[#6B655C] dark:text-[#A49C8F]">
            Verified Google Reviews · DHA Lahore &amp; Beyond
          </span>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-3 shrink-0">
        <a
          :href="businessData.writeReviewUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="tecture-btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs shadow-sm"
        >
          <span>Write a review</span>
          <span aria-hidden="true">↗</span>
        </a>
        <a
          :href="businessData.mapsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="tecture-btn-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs"
        >
          <span>Google Maps</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>

    <!-- Hairline Category Filter Bar -->
    <div class="flex flex-col items-start justify-between gap-4 border-y border-[#E2D8C5] dark:border-white/10 py-4 sm:flex-row sm:items-center">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          @click="activeCategory = cat"
          :class="[
            'cursor-pointer rounded-full border px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] transition-all duration-300 whitespace-nowrap',
            activeCategory === cat
              ? 'border-[#20201D] bg-[#20201D] text-[#F6F2EA] dark:border-[#F9E6B3] dark:bg-[#F9E6B3] dark:text-[#20201D]'
              : 'border-[#E2D8C5] dark:border-white/15 bg-transparent text-[#6B655C] dark:text-[#A49C8F] hover:border-[#20201D] hover:text-[#20201D] dark:hover:border-[#F9E6B3] dark:hover:text-[#F6F2EA]'
          ]"
        >
          {{ cat }}
        </button>
      </div>

      <span class="hidden lg:inline-block text-[0.68rem] uppercase tracking-[0.2em] text-[#5E584F] dark:text-[#B8B0A4] whitespace-nowrap">
        Hover to pause
      </span>
    </div>

    <!-- Continuous Right-to-Left Editorial Marquee Slider -->
    <div class="relative w-full overflow-hidden py-2 select-none">
      <!-- Edge Fade Masks -->
      <div class="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-8 sm:w-20 bg-gradient-to-r from-[#F6F2EA] dark:from-[#20201D] to-transparent"></div>
      <div class="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-8 sm:w-20 bg-gradient-to-l from-[#F6F2EA] dark:from-[#20201D] to-transparent"></div>

      <div class="animate-reviews-slider flex items-stretch gap-6">
        <article
          v-for="(review, rIdx) in displayedReviews"
          :key="'review-' + review.id + '-' + rIdx"
          class="flex w-[320px] sm:w-[400px] shrink-0 flex-col justify-between space-y-5 border border-[#E2D8C5] dark:border-white/10 bg-white dark:bg-[#2A2723] p-7 transition-colors duration-300 hover:border-[#9C7A4C]/60"
        >
          <div class="space-y-4">
            <!-- Author Header -->
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3.5 min-w-0">
                <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 bg-[#EFE7D9] dark:bg-[#20201D] font-display text-sm text-[#20201D] dark:text-[#F9E6B3]">
                  {{ review.initials }}
                </div>
                <div class="min-w-0">
                  <h3 class="truncate font-display text-lg font-normal text-[#20201D] dark:text-[#F6F2EA]">
                    {{ review.author_name }}
                  </h3>
                  <span class="block truncate text-xs text-[#6B655C] dark:text-[#A49C8F]">
                    {{ review.author_title || 'Verified Client' }}
                  </span>
                </div>
              </div>

              <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0 opacity-75" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
              </svg>
            </div>

            <!-- Stars + Time + Project Tag -->
            <div class="flex items-center justify-between text-xs">
              <div class="flex items-center gap-0.5 text-[#9C7A4C] dark:text-[#F9E6B3]">
                <i v-for="i in review.rating" :key="i" class="fa-solid fa-star text-[11px]"></i>
              </div>
              <span class="text-[11px] text-[#A49C8F]">{{ review.relative_time_description }}</span>
            </div>

            <span
              v-if="review.project_tag"
              class="block text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[#9C7A4C] dark:text-[#F9E6B3]"
            >
              {{ review.project_tag }}
            </span>

            <!-- Quote -->
            <p class="line-clamp-4 text-sm leading-relaxed text-[#20201D]/85 dark:text-[#F6F2EA]/85">
              “{{ review.text }}”
            </p>
          </div>

          <!-- Card Footbar -->
          <div class="flex items-center justify-between border-t border-[#E2D8C5]/70 dark:border-white/10 pt-4 text-xs">
            <button
              type="button"
              @click="likeReview(review.id)"
              class="flex cursor-pointer items-center gap-1.5 text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:text-[#20201D] dark:hover:text-[#F9E6B3]"
            >
              <i class="fa-regular fa-thumbs-up"></i>
              <span>Helpful ({{ review.likes }})</span>
            </button>

            <a
              :href="businessData.mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]"
            >
              <span>Verified on Maps</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </div>
    </div>

    <!-- Bottom Editorial Invitation Strip -->
    <div class="flex flex-col items-start justify-between gap-4 border-t border-[#E2D8C5] dark:border-white/10 pt-8 sm:flex-row sm:items-center">
      <div>
        <h3 class="font-display text-xl sm:text-2xl font-normal text-[#20201D] dark:text-[#F6F2EA]">
          Have you completed a project with our studio?
        </h3>
        <p class="mt-1 text-sm text-[#6B655C] dark:text-[#A49C8F]">
          Share your experience with our architectural plans, 3D elevations, or site execution.
        </p>
      </div>

      <a
        :href="businessData.writeReviewUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="tecture-btn-gold inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-xs"
      >
        <span>Share your review</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>

  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useHead } from '@vueuse/head'
import {
  GOOGLE_BUSINESS,
  initialGoogleReviews,
  fetchGoogleReviews,
  generateGoogleReviewSchema
} from '../data/googleReviewsData.js'

const businessData = ref(GOOGLE_BUSINESS)
const reviews = ref(initialGoogleReviews)
const activeCategory = ref('All Reviews')

const categories = [
  'All Reviews',
  '3D Elevation',
  'Architectural Planning',
  'Luxury Interior',
  'Turnkey Construction',
  'Commercial'
]

const filteredReviews = computed(() => {
  if (activeCategory.value === 'All Reviews') {
    return reviews.value
  }
  return reviews.value.filter(r => r.category === activeCategory.value)
})

const displayedReviews = computed(() => {
  const list = filteredReviews.value
  if (!list || list.length === 0) return []
  // 2 tracks match the -50% CSS marquee keyframe without tripling DOM text
  return [...list, ...list]
})

const likeReview = (id) => {
  const target = reviews.value.find(r => r.id === id)
  if (target) {
    target.likes++
  }
}

try {
  const schema = generateGoogleReviewSchema(reviews.value)
  useHead({
    script: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(schema)
      }
    ]
  })
} catch (e) {
  // Graceful fallback if useHead context is not ready
}

onMounted(async () => {
  try {
    const data = await fetchGoogleReviews()
    if (data && data.reviews && data.reviews.length > 0) {
      reviews.value = data.reviews
      if (data.rating) businessData.value.rating = data.rating
      if (data.user_ratings_total) businessData.value.reviewCount = data.user_ratings_total
    }
  } catch (err) {
    // Graceful fallback to initial reviews
  }
})
</script>
