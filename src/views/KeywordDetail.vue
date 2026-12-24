<template>
  <div class="space-y-12 pb-24 bg-transparent text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
    <!-- Top Hero Banner with Dynamic Keyword Info (Tecture Architectural Style) -->
    <section class="bg-gradient-to-br from-slate-900 via-[#2A2723] to-slate-900 border-b border-slate-800 dark:border-white/10 text-white py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-[#F9E6B3]/15 rounded-full blur-3xl pointer-events-none"></div>
      
      <div class="max-w-[1440px] mx-auto space-y-6 relative z-10">
        
        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-400">
          <router-link to="/" class="hover:text-[#F9E6B3] flex items-center gap-1 transition-colors">
            <i class="fa-solid fa-house text-[10px]"></i>
            <span>Home</span>
          </router-link>
          <span>/</span>
          <router-link to="/keywords-directory" class="hover:text-[#F9E6B3] transition-colors">
            Glossary &amp; Directory
          </router-link>
          <span>/</span>
          <span class="text-slate-400">{{ categoryName }}</span>
          <span>/</span>
          <span class="text-white font-bold truncate max-w-xs sm:max-w-md">{{ activeKeyword }}</span>
        </nav>

        <!-- Header Title & Badges -->
        <div class="max-w-4xl space-y-4">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="px-3.5 py-1 rounded-full text-xs font-black uppercase tecture-btn-gold tracking-wider flex items-center gap-1.5 shadow-md">
              <i :class="categoryIcon"></i>
              <span>{{ categoryName }}</span>
            </span>
            <span v-if="activeCluster" class="px-3.5 py-1 rounded-full text-xs font-bold bg-[#F9E6B3]/15 text-[#F9E6B3] border border-[#F9E6B3]/30 flex items-center gap-1.5 shadow-md">
              <i :class="activeCluster.icon"></i>
              <span>{{ activeCluster.name }} Cluster</span>
            </span>
            <span v-if="activeCluster?.intent" class="px-3.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-slate-200 border border-white/15 flex items-center gap-1">
              <i class="fa-solid fa-bullseye text-[10px] text-[#F9E6B3]"></i>
              <span>Intent: {{ activeCluster.intent }}</span>
            </span>
            <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
              <i class="fa-solid fa-stamp text-[10px]"></i>
              <span>PCATP &amp; PEC Vetted</span>
            </span>
            <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-[#20201D]/20 text-[#F9E6B3] border border-[#E5CD8E]/30 flex items-center gap-1">
              <i class="fa-solid fa-calendar-check text-[10px]"></i>
              <span>2026 Updated Rates</span>
            </span>
          </div>

          <h1 class="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {{ activeKeyword }}
          </h1>

          <p class="text-slate-300 text-sm sm:text-base font-medium leading-relaxed max-w-3xl">
            Complete 2026 <router-link to="/design-services" class="underline text-[#F9E6B3] hover:text-amber-300 font-semibold transition-colors">architectural blueprints</router-link>, <router-link to="/design-services-portfolio" class="underline text-[#F9E6B3] hover:text-amber-300 font-semibold transition-colors">4K 3D elevation renderings</router-link>, spatial floor planning, and <router-link to="/tools?tab=cost-calc" class="underline text-[#F9E6B3] hover:text-amber-300 font-semibold transition-colors">turnkey construction cost benchmarks</router-link> for <strong class="text-white">{{ activeKeyword }}</strong> in <router-link to="/properties?city=Lahore" class="underline text-[#F9E6B3] hover:text-amber-300 transition-colors">Lahore</router-link>, <router-link to="/properties?city=Islamabad" class="underline text-[#F9E6B3] hover:text-amber-300 transition-colors">Islamabad</router-link>, and nationwide.
          </p>

          <!-- Quick Consultation Action Bar -->
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <button 
              type="button"
              @click="openWhatsApp('923416887454', 'Inquiry for ' + activeKeyword)" 
              class="px-6 py-3 rounded-full bg-[#20201D] hover:bg-[#38291F] text-white text-xs font-black uppercase tracking-wider transition-all hover:scale-105 shadow-xl flex items-center gap-2 cursor-pointer border-0"
            >
              <i class="fa-brands fa-whatsapp text-sm"></i>
              <span>WhatsApp Blueprint Quote</span>
            </button>
            <a 
              href="tel:+923416887454" 
              class="px-6 py-3 rounded-full tecture-btn-gold text-xs font-black uppercase tracking-wider transition-all hover:scale-105 shadow-xl flex items-center gap-2"
            >
              <i class="fa-solid fa-phone text-xs"></i>
              <span>Call: +92 341 688 7454</span>
            </a>
            <router-link 
              to="/tools" 
              class="px-5 py-3 rounded-full tecture-btn-outline text-xs font-bold transition-all flex items-center gap-2"
            >
              <i class="fa-solid fa-calculator text-[#F9E6B3]"></i>
              <span>Cost Calculator</span>
            </router-link>
          </div>
        </div>

      </div>
    </section>

    <!-- Main Content Area -->
    <main class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Left 8 Columns: Main Article, Elevation Visuals, & Technical Specs -->
        <div class="lg:col-span-8 space-y-8">
          
          <!-- Visual Architectural Render Card -->
          <div class="rounded-3xl overflow-hidden border border-[#E2D8C5] dark:border-white/10 bg-slate-950 shadow-xl relative group">
            <div class="h-80 sm:h-[450px] w-full overflow-hidden relative">
              <img 
                :src="keywordImage" 
                :alt="activeKeyword + ' - 3D Architectural Rendering'" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
              
              <!-- Image Caption Overlays -->
              <div class="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                <div class="bg-[#20201D]/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl text-xs font-semibold border border-white/20 flex items-center gap-1.5 shadow-xl">
                  <i class="fa-solid fa-camera text-[#F9E6B3]"></i>
                  <span>H&amp;Q 4K Photorealistic Facade Visualization</span>
                </div>
                <div class="bg-[#20201D]/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl text-xs font-semibold border border-white/20 flex items-center gap-1.5 text-[#F9E6B3] shadow-xl">
                  <i class="fa-solid fa-building-circle-check"></i>
                  <span>DHA &amp; LDA Bylaw Compliant</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Technical Parameters & Key Architectural Highlights Table -->
          <div class="p-6 sm:p-8 rounded-3xl tecture-card border border-[#E2D8C5] dark:border-white/10 shadow-xl space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2D8C5] dark:border-white/10 pb-4">
              <div>
                <span class="text-xs font-extrabold uppercase text-[#5E584F] dark:text-[#F9E6B3] tracking-wider">Spatial &amp; Engineering Benchmark</span>
                <h3 class="text-xl font-black text-slate-900 dark:text-white">Technical Specifications &amp; Cost Matrix</h3>
              </div>
              <span class="text-xs font-mono font-bold px-3 py-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-[#E2D8C5] dark:border-white/10 text-slate-800 dark:text-slate-200">
                Pakistan Building Code 2026
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs font-bold">
              <div class="p-4 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5] dark:border-white/10 space-y-1">
                <span class="text-slate-500 dark:text-slate-400 font-extrabold text-[10px] uppercase block">Topic / Classification</span>
                <div class="font-black text-slate-900 dark:text-white text-sm truncate">{{ activeKeyword }}</div>
              </div>
              <div class="p-4 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5] dark:border-white/10 space-y-1">
                <span class="text-slate-500 dark:text-slate-400 font-extrabold text-[10px] uppercase block">Steel Specification</span>
                <div class="font-black text-slate-900 dark:text-white text-sm">Grade 60 Deformed Rebar</div>
              </div>
              <div class="p-4 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5] dark:border-white/10 space-y-1">
                <span class="text-slate-500 dark:text-slate-400 font-extrabold text-[10px] uppercase block">Concrete Strength</span>
                <div class="font-black text-slate-900 dark:text-white text-sm">3,000 - 4,000 PSI Cylinder</div>
              </div>
              <div class="p-4 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5] dark:border-white/10 space-y-1">
                <span class="text-slate-500 dark:text-slate-400 font-extrabold text-[10px] uppercase block">Grey Structure Rate (2026)</span>
                <div class="font-black text-[#5E584F] dark:text-[#F9E6B3] text-sm">PKR 3,000 - 3,400 / Sq.Ft</div>
              </div>
              <div class="p-4 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5] dark:border-white/10 space-y-1">
                <span class="text-slate-500 dark:text-slate-400 font-extrabold text-[10px] uppercase block">A+ Turnkey Finishing Rate</span>
                <div class="font-black text-amber-500 text-sm">PKR 6,500 - 7,800 / Sq.Ft</div>
              </div>
              <div class="p-4 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5] dark:border-white/10 space-y-1">
                <span class="text-slate-500 dark:text-slate-400 font-extrabold text-[10px] uppercase block">Seismic Safety Standard</span>
                <div class="font-black text-slate-900 dark:text-white text-sm">Zone 2B UBC-97 / BCP</div>
              </div>
            </div>

            <!-- Municipal Approvals Guidance -->
            <div class="p-4 rounded-2xl bg-[#F9E6B3]/10 border border-[#F9E6B3]/30 flex items-start gap-3 text-xs">
              <i class="fa-solid fa-circle-check text-[#5E584F] text-base mt-0.5"></i>
              <div class="space-y-1">
                <div class="font-extrabold text-slate-900 dark:text-white">Municipal Submission &amp; NOC Guarantee</div>
                <p class="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                  All blueprints for <em>{{ activeKeyword }}</em> are drafted by <router-link to="/agents" class="underline text-[#F9E6B3]">licensed PCATP architects</router-link> in strict alignment with <router-link to="/area-guides?society=dha-lahore" class="underline text-[#F9E6B3]">DHA Lahore</router-link>, <router-link to="/lda-lahore-house-map-approval-guide-2026" class="underline text-[#F9E6B3]">LDA</router-link>, <router-link to="/area-guides" class="underline text-[#F9E6B3]">CDA</router-link>, <router-link to="/area-guides" class="underline text-[#F9E6B3]">SBCA</router-link>, and <router-link to="/area-guides?society=bahria-town-lahore" class="underline text-[#F9E6B3]">Bahria Town</router-link> town-planning bylaws to ensure immediate sanctioning.
                </p>
              </div>
            </div>
          </div>

          <!-- In-Depth Architectural Guide Content -->
          <div class="p-6 sm:p-10 rounded-3xl tecture-card border border-[#E2D8C5] dark:border-white/10 shadow-xl space-y-8">
            <article class="prose dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 space-y-6 leading-relaxed text-sm sm:text-base">
              <div v-html="articleHtml"></div>
            </article>

            <!-- Social Sharing -->
            <div class="pt-6 border-t border-[#E2D8C5] dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div class="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-2">
                <i class="fa-solid fa-share-nodes text-[#F9E6B3]"></i>
                <span>Share This Topic</span>
              </div>
              <div class="flex items-center gap-2">
                <a 
                  :href="'https://api.whatsapp.com/send?text=' + encodeURIComponent(activeKeyword + ' - ' + currentUrl)" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="w-9 h-9 rounded-xl flex items-center justify-center bg-[#20201D] text-white text-sm hover:scale-105 transition-transform cursor-pointer"
                  title="Share on WhatsApp"
                >
                  <i class="fa-brands fa-whatsapp"></i>
                </a>
                <a 
                  :href="'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(currentUrl)" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="w-9 h-9 rounded-xl flex items-center justify-center bg-blue-700 text-white text-sm hover:scale-105 transition-transform cursor-pointer"
                  title="Share on LinkedIn"
                >
                  <i class="fa-brands fa-linkedin-in"></i>
                </a>
                <a 
                  :href="'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(currentUrl)" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="w-9 h-9 rounded-xl flex items-center justify-center bg-blue-600 text-white text-sm hover:scale-105 transition-transform cursor-pointer"
                  title="Share on Facebook"
                >
                  <i class="fa-brands fa-facebook-f"></i>
                </a>
                <a 
                  :href="'https://twitter.com/intent/tweet?url=' + encodeURIComponent(currentUrl) + '&text=' + encodeURIComponent(activeKeyword)" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="w-9 h-9 rounded-xl flex items-center justify-center bg-slate-900 dark:bg-black border border-slate-700 text-white text-sm hover:scale-105 transition-transform cursor-pointer"
                  title="Share on X"
                >
                  <i class="fa-brands fa-x-twitter"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Frequently Asked Questions for this Keyword -->
          <div class="p-6 sm:p-8 rounded-3xl tecture-card border border-[#E2D8C5] dark:border-white/10 shadow-xl space-y-6">
            <div class="space-y-1">
              <span class="text-xs font-extrabold uppercase text-[#5E584F] dark:text-[#F9E6B3] tracking-wider">Client Inquiries &amp; Clarifications</span>
              <h3 class="text-xl font-black text-slate-900 dark:text-white">Frequently Asked Questions: {{ activeKeyword }}</h3>
            </div>

            <div class="space-y-4 text-xs sm:text-sm">
              <div class="p-5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5] dark:border-white/10 space-y-2">
                <h4 class="font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <i class="fa-solid fa-circle-question text-[#F9E6B3]"></i>
                  <span>How long does it take to prepare 2D floor plans and 3D elevations for {{ activeKeyword }}?</span>
                </h4>
                <p class="text-slate-600 dark:text-slate-300 leading-relaxed pl-6 font-medium">
                  Standard 2D architectural drawings and municipal submission blueprints take 7 to 10 working days. A complete design package including 4K photorealistic 3D elevations, MEP engineering layouts, and structural vetting takes approximately 2 to 3 weeks. Browse our <router-link to="/design-services-portfolio" class="underline text-[#F9E6B3] font-semibold">completed 3D elevations</router-link> or calculate costs on our <router-link to="/tools?tab=cost-calc" class="underline text-[#F9E6B3] font-semibold">construction calculator</router-link>.
                </p>
              </div>

              <div class="p-5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5] dark:border-white/10 space-y-2">
                <h4 class="font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <i class="fa-solid fa-circle-question text-[#F9E6B3]"></i>
                  <span>Does H&amp;Q Design Services provide on-site supervision in Lahore and DHA?</span>
                </h4>
                <p class="text-slate-600 dark:text-slate-300 leading-relaxed pl-6 font-medium">
                  Yes. Our resident site engineers conduct rigorous phase-wise inspections during foundation excavation, steel rebar binding, slab casting, and plumbing pressure tests to ensure 100% adherence to architectural drawings. Review our <router-link to="/case-studies" class="underline text-[#F9E6B3] font-semibold">villa case studies</router-link> or visit our <router-link to="/contact" class="underline text-[#F9E6B3] font-semibold">Lahore studio</router-link>.
                </p>
              </div>

              <div class="p-5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-[#E2D8C5] dark:border-white/10 space-y-2">
                <h4 class="font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <i class="fa-solid fa-circle-question text-[#F9E6B3]"></i>
                  <span>Can I request turnkey construction cost estimates with material brand specifications?</span>
                </h4>
                <p class="text-slate-600 dark:text-slate-300 leading-relaxed pl-6 font-medium">
                  Certainly. We provide comprehensive <router-link to="/tools?tab=cost-calc" class="underline text-[#F9E6B3] font-semibold">Bill of Quantities (BOQ)</router-link> with transparent line-item pricing covering <router-link to="/building-material-rates-pakistan-2026-cement-steel-bricks" class="underline text-[#F9E6B3]">Mughal/Amreli Grade 60 steel</router-link>, <router-link to="/building-material-rates-pakistan-2026-cement-steel-bricks" class="underline text-[#F9E6B3]">Bestway cement</router-link>, imported porcelain tiles, Chawla aluminum, and Grohe/Kohler bathroom fittings.
                </p>
              </div>
            </div>
          </div>

        </div>

        <!-- Right 4 Columns: Sticky Sidebar with Lead Form, Related Keywords & Fast Links -->
        <aside class="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          
          <!-- Core Strategy Pillar Card -->
          <div v-if="activeCluster" class="p-6 rounded-3xl tecture-card border border-[#E2D8C5] dark:border-white/10 shadow-xl space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase tracking-wider text-[#5E584F] dark:text-[#F9E6B3] flex items-center gap-1.5">
                <i :class="activeCluster.icon"></i>
                <span>Core Strategy Pillar</span>
              </span>
              <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#F9E6B3]/15 text-[#5E584F] dark:text-[#F9E6B3] border border-[#F9E6B3]/30">
                {{ activeCluster.intent }}
              </span>
            </div>
            <h4 class="text-base font-extrabold text-slate-900 dark:text-white">
              {{ activeCluster.name }}
            </h4>
            <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              {{ activeCluster.description }}
            </p>
            <router-link 
              :to="activeCluster.targetPage"
              class="w-full py-2.5 px-4 rounded-full tecture-btn-outline font-bold text-xs transition-all flex items-center justify-between group cursor-pointer"
            >
              <span>Explore {{ activeCluster.targetPageLabel }}</span>
              <i class="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
            </router-link>
          </div>

          <!-- Consultation Card -->
          <div class="p-6 rounded-3xl tecture-card border border-[#E2D8C5] dark:border-white/10 shadow-xl space-y-5 text-slate-900 dark:text-white">
            <div class="space-y-2">
              <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tecture-btn-gold tracking-wider flex items-center gap-1.5 w-fit">
                <i class="fa-solid fa-headset"></i>
                <span>Direct Architect Line</span>
              </span>
              <h3 class="text-lg font-black text-slate-900 dark:text-white">Consult H&amp;Q Chief Architect</h3>
              <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                Discuss plot dimensions, 3D elevation themes, and budget planning for <strong>{{ activeKeyword }}</strong>.
              </p>
            </div>

            <div class="space-y-2.5">
              <a 
                :href="whatsappUrl" 
                target="_blank" 
                rel="noopener noreferrer"
                class="w-full py-3.5 px-4 rounded-full bg-[#20201D] hover:bg-[#38291F] text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <i class="fa-brands fa-whatsapp text-base"></i>
                <span>WhatsApp Instant Inquiry</span>
              </a>

              <a 
                href="tel:+923416887454" 
                class="w-full py-3 px-4 rounded-full tecture-btn-gold text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <i class="fa-solid fa-phone text-xs"></i>
                <span>Call: +92 341 688 7454</span>
              </a>
            </div>

            <div class="pt-3 border-t border-[#E2D8C5] dark:border-white/10 space-y-2 text-[11px] text-slate-600 dark:text-slate-400 font-semibold">
              <div class="flex items-center gap-2">
                <i class="fa-solid fa-location-dot text-[#F9E6B3]"></i>
                <span>Studio: Parkview City &amp; DHA Lahore</span>
              </div>
              <div class="flex items-center gap-2">
                <i class="fa-solid fa-clock text-amber-500"></i>
                <span>Mon – Sat: 9:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>

          <!-- Quick Navigation Tools Widget -->
          <div class="p-6 rounded-3xl tecture-card border border-[#E2D8C5] dark:border-white/10 shadow-sm space-y-4">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
              <i class="fa-solid fa-toolbox text-[#F9E6B3]"></i>
              <span>Architectural Tools</span>
            </h4>
            
            <div class="space-y-2 text-xs font-semibold">
              <router-link 
                to="/tools" 
                class="p-3 rounded-2xl bg-slate-50 dark:bg-[#2A2723] hover:border-[#F9E6B3] border border-[#E2D8C5] dark:border-white/10 flex items-center justify-between group transition-colors"
              >
                <span class="text-slate-800 dark:text-slate-200 group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]">2026 Cost Calculator</span>
                <i class="fa-solid fa-chevron-right text-[10px] text-slate-400 group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]"></i>
              </router-link>

              <router-link 
                to="/design-services-portfolio" 
                class="p-3 rounded-2xl bg-slate-50 dark:bg-[#2A2723] hover:border-[#F9E6B3] border border-[#E2D8C5] dark:border-white/10 flex items-center justify-between group transition-colors"
              >
                <span class="text-slate-800 dark:text-slate-200 group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]">3D Elevation Portfolio</span>
                <i class="fa-solid fa-chevron-right text-[10px] text-slate-400 group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]"></i>
              </router-link>

              <router-link 
                to="/area-guides" 
                class="p-3 rounded-2xl bg-slate-50 dark:bg-[#2A2723] hover:border-[#F9E6B3] border border-[#E2D8C5] dark:border-white/10 flex items-center justify-between group transition-colors"
              >
                <span class="text-slate-800 dark:text-slate-200 group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]">DHA &amp; Bahria Town Guides</span>
                <i class="fa-solid fa-chevron-right text-[10px] text-slate-400 group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]"></i>
              </router-link>

              <router-link 
                to="/keywords-directory" 
                class="p-3 rounded-2xl bg-slate-50 dark:bg-[#2A2723] hover:border-[#F9E6B3] border border-[#E2D8C5] dark:border-white/10 flex items-center justify-between group transition-colors"
              >
                <span class="text-slate-800 dark:text-slate-200 group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]">Complete 3,000+ Keyword Directory</span>
                <i class="fa-solid fa-chevron-right text-[10px] text-slate-400 group-hover:text-[#5E584F] dark:group-hover:text-[#F9E6B3]"></i>
              </router-link>
            </div>
          </div>

          <!-- Related Respective Keyword Pages Tag Cloud -->
          <div class="p-6 rounded-3xl tecture-card border border-[#E2D8C5] dark:border-white/10 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <i class="fa-solid fa-tags text-[#F9E6B3]"></i>
                <span>Related Topics &amp; Pages</span>
              </h4>
              <router-link to="/keywords-directory" class="text-[11px] font-bold text-[#5E584F] dark:text-[#F9E6B3] hover:underline">
                View All
              </router-link>
            </div>

            <p class="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
              Browse dedicated architectural design pages in <strong>{{ categoryName }}</strong>:
            </p>

            <div class="flex flex-wrap gap-1.5 pt-1">
              <router-link 
                v-for="relKw in relatedKeywords" 
                :key="relKw"
                :to="'/' + slugifyKeyword(relKw)"
                class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-[#F9E6B3] text-slate-800 dark:text-slate-200 hover:text-[#20201D] text-[11px] font-bold transition-all border border-[#E2D8C5] dark:border-white/10 hover:border-[#F9E6B3] truncate max-w-full"
                :title="'Explore ' + relKw"
              >
                <i class="fa-solid fa-arrow-right text-[8px] mr-1 text-[#F9E6B3] group-hover:text-[#20201D]"></i>
                <span>{{ relKw }}</span>
              </router-link>
            </div>
          </div>

        </aside>

      </div>
    </main>

    <!-- Comprehensive Internal Linking Network -->
    <InternalLinkingHub />

  </div>
</template>

<script setup>
import { computed, watchEffect, onUnmounted } from 'vue'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'
import { useRoute } from 'vue-router'
import { topKeywordsData, allFlatKeywords, slugifyKeyword, getKeywordBySlug, getKeywordCluster } from '../data/keywordsData.js'
import { getCategoryForKeyword, generateArticleContent, architectureImages } from '../data/blogData.js'
import { openWhatsApp } from '../utils/whatsapp.js'

const route = useRoute()

// Active Keyword Resolution
const activeKeyword = computed(() => {
  const rawSlug = route.params.slug
  if (!rawSlug) return '5 Marla House Design'
  const found = getKeywordBySlug(rawSlug)
  if (found) return found
  const clean = rawSlug.replace(/^article-\d+-/i, '').replace(/-/g, ' ').trim()
  return clean ? clean.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : '5 Marla House Design'
})

// Active Cluster Resolution
const activeCluster = computed(() => {
  return getKeywordCluster(activeKeyword.value)
})

// Active Category Name
const categoryName = computed(() => {
  return getCategoryForKeyword(activeKeyword.value)
})

// Category Icon
const categoryIcon = computed(() => {
  const lower = categoryName.value.toLowerCase()
  if (lower.includes('house') || lower.includes('size')) return 'fa-solid fa-house-chimney'
  if (lower.includes('interior')) return 'fa-solid fa-couch'
  if (lower.includes('architectural') || lower.includes('3d')) return 'fa-solid fa-cube'
  if (lower.includes('society') || lower.includes('cities')) return 'fa-solid fa-map-location-dot'
  return 'fa-solid fa-calculator'
})

// Representative Image
const keywordImage = computed(() => {
  const kw = activeKeyword.value
  let hash = 0
  for (let i = 0; i < kw.length; i++) {
    hash = (hash << 5) - hash + kw.charCodeAt(i)
    hash |= 0
  }
  const idx = Math.abs(hash) % architectureImages.length
  return architectureImages[idx]
})

// Article Body Content HTML
const articleHtml = computed(() => {
  return generateArticleContent(activeKeyword.value, categoryName.value, 1)
})

// Related Keywords in the same category
const relatedKeywords = computed(() => {
  const catObj = topKeywordsData.find(c => {
    const cLower = c.category.toLowerCase()
    const myCatLower = categoryName.value.toLowerCase()
    return cLower.includes(myCatLower.slice(0, 10)) || myCatLower.includes(cLower.slice(0, 10))
  })

  let pool = catObj ? catObj.keywords : allFlatKeywords
  const filtered = pool.filter(k => k.toLowerCase() !== activeKeyword.value.toLowerCase())

  // Pick 12 related keywords deterministically based on activeKeyword length
  const startIndex = Math.abs(activeKeyword.value.length * 7) % Math.max(1, filtered.length - 12)
  return filtered.slice(startIndex, startIndex + 12)
})

// Contact Links
const currentUrl = computed(() => {
  if (typeof window !== 'undefined') {
    return window.location.href
  }
  return `https://www.hqdesignservices.com/${slugifyKeyword(activeKeyword.value)}`
})

// Dynamic SEO & Structured Data
watchEffect(() => {
  if (typeof document === 'undefined') return

  const kw = activeKeyword.value
  const slug = slugifyKeyword(kw)
  const canonicalUrl = `https://www.hqdesignservices.com/${slug}`
  const cleanKw = kw.replace(/\b(H&Q|H\s*&\s*Q|HANDQ)\s*(Design\s*Services)?\b/gi, 'Studio').replace(/\s+/g, ' ').trim()
  let pageTitle = `${cleanKw} - Plans & Cost Guide`
  if (pageTitle.length > 60) pageTitle = `${cleanKw} - Design Guide`
  if (pageTitle.length > 60) {
    pageTitle = cleanKw.length <= 60
      ? cleanKw
      : cleanKw.slice(0, 60).replace(/\s+\S*$/, '').replace(/[\s,:\-–—]+$/g, '').trim()
  }
  const fullDesc = `Explore 2026 floor plans, 3D elevations, and construction cost guides for ${cleanKw} in Pakistan.`
  const pageDesc = fullDesc.length <= 160
    ? fullDesc
    : `2026 architectural plans, 3D elevations, and cost estimates for ${cleanKw}.`
  const pageImage = keywordImage.value

  // Update Page Title & Meta Title
  document.title = pageTitle
  let titleMeta = document.querySelector('meta[name="title"]')
  if (!titleMeta) {
    titleMeta = document.createElement('meta')
    titleMeta.setAttribute('name', 'title')
    document.head.appendChild(titleMeta)
  }
  titleMeta.setAttribute('content', pageTitle)

  // Canonical Tag
  let canonicalLinks = document.querySelectorAll('link[rel="canonical"]')
  if (canonicalLinks.length > 1) {
    for (let i = 1; i < canonicalLinks.length; i++) {
      canonicalLinks[i].remove()
    }
  }
  let canonicalLink = document.querySelector('link[rel="canonical"]')
  if (!canonicalLink) {
    canonicalLink = document.createElement('link')
    canonicalLink.setAttribute('rel', 'canonical')
    document.head.appendChild(canonicalLink)
  }
  canonicalLink.setAttribute('href', canonicalUrl)

  // Meta Description
  let descMeta = document.querySelector('meta[name="description"]')
  if (!descMeta) {
    descMeta = document.createElement('meta')
    descMeta.setAttribute('name', 'description')
    document.head.appendChild(descMeta)
  }
  descMeta.setAttribute('content', pageDesc)

  // Open Graph Tags
  const setMetaProp = (prop, content) => {
    let tag = document.querySelector(`meta[property="${prop}"]`)
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('property', prop)
      document.head.appendChild(tag)
    }
    tag.setAttribute('content', content)
  }

  setMetaProp('og:title', pageTitle)
  setMetaProp('og:description', pageDesc)
  setMetaProp('og:image', pageImage)
  setMetaProp('og:url', canonicalUrl)
  setMetaProp('og:type', 'article')

  // Twitter Tags (update existing property="twitter:*" or name="twitter:*" tags)
  const setMetaName = (name, content) => {
    let tag = document.querySelector(`meta[name="${name}"]`)
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('name', name)
      document.head.appendChild(tag)
    }
    tag.setAttribute('content', content)
  }
  const setTwitterMeta = (name, content) => {
    const existing = document.querySelectorAll(`meta[property="${name}"], meta[name="${name}"]`)
    if (existing.length > 0) {
      existing.forEach(tag => tag.setAttribute('content', content))
    } else {
      const tag = document.createElement('meta')
      tag.setAttribute('property', name)
      tag.setAttribute('content', content)
      document.head.appendChild(tag)
    }
  }

  // Set robots meta to noindex, follow for keyword programmatic pages to guarantee AdSense quality compliance
  setMetaName('robots', 'noindex, follow')

  setTwitterMeta('twitter:title', pageTitle)
  setTwitterMeta('twitter:description', pageDesc)
  setTwitterMeta('twitter:image', pageImage)
  setTwitterMeta('twitter:url', canonicalUrl)
  setTwitterMeta('twitter:card', 'summary_large_image')

  // Schema.org WebPage & Service
  const pageSchemaId = 'keyword-page-schema'
  let pageSchemaScript = document.getElementById(pageSchemaId)
  if (!pageSchemaScript) {
    pageSchemaScript = document.createElement('script')
    pageSchemaScript.setAttribute('id', pageSchemaId)
    pageSchemaScript.setAttribute('type', 'application/ld+json')
    document.head.appendChild(pageSchemaScript)
  }

  const pageSchemaData = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "name": pageTitle,
    "description": pageDesc,
    "url": canonicalUrl,
    "image": pageImage,
    "about": {
      "@type": "Thing",
      "name": kw
    },
    "category": activeCluster.value?.name || categoryName.value,
    "provider": {
      "@type": "ArchitecturalService",
      "name": "H&Q Design Services",
      "telephone": "+923416887454",
      "url": "https://www.hqdesignservices.com/"
    }
  }
  pageSchemaScript.textContent = JSON.stringify(pageSchemaData, null, 2)

  // Schema.org Breadcrumbs
  const breadcrumbSchemaId = 'keyword-breadcrumb-schema'
  let breadcrumbScript = document.getElementById(breadcrumbSchemaId)
  if (!breadcrumbScript) {
    breadcrumbScript = document.createElement('script')
    breadcrumbScript.setAttribute('id', breadcrumbSchemaId)
    breadcrumbScript.setAttribute('type', 'application/ld+json')
    document.head.appendChild(breadcrumbScript)
  }

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.hqdesignservices.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Keywords Directory",
        "item": "https://www.hqdesignservices.com/keywords-directory"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": kw,
        "item": canonicalUrl
      }
    ]
  }
  breadcrumbScript.textContent = JSON.stringify(breadcrumbData, null, 2)

  // Schema.org FAQPage
  const faqSchemaId = 'keyword-faq-schema'
  let faqScript = document.getElementById(faqSchemaId)
  if (!faqScript) {
    faqScript = document.createElement('script')
    faqScript.setAttribute('id', faqSchemaId)
    faqScript.setAttribute('type', 'application/ld+json')
    document.head.appendChild(faqScript)
  }

  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `How long does it take to prepare 2D floor plans and 3D elevations for ${kw}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Standard 2D architectural drawings and municipal submission blueprints take 7 to 10 working days. A complete design package including 4K photorealistic 3D elevations, MEP engineering layouts, and structural vetting takes approximately 2 to 3 weeks."
        }
      },
      {
        "@type": "Question",
        "name": `Does H&Q Design Services provide on-site supervision for ${kw}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Our resident site engineers conduct rigorous phase-wise inspections during foundation excavation, steel rebar binding, slab casting, and plumbing pressure tests to ensure 100% adherence to architectural drawings."
        }
      }
    ]
  }
  faqScript.textContent = JSON.stringify(faqData, null, 2)
})

onUnmounted(() => {
  ['keyword-page-schema', 'keyword-breadcrumb-schema', 'keyword-faq-schema'].forEach(id => {
    const el = document.getElementById(id)
    if (el) el.remove()
  })
})
</script>
