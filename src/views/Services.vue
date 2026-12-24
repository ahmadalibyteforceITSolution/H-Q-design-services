<template>
  <div class="bg-transparent text-[#20201D] dark:text-[#F6F2EA] font-sans transition-colors duration-300">

    <!-- Top Editorial Header (sadesigns.com.pk/services style) -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-16">
      <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
        Services
      </span>
      <h1 class="mt-4 max-w-4xl font-display text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.05] text-[#20201D] dark:text-[#F6F2EA]">
        One studio, from first line to final key.
      </h1>
      <p class="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
        From preliminary spatial planning to <router-link to="/case-studies" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">turnkey interior execution</router-link>, explore our architectural and interior disciplines for <router-link to="/blog/5-marla-house-construction-cost-lahore-2026" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">luxury residences</router-link> and <router-link to="/blog/commercial-plaza-office-design-guide-lahore" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">commercial landmarks</router-link> across <router-link to="/properties?city=Lahore" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">Lahore</router-link>.
      </p>
    </section>

    <!-- Alternating 50/50 Border-Top Editorial Service Rows -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <article
        v-for="(service, idx) in fullServices"
        :key="service.id"
        :id="service.id"
        class="grid scroll-mt-28 grid-cols-1 items-center gap-10 border-t border-[#E2D8C5] dark:border-white/10 py-14 md:grid-cols-2 md:gap-16 md:py-20"
      >
        <!-- Image Column -->
        <div
          class="aspect-[4/3] w-full overflow-hidden bg-[#EFE7D9] dark:bg-[#2A2723]"
          :class="{ 'md:order-2': idx % 2 === 1 }"
        >
          <img
            :src="service.image"
            :alt="service.title"
            :loading="idx === 0 ? 'eager' : 'lazy'"
            decoding="async"
            class="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
          />
        </div>

        <!-- Text Column -->
        <div :class="{ 'md:order-1': idx % 2 === 1 }">
          <div class="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 bg-[#EFE7D9]/70 dark:bg-[#2A2723] text-[#9C7A4C] dark:text-[#F9E6B3]">
            <i :class="service.icon" class="text-base"></i>
          </div>

          <h2 class="font-display text-3xl md:text-[2.6rem] font-normal leading-tight text-[#20201D] dark:text-[#F6F2EA]">
            {{ service.title }}
          </h2>

          <p class="mt-5 leading-relaxed text-[#6B655C] dark:text-[#A49C8F]" v-html="service.desc"></p>

          <!-- Hairline-Divided Deliverables List -->
          <div class="mt-8 border-t border-[#E2D8C5] dark:border-white/10 pt-6">
            <span class="block text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#A49C8F]">
              What's included
            </span>
            <ul class="mt-4 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              <li
                v-for="item in service.deliverables"
                :key="item"
                class="flex items-baseline gap-3 border-b border-[#E2D8C5]/60 dark:border-white/10 py-3 text-sm text-[#20201D] dark:text-[#F6F2EA]"
              >
                <i class="fa-solid fa-check shrink-0 text-[11px] text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <!-- Editorial Actions Row -->
          <div class="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              @click="$emit('open-start-project')"
              class="cursor-pointer border-b border-[#20201D] dark:border-[#F9E6B3] pb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#20201D] dark:text-[#F6F2EA] transition-colors hover:border-[#9C7A4C] hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]"
            >
              Inquire Service →
            </button>
            <router-link
              to="/portfolio"
              class="border-b border-transparent pb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:border-[#6B655C] hover:text-[#20201D] dark:hover:text-[#F6F2EA]"
            >
              View portfolio →
            </router-link>
            <span class="ml-auto text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[#A49C8F]">
              Est. {{ service.timeframe }}
            </span>
          </div>
        </div>
      </article>
    </section>

    <!-- Process Section: How we work -->
    <section class="border-t border-[#E2D8C5] dark:border-white/10 bg-[#EFE7D9]/50 dark:bg-[#1E1C19] py-20 md:py-28">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
            How we work
          </span>
          <h2 class="mt-4 font-display text-3xl sm:text-5xl font-normal leading-tight text-[#20201D] dark:text-[#F6F2EA]">
            A clear, calm process
          </h2>
          <p class="mt-4 text-sm sm:text-base leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
            Every residence and commercial project follows four measured studio stages — from initial site study to final handover.
          </p>
        </div>

        <div class="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="step in processSteps"
            :key="step.title"
            class="text-center"
          >
            <div class="mx-auto aspect-square w-40 sm:w-48 overflow-hidden rounded-full bg-[#EFE7D9] dark:bg-[#2A2723] ring-1 ring-[#E2D8C5] dark:ring-white/10">
              <img
                :src="step.image"
                :alt="step.title"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
              />
            </div>
            <span class="mt-6 block text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#9C7A4C] dark:text-[#F9E6B3]">
              {{ step.phase }}
            </span>
            <h3 class="mt-2 font-display text-2xl font-normal text-[#20201D] dark:text-[#F6F2EA]">
              {{ step.title }}
            </h3>
            <p class="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
              {{ step.desc }}
            </p>
          </div>
        </div>

        <div class="mt-14 text-center">
          <router-link
            to="/contact"
            class="tecture-btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs shadow-sm"
          >
            <span>Discuss your project</span>
            <span aria-hidden="true">↗</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Project Cost Estimator -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
      <ProjectEstimator @request-quote="$emit('open-start-project')" />
    </section>

    <!-- Comprehensive Internal Linking Network -->
    <InternalLinkingHub />

  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import ProjectEstimator from '../components/ProjectEstimator.vue'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'

