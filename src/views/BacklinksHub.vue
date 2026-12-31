<template>
  <div class="py-12 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
    
    <!-- Breadcrumb in Architectural Style -->
    <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
      <router-link to="/" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5 font-semibold">
        <i class="fa-solid fa-house text-[10px] text-[#F9E6B3]"></i> Home
      </router-link>
      <span>/</span>
      <span class="text-slate-900 dark:text-white font-bold">Industry Partners &amp; Collaborations</span>
    </nav>

    <!-- Hero Header Section in Tecture Luxury Architectural Style -->
    <section class="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-br from-slate-900 via-[#2A2723] to-slate-900 text-white overflow-hidden border border-slate-800 dark:border-white/10 shadow-2xl">
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-[#F9E6B3]/15 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-3xl space-y-5 relative z-10">
        <span class="tecture-tag text-[#F9E6B3] flex items-center gap-2 bg-[#20201D]/80 px-4 py-1.5 rounded-full border border-white/10 w-fit">
          <i class="fa-solid fa-award text-[#F9E6B3]"></i>
          <span>PROFESSIONAL NETWORK &amp; STATUTORY STANDARDS</span>
        </span>
        <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
          Industry Partners &amp; <span class="text-gradient-gold">Strategic Collaborations</span>
        </h1>
        <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
          Delivering turnkey architectural excellence, earthquake-resistant structural safety, and bespoke luxury interiors through verified partnerships with Pakistan's top regulatory councils, ASTM building material manufacturers, leading real estate portals, and luxury sanitary brands.
        </p>

        <!-- Key Metrics Strip -->
        <div class="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="p-3.5 rounded-xl bg-white/5 border border-white/10 text-center">
            <div class="text-xl sm:text-2xl font-black text-gradient-gold font-mono">PCATP</div>
            <div class="text-[10px] uppercase font-bold text-slate-300 tracking-wider">&amp; PEC Statutory Affiliations</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white/5 border border-white/10 text-center">
            <div class="text-xl sm:text-2xl font-black text-gradient-gold font-mono">ASTM</div>
            <div class="text-[10px] uppercase font-bold text-slate-300 tracking-wider">&amp; ACI Engineering Codes</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white/5 border border-white/10 text-center">
            <div class="text-xl sm:text-2xl font-black text-gradient-gold font-mono">100%</div>
            <div class="text-[10px] uppercase font-bold text-slate-300 tracking-wider">Bylaw Compliant Drawings</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white/5 border border-white/10 text-center">
            <div class="text-xl sm:text-2xl font-black text-gradient-gold font-mono">500+</div>
            <div class="text-[10px] uppercase font-bold text-slate-300 tracking-wider">Delivered Residences</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tier 1: Regulatory & Engineering Accreditations -->
    <section class="space-y-6">
      <div class="space-y-1">
        <span class="tecture-tag text-[#F9E6B3] flex items-center gap-2">
          <span class="w-6 h-px bg-[#F9E6B3]"></span>
          <span>STATUTORY ACCREDITATIONS</span>
        </span>
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          Professional Council &amp; Regulatory Affiliations
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Our senior architectural directors and structural engineering teams are licensed by statutory governing bodies in Pakistan.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div 
          v-for="aff in regulatoryAffiliations" 
          :key="aff.name"
          class="p-6 rounded-2xl tecture-card flex flex-col justify-between space-y-4 group hover:border-[#F9E6B3]/50 transition-all duration-300"
        >
          <div class="flex items-center justify-between">
            <span class="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/5 group-hover:bg-[#F9E6B3] text-[#5E584F] dark:text-[#F9E6B3] group-hover:text-[#20201D] flex items-center justify-center text-xl transition-all duration-300">
              <i :class="aff.icon"></i>
            </span>
            <span class="text-[10px] font-black text-[#5E584F] dark:text-[#F9E6B3] bg-[#F9E6B3]/15 border border-[#F9E6B3]/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              {{ aff.badge }}
            </span>
          </div>
          <div>
            <h3 class="font-extrabold text-slate-900 dark:text-white text-base group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3] transition-colors">
              {{ aff.name }}
            </h3>
            <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-1.5">
              {{ aff.description }}
            </p>
          </div>
          <a 
            :href="aff.url" 
            target="_blank" 
            rel="noopener noreferrer"
            class="text-xs font-semibold text-[#5E584F] dark:text-[#F9E6B3] hover:text-[#F9E6B3] pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between transition-colors"
          >
            <span class="flex items-center gap-1.5">
              <i class="fa-solid fa-circle-check text-xs text-[#F9E6B3]"></i> Verified Credential
            </span>
            <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
          </a>
        </div>
      </div>
    </section>

    <!-- Tier 2: Certified Construction Materials & Structural Partners -->
    <section class="space-y-6">
      <div class="space-y-1">
        <span class="tecture-tag text-[#F9E6B3] flex items-center gap-2">
          <span class="w-6 h-px bg-[#F9E6B3]"></span>
          <span>STRUCTURAL INTEGRITY</span>
        </span>
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          Certified Structural &amp; Building Material Manufacturers
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          We specify only ASTM Grade 60 deformed rebar, certified ready-mix concrete, and lab-tested waterproofing chemicals for every site.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          v-for="mat in materialPartners" 
          :key="mat.name"
          class="p-7 rounded-3xl tecture-card flex flex-col justify-between space-y-4 group hover:border-[#F9E6B3]/50 transition-all duration-300"
        >
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="px-3 py-1 rounded-full bg-[#F9E6B3]/15 border border-[#F9E6B3]/30 text-[#5E584F] dark:text-[#F9E6B3] text-[10px] font-black uppercase tracking-wider">
                {{ mat.category }}
              </span>
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                ISO 9001 Standard
              </span>
            </div>
            <h3 class="font-extrabold text-slate-900 dark:text-white text-lg group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3] transition-colors">
              {{ mat.name }}
            </h3>
            <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {{ mat.description }}
            </p>
          </div>
          <div class="pt-4 border-t border-slate-100 dark:border-white/5 text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between gap-2 font-mono">
            <span class="flex items-center gap-2">
              <i class="fa-solid fa-shield-halved text-[#F9E6B3]"></i>
              <span>{{ mat.spec }}</span>
            </span>
            <a :href="mat.url" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] hover:text-[#F9E6B3] font-sans font-bold text-[11px] flex items-center gap-1">
              <span>Specs</span>
              <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Tier 3: National Real Estate & Construction Portals -->
    <section class="space-y-6">
      <div class="space-y-1">
        <span class="tecture-tag text-[#F9E6B3] flex items-center gap-2">
          <span class="w-6 h-px bg-[#F9E6B3]"></span>
          <span>PROPERTY INTELLIGENCE</span>
        </span>
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          Real Estate Portals &amp; Property Valuation Networks
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Syndicating verified house designs, plot dimensions, and turnkey valuations across Pakistan's major real estate portals.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="portal in realEstatePortals" 
          :key="portal.name"
          class="p-7 rounded-3xl tecture-card flex flex-col justify-between space-y-4 hover:border-[#F9E6B3]/50 transition-all duration-300 group hover:-translate-y-1"
        >
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="px-3 py-1 rounded-full bg-[#F9E6B3]/15 border border-[#F9E6B3]/30 text-[#5E584F] dark:text-[#F9E6B3] text-[10px] font-black uppercase tracking-wider">
                {{ portal.badge }}
              </span>
            </div>
            <h3 class="font-extrabold text-slate-900 dark:text-white text-lg flex items-center gap-2.5 group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3] transition-colors">
              <i :class="portal.icon + ' text-[#F9E6B3]'"></i>
              <span>{{ portal.name }}</span>
            </h3>
            <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {{ portal.description }}
            </p>
          </div>
          <a 
            :href="portal.url" 
            target="_blank" 
            rel="noopener noreferrer"
            class="pt-3 border-t border-slate-100 dark:border-white/5 text-xs font-bold text-[#5E584F] dark:text-[#F9E6B3] hover:text-[#F9E6B3] transition-colors flex items-center justify-between"
          >
            <span>Explore Integration</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-[11px]"></i>
          </a>
        </div>
      </div>
    </section>

    <!-- Tier 4: Luxury Sanitary, Architectural Glass & Interior Partners -->
    <section class="space-y-6">
      <div class="space-y-1">
        <span class="tecture-tag text-[#F9E6B3] flex items-center gap-2">
          <span class="w-6 h-px bg-[#F9E6B3]"></span>
          <span>LUXURY FINISHINGS</span>
        </span>
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          Sanitary Ware, Glazing &amp; Smart Home Solutions
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          World-class finishings and European fixtures integrated into our 3D photorealistic renderings and turnkey deliverables.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          v-for="brand in luxuryBrands" 
          :key="brand.name"
          class="p-7 rounded-3xl tecture-card flex flex-col justify-between space-y-4 group hover:border-[#F9E6B3]/50 transition-all duration-300"
        >
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-wider">
                {{ brand.tag }}
              </span>
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Approved Supplier
              </span>
            </div>
            <h3 class="font-extrabold text-slate-900 dark:text-white text-lg group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3] transition-colors">
              {{ brand.name }}
            </h3>
            <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {{ brand.description }}
            </p>
          </div>
          <div class="pt-4 border-t border-slate-100 dark:border-white/5 text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between gap-2 font-mono">
            <span class="flex items-center gap-2">
              <i class="fa-solid fa-award text-[#F9E6B3]"></i>
              <span>{{ brand.feature }}</span>
            </span>
            <a :href="brand.url" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] hover:text-[#F9E6B3] font-sans font-bold text-[11px] flex items-center gap-1">
              <span>Brand</span>
              <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Tier 5: Global Architectural Design Networks & Portfolios -->
    <section class="space-y-6">
      <div class="space-y-1">
        <span class="tecture-tag text-[#F9E6B3] flex items-center gap-2">
          <span class="w-6 h-px bg-[#F9E6B3]"></span>
          <span>INTERNATIONAL REACH</span>
        </span>
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          International Architecture Portals &amp; Citation Networks
        </h2>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          High-Domain-Authority global platforms syndicating H&amp;Q 3D elevation renders and luxury villa case studies.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div 
          v-for="network in globalNetworks" 
          :key="network.name"
          class="p-6 rounded-2xl tecture-card flex flex-col justify-between space-y-3 group hover:border-[#F9E6B3]/50 transition-all duration-300"
        >
          <div class="space-y-2.5">
            <div class="flex items-center justify-between">
              <i :class="network.icon + ' text-2xl text-[#F9E6B3]'"></i>
            </div>
            <h4 class="font-extrabold text-slate-900 dark:text-white text-base group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3] transition-colors">
              {{ network.name }}
            </h4>
            <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {{ network.description }}
            </p>
          </div>
          <a 
            :href="network.url" 
            target="_blank" 
            rel="noopener noreferrer"
            class="text-xs font-bold text-[#5E584F] dark:text-[#F9E6B3] hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5 pt-3 border-t border-slate-100 dark:border-white/5"
          >
            <span>View Network</span>
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </a>
        </div>
      </div>
    </section>

    <!-- Tier 6: Statutory Building Codes & Engineering Standards References -->
    <section class="space-y-8">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div class="space-y-1 max-w-3xl">
          <span class="tecture-tag text-[#F9E6B3] flex items-center gap-2">
            <span class="w-6 h-px bg-[#F9E6B3]"></span>
            <span>ENGINEERING &amp; REGULATORY STANDARDS</span>
          </span>
          <h2 class="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Statutory Building Codes &amp; Engineering Standards References
          </h2>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Every architectural specification in H&amp;Q Design Services' portfolio references verified statutory bodies, ASTM/ACI building codes, BIM platforms, and certified material brands, paired with guides like <router-link to="/top-10-architects-interior-design-companies-lahore-2026" class="text-[#5E584F] dark:text-[#F9E6B3] underline font-bold">Best Architects in Lahore</router-link>, <router-link to="/5-marla-house-construction-cost-lahore-2026" class="text-[#5E584F] dark:text-[#F9E6B3] underline font-bold">5 Marla House Design</router-link>, <router-link to="/10-marla-front-elevation-design-ideas-pakistan-2026" class="text-[#5E584F] dark:text-[#F9E6B3] underline font-bold">10 Marla Spanish Villa</router-link>, and <router-link to="/1-kanal-luxury-villa-architecture-elevation-guide" class="text-[#5E584F] dark:text-[#F9E6B3] underline font-bold">1 Kanal House Plan</router-link>.
          </p>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <span class="px-3.5 py-1.5 rounded-full bg-[#20201D]/10 border border-[#E5CD8E]/30 text-[#5E584F] dark:text-[#F9E6B3] text-[11px] font-black uppercase tracking-wider">
            <i class="fa-solid fa-shield-check mr-1"></i> {{ highAuthorityContentBacklinks.length }} Verified Standards
          </span>
        </div>
      </div>

      <!-- Cluster Filter Pills -->
      <div class="flex flex-wrap gap-2">
        <button
          v-for="cluster in backlinkClusters"
          :key="cluster"
          type="button"
          @click="selectedCluster = cluster"
          class="px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer border"
          :class="selectedCluster === cluster 
            ? 'tecture-btn-gold border-[#F9E6B3] shadow-md' 
            : 'bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 border-[#E2D8C5] dark:border-white/10 hover:border-[#F9E6B3]/50'"
        >
          {{ cluster }}
        </button>
      </div>

      <!-- Contextual Editorial Authority Content Paragraph -->
      <div class="p-6 sm:p-8 rounded-3xl tecture-card space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border border-[#E2D8C5] dark:border-white/10">
        <p>
          As a premier <router-link to="/top-10-architects-interior-design-companies-lahore-2026" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">architecture studio in Lahore</router-link>, H&amp;Q Design Services anchors its design methodology in internationally audited standards. All 2D municipal drawings satisfy <a href="https://www.pcatp.org.pk" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">PCATP architectural registration</a>, <a href="https://lda.gop.pk" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">LDA Lahore building bylaws</a>, <a href="https://dhalahore.org" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">DHA Lahore Phase 1 to 9 COS guidelines</a>, <a href="https://www.cda.gov.pk" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">CDA Islamabad FAR regulations</a>, and <a href="https://sbca.gos.pk" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">SBCA Karachi structural norms</a>.
        </p>
        <p>
          Our structural engineering wing validates Grade 60 steel reinforcement and concrete durability against <a href="https://www.pec.org.pk" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">PEC engineering standards</a>, <a href="https://www.astm.org" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">ASTM International testing specifications</a>, <a href="https://www.concrete.org" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">ACI 318 concrete codes</a>, and <a href="https://www.iccsafe.org" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">International Building Code (IBC)</a> commercial fire safety criteria, while integrating <a href="https://www.usgbc.org" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">LEED green building efficiency</a> and <a href="https://www.aedb.org" target="_blank" rel="noopener noreferrer" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">AEDB solar net-metering</a> into our <router-link to="/tools" class="text-[#5E584F] dark:text-[#F9E6B3] font-bold underline">2026 House Construction Cost Calculator</router-link>.
        </p>
      </div>

      <!-- Engineering & Regulatory Reference Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <article 
          v-for="(item, idx) in filteredContentBacklinks" 
          :key="item.url + '-' + idx"
          class="p-6 rounded-2xl tecture-card flex flex-col justify-between space-y-4 hover:border-[#F9E6B3]/50 transition-all duration-300 group"
        >
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="px-2.5 py-0.5 rounded-full bg-[#F9E6B3]/15 border border-[#F9E6B3]/30 text-[#5E584F] dark:text-[#F9E6B3] text-[10px] font-black uppercase tracking-wider">
                {{ item.keyword }}
              </span>
              <span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 text-[10px] font-bold">
                {{ item.cluster }}
              </span>
            </div>

            <h3 class="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base leading-snug group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3] transition-colors">
              {{ item.title }}
            </h3>

            <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {{ item.context }}
            </p>
          </div>

          <div class="pt-3 border-t border-slate-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <a 
              :href="item.url" 
              target="_blank" 
              rel="noopener noreferrer"
              class="font-bold text-[#5E584F] dark:text-[#F9E6B3] hover:text-[#F9E6B3] transition-colors inline-flex items-center gap-1.5 truncate max-w-[65%]"
              :title="item.anchorText"
            >
              <span class="truncate">{{ item.anchorText }}</span>
              <i class="fa-solid fa-arrow-up-right-from-square text-[10px] shrink-0"></i>
            </a>

            <router-link 
              :to="item.internalPath"
              class="text-[11px] font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1 shrink-0"
            >
              <span>Guide</span>
              <i class="fa-solid fa-arrow-right text-[9px]"></i>
            </router-link>
          </div>
        </article>
      </div>
    </section>

    <!-- Embed Our Free 2026 Construction Cost Calculator & Press Inquiries -->
    <section class="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-slate-900 via-[#2A2723] to-slate-900 border border-slate-800 dark:border-white/10 text-white shadow-2xl space-y-8">
      <div class="max-w-3xl space-y-3">
        <span class="tecture-tag text-[#F9E6B3] flex items-center gap-2 bg-[#20201D]/80 px-3.5 py-1.5 rounded-full border border-white/10 w-fit">
          <i class="fa-solid fa-calculator text-[#F9E6B3]"></i>
          <span>FREE PUBLIC TOOL &amp; PRESS INQUIRIES</span>
        </span>
        <h3 class="text-2xl sm:text-4xl font-black text-white">
          Embed Our Free 2026 Construction Cost Calculator
        </h3>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Real estate publications, architecture educators, and construction portals are welcome to embed our free 2026 Pakistan House Construction Cost Calculator or contact our Lahore studio for editorial commentary and project features.
        </p>
      </div>

      <!-- Calculator Embed Widget Code -->
      <div class="space-y-3 p-6 rounded-2xl bg-[#20201D]/90 border border-white/10">
        <div class="flex items-center justify-between text-xs text-slate-300 font-bold">
          <span class="text-[#F9E6B3] flex items-center gap-1.5 font-black uppercase tracking-wider">
            <i class="fa-solid fa-code text-[#F9E6B3]"></i> Free Calculator iFrame Embed Code
          </span>
          <span v-if="copiedWidget" class="text-[#F9E6B3] font-black animate-pulse">Copied!</span>
        </div>
        <p class="text-[11px] text-slate-400">Add our live 2026 grey structure and turnkey construction estimator to any housing guide or real estate blog.</p>
        <div class="relative">
          <textarea 
            readonly 
            rows="3"
            class="w-full font-mono text-[11px] p-3 rounded-xl bg-black/60 border border-white/10 text-[#F9E6B3] focus:outline-none select-all"
            :value="embedWidgetSnippet"
          ></textarea>
          <button 
            @click="copyText(embedWidgetSnippet)"
            class="absolute right-2 bottom-3 px-3.5 py-1.5 rounded-lg tecture-btn-gold text-[11px] font-bold transition-all shadow cursor-pointer flex items-center gap-1.5"
          >
            <i class="fa-solid fa-code"></i>
            <span>Copy Widget</span>
          </button>
        </div>
      </div>

      <!-- Live Widget Preview -->
      <div class="space-y-3 pt-6 border-t border-white/10">
        <h4 class="text-xs uppercase font-extrabold text-[#F9E6B3] tracking-widest flex items-center gap-2">
          <i class="fa-solid fa-display text-[#F9E6B3]"></i>
          <span>Live Calculator Embed Preview:</span>
        </h4>
        <div class="w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-[#20201D]">
          <iframe 
            src="/embed/calculator" 
            class="w-full h-[520px] border-0" 
            loading="lazy"
            title="H&Q Construction Cost Calculator Widget"
          ></iframe>
        </div>
      </div>

      <div class="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
        <button 
          type="button" 
          @click="openWhatsApp('923416887454', 'Hello H&Q Design Services! I would like to inquire about an editorial feature or architecture press commentary.')"
          class="px-7 py-3.5 rounded-full tecture-btn-gold text-xs font-bold uppercase tracking-wider transition-all shadow-xl flex items-center gap-2 cursor-pointer border-0"
        >
          <i class="fa-brands fa-whatsapp text-sm text-[#20201D]"></i>
          <span>Editorial &amp; Press WhatsApp</span>
        </button>
        <a 
          href="mailto:hqdesignservice@gmail.com?subject=Editorial%20and%20Architecture%20Press%20Inquiry%20-%20H%26Q%20Design%20Services"
          class="px-7 py-3.5 rounded-full tecture-btn-outline text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2"
        >
          <i class="fa-solid fa-envelope text-sm text-[#F9E6B3]"></i>
          <span>Email Press &amp; Features Desk</span>
        </a>
      </div>
    </section>

    <!-- Comprehensive Internal Linking Network -->
    <InternalLinkingHub />

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'
import { openWhatsApp } from '../utils/whatsapp.js'
import { highAuthorityContentBacklinks } from '../data/citationsData.js'

const selectedCluster = ref('All')
const backlinkClusters = computed(() => [
  'All',
  ...Array.from(new Set(highAuthorityContentBacklinks.map(item => item.cluster)))
])
const filteredContentBacklinks = computed(() => {
  if (selectedCluster.value === 'All') return highAuthorityContentBacklinks
  return highAuthorityContentBacklinks.filter(item => item.cluster === selectedCluster.value)
})

const copiedWidget = ref(false)

const embedWidgetSnippet = `<iframe src="https://www.hqdesignservices.com/embed/calculator" width="100%" height="540" frameborder="0" style="border:none;border-radius:16px;max-width:850px;width:100%;display:block;margin:auto;" loading="lazy" title="2026 Pakistan House Construction Cost Calculator"></iframe>\n<p style="font-size:12px;">Calculator by <a href="https://www.hqdesignservices.com/tools">H&amp;Q Design Services</a></p>`

const copyText = (text) => {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text)
    copiedWidget.value = true
    setTimeout(() => { copiedWidget.value = false }, 3000)
  }
}

