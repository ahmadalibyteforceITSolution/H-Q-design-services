<template>
  <div class="bg-transparent text-[#20201D] dark:text-[#F6F2EA] font-sans transition-colors duration-300">

    <!-- Left-Aligned Editorial Inventory Header -->
    <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-14 md:pt-20 pb-10">
      <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
        Verified Inventory
      </span>
      <h1 class="mt-4 max-w-4xl font-display text-4xl font-normal leading-[1.06] text-[#20201D] dark:text-[#F6F2EA] sm:text-6xl">
        Curated residences, plots &amp; commercial spaces.
      </h1>
      <p class="mt-5 max-w-2xl text-base leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
        Search verified residential villas, commercial plazas, and on-ground plots with approved architectural 3D blueprints across Lahore, Islamabad, Rawalpindi, and Karachi.
      </p>
    </section>

    <!-- Editorial Filter & Search Panel -->
    <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <div class="space-y-6 border-y border-[#E2D8C5] dark:border-white/10 py-8">

        <!-- Purpose Tabs -->
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-2">
            <button
              v-for="p in ['All', 'For Sale', 'For Rent', 'Plots', 'Commercial']"
              :key="p"
              type="button"
              @click="selectedPurpose = p"
              :class="[
                'cursor-pointer rounded-full border px-5 py-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] transition-all duration-300',
                selectedPurpose === p
                  ? 'border-[#20201D] bg-[#20201D] text-[#F6F2EA] dark:border-[#F9E6B3] dark:bg-[#F9E6B3] dark:text-[#20201D]'
                  : 'border-[#E2D8C5] dark:border-white/15 bg-transparent text-[#6B655C] dark:text-[#A49C8F] hover:border-[#20201D] hover:text-[#20201D] dark:hover:border-[#F9E6B3] dark:hover:text-[#F6F2EA]'
              ]"
            >
              {{ p }}
            </button>
          </div>

          <!-- City Quick Pills -->
          <div class="flex flex-wrap items-center gap-2">
            <button
              v-for="c in cityCounters"
              :key="c.name"
              type="button"
              @click="selectedCity = c.name"
              :class="[
                'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] transition-colors',
                selectedCity === c.name
                  ? 'border-[#9C7A4C] bg-[#EFE7D9] text-[#20201D] dark:border-[#F9E6B3] dark:bg-[#2A2723] dark:text-[#F9E6B3]'
                  : 'border-[#E2D8C5] dark:border-white/10 text-[#6B655C] dark:text-[#A49C8F] hover:border-[#9C7A4C]'
              ]"
            >
              <span>{{ c.name }}</span>
              <span class="text-[#9C7A4C] dark:text-[#F9E6B3]">({{ c.count }})</span>
            </button>
          </div>
        </div>

        <!-- Clean 5-Column Boxed Filter Dropdowns -->
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label for="prop-city" class="block text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#6B655C] dark:text-[#A49C8F]">
              City
            </label>
            <select
              id="prop-city"
              v-model="selectedCity"
              class="mt-2 w-full cursor-pointer rounded border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-[#2A2723] px-3.5 py-2.5 text-sm text-[#20201D] dark:text-[#F6F2EA] outline-none focus:border-[#9C7A4C]"
            >
              <option value="All">All Cities</option>
              <option value="Lahore">Lahore</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
              <option value="Karachi">Karachi</option>
            </select>
          </div>

          <div>
            <label for="prop-society" class="block text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#6B655C] dark:text-[#A49C8F]">
              Housing Society
            </label>
            <select
              id="prop-society"
              v-model="selectedSociety"
              class="mt-2 w-full cursor-pointer rounded border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-[#2A2723] px-3.5 py-2.5 text-sm text-[#20201D] dark:text-[#F6F2EA] outline-none focus:border-[#9C7A4C]"
            >
              <option value="All">All Societies</option>
              <option value="DHA Lahore">DHA Lahore (Phase 1-9)</option>
              <option value="Bahria Town">Bahria Town Lahore</option>
              <option value="Lake City">Lake City Lahore</option>
              <option value="Park View City">Park View City Lahore</option>
              <option value="Gulberg Lahore">Gulberg Lahore</option>
              <option value="Model Town Lahore">Model Town Lahore</option>
              <option value="New Lahore City">New Lahore City</option>
              <option value="Central Park Lahore">Central Park Lahore</option>
              <option value="DHA Islamabad">DHA Islamabad / Rawalpindi</option>
              <option value="Bahria Enclave">Bahria Enclave Islamabad</option>
              <option value="Capital Smart City">Capital Smart City</option>
              <option value="Gulberg Greens">Gulberg Greens Islamabad</option>
              <option value="Faisal Hills">Faisal Hills Taxila</option>
              <option value="Bahria Town Rawalpindi">Bahria Town Rawalpindi</option>
              <option value="Top City-1">Top City-1 Rawalpindi</option>
              <option value="Bahria Town Karachi">Bahria Town Karachi</option>
              <option value="DHA Karachi">DHA Karachi</option>
              <option value="Clifton Karachi">Clifton Karachi</option>
              <option value="Scheme 33 Karachi">Scheme 33 Karachi</option>
            </select>
          </div>

          <div>
            <label for="prop-type" class="block text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#6B655C] dark:text-[#A49C8F]">
              Property Type
            </label>
            <select
              id="prop-type"
              v-model="selectedType"
              class="mt-2 w-full cursor-pointer rounded border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-[#2A2723] px-3.5 py-2.5 text-sm text-[#20201D] dark:text-[#F6F2EA] outline-none focus:border-[#9C7A4C]"
            >
              <option value="All">All Types</option>
              <option value="House">House / Villa</option>
              <option value="Plot">Residential / Commercial Plot</option>
              <option value="Commercial">Commercial Plaza / Shop</option>
              <option value="Apartment">Apartment / Flat</option>
            </select>
          </div>

          <div>
            <label for="prop-size" class="block text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#6B655C] dark:text-[#A49C8F]">
              Size
            </label>
            <select
              id="prop-size"
              v-model="selectedSize"
              class="mt-2 w-full cursor-pointer rounded border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-[#2A2723] px-3.5 py-2.5 text-sm text-[#20201D] dark:text-[#F6F2EA] outline-none focus:border-[#9C7A4C]"
            >
              <option value="All">All Sizes</option>
              <option value="3 Marla">3 Marla</option>
              <option value="5 Marla">5 Marla</option>
              <option value="10 Marla">10 Marla</option>
              <option value="1 Kanal">1 Kanal</option>
              <option value="2 Kanal">2 Kanal</option>
              <option value="4 Kanal">4 Kanal Farmhouse</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>

          <div class="flex items-end">
            <button
              type="button"
              @click="resetFilters"
              class="tecture-btn-outline flex w-full cursor-pointer items-center justify-center gap-2 rounded py-2.5 text-xs"
            >
              <i class="fa-solid fa-rotate-left text-[11px]"></i>
              <span>Reset Filters</span>
            </button>
          </div>
        </div>

        <!-- Popular Quick Search Chips -->
        <div class="flex flex-wrap items-center gap-2 text-xs">
          <span class="mr-1 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#9C7A4C] dark:text-[#F9E6B3]">
            Quick filters
          </span>
          <button
            v-for="s in popularSearches"
            :key="s.label"
            type="button"
            @click="applyQuickSearch(s)"
            class="cursor-pointer rounded-full border border-[#E2D8C5] dark:border-white/10 bg-[#EFE7D9]/50 dark:bg-[#2A2723] px-3 py-1 text-[11px] font-medium text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:border-[#9C7A4C] hover:text-[#20201D] dark:hover:text-[#F9E6B3]"
          >
            {{ s.label }}
          </button>
        </div>

      </div>
    </section>

    <!-- Main Listings Grid -->
    <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pb-20 pt-6 space-y-8">

      <!-- Minimal Count & Sort Bar -->
      <div class="flex flex-col items-start justify-between gap-4 py-2 text-xs sm:flex-row sm:items-center">
        <span class="font-medium uppercase tracking-[0.18em] text-[#6B655C] dark:text-[#A49C8F]">
          {{ filteredProperties.length }} Verified Properties
        </span>

        <div class="flex w-full items-center justify-between gap-5 sm:w-auto sm:justify-end">
          <label class="flex cursor-pointer select-none items-center gap-2 text-[#20201D] dark:text-[#F6F2EA]">
            <input type="checkbox" v-model="onlyVerified" class="h-4 w-4 cursor-pointer rounded accent-[#9C7A4C]" />
            <span class="text-xs font-medium">Verified only</span>
          </label>

          <div class="flex items-center gap-2">
            <span class="text-xs text-[#6B655C] dark:text-[#A49C8F]">Sort:</span>
            <select
              v-model="sortBy"
              class="cursor-pointer rounded border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-[#2A2723] px-3 py-1.5 text-xs font-medium text-[#20201D] dark:text-[#F6F2EA] outline-none focus:border-[#9C7A4C]"
            >
              <option value="featured">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <!-- 3-Column Sharp-Bordered Editorial Property Grid -->
      <div v-if="filteredProperties.length > 0" class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="item in filteredProperties"
          :key="item.id"
          class="group flex flex-col justify-between overflow-hidden border border-[#E2D8C5] dark:border-white/10 bg-white dark:bg-[#2A2723] transition-colors duration-300 hover:border-[#9C7A4C]/60"
        >
          <!-- Image -->
          <div class="relative aspect-[4/3] cursor-pointer overflow-hidden bg-[#EFE7D9] dark:bg-[#20201D]" @click="openDetail(item)">
            <img
              :src="item.image"
              :alt="item.title"
              loading="lazy"
              decoding="async"
              @error="onImgError"
              class="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />

            <!-- Top-Left Minimal Badges -->
            <div class="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
              <span
                v-if="item.isVerified"
                class="bg-[#20201D]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F6F2EA] backdrop-blur-sm"
              >
                Verified
              </span>
              <span class="bg-white/90 dark:bg-[#20201D]/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F9E6B3] backdrop-blur-sm">
                {{ item.purpose }}
              </span>
            </div>

            <!-- Bottom-Left Serif Price Tag -->
            <div class="absolute bottom-3.5 left-3.5 bg-white/95 dark:bg-[#20201D]/95 px-3.5 py-1.5 font-display text-base text-[#20201D] dark:text-[#F9E6B3] shadow-sm backdrop-blur-sm">
              {{ item.priceFormatted }}
            </div>
          </div>

          <!-- Content -->
          <div class="flex flex-1 flex-col justify-between space-y-4 p-6">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="truncate text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[#9C7A4C] dark:text-[#F9E6B3]">
                  {{ item.location }}
                </span>
                <span class="shrink-0 text-[10px] font-medium uppercase tracking-[0.14em] text-[#A49C8F]">
                  {{ item.city }}
                </span>
              </div>

              <h3
                @click="openDetail(item)"
                class="cursor-pointer font-display text-xl font-normal leading-snug text-[#20201D] dark:text-[#F6F2EA] line-clamp-2 transition-colors group-hover:text-[#9C7A4C] dark:group-hover:text-[#F9E6B3]"
              >
                {{ item.title }}
              </h3>

              <p class="line-clamp-2 text-sm leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
                {{ item.description }}
              </p>

              <div class="flex items-center gap-1.5 pt-1 text-[11px] font-medium text-[#6B655C] dark:text-[#A49C8F]">
                <i class="fa-solid fa-stamp text-[10px] text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
                <span class="truncate">{{ item.bylawCompliance || '100% Municipal Approved' }}</span>
              </div>
            </div>

            <div class="space-y-4">
              <!-- Hairline 3-Column Specs -->
              <div class="grid grid-cols-3 gap-2 border-t border-[#E2D8C5]/70 dark:border-white/10 pt-3 text-center text-xs text-[#6B655C] dark:text-[#A49C8F]">
                <div class="flex items-center justify-center gap-1.5">
                  <i class="fa-solid fa-ruler-combined text-[10px] text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
                  <span>{{ item.size }}</span>
                </div>
                <div v-if="item.bedrooms > 0" class="flex items-center justify-center gap-1.5">
                  <i class="fa-solid fa-bed text-[10px] text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
                  <span>{{ item.bedrooms }} Beds</span>
                </div>
                <div v-else class="flex items-center justify-center gap-1.5">
                  <i class="fa-solid fa-building text-[10px] text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
                  <span>{{ item.type }}</span>
                </div>
                <div v-if="item.bathrooms > 0" class="flex items-center justify-center gap-1.5">
                  <i class="fa-solid fa-bath text-[10px] text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
                  <span>{{ item.bathrooms }} Baths</span>
                </div>
                <div v-else class="flex items-center justify-center gap-1.5">
                  <i class="fa-solid fa-certificate text-[10px] text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
                  <span>Ready</span>
                </div>
              </div>

              <!-- Actions Row -->
              <div class="flex items-center gap-3 border-t border-[#E2D8C5]/70 dark:border-white/10 pt-4">
                <button
                  type="button"
                  @click="openDetail(item)"
                  class="tecture-btn-outline flex-1 cursor-pointer rounded-full py-2.5 text-center text-xs"
                >
                  Check Details
                </button>
                <button
                  type="button"
                  @click="openWhatsApp(item.agent?.whatsapp || '923416887454', 'Assalam-o-Alaikum, I am inquiring about: ' + item.title + ' (' + item.priceFormatted + ') in ' + item.location + ' on H&Q Design Services.')"
                  aria-label="WhatsApp Inquiry"
                  class="tecture-btn-gold inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs shadow-sm"
                >
                  <i class="fa-brands fa-whatsapp text-sm"></i>
                  <span class="hidden sm:inline">WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>

      <!-- Empty Results State -->
      <div v-else class="border border-[#E2D8C5] dark:border-white/10 bg-[#EFE7D9]/40 dark:bg-[#2A2723] p-14 text-center space-y-4">
        <i class="fa-solid fa-house-circle-xmark text-3xl text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
        <h3 class="font-display text-2xl font-normal text-[#20201D] dark:text-[#F6F2EA]">
          No properties matched your selected criteria.
        </h3>
        <p class="mx-auto max-w-md text-sm text-[#6B655C] dark:text-[#A49C8F]">
          Try resetting filters to explore all verified residences, plots, and commercial listings across Pakistan.
        </p>
        <button type="button" @click="resetFilters" class="tecture-btn-gold cursor-pointer rounded-full px-6 py-2.5 text-xs">
          Show All Properties
        </button>
      </div>

    </section>

    <!-- Comprehensive 100+ Internal Linking Network -->
    <InternalLinkingHub />

    <!-- Global Property Detail Modal with Issue Verification Checklist -->
    <PropertyDetailModal
      v-if="selectedProperty"
      :property="selectedProperty"
      @close="selectedProperty = null"
    />

  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { propertiesData } from '../data/propertiesData.js'
