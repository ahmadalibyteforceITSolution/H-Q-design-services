<template>
  <div class="bg-transparent text-[#20201D] dark:text-[#F6F2EA] font-sans transition-colors duration-300">
    <!-- Section 0: Full-Bleed Architectural Hero -->
    <section class="relative flex h-[60svh] min-h-[420px] items-end overflow-hidden bg-[#20201D]">
      <img
        src="/images/portfolio/hero_landmark_building.webp"
        alt="H&Q Design Services Architecture & Interior FAQs"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        class="absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-[#20201D]/60 via-[#20201D]/30 to-[#20201D]/90"></div>

      <div class="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pb-14 text-[#F6F2EA]">
        <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#F9E6B3]">
          Client Advisory &amp; Knowledge Base
        </span>
        <h1 class="mt-4 max-w-4xl font-display text-4xl font-normal leading-[1.08] sm:text-6xl md:text-7xl">
          Frequently Asked Questions.
        </h1>
        <p class="mt-4 max-w-2xl text-sm sm:text-base text-[#F6F2EA]/80 leading-relaxed">
          Transparent guidance from our PCATP architects and PEC structural engineers on 2026 house construction costs, DHA &amp; LDA bylaws, 3D elevations, and remote overseas design.
        </p>
      </div>
    </section>

    <!-- Section 1: Quick Stats Bar -->
    <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 border-b border-[#E2D8C5] dark:border-white/10 py-10">
      <div class="grid grid-cols-2 gap-6 sm:grid-cols-4">
        <div>
          <div class="font-display text-3xl text-[#20201D] dark:text-[#F6F2EA]">2026</div>
          <div class="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#6B655C] dark:text-[#A49C8F]">
            UPDATED LAHORE RATES
          </div>
        </div>
        <div>
          <div class="font-display text-3xl text-[#20201D] dark:text-[#F6F2EA]">PCATP &amp; PEC</div>
          <div class="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#6B655C] dark:text-[#A49C8F]">
            LICENSED TEAM
          </div>
        </div>
        <div>
          <div class="font-display text-3xl text-[#20201D] dark:text-[#F6F2EA]">5 to 7 Days</div>
          <div class="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#6B655C] dark:text-[#A49C8F]">
            INITIAL FLOOR PLANS
          </div>
        </div>
        <div>
          <div class="font-display text-3xl text-[#20201D] dark:text-[#F6F2EA]">Global</div>
          <div class="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#6B655C] dark:text-[#A49C8F]">
            OVERSEAS REMOTE DESK
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Two-Column Editorial FAQ Layout -->
    <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <!-- Left Sticky Sidebar: Search, Categories & Direct Studio Card -->
        <aside class="lg:col-span-4 space-y-8 lg:sticky lg:top-28 lg:self-start">
          <!-- Search Input -->
          <div>
            <label for="faq-search" class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F] mb-3">
              Search Questions
            </label>
            <input
              id="faq-search"
              v-model="searchQuery"
              type="text"
              placeholder="e.g. 10 Marla cost, DHA bylaws, overseas..."
              class="w-full rounded-none border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-white/[0.03] px-4 py-3.5 text-sm text-[#20201D] dark:text-[#F6F2EA] placeholder-[#6B655C]/70 focus:border-[#9C7A4C] focus:outline-none transition-colors"
            />
          </div>

          <!-- Category Filter List -->
          <div>
            <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F] mb-3">
              Filter by Topic
            </span>
            <div class="flex flex-wrap lg:flex-col gap-2">
              <button
                v-for="cat in categories"
                :key="cat"
                type="button"
                @click="activeCategory = cat"
                :class="[
                  'text-left px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-medium border transition-all',
                  activeCategory === cat
                    ? 'bg-[#20201D] text-[#F6F2EA] border-[#20201D] dark:bg-[#F9E6B3] dark:text-[#20201D] dark:border-[#F9E6B3]'
                    : 'bg-transparent text-[#6B655C] dark:text-[#A49C8F] border-[#E2D8C5] dark:border-white/10 hover:border-[#9C7A4C] hover:text-[#20201D] dark:hover:text-[#F6F2EA]'
                ]"
              >
                {{ cat }}
              </button>
            </div>
          </div>

          <!-- Editorial Studio Advisory Card -->
          <div class="bg-[#20201D] text-[#F6F2EA] p-7 border border-[#9C7A4C]/30 space-y-5">
            <span class="block text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[#F9E6B3]">
              Direct Architect Consultation
            </span>
            <h2 class="font-display text-2xl font-normal leading-snug">
              Planning a plot in DHA, Bahria Town, or Park View City?
            </h2>
            <p class="text-xs sm:text-sm text-[#F6F2EA]/75 leading-relaxed">
              Share your plot dimensions and society for an itemized 2026 design &amp; construction estimate.
            </p>
            <div class="pt-1 flex flex-col gap-3">
              <router-link
                to="/contact"
                class="inline-flex items-center justify-center bg-[#9C7A4C] hover:bg-[#86673E] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors"
              >
                Book Consultation
              </router-link>
              <router-link
                to="/tools"
                class="inline-flex items-center justify-center border border-[#F6F2EA]/25 hover:border-[#F9E6B3] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F2EA] transition-colors"
              >
                2026 Cost Calculator
              </router-link>
            </div>
          </div>
        </aside>

        <!-- Right Column: Numbered Architectural Accordion -->
        <div class="lg:col-span-8">
          <div class="flex items-center justify-between border-b border-[#E2D8C5] dark:border-white/10 pb-4 mb-2">
            <span class="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
              {{ activeCategory }} · {{ filteredFaqs.length }} {{ filteredFaqs.length === 1 ? 'Answer' : 'Answers' }}
            </span>
            <button
              type="button"
              @click="toggleAll"
              class="text-xs font-medium uppercase tracking-[0.16em] text-[#9C7A4C] dark:text-[#F9E6B3] hover:underline"
            >
              {{ expandAll ? 'Collapse All' : 'Expand All' }}
            </button>
          </div>

          <div v-if="filteredFaqs.length === 0" class="py-16 text-center border-b border-[#E2D8C5] dark:border-white/10">
            <p class="font-display text-2xl text-[#20201D] dark:text-[#F6F2EA]">No matching questions found.</p>
            <p class="mt-2 text-sm text-[#6B655C] dark:text-[#A49C8F]">Try another keyword or switch back to "All Topics".</p>
          </div>

          <div class="divide-y divide-[#E2D8C5] dark:divide-white/10 border-b border-[#E2D8C5] dark:border-white/10">
            <article
              v-for="(item, idx) in filteredFaqs"
              :key="item.q"
              class="py-7"
            >
              <button
                type="button"
                @click="toggleItem(item.q)"
                class="w-full flex items-start justify-between gap-6 text-left group"
              >
                <div class="flex items-start gap-5">
                  <span class="font-display text-lg text-[#9C7A4C] dark:text-[#F9E6B3] pt-0.5 shrink-0">
                    {{ String(idx + 1).padStart(2, '0') }}
                  </span>
                  <div>
                    <span class="block text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#6B655C] dark:text-[#A49C8F] mb-1.5">
                      {{ item.category }}
                    </span>
                    <h2 class="font-display text-xl sm:text-2xl font-normal text-[#20201D] dark:text-[#F6F2EA] group-hover:text-[#9C7A4C] dark:group-hover:text-[#F9E6B3] transition-colors leading-snug">
                      {{ item.q }}
                    </h2>
                  </div>
                </div>
                <span
                  class="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-[#E2D8C5] dark:border-white/15 text-lg font-light text-[#20201D] dark:text-[#F6F2EA] group-hover:border-[#9C7A4C] group-hover:text-[#9C7A4C] transition-colors"
                >
                  {{ isOpen(item.q) ? '−' : '+' }}
                </span>
              </button>

              <div
                v-show="isOpen(item.q)"
                class="mt-5 pl-11 pr-4 space-y-4 text-sm sm:text-base text-[#6B655C] dark:text-[#CFC8BC] leading-relaxed"
              >
                <p>{{ item.a }}</p>
                <div v-if="item.linkTo" class="pt-1">
                  <router-link
                    :to="item.linkTo"
                    class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9C7A4C] dark:text-[#F9E6B3] hover:underline"
                  >
                    {{ item.linkLabel }} <span>→</span>
                  </router-link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const categories = [
  'All Topics',
  'Costs & Budgets',
  'Bylaws & Approvals',
  '3D & Interior Design',
  'Overseas & Remote',
  'Commercial Projects'
]

const activeCategory = ref('All Topics')
const searchQuery = ref('')
const expandAll = ref(false)
const openItems = ref(new Set([
  'What is the 2026 house construction cost in Lahore for 5 Marla, 10 Marla, and 1 Kanal?'
]))

const faqs = [
  {
    category: 'Costs & Budgets',
    q: 'What is the 2026 house construction cost in Lahore for 5 Marla, 10 Marla, and 1 Kanal?',
    a: 'In 2026, grey structure rates in Lahore average PKR 2,900 to 3,400 per sq. ft., while A-category turnkey finishing ranges from PKR 5,500 to 6,600 per sq. ft. (A+ designer luxury: PKR 7,200 to 9,200 per sq. ft.). That puts a 5 Marla turnkey home at PKR 11.3M to 18M, a 10 Marla home at PKR 19.5M to 31.5M, and a 1 Kanal luxury villa at PKR 33M to 58M+ depending on basement and finish selections.',
    linkTo: '/tools',
    linkLabel: 'Calculate Your Exact 2026 Budget'
  },
  {
    category: 'Bylaws & Approvals',
    q: 'Do you handle DHA Lahore, Bahria Town, and LDA building map approvals?',
    a: 'Yes. Our licensed PCATP architects and PEC-registered structural engineers prepare complete 2D submission drawings, structural stability sets, and MEP layouts compliant with DHA Lahore, Bahria Town, Park View City, and LDA bylaws.',
    linkTo: '/dha-lahore-building-bylaws-2026-complete-guide',
    linkLabel: 'Read 2026 DHA Building Bylaws Guide'
  },
  {
    category: 'Overseas & Remote',
    q: 'Can overseas Pakistanis (UAE, Saudi Arabia, UK, USA, Canada) work with H&Q Design Services remotely?',
    a: 'Absolutely. Over half of our residential villa clients live abroad. We conduct live Zoom/WhatsApp floor-plan reviews across your time zone, deliver 4K photorealistic 3D elevations and interior renders, provide complete BOQ tender documents, and send weekly dated site supervision reports.',
    linkTo: '/overseas-pakistanis-remote-house-design-guide-2026',
    linkLabel: 'Explore Our Overseas Remote Design Workflow'
  },
  {
    category: '3D & Interior Design',
    q: 'What is included in your complete architectural & interior design package?',
    a: 'A full design package includes conceptual 2D floor plans, municipal submission drawings, 4K 3D exterior front elevations, detailed structural framing drawings, electrical/plumbing/HVAC (MEP) drawings, interior 3D renders, woodwork/cabinetry schedules, and an itemized Bill of Quantities (BOQ).',
    linkTo: '/design-services',
    linkLabel: 'View Full Architectural Services'
  },
  {
    category: '3D & Interior Design',
    q: 'How long does it take to design a house and get 4K 3D elevations ready?',
    a: 'Initial 2D floor plan concepts are typically delivered within 5 to 7 working days. Once the layout is finalized, 4K 3D exterior elevations take 7 to 10 working days, and complete working, structural, and MEP construction drawings are delivered within 2 to 3 weeks.',
    linkTo: '/design-services-portfolio',
    linkLabel: 'Browse 4K 3D Elevation Portfolio'
  },
  {
    category: 'Commercial Projects',
    q: 'Do you also design commercial plazas, corporate offices, cafes, and retail showrooms?',
    a: 'Yes. We provide B2B commercial architectural planning, workplace strategy, corporate office interior fitouts, retail brand showrooms, hospitality/cafe interiors, and turnkey commercial execution across Lahore, Islamabad, and Karachi.',
    linkTo: '/commercial-plaza-office-design-guide-lahore',
    linkLabel: 'Read Commercial & Office Design Guide'
  },
  {
    category: 'Costs & Budgets',
    q: 'Should I choose a Turnkey contract or Grey Structure + Labor contract?',
    a: 'A Grey Structure contract works well if you live in Lahore and can personally manage tile, woodwork, and fixture procurement daily. A Full Turnkey contract backed by a fixed material specification sheet and BOQ is ideal for busy professionals and overseas clients seeking single-point accountability.',
    linkTo: '/turnkey-vs-grey-structure-construction-lahore-2026',
    linkLabel: 'Compare Turnkey vs. Grey Structure (2026)'
  },
  {
    category: 'Bylaws & Approvals',
    q: 'Why should I hire a PCATP architect instead of going straight to a local contractor?',
    a: 'An architect fee is typically only 2 to 4% of your total construction budget, yet complete working drawings and a BOQ prevent costly on-site demolition rework, maximize usable room space, guarantee DHA/LDA bylaw approval, and significantly increase your home’s resale value.',
    linkTo: '/hiring-pcatp-architect-vs-contractor-pakistan',
    linkLabel: 'Read PCATP Architect vs. Contractor Guide'
  }
]

const filteredFaqs = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return faqs.filter(item => {
    const matchesCat = activeCategory.value === 'All Topics' || item.category === activeCategory.value
    const matchesQuery = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    return matchesCat && matchesQuery
  })
})

const isOpen = (question) => expandAll.value || openItems.value.has(question)

const toggleItem = (question) => {
  if (expandAll.value) {
    expandAll.value = false
    openItems.value = new Set(faqs.map(f => f.q).filter(q => q !== question))
    return
  }
  const next = new Set(openItems.value)
  if (next.has(question)) {
    next.delete(question)
  } else {
    next.add(question)
  }
  openItems.value = next
}

const toggleAll = () => {
  expandAll.value = !expandAll.value
  if (!expandAll.value) {
    openItems.value = new Set()
  }
}
</script>