const regulatoryAffiliations = [
  {
    name: 'PCATP Pakistan',
    badge: 'Statutory Body',
    icon: 'fa-solid fa-compass-drafting',
    url: 'https://www.pcatp.org.pk',
    description: 'Pakistan Council of Architects and Town Planners registration ensuring strictly compliant architectural designs and ethical practice.'
  },
  {
    name: 'PEC Registered Engineers',
    badge: 'Structural Safety',
    icon: 'fa-solid fa-building-columns',
    url: 'https://www.pec.org.pk',
    description: 'Pakistan Engineering Council certified structural vetting for earthquake Zone 2B compliance and soil load bearing vetting.'
  },
  {
    name: 'DHA Lahore Approved',
    badge: 'Municipal Authority',
    icon: 'fa-solid fa-city',
    url: 'https://dhalahore.org',
    description: 'Full municipal compliance with DHA Lahore building bylaws, compulsory open spaces (COS), and height clearance regulations.'
  },
  {
    name: 'LDA Compliant Submissions',
    badge: 'Town Planning',
    icon: 'fa-solid fa-map-location-dot',
    url: 'https://lda.gop.pk',
    description: 'Lahore Development Authority approved architectural layouts, sewerage clearance certificates, and structural stability documentation.'
  }
]

const materialPartners = [
  {
    name: 'Mughal & Amreli Steels',
    category: 'Deformed Rebar',
    url: 'https://www.amrelisteels.com',
    description: 'Prime ASTM A615 Grade 60 deformed steel bars providing maximum tensile strength and earthquake-resistant reinforcement for residential foundations and RCC slabs.',
    spec: 'ASTM A615 Grade 60 Standard'
  },
  {
    name: 'DG & Maple Leaf Cement',
    category: 'Structural Cement',
    url: 'https://www.dgcement.com',
    description: 'Ordinary Portland Cement (OPC) and Sulphate Resistant Cement (SRC) for underground water tanks, retaining basement walls, and continuous raft foundations.',
    spec: 'High Early Strength OPC & SRC'
  },
  {
    name: 'Master Tiles & Ceramics',
    category: 'Glazed Porcelain',
    url: 'https://mastertiles.com',
    description: 'High-density glazed porcelain floor tiles (60x120cm, 80x160cm) and exterior rough textured stone-finish tiles for weather-resistant front facades.',
    spec: 'Zero Porosity Porcelain 60x120cm'
  }
]

