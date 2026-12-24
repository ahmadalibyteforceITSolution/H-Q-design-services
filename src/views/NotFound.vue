<template>
  <div class="min-h-[65vh] flex items-center justify-center px-4 py-16 bg-white dark:bg-[#20201D] text-slate-900 dark:text-slate-100">
    <div class="max-w-xl w-full text-center space-y-6 p-8 sm:p-12 rounded-3xl tecture-card border border-[#E2D8C5] dark:border-white/10 shadow-xl">
      <div class="w-16 h-16 mx-auto rounded-2xl bg-[#F9E6B3]/15 border border-[#F9E6B3]/30 flex items-center justify-center text-[#5E584F] dark:text-[#F9E6B3] text-2xl">
        <i class="fa-solid fa-compass-drafting"></i>
      </div>
      <div class="space-y-2">
        <span class="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5E584F] dark:text-[#F9E6B3]">Error 404</span>
        <h1 class="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
          Page Not Found
        </h1>
        <p class="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          The page or architectural guide you requested may have been moved or removed. Explore our core design services, verified portfolio, or architectural editorial guides below.
        </p>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <router-link
          to="/"
          class="px-6 py-3 rounded-full tecture-btn-gold text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-2"
        >
          <i class="fa-solid fa-house"></i>
          <span>Back to Home</span>
        </router-link>
        <router-link
          to="/design-services"
          class="px-5 py-3 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-[#E2D8C5] dark:border-white/10 text-xs font-bold uppercase tracking-wider transition-colors"
        >
          Our Services
        </router-link>
        <router-link
          to="/interior-design-blog-lahore"
          class="px-5 py-3 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-[#E2D8C5] dark:border-white/10 text-xs font-bold uppercase tracking-wider transition-colors"
        >
          Editorial Guides
        </router-link>
        <router-link
          to="/contact"
          class="px-5 py-3 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-[#E2D8C5] dark:border-white/10 text-xs font-bold uppercase tracking-wider transition-colors"
        >
          Contact Studio
        </router-link>
      </div>
    </div>
  </div>
</template>
