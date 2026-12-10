<template>
  <section class="w-full py-6" aria-label="Studio Resources">
    <div class="rounded-3xl bg-white dark:bg-[#20201D] border border-[#E2D8C5] dark:border-white/10 text-slate-900 dark:text-white p-6 sm:p-8 shadow-lg space-y-6 transition-colors duration-300">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2D8C5] dark:border-white/10 pb-5">
        <div class="space-y-1.5">
          <span class="tecture-tag text-[#B87D14] dark:text-[#F9BB4F]">H&amp;Q Studio Resources</span>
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
          class="p-5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5]/80 dark:border-white/10 hover:border-[#F9BB4F] transition-all space-y-2 group"
        >
          <div class="flex items-center gap-2.5 font-extrabold text-slate-900 dark:text-white group-hover:text-[#B87D14] dark:group-hover:text-[#F9BB4F]">
            <i class="fa-solid fa-compass-drafting text-[#F9BB4F]"></i>
            <span>Design Services</span>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Residential floor plans, luxury interiors, 4K 3D elevations, and commercial fitouts.
          </p>
        </router-link>

        <router-link
          to="/portfolio"
          class="p-5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5]/80 dark:border-white/10 hover:border-[#F9BB4F] transition-all space-y-2 group"
        >
          <div class="flex items-center gap-2.5 font-extrabold text-slate-900 dark:text-white group-hover:text-[#B87D14] dark:group-hover:text-[#F9BB4F]">
            <i class="fa-solid fa-cubes text-[#F9BB4F]"></i>
            <span>3D Portfolio</span>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Browse completed 5 Marla, 10 Marla, and 1 Kanal villa elevations and interiors.
          </p>
        </router-link>

        <router-link
          to="/tools?tab=cost-calc"
          class="p-5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5]/80 dark:border-white/10 hover:border-[#F9BB4F] transition-all space-y-2 group"
        >
          <div class="flex items-center gap-2.5 font-extrabold text-slate-900 dark:text-white group-hover:text-[#B87D14] dark:group-hover:text-[#F9BB4F]">
            <i class="fa-solid fa-calculator text-[#F9BB4F]"></i>
            <span>Cost Calculator</span>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Estimate 2026 grey structure and turnkey finishing budgets for your plot size.
          </p>
        </router-link>

        <router-link
          to="/blog"
          class="p-5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5]/80 dark:border-white/10 hover:border-[#F9BB4F] transition-all space-y-2 group"
        >
          <div class="flex items-center gap-2.5 font-extrabold text-slate-900 dark:text-white group-hover:text-[#B87D14] dark:group-hover:text-[#F9BB4F]">
            <i class="fa-solid fa-book-open text-[#F9BB4F]"></i>
            <span>Editorial Guides</span>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Architect-written guides on DHA/Bahria bylaws, kitchens, insulation, and BOQs.
          </p>
        </router-link>
      </div>
    </div>
  </section>
</template>