const route = useRoute()

const scrollToHash = (hash) => {
  if (!hash) return
  nextTick(() => {
    setTimeout(() => {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 150)
  })
}

watch(() => route.hash, (newHash) => {
  if (newHash) scrollToHash(newHash)
})

defineEmits(['open-start-project'])

const fullServices = ref([
  {
    id: 'arch',
    title: 'Architectural Planning & Municipal Approvals',
    icon: 'fa-solid fa-compass-drafting',
    image: '/images/portfolio/NAHD.webp',
    desc: 'Complete architectural layout design for <a href="/blog/5-marla-house-construction-cost-lahore-2026" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">5 Marla</a>, <a href="/blog/10-marla-modern-house-floor-plan-design-guide" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">10 Marla</a>, <a href="/blog/1-kanal-luxury-villa-architecture-elevation-guide" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">1 Kanal</a>, and <a href="/portfolio" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">2 Kanal</a> villas, including submission drawings compliant with <a href="/area-guides?society=dha-lahore" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">DHA Lahore</a>, <a href="/blog/lda-lahore-house-map-approval-guide-2026" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">LDA</a>, and <a href="/area-guides?society=bahria-town-lahore" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">Bahria Town</a> bylaws.',
    timeframe: '2-3 Weeks',
    deliverables: ['2D Floor Plans & Sections', 'Front Elevation Design', 'Structural Calculations', 'DHA Submission Files']
  },
  {
    id: 'interior',
    title: 'Luxury Residential Interior Design',
    icon: 'fa-solid fa-couch',
    image: '/images/portfolio/interior_render_04.webp',
    desc: 'Custom interior design concepts for living rooms, master bedrooms, kitchens, and dining spaces with curated lighting schemes, Italian marble selections, and bespoke joinery. Explore our <a href="/blog/living-room-double-height-foyer-interior-guide" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">interior designer services</a> and <a href="/portfolio" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">portfolio</a>.',
    timeframe: '3-4 Weeks',
    deliverables: ['3D Interior Renderings', 'Lighting & Ceiling Layout', 'Custom Wall Paneling', 'Furniture Specification']
  },
  {
    id: 'commercial',
    title: 'Commercial & Office Interior Architecture',
    icon: 'fa-solid fa-building',
    image: '/images/portfolio/VA.webp',
    desc: 'Corporate office architecture, retail shop fitouts, executive showrooms, and restaurant interiors engineered for brand presence, ergonomic workflow, and lasting materials. See our <a href="/blog/commercial-plaza-office-design-guide-lahore" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">commercial plaza plans</a> in <a href="/properties?society=Gulberg+Lahore" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">Gulberg Lahore</a>.',
    timeframe: '3-5 Weeks',
    deliverables: ['Corporate Workspace Layouts', 'Acoustic Wall Treatment', 'Retail Glass Facade & Display', 'Brand Themed Fitout']
  },
  {
    id: '3d-render',
    title: 'Photorealistic 4K Visualization & Walkthroughs',
    icon: 'fa-solid fa-cube',
    image: '/images/portfolio/ATTIBI.webp',
    desc: 'Ultra HD 4K architectural visualizations and spatial walkthroughs crafted to preview daylighting, evening illumination, natural stone textures, and proportions prior to construction. Inspect our <a href="/blog/how-4k-3d-architectural-visualization-saves-money" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">4K render visualizations</a>.',
    timeframe: '1-2 Weeks',
    deliverables: ['4K HD Rendered Views', '360° Panorama Views', 'Animation Walkthrough Video', 'Material Sample Palette']
  },
  {
    id: 'renovation',
    title: 'Complete House Renovation & Remodeling',
    icon: 'fa-solid fa-hammer',
    image: '/images/portfolio/interior_render_08.webp',
    desc: 'Turnkey residential and commercial renovation in Lahore. Transform existing homes with <a href="/blog/3d-front-elevation-design-ideas-pakistan-2026" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">modern front elevations</a>, kitchen and bath overhauls, and structural retrofitting. Estimate your budget on our <a href="/tools?tab=cost-calc" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">cost calculator</a>.',
    timeframe: '4-8 Weeks',
    deliverables: ['Demolition & Civil Retrofit', 'Kitchen & Bath Remodeling', 'Front Elevation Redesign', 'Turnkey Handover']
  },
  {
    id: 'furniture',
    title: 'Custom Furniture & Woodwork Crafting',
    icon: 'fa-solid fa-chair',
    image: '/images/portfolio/interior_render_01.webp',
    desc: 'Handcrafted solid wood sofas, dining tables, media console units, and fitted walk-in wardrobes manufactured specifically for your room dimensions. Supervised by our <a href="/agents" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">registered architects</a> and documented in our <a href="/case-studies" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">case studies</a>.',
    timeframe: '3-5 Weeks',
    deliverables: ['Bespoke Woodworking', 'Custom Upholstery', 'Built-in Closet Systems', 'On-Site Fitting']
  }
])

const processSteps = [
  {
    phase: 'Briefing',
    title: 'Discovery',
    image: '/images/portfolio/interior_render_05.webp',
    desc: 'Site dimensions, lifestyle requirements, societal bylaws, and budget alignment.'
  },
  {
    phase: 'Architecture',
    title: 'Concept',
    image: '/images/portfolio/D.webp',
    desc: 'Zoning studies, sunlight orientation, circulation flow, and initial massing.'
  },
  {
    phase: 'Visualization',
    title: 'Design',
    image: '/images/portfolio/interior_render_02.webp',
    desc: 'Photorealistic 4K elevations, interior palettes, and coordinated MEP drawings.'
  },
  {
    phase: 'Handover',
    title: 'Execution',
    image: '/images/portfolio/hero_landmark_building.webp',
    desc: 'Structured site supervision, craft detailing, and final turnkey delivery.'
  }
]

onMounted(() => {
  const schemaId = 'services-page-schema'
  let script = document.getElementById(schemaId)
  if (!script) {
    script = document.createElement('script')
    script.setAttribute('id', schemaId)
    script.setAttribute('type', 'application/ld+json')
    document.head.appendChild(script)
  }

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Architectural & Interior Design Services Lahore",
    "provider": {
      "@type": "ArchitecturalService",
      "name": "H&Q Design Services",
      "telephone": "+923416887454",
      "url": "https://www.hqdesignservices.com/"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "H&Q Design Services Portfolio",
      "itemListElement": fullServices.value.map(s => ({
        "@type": "Service",
        "name": s.title,
        "description": s.desc
      }))
    }
  }

  script.textContent = JSON.stringify(servicesSchema, null, 2)

  if (route.hash) {
    scrollToHash(route.hash)
  }
})
</script>