const realEstatePortals = [
  {
    name: 'Zameen.com',
    badge: 'National Portal',
    da: '76',
    icon: 'fa-solid fa-building',
    url: 'https://www.zameen.com',
    description: "Pakistan's largest property portal. Cross-referencing DHA Lahore, Bahria Town, and Islamabad verified plot listings and construction rate benchmarks."
  },
  {
    name: 'Graana.com',
    badge: 'Smart Property',
    da: '52',
    icon: 'fa-solid fa-city',
    url: 'https://www.graana.com',
    description: "Digital real estate marketplace and advisory platform covering new housing projects, commercial plazas, and residential societies."
  },
  {
    name: 'OLX Pakistan Properties',
    badge: 'High Traffic',
    da: '78',
    icon: 'fa-solid fa-house-chimney',
    url: 'https://www.olx.com.pk/properties_c2',
    description: 'Direct consumer property marketplace for buying, selling, and leasing 5 Marla, 10 Marla, and 1 Kanal villas and commercial spaces in Lahore.'
  },
  {
    name: 'Lamudi Pakistan',
    badge: 'Regional Network',
    da: '60',
    icon: 'fa-solid fa-globe',
    url: 'https://www.lamudi.pk',
    description: 'Emerging real estate platform providing locality guides, developer directory listings, and property market price indices.'
  },
  {
    name: 'PropSure Digital Solutions',
    badge: 'Verification Tech',
    da: '48',
    icon: 'fa-solid fa-shield-halved',
    url: 'https://propsure.com.pk',
    description: 'Cadastral spatial mapping, regulatory title vetting, and approved society master plan digitization in Pakistan.'
  }
]

