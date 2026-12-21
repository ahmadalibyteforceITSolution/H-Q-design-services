<template>
  <section class="w-full py-6" aria-label="Studio Resources">
    <div class="rounded-3xl bg-white dark:bg-[#20201D] border border-[#E2D8C5] dark:border-white/10 text-slate-900 dark:text-white p-6 sm:p-8 shadow-lg space-y-6 transition-colors duration-300">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2D8C5] dark:border-white/10 pb-5">
        <div class="space-y-1.5">
          <span class="tecture-tag text-[#5E584F] dark:text-[#F9E6B3]">H&amp;Q Studio Resources</span>
          <h2 class="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Explore Our Core Architectural Services &amp; Tools
          </h2>
        </div>
        <router-link
          to="/contact"
          class="px-5 py-2.5 rounded-full tecture-btn-gold text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-2 shrink-0 w-fit"
        >
          <i class="fa-solid fa-calendar-check"></i>
          <span>Book Consultation</span>
        </router-link>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
        <router-link
          to="/services"
          class="p-5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5]/80 dark:border-white/10 hover:border-[#F9E6B3] transition-all space-y-2 group"
        >
          <div class="flex items-center gap-2.5 font-extrabold text-slate-900 dark:text-white group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]">
            <i class="fa-solid fa-compass-drafting text-[#F9E6B3]"></i>
            <span>Design Services</span>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Residential floor plans, luxury interiors, 4K 3D elevations, and commercial fitouts.
          </p>
        </router-link>

        <router-link
          to="/portfolio"
          class="p-5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5]/80 dark:border-white/10 hover:border-[#F9E6B3] transition-all space-y-2 group"
        >
          <div class="flex items-center gap-2.5 font-extrabold text-slate-900 dark:text-white group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]">
            <i class="fa-solid fa-cubes text-[#F9E6B3]"></i>
            <span>3D Portfolio</span>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Browse completed 5 Marla, 10 Marla, and 1 Kanal villa elevations and interiors.
          </p>
        </router-link>

        <router-link
          to="/tools?tab=cost-calc"
          class="p-5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5]/80 dark:border-white/10 hover:border-[#F9E6B3] transition-all space-y-2 group"
        >
          <div class="flex items-center gap-2.5 font-extrabold text-slate-900 dark:text-white group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]">
            <i class="fa-solid fa-calculator text-[#F9E6B3]"></i>
            <span>Cost Calculator</span>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Estimate 2026 grey structure and turnkey finishing budgets for your plot size.
          </p>
        </router-link>

        <router-link
          to="/blog"
          class="p-5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5]/80 dark:border-white/10 hover:border-[#F9E6B3] transition-all space-y-2 group"
        >
          <div class="flex items-center gap-2.5 font-extrabold text-slate-900 dark:text-white group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]">
            <i class="fa-solid fa-book-open text-[#F9E6B3]"></i>
            <span>Editorial Guides</span>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Architect-written guides on DHA/Bahria bylaws, kitchens, insulation, and BOQs.
          </p>
        </router-link>
      </div>

      <!-- Zameen-Style High-Intent Blog & Guide Cross-Links -->
      <div class="pt-4 border-t border-[#E2D8C5] dark:border-white/10">
        <div class="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#5E584F] dark:text-[#F9E6B3] mb-3">
          Popular 2026 Construction, Bylaws &amp; Plot Guides
        </div>
        <div class="flex flex-wrap gap-2 text-xs">
          <router-link to="/blog/5-marla-house-construction-cost-lahore-2026" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">5 Marla Cost 2026</router-link>
          <router-link to="/blog/10-marla-front-elevation-design-ideas-pakistan-2026" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">10 Marla Front Elevations</router-link>
          <router-link to="/blog/10-marla-house-construction-cost-lahore-2026" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">10 Marla Cost 2026</router-link>
          <router-link to="/blog/1-kanal-house-construction-cost-pakistan-2026" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">1 Kanal Cost 2026</router-link>
          <router-link to="/blog/building-material-rates-pakistan-2026-cement-steel-bricks" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">Cement &amp; Steel Rates 2026</router-link>
          <router-link to="/blog/marla-to-square-feet-plot-dimensions-guide-pakistan" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">Marla to Sq. Ft. Plot Guide</router-link>
          <router-link to="/blog/dha-lahore-building-bylaws-2026-complete-guide" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">DHA Lahore Bylaws</router-link>
          <router-link to="/blog/lda-lahore-house-map-approval-guide-2026" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">LDA Map Approval</router-link>
          <router-link to="/blog/park-view-city-lahore-house-design-construction-guide" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">Park View City Lahore</router-link>
          <router-link to="/blog/overseas-pakistanis-remote-house-design-guide-2026" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">Overseas Remote Design</router-link>
          <router-link to="/blog/top-10-architects-interior-design-companies-lahore-2026" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">Top 10 Architects Lahore</router-link>
          <router-link to="/faqs" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#2A2723] text-slate-700 dark:text-slate-200 hover:bg-[#20201D] hover:text-[#F9E6B3] transition-colors">Architecture FAQs</router-link>
        </div>
      </div>
    </div>
  </section>
</template>