import PropertyDetailModal from '../components/PropertyDetailModal.vue'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'
import { openWhatsApp } from '../utils/whatsapp.js'

const route = useRoute()

const selectedPurpose = ref('All')
const selectedCity = ref('All')
const selectedSociety = ref('All')
const selectedType = ref('All')
const selectedSize = ref('All')
const onlyVerified = ref(false)
const sortBy = ref('featured')

const selectedProperty = ref(null)

const onImgError = (e) => {
  const img = e?.target
  if (!img || img.dataset.fallbackApplied) return
  img.dataset.fallbackApplied = '1'
  img.src = '/images/portfolio/hero_landmark_building.webp'
}

const cityCounters = computed(() => {
  const cities = ['All', 'Lahore', 'Islamabad', 'Rawalpindi', 'Karachi']
  return cities.map(c => {
    if (c === 'All') return { name: 'All', count: propertiesData.length }
    return {
      name: c,
      count: propertiesData.filter(p => p.city === c).length
    }
  })
})

const popularSearches = [
  { label: '5 Marla DHA Lahore', city: 'Lahore', society: 'DHA Lahore', size: '5 Marla' },
  { label: '10 Marla Spanish Villa', city: 'Lahore', size: '10 Marla' },
  { label: 'DHA Phase 9 Prism Plots', city: 'Lahore', society: 'DHA Lahore', purpose: 'Plots' },
  { label: 'Park View City Lahore', city: 'Lahore', society: 'Park View City' },
  { label: 'DHA Islamabad Villas', city: 'Islamabad', society: 'DHA Islamabad' },
  { label: 'Bahria Town Rawalpindi', city: 'Rawalpindi', society: 'Bahria Town Rawalpindi' },
  { label: 'Karachi Sea View Flats', city: 'Karachi', society: 'Clifton Karachi' },
  { label: 'Gulberg Commercial Plazas', city: 'Lahore', society: 'Gulberg Lahore', purpose: 'Commercial' }
]