const luxuryBrands = [
  {
    name: 'Grohe & Kohler Sanitary',
    tag: 'German / US Luxury',
    url: 'https://www.grohe.com',
    description: 'Concealed thermostatic shower mixers, wall-hung rimless toilets, touchless sensor faucets, and matte black brassware for spa master bathrooms.',
    feature: '10-Year Anti-Limescale Warranty'
  },
  {
    name: 'Saint-Gobain & Chawla Glazing',
    tag: 'Architectural Glazing',
    url: 'https://www.saint-gobain.com',
    description: '1.6mm to 2.0mm powder-coated aluminum profiles with Low-E double-glazed insulated glass units (IGU) delivering 65% thermal insulation and noise suppression.',
    feature: 'Double-Glazed Soundproof Low-E'
  },
  {
    name: 'Schneider & Philips Automation',
    tag: 'Smart Home Living',
    url: 'https://www.se.com',
    description: 'Integrated home automation systems including mood lighting control, magnetic track lights, motorized curtain tracks, and smart video intercoms.',
    feature: 'Zigbee & App Smart Control'
  }
]

const globalNetworks = [
  {
    name: 'Houzz Architecture',
    da: '91',
    icon: 'fa-brands fa-houzz',
    url: 'https://www.houzz.com',
    description: 'Global authority platform for high-end residential architectural designs and luxury home interiors.'
  },
  {
    name: 'ArchDaily Global',
    da: '89',
    icon: 'fa-solid fa-cubes',
    url: 'https://www.archdaily.com',
    description: "The world's most visited architecture website showcasing contemporary facades, spatial plans, and materials."
  },
  {
    name: 'Behance Architecture',
    da: '93',
    icon: 'fa-brands fa-behance',
    url: 'https://www.behance.net',
    description: 'Adobe creative network showcasing 4K 3D elevation renderings and photorealistic architectural walk-throughs.'
  },
  {
    name: 'Pinterest Design Board',
    da: '94',
    icon: 'fa-brands fa-pinterest',
    url: 'https://www.pinterest.com/hq_design_services/',
    description: 'High-intent visual discovery engine driving thousands of daily organic impressions for luxury home decor.'
  }
]
</script>
