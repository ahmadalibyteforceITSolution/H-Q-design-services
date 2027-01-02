<template>
  <div class="py-12 space-y-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Breadcrumb Navigation -->
    <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-slate-500">
      <router-link to="/" class="hover:text-[#20201D] flex items-center gap-1">
        <i class="fa-solid fa-house text-[10px]"></i> Home
      </router-link>
      <span>/</span>
      <span class="text-slate-900 dark:text-white font-semibold">Disclaimer</span>
    </nav>

    <!-- Header -->
    <div class="space-y-3 border-b border-[#E2D8C5] dark:border-slate-800 pb-6">
      <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-[#20201D]/10 text-[#20201D] border border-[#20201D]/20 uppercase tracking-wider">
        Legal & Transparency
      </span>
      <h1 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
        Website & Architectural Disclaimer
      </h1>
      <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        Effective Date: January 1, 2026 | Last Updated: September 2, 2026
      </p>
    </div>

    <!-- Content Sections -->
    <div class="space-y-8 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
      
      <section class="space-y-3">
        <h2 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">1. General Information Disclaimer</h2>
        <p>
          The information provided by <strong>H&Q Design Services</strong> ("we", "us", or "our") on <a href="https://www.hqdesignservices.com/" class="text-[#20201D] hover:underline font-semibold">https://www.hqdesignservices.com/</a> is for general informational and educational purposes only. All information on the site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.
        </p>
      </section>

      <section class="space-y-3 p-6 rounded-2xl bg-amber-50/50 dark:bg-slate-900 border border-amber-500/30">
        <h2 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="fa-solid fa-calculator text-amber-500"></i> 2. Construction Cost Estimates & Calculators
        </h2>
        <p>
          Our <strong>House Construction Cost Calculator</strong>, Marla/Kanal rate indices, and itemized Bill of Quantities (BOQ) figures are calculated using market benchmarks for Lahore, Islamabad, and Karachi. However, building material prices (including cement, rebar steel, sand, crush, bricks, aluminum, and imported tiles) fluctuate according to prevailing market conditions, supply chain variables, and currency shifts.
        </p>
        <p class="font-semibold text-amber-700 dark:text-amber-400">
          Online calculations should be treated as preliminary approximations. Official, binding project contracts are finalized only after site surveys, structural soil load testing, and tailored engineering drawings.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">3. Municipal Bylaws & Building Approvals</h2>
        <p>
          Zoning regulations, Compulsory Open Space (COS) requirements, floor-area ratios (FAR), and building heights differ among municipal development authorities (such as DHA Lahore, LDA, Bahria Town, CDA, and SBCA). While H&Q Design Services ensures all custom architectural drawings strictly follow current society bylaws, homeowners must complete formal municipal vetting and obtain an official No Objection Certificate (NOC) prior to commencement of construction.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">4. Real Estate Property Listings</h2>
        <p>
          Property listings, plot dimensions, and pricing displayed on the properties portal are compiled from verified owners, authorized consultants, and public listings. H&Q Design Services is not liable for inadvertent typographical inaccuracies or price adjustments made by property owners without prior notice.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">5. Advertising & Affiliate Disclosures</h2>
        <p>
          This website may contain advertisements sponsored by Google AdSense and other advertising networks. Advertisements displayed on the site do not constitute an explicit endorsement by H&Q Design Services of the goods or services advertised.
        </p>
      </section>

      <section class="p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-[#E2D8C5] dark:border-slate-800 space-y-3">
        <h3 class="font-bold text-slate-900 dark:text-white">Questions & Verification</h3>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          For verification of architectural plans or direct consultation with senior PCATP architects:
        </p>
        <p class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
          H&Q Design Services (HANDQ)<br>
          Email: info@hqdesignservices.com | Phone: +92 341 688 7454<br>
          5 CCA, DHA Phase 6, Lahore, 55000, Punjab, Pakistan
        </p>
        <div class="flex flex-wrap items-center gap-3 pt-2 text-xs font-bold border-t border-[#E2D8C5] dark:border-slate-800">
          <router-link to="/" class="text-[#20201D] hover:underline">← Home</router-link>
          <span>·</span>
          <router-link to="/about" class="text-[#20201D] hover:underline">About Studio</router-link>
          <span>·</span>
          <router-link to="/design-services" class="text-[#20201D] hover:underline">Design Services</router-link>
          <span>·</span>
          <router-link to="/contact" class="text-[#20201D] hover:underline">Contact Desk</router-link>
        </div>
      </section>

    </div>

    <!-- Comprehensive Internal Linking Network -->
    <InternalLinkingHub />

  </div>
</template>

<script setup>
import InternalLinkingHub from '../components/InternalLinkingHub.vue'
</script>