const applyQuickSearch = (s) => {
  resetFilters()
  if (s.city) selectedCity.value = s.city
  if (s.society) selectedSociety.value = s.society
  if (s.size) selectedSize.value = s.size
  if (s.purpose) selectedPurpose.value = s.purpose
}

const applyQueryFilters = () => {
  selectedPurpose.value = route.query.purpose || 'All'
  selectedCity.value = route.query.city || 'All'
  selectedSociety.value = route.query.society || 'All'
  selectedType.value = route.query.type || 'All'
  selectedSize.value = route.query.size || 'All'
}

onMounted(() => {
  applyQueryFilters()
})

watch(() => route.query, () => {
  applyQueryFilters()
}, { deep: true })

const openDetail = (item) => {
  selectedProperty.value = item
}

const resetFilters = () => {
  selectedPurpose.value = 'All'
  selectedCity.value = 'All'
  selectedSociety.value = 'All'
  selectedType.value = 'All'
  selectedSize.value = 'All'
  onlyVerified.value = false
  sortBy.value = 'featured'
}

const filteredProperties = computed(() => {
  return propertiesData.filter(item => {
    if (selectedPurpose.value === 'For Sale' && item.purpose !== 'For Sale') return false
    if (selectedPurpose.value === 'For Rent' && item.purpose !== 'For Rent') return false
    if (selectedPurpose.value === 'Plots' && item.category !== 'Plots') return false
    if (selectedPurpose.value === 'Commercial' && item.category !== 'Commercial') return false

    if (selectedCity.value !== 'All' && item.city !== selectedCity.value) return false
    if (selectedSociety.value !== 'All' && item.society !== selectedSociety.value) return false
    if (selectedType.value !== 'All' && item.type !== selectedType.value) return false
    if (selectedSize.value !== 'All' && !item.size.includes(selectedSize.value)) return false
    if (onlyVerified.value && !item.isVerified) return false

    return true
  }).sort((a, b) => {
    if (sortBy.value === 'price-low') return a.price - b.price
    if (sortBy.value === 'price-high') return b.price - a.price
    return 0
  })
})
</script>
