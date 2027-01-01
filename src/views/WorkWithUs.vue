<template>
  <div class="bg-transparent text-[#20201D] dark:text-[#F6F2EA] font-sans transition-colors duration-300">

    <!-- Section 0: Full-Bleed Editorial Hero Banner -->
    <section class="relative flex h-[52svh] min-h-[340px] sm:h-[78svh] sm:min-h-[520px] items-center sm:items-end overflow-hidden bg-[#20201D]">
      <img
        src="/images/portfolio/interior_render_04.webp"
        alt="Full-Service Architectural and Interior Design by H&Q Studio"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        class="absolute inset-0 h-full w-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-[#20201D]/45 via-[#20201D]/20 to-[#20201D]/80"></div>

      <div class="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pb-16 text-[#F6F2EA]">
        <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#F6F2EA]/75">
          Work With Us
        </span>
        <h1 class="mt-5 max-w-4xl font-display text-[2.7rem] font-normal leading-[1.04] sm:text-6xl md:text-7xl">
          Full-Service Design
        </h1>
        <p class="mt-5 max-w-xl text-base leading-relaxed text-[#F6F2EA]/80 md:text-lg">
          Our signature offering: every stage of design and delivery, handled by one studio, from first concept to the final styled room.
        </p>
      </div>
    </section>

    <!-- Section 1: Editorial Intro (The experience) -->
    <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 md:py-28">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div class="md:col-span-3">
          <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
            The experience
          </span>
        </div>
        <div class="md:col-span-9 space-y-6 text-lg leading-relaxed md:text-xl">
          <p class="text-[#20201D] dark:text-[#F6F2EA]">
            Full-service is for clients who want it handled beautifully, without the coordination falling on them. We take responsibility for the whole journey, so the space you’re shown is exactly the space you receive.
          </p>
          <p class="text-[#6B655C] dark:text-[#A49C8F]">
            Architecture, interiors, municipal approvals, bespoke woodwork, procurement, and site supervision live under one roof in Lahore. One vision, one team, one point of accountability.
          </p>
        </div>
      </div>
    </section>

    <!-- Section 2: Deliverables Checklist (What's included) -->
    <section class="border-t border-[#E2D8C5] dark:border-white/10 bg-[#EFE7D9]/50 dark:bg-[#1E1C19]">
      <div class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div class="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div class="md:col-span-4">
            <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
              What’s included
            </span>
            <h2 class="mt-4 font-display text-3xl font-normal leading-tight text-[#20201D] dark:text-[#F6F2EA] md:text-5xl">
              Everything, end to end.
            </h2>
          </div>

          <div class="md:col-span-7 md:col-start-6">
            <ul class="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              <li
                v-for="item in deliverables"
                :key="item"
                class="flex items-start gap-3 border-b border-[#E2D8C5]/70 dark:border-white/10 pb-4 text-sm sm:text-base text-[#20201D] dark:text-[#F6F2EA]"
              >
                <i class="fa-solid fa-check mt-1 shrink-0 text-xs text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: 4-Step Process (How it works) -->
    <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 md:py-28">
      <div class="mx-auto mb-16 max-w-2xl text-center">
        <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
          How it works
        </span>
        <h2 class="mt-4 font-display text-3xl font-normal text-[#20201D] dark:text-[#F6F2EA] md:text-5xl">
          A clear path from idea to home
        </h2>
      </div>

      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="step in processSteps"
          :key="step.title"
          class="border border-[#E2D8C5] dark:border-white/10 bg-[#F6F2EA] dark:bg-[#2A2723] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-[#9C7A4C]/60 hover:shadow-xl"
        >
          <div class="flex h-12 w-12 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 bg-white/70 dark:bg-[#20201D] text-[#9C7A4C] dark:text-[#F9E6B3]">
            <i :class="step.icon" class="text-base"></i>
          </div>
          <h3 class="mt-8 font-display text-2xl font-normal text-[#20201D] dark:text-[#F6F2EA]">
            {{ step.title }}
          </h3>
          <p class="mt-3 text-sm leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
            {{ step.desc }}
          </p>
        </div>
      </div>
    </section>

    <!-- Section 4: Recent Projects (The work speaks) -->
    <section class="border-t border-[#E2D8C5] dark:border-white/10 bg-[#EFE7D9]/40 dark:bg-[#1E1C19]/70">
      <div class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div class="mb-12 flex items-end justify-between gap-6">
          <div>
            <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
              Recent full-service projects
            </span>
            <h2 class="mt-4 font-display text-3xl font-normal text-[#20201D] dark:text-[#F6F2EA] md:text-5xl">
              The work speaks
            </h2>
          </div>

          <router-link
            to="/design-services-portfolio"
            class="hidden items-center gap-2 border-b border-[#20201D] dark:border-[#F9E6B3] pb-1 text-xs font-medium uppercase tracking-[0.2em] text-[#20201D] dark:text-[#F6F2EA] hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3] sm:inline-flex transition-colors"
          >
            <span>All work</span>
            <span aria-hidden="true">↗</span>
          </router-link>
        </div>

        <div class="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
          <router-link
            v-for="project in featuredProjects"
            :key="project.title"
            to="/design-services-portfolio"
            class="group block"
          >
            <div class="aspect-[4/5] w-full overflow-hidden rounded bg-[#EFE7D9] dark:bg-[#2A2723]">
              <img
                :src="project.image"
                :alt="project.title"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </div>
            <div class="mt-4 flex items-baseline justify-between gap-4">
              <div>
                <h3 class="font-display text-xl font-normal text-[#20201D] dark:text-[#F6F2EA] group-hover:text-[#9C7A4C] dark:group-hover:text-[#F9E6B3] transition-colors">
                  {{ project.title }}
                </h3>
                <span class="mt-1 block text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#6B655C] dark:text-[#A49C8F]">
                  {{ project.category }}
                </span>
              </div>
              <span class="shrink-0 text-right text-xs text-[#A49C8F]">
                {{ project.meta }}
              </span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Section 5: FAQ Accordion (Good to know) -->
    <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-20 md:py-28">
      <div class="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div class="md:col-span-4">
          <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
            Questions
          </span>
          <h2 class="mt-4 font-display text-3xl font-normal text-[#20201D] dark:text-[#F6F2EA] md:text-5xl">
            Good to know
          </h2>
        </div>

        <div class="md:col-span-8">
          <div class="divide-y divide-[#E2D8C5] dark:divide-white/10 border-y border-[#E2D8C5] dark:border-white/10">
            <div v-for="(faq, idx) in faqs" :key="faq.question">
              <button
                type="button"
                @click="toggleFaq(idx)"
                :aria-expanded="openFaq === idx"
                class="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left focus:outline-none"
              >
                <span class="font-display text-xl font-normal text-[#20201D] dark:text-[#F6F2EA] md:text-2xl">
                  {{ faq.question }}
                </span>
                <span class="shrink-0 text-sm">
                  <i
                    v-if="openFaq === idx"
                    class="fa-solid fa-minus text-[#9C7A4C] dark:text-[#F9E6B3]"
                  ></i>
                  <i
                    v-else
                    class="fa-solid fa-plus text-[#6B655C] dark:text-[#A49C8F]"
                  ></i>
                </span>
              </button>

              <div v-show="openFaq === idx" class="pb-7 pr-8">
                <p class="max-w-2xl leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
                  {{ faq.answer }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 6: Closing Dark CTA Band -->
    <section class="bg-[#20201D] text-[#F6F2EA]">
      <div class="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:px-8 py-20 md:flex-row md:items-center md:py-24">
        <h2 class="max-w-2xl font-display text-3xl font-normal leading-tight md:text-5xl">
          Ready to begin your full-service project?
        </h2>
        <router-link
          to="/contact"
          class="tecture-btn-gold inline-flex shrink-0 items-center gap-2 rounded-full px-8 py-4 text-xs shadow-lg"
        >
          <span>Start your project</span>
          <span aria-hidden="true">↗</span>
        </router-link>
      </div>
    </section>

    <!-- Comprehensive Internal Linking Network -->
    <InternalLinkingHub />

  </div>
</template>

<script setup>
import { ref } from 'vue'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'

defineEmits(['open-start-project'])

const openFaq = ref(0)
const toggleFaq = (idx) => {
  openFaq.value = openFaq.value === idx ? null : idx
}

const deliverables = [
  'Site assessment & space planning',
  'Architecture & elevation design',
  'Concept, mood & material palette',
  'Photoreal 3D visualisation',
  'Bespoke joinery & furniture design',
  'Lighting & electrical design',
  'Construction & detail drawings',
  'Procurement & vendor management',
  'On-site supervision & quality control',
  'Styling, snagging & handover'
]

const processSteps = [
  {
    icon: 'fa-regular fa-comments',
    title: 'Consultation',
    desc: 'We study your plot dimensions, society bylaws, lifestyle needs, and target investment before drawing a single line.'
  },
  {
    icon: 'fa-solid fa-compass-drafting',
    title: 'Concept & design',
    desc: 'Zoning layouts, 4K elevations, and calm interior material boards crafted to translate proportions and daylighting.'
  },
  {
    icon: 'fa-solid fa-layer-group',
    title: 'Documentation',
    desc: 'Complete structural, MEP, lighting, joinery, and DHA/LDA municipal submission sets prepared with engineering precision.'
  },
  {
    icon: 'fa-solid fa-key',
    title: 'Execution & handover',
    desc: 'Scheduled site inspections, curated vendor coordination, and final finishing checks until your keys are handed over.'
  }
]

const featuredProjects = [
  {
    title: 'Neoclassical 2 Kanal Mansion',
    category: '1 Kanal & Estate Residences',
    meta: 'DHA Phase 5 · 2 Kanal',
    image: '/images/portfolio/D.webp'
  },
  {
    title: 'Walk-in Master Dressing Suite',
    category: 'Luxury Interiors',
    meta: 'DHA Phase 6 · 1 Kanal',
    image: '/images/portfolio/interior_render_01.webp'
  },
  {
    title: 'Gulberg 14-Story Corporate Tower',
    category: 'Commercial Architecture',
    meta: 'Gulberg · 16 Marla',
    image: '/images/portfolio/NAHD.webp'
  }
]

const faqs = [
  {
    question: 'What size of project do you take on?',
    answer: 'We handle 5 Marla, 10 Marla, 1 Kanal, and 2+ Kanal residences as well as commercial plazas and corporate offices. For full-service engagements, we focus on complete homes, major renovations, and multi-floor commercial spaces.'
  },
  {
    question: 'Do you handle construction as well as design?',
    answer: 'Yes. In addition to complete architectural, structural, and interior design packages, our registered PEC engineers and site supervisors oversee grey structure construction, finishing trades, bespoke woodworking, and turnkey handover.'
  },
  {
    question: 'Which cities do you work in?',
    answer: 'Our studio serves DHA Lahore, Bahria Town, Park View City, Gulberg, Lake City, and Model Town on site, while delivering full architectural packages, 4K elevations, and remote coordination across Islamabad, Rawalpindi, Karachi, and overseas clients.'
  },
  {
    question: 'How long does a project take?',
    answer: 'Architectural planning, 3D elevation renders, and municipal submission sets typically complete within 2 to 4 weeks. Interior design documentation spans 3 to 5 weeks, while full construction and turnkey fitout timelines scale by plot size.'
  },
  {
    question: 'How is the investment structured?',
    answer: 'We operate with transparent milestone-based retainers anchored around concept planning, 3D visualization, technical working drawings, and site execution, paired with an itemized Bill of Quantities so there are no surprises.'
  }
]
</script>
