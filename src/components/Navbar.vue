<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'shadow-[0_8px_30px_rgba(32,32,29,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)]' : 'shadow-none'"
  >
    
    <!-- MOBILE HEADER BAR ONLY (Announcement bar removed on desktop) -->
    <div class="lg:hidden bg-white/95 dark:bg-[#20201D]/95 backdrop-blur-md text-[#20201D] dark:text-[#F6F2EA] py-2.5 px-3 sm:px-6 text-[11px] border-b border-[#E2D8C5] dark:border-white/10">
      <div class="max-w-[1440px] mx-auto flex items-center justify-between gap-2">
        
        <!-- Mobile Header Bar: Logo on Left, Controls on Right -->
        <div class="flex items-center justify-between w-full gap-2">
          <router-link to="/" class="flex items-center gap-2 shrink-0 py-0.5 min-w-0">
            <img 
              :src="logoImg" 
              alt="H&Q Design Services Logo" 
              width="32"
              height="33"
              decoding="async"
              class="h-8 w-auto object-contain shrink-0"
            />
            <span class="h-6 w-px bg-[#D9D2C3] dark:bg-white/20 shrink-0"></span>
            <div class="flex flex-col justify-center leading-none min-w-0">
              <span class="font-display text-xs sm:text-sm font-normal tracking-tight text-[#20201D] dark:text-[#F6F2EA] truncate">
                H<span class="text-[#9C7A4C] dark:text-[#F9E6B3]">&amp;</span>Q Design <span class="text-[#9C7A4C] dark:text-[#F9E6B3]">&amp;</span> Studio
              </span>
              <span class="text-[7.5px] sm:text-[8px] text-[#6B655C] dark:text-[#F6F2EA]/70 tracking-[0.2em] uppercase font-medium mt-0.5 truncate">ARCHITECTURE &amp; INTERIORS</span>
            </div>
          </router-link>

          <div class="flex items-center gap-1.5 shrink-0">
            <!-- Mobile Call Button -->
            <a 
              href="tel:+923416887454" 
              aria-label="Call Studio Lahore"
              class="bg-[#F6F2EA] dark:bg-white/5 hover:bg-[#F9E6B3] text-[#20201D] dark:text-[#F9E6B3] w-8 h-8 rounded-lg text-xs border border-[#E2D8C5] dark:border-white/10 flex items-center justify-center cursor-pointer transition-colors"
              title="Call Studio Lahore"
            >
              <i class="fa-solid fa-phone text-xs" aria-hidden="true"></i>
            </a>

            <!-- Mobile WhatsApp Button -->
            <button 
              type="button" 
              @click="openWhatsApp('923416887454')" 
              aria-label="WhatsApp Studio Desk"
              class="bg-[#F6F2EA] dark:bg-white/5 hover:bg-[#F9E6B3] text-[#20201D] dark:text-[#F9E6B3] w-8 h-8 rounded-lg text-xs border border-[#E2D8C5] dark:border-white/10 flex items-center justify-center cursor-pointer transition-colors"
              title="WhatsApp +92 341 688 7454"
            >
              <i class="fa-brands fa-whatsapp text-sm" aria-hidden="true"></i>
            </button>

            <!-- Mobile Hamburger Toggle -->
            <button 
              @click="mobileMenuOpen = !mobileMenuOpen"
              class="bg-[#F9E6B3] hover:bg-[#F2D99B] text-[#20201D] border border-[#E5CD8E] w-9 h-9 rounded-lg text-base focus:outline-none cursor-pointer flex items-center justify-center font-bold shadow-sm shrink-0 ml-1"
              aria-label="Toggle Navigation Menu"
            >
              <i v-if="!mobileMenuOpen" class="fa-solid fa-bars text-sm"></i>
              <i v-else class="fa-solid fa-xmark text-sm"></i>
            </button>
          </div>
        </div>

      </div>
    </div>

    <!-- MAIN ARCHITECTURAL SERVICES NAVIGATION BAR -->
    <div
      class="hidden lg:block backdrop-blur-md text-[#20201D] dark:text-[#F6F2EA] transition-all duration-300"
      :class="isScrolled
        ? 'bg-white/95 dark:bg-[#20201D]/95 border-b border-[#E2D8C5] dark:border-white/10'
        : 'bg-[#F6F2EA]/90 dark:bg-[#20201D]/90 border-b border-[#E2D8C5]/70 dark:border-white/10'"
    >
      <div class="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
        <div class="flex items-center justify-between h-20 gap-3 xl:gap-6 flex-nowrap">
          
          <!-- Brand Lockup (Editorial Serif + Divider + Tracked Subtitle) -->
          <router-link to="/" class="h-full flex items-center gap-3 group focus:outline-none shrink-0 py-2" title="H&Q Design Services & Studio Home">
            <img 
              :src="logoImg" 
              alt="H&Q Design Services Logo" 
              width="44"
              height="45"
              decoding="async"
              class="h-10 xl:h-11 w-auto object-contain group-hover:scale-105 transition-transform duration-300 shrink-0"
            />
            <span class="h-8 w-px bg-[#D9D2C3] dark:bg-white/20 shrink-0"></span>
            <div class="flex flex-col justify-center leading-none">
              <span class="font-display text-[15px] xl:text-[18px] font-normal tracking-tight text-[#20201D] dark:text-[#F6F2EA] whitespace-nowrap">
                H<span class="text-[#9C7A4C] dark:text-[#F9E6B3]">&amp;</span>Q Design <span class="text-[#9C7A4C] dark:text-[#F9E6B3]">&amp;</span> Studio
              </span>
              <span class="text-[8px] xl:text-[9px] tracking-[0.26em] uppercase font-medium text-[#6B655C] dark:text-[#F6F2EA]/70 mt-1 whitespace-nowrap">
                ARCHITECTURE &amp; INTERIORS
              </span>
            </div>
          </router-link>

          <!-- Core Service Business Navigation Links (sadesigns.com.pk naming) -->
          <nav class="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8 text-[11px] xl:text-xs font-medium text-[#20201D] dark:text-[#F6F2EA] uppercase tracking-[0.16em] shrink-0 whitespace-nowrap">
            
            <router-link 
              to="/design-services-portfolio" 
              class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors py-2 relative group whitespace-nowrap"
              active-class="text-[#20201D] dark:text-[#F9E6B3] font-bold"
            >
              <span>WORK</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-[#20201D] dark:bg-[#F9E6B3] transition-all duration-300 group-hover:w-full"></span>
            </router-link>

            <!-- SERVICES DROPDOWN -->
            <div class="relative group py-2 whitespace-nowrap">
              <router-link 
                to="/design-services" 
                class="flex items-center gap-1.5 hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors uppercase cursor-pointer whitespace-nowrap"
                active-class="text-[#20201D] dark:text-[#F9E6B3] font-bold"
              >
                <span>SERVICES</span>
              </router-link>

              <div class="absolute left-0 top-full hidden group-hover:block w-72 bg-white dark:bg-[#2A2723] text-[#20201D] dark:text-[#F6F2EA] rounded-2xl shadow-2xl py-3 border border-[#E2D8C5] dark:border-white/10 z-50 text-xs normal-case tracking-normal">
                <router-link to="/design-services#arch" class="block px-4 py-2.5 hover:bg-[#F9E6B3] dark:hover:bg-white/5 hover:text-[#20201D] dark:hover:text-[#F9E6B3] font-bold flex items-center gap-3">
                  <i class="fa-solid fa-compass-drafting text-[#5E584F] dark:text-[#F9E6B3] w-4 text-center"></i>
                  <div>
                    <span class="block">Architectural Floor Planning</span>
                    <span class="text-[10px] text-[#6B655C] dark:text-[#F6F2EA]/70 block font-normal">2D Blueprints, Sections, DHA Submissions</span>
                  </div>
                </router-link>
                <router-link to="/design-services#interior" class="block px-4 py-2.5 hover:bg-[#F9E6B3] dark:hover:bg-white/5 hover:text-[#20201D] dark:hover:text-[#F9E6B3] font-bold flex items-center gap-3">
                  <i class="fa-solid fa-couch text-[#5E584F] dark:text-[#F9E6B3] w-4 text-center"></i>
                  <div>
                    <span class="block">Luxury Interior Architecture</span>
                    <span class="text-[10px] text-[#6B655C] dark:text-[#F6F2EA]/70 block font-normal">Italian Marble, False Ceilings, Bespoke Woodwork</span>
                  </div>
                </router-link>
                <router-link to="/design-services#commercial" class="block px-4 py-2.5 hover:bg-[#F9E6B3] dark:hover:bg-white/5 hover:text-[#20201D] dark:hover:text-[#F9E6B3] font-bold flex items-center gap-3">
                  <i class="fa-solid fa-building text-[#5E584F] dark:text-[#F9E6B3] w-4 text-center"></i>
                  <div>
                    <span class="block">Commercial &amp; Office Design</span>
                    <span class="text-[10px] text-[#6B655C] dark:text-[#F6F2EA]/70 block font-normal">Glass Plazas, Retail Showrooms, Fitouts</span>
                  </div>
                </router-link>
                <router-link to="/design-services#3d-render" class="block px-4 py-2.5 hover:bg-[#F9E6B3] dark:hover:bg-white/5 hover:text-[#20201D] dark:hover:text-[#F9E6B3] font-bold flex items-center gap-3">
                  <i class="fa-solid fa-cube text-[#5E584F] dark:text-[#F9E6B3] w-4 text-center"></i>
                  <div>
                    <span class="block">4K 3D Elevations &amp; VR</span>
                    <span class="text-[10px] text-[#6B655C] dark:text-[#F6F2EA]/70 block font-normal">Photorealistic Lumion Exteriors &amp; Walkthroughs</span>
                  </div>
                </router-link>
                <router-link to="/design-services#renovation" class="block px-4 py-2.5 hover:bg-[#F9E6B3] dark:hover:bg-white/5 hover:text-[#20201D] dark:hover:text-[#F9E6B3] font-bold flex items-center gap-3">
                  <i class="fa-solid fa-hammer text-[#5E584F] dark:text-[#F9E6B3] w-4 text-center"></i>
                  <div>
                    <span class="block">Complete House Renovation</span>
                    <span class="text-[10px] text-[#6B655C] dark:text-[#F6F2EA]/70 block font-normal">Facade Updates, Bathroom &amp; Kitchen Remodeling</span>
                  </div>
                </router-link>
              </div>
            </div>

            <!-- WORK WITH US + DROPDOWN -->
            <div class="relative group py-2 whitespace-nowrap" @mouseenter="workWithUsLoaded = true" @focusin="workWithUsLoaded = true">
              <router-link 
                to="/work-with-us/full-service" 
                class="flex items-center gap-1.5 hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors uppercase cursor-pointer whitespace-nowrap"
                active-class="text-[#20201D] dark:text-[#F9E6B3] font-bold"
              >
                <span>WORK WITH US</span>
                <span class="text-[#9C7A4C] dark:text-[#F9E6B3] font-semibold">+</span>
              </router-link>

              <div v-if="workWithUsLoaded" class="absolute left-1/2 top-full hidden group-hover:block w-[560px] max-w-[92vw] -translate-x-1/2 bg-white dark:bg-[#2A2723] text-[#20201D] dark:text-[#F6F2EA] rounded-2xl shadow-2xl p-4 border border-[#E2D8C5] dark:border-white/10 z-50 text-xs normal-case tracking-normal">
                <div class="grid grid-cols-2 gap-3">
                  <router-link to="/work-with-us/full-service" class="group/card block overflow-hidden rounded-xl p-2 hover:bg-[#F6F2EA] dark:hover:bg-white/5 transition-colors">
                    <div class="aspect-[3/2] w-full overflow-hidden rounded-lg bg-[#EFE7D9] dark:bg-[#20201D]">
                      <img src="/images/portfolio/interior_render_04-480.webp" alt="Full-Service Design" width="480" height="302" loading="lazy" decoding="async" class="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105" />
                    </div>
                    <span class="mt-2.5 block font-display text-base font-normal text-[#20201D] dark:text-[#F6F2EA]">Full-Service Design</span>
                    <span class="mt-0.5 block text-[11px] leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">End-to-end architecture &amp; turnkey interior delivery.</span>
                  </router-link>
                  <router-link to="/tools" class="group/card block overflow-hidden rounded-xl p-2 hover:bg-[#F6F2EA] dark:hover:bg-white/5 transition-colors">
                    <div class="aspect-[3/2] w-full overflow-hidden rounded-lg bg-[#EFE7D9] dark:bg-[#20201D]">
                      <img src="/images/portfolio/VA-480.webp" alt="Construction Cost Tools" width="480" height="270" loading="lazy" decoding="async" class="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105" />
                    </div>
                    <span class="mt-2.5 block font-display text-base font-normal text-[#20201D] dark:text-[#F6F2EA]">Construction &amp; Cost Tools</span>
                    <span class="mt-0.5 block text-[11px] leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">2026 grey structure &amp; finishing calculators.</span>
                  </router-link>
                  <router-link to="/area-guides" class="group/card block overflow-hidden rounded-xl p-2 hover:bg-[#F6F2EA] dark:hover:bg-white/5 transition-colors">
                    <div class="aspect-[3/2] w-full overflow-hidden rounded-lg bg-[#EFE7D9] dark:bg-[#20201D]">
                      <img src="/images/portfolio/D-480.webp" alt="Area & Bylaw Guides" width="480" height="370" loading="lazy" decoding="async" class="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105" />
                    </div>
                    <span class="mt-2.5 block font-display text-base font-normal text-[#20201D] dark:text-[#F6F2EA]">Area &amp; Bylaw Guides</span>
                    <span class="mt-0.5 block text-[11px] leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">DHA, Bahria &amp; LDA building regulations across Lahore.</span>
                  </router-link>
                  <div class="flex flex-col justify-center gap-2 rounded-xl bg-[#F6F2EA]/70 dark:bg-[#20201D]/60 p-3">
                    <span class="text-[10px] font-medium uppercase tracking-[0.2em] text-[#9C7A4C] dark:text-[#F9E6B3]">Explore More</span>
                    <router-link to="/properties" class="flex items-center gap-2.5 py-1.5 font-semibold hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3] transition-colors">
                      <i class="fa-solid fa-house w-4 text-center text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
                      <span>Verified Properties</span>
                    </router-link>
                    <router-link to="/case-studies" class="flex items-center gap-2.5 py-1.5 font-semibold hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3] transition-colors">
                      <i class="fa-solid fa-building-columns w-4 text-center text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
                      <span>Completed Case Studies</span>
                    </router-link>
                  </div>
                </div>
              </div>
            </div>

            <router-link 
              to="/about" 
              class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors py-2 relative group whitespace-nowrap"
              active-class="text-[#20201D] dark:text-[#F9E6B3] font-bold"
            >
              <span>STUDIO</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-[#20201D] dark:bg-[#F9E6B3] transition-all duration-300 group-hover:w-full"></span>
            </router-link>

            <router-link 
              to="/interior-design-blog-lahore" 
              class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors py-2 relative group whitespace-nowrap"
              active-class="text-[#20201D] dark:text-[#F9E6B3] font-bold"
            >
              <span>JOURNAL</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-[#20201D] dark:bg-[#F9E6B3] transition-all duration-300 group-hover:w-full"></span>
            </router-link>

            <router-link 
              to="/contact" 
              class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors py-2 relative group whitespace-nowrap"
              active-class="text-[#20201D] dark:text-[#F9E6B3] font-bold"
            >
              <span>CONTACT</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-[#20201D] dark:bg-[#F9E6B3] transition-all duration-300 group-hover:w-full"></span>
            </router-link>

          </nav>

          <!-- Right Action Controls: Theme Toggle + Book Consultation -->
          <div class="hidden lg:flex items-center gap-2.5 shrink-0">
            <button 
              @click="toggleTheme" 
              aria-label="Toggle Light/Dark Theme"
              title="Toggle Light/Dark Theme"
              class="w-10 h-10 rounded-full bg-[#F6F2EA] dark:bg-white/10 hover:bg-[#F9E6B3] text-[#20201D] dark:text-[#F9E6B3] hover:text-[#20201D] border border-[#E2D8C5] dark:border-white/15 flex items-center justify-center transition-all cursor-pointer shrink-0"
            >
              <i v-if="isDark" class="fa-solid fa-sun text-sm"></i>
              <i v-else class="fa-solid fa-moon text-sm"></i>
            </button>

            <button 
              @click="$emit('open-start-project')"
              class="px-5 xl:px-6 py-2.5 xl:py-3 rounded-full tecture-btn-gold text-xs shadow-sm cursor-pointer flex items-center gap-2 whitespace-nowrap"
            >
              <i class="fa-solid fa-calendar-check text-xs"></i>
              <span>Book Consultation</span>
            </button>
          </div>

        </div>
      </div>
    </div>

    <!-- Mobile Navigation Drawer (Strictly mirrors Desktop Nav) -->
    <div 
      v-if="mobileMenuOpen"
      class="lg:hidden bg-white dark:bg-[#20201D] text-[#20201D] dark:text-[#F6F2EA] px-4 pt-4 pb-6 space-y-1.5 shadow-2xl border-t border-[#E2D8C5] dark:border-white/10 max-h-[85vh] overflow-y-auto"
    >
      <router-link 
        to="/design-services-portfolio"
        @click="closeMobileMenu"
        class="flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F6F2EA] hover:bg-[#F6F2EA] dark:hover:bg-white/5 transition-colors"
        active-class="bg-[#F9E6B3] dark:bg-white/10 text-[#20201D] dark:text-[#F9E6B3] font-bold"
      >
        <span>WORK</span>
        <i class="fa-solid fa-arrow-right text-[10px] opacity-50"></i>
      </router-link>

      <!-- SERVICES with expandable sub-links -->
      <div>
        <div class="flex items-center justify-between rounded-xl hover:bg-[#F6F2EA] dark:hover:bg-white/5 transition-colors">
          <router-link 
            to="/design-services"
            @click="closeMobileMenu"
            class="flex-1 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F6F2EA]"
            active-class="text-[#9C7A4C] dark:text-[#F9E6B3] font-bold"
          >
            SERVICES
          </router-link>
          <button
            type="button"
            @click="mobileServicesOpen = !mobileServicesOpen"
            class="px-4 py-3 text-xs text-[#9C7A4C] dark:text-[#F9E6B3] cursor-pointer focus:outline-none"
            aria-label="Toggle Services Submenu"
          >
            <i class="fa-solid" :class="mobileServicesOpen ? 'fa-minus' : 'fa-plus'"></i>
          </button>
        </div>
        <div v-if="mobileServicesOpen" class="mt-1 ml-4 pl-3 border-l border-[#E2D8C5] dark:border-white/10 space-y-1">
          <router-link
            v-for="sub in mobileServiceSubLinks"
            :key="sub.path"
            :to="sub.path"
            @click="closeMobileMenu"
            class="block px-3 py-2 rounded-lg text-xs font-medium text-[#6B655C] dark:text-[#F6F2EA]/80 hover:text-[#20201D] dark:hover:text-[#F9E6B3] hover:bg-[#F6F2EA] dark:hover:bg-white/5 transition-colors"
          >
            {{ sub.name }}
          </router-link>
        </div>
      </div>

      <!-- WORK WITH US with expandable sub-links -->
      <div>
        <div class="flex items-center justify-between rounded-xl hover:bg-[#F6F2EA] dark:hover:bg-white/5 transition-colors">
          <router-link 
            to="/work-with-us/full-service"
            @click="closeMobileMenu"
            class="flex-1 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F6F2EA]"
            active-class="text-[#9C7A4C] dark:text-[#F9E6B3] font-bold"
          >
            WORK WITH US
          </router-link>
          <button
            type="button"
            @click="mobileWorkWithUsOpen = !mobileWorkWithUsOpen"
            class="px-4 py-3 text-xs text-[#9C7A4C] dark:text-[#F9E6B3] cursor-pointer focus:outline-none"
            aria-label="Toggle Work With Us Submenu"
          >
            <i class="fa-solid" :class="mobileWorkWithUsOpen ? 'fa-minus' : 'fa-plus'"></i>
          </button>
        </div>
        <div v-if="mobileWorkWithUsOpen" class="mt-1 ml-4 pl-3 border-l border-[#E2D8C5] dark:border-white/10 space-y-1">
          <router-link
            v-for="sub in mobileWorkWithUsSubLinks"
            :key="sub.path"
            :to="sub.path"
            @click="closeMobileMenu"
            class="block px-3 py-2 rounded-lg text-xs font-medium text-[#6B655C] dark:text-[#F6F2EA]/80 hover:text-[#20201D] dark:hover:text-[#F9E6B3] hover:bg-[#F6F2EA] dark:hover:bg-white/5 transition-colors"
          >
            {{ sub.name }}
          </router-link>
        </div>
      </div>

      <router-link 
        to="/about"
        @click="closeMobileMenu"
        class="flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F6F2EA] hover:bg-[#F6F2EA] dark:hover:bg-white/5 transition-colors"
        active-class="bg-[#F9E6B3] dark:bg-white/10 text-[#20201D] dark:text-[#F9E6B3] font-bold"
      >
        <span>STUDIO</span>
        <i class="fa-solid fa-arrow-right text-[10px] opacity-50"></i>
      </router-link>

      <router-link 
        to="/interior-design-blog-lahore"
        @click="closeMobileMenu"
        class="flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F6F2EA] hover:bg-[#F6F2EA] dark:hover:bg-white/5 transition-colors"
        active-class="bg-[#F9E6B3] dark:bg-white/10 text-[#20201D] dark:text-[#F9E6B3] font-bold"
      >
        <span>JOURNAL</span>
        <i class="fa-solid fa-arrow-right text-[10px] opacity-50"></i>
      </router-link>

      <router-link 
        to="/contact"
        @click="closeMobileMenu"
        class="flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F6F2EA] hover:bg-[#F6F2EA] dark:hover:bg-white/5 transition-colors"
        active-class="bg-[#F9E6B3] dark:bg-white/10 text-[#20201D] dark:text-[#F9E6B3] font-bold"
      >
        <span>CONTACT</span>
        <i class="fa-solid fa-arrow-right text-[10px] opacity-50"></i>
      </router-link>

      <div class="pt-4 border-t border-[#E2D8C5] dark:border-white/10 space-y-3">
        <button 
          @click="openRequestServiceFromMobile"
          class="w-full py-3 rounded-full tecture-btn-gold text-xs text-center flex items-center justify-center gap-2 cursor-pointer shadow-sm"
        >
          <i class="fa-solid fa-calendar-check text-xs"></i>
          <span>Book Consultation</span>
        </button>

        <div class="flex items-center justify-between gap-3 pt-2 border-t border-[#E2D8C5] dark:border-white/10 text-xs font-bold text-[#6B655C] dark:text-[#F9E6B3]/80">
          <div class="flex items-center gap-2">
            <button @click="selectLang('EN')" :class="currentLang === 'EN' ? 'text-[#20201D] dark:text-[#F9E6B3] font-black' : 'hover:text-[#20201D] dark:hover:text-white'">EN</button>
            <span>|</span>
            <button @click="selectLang('UR')" :class="currentLang === 'UR' ? 'text-[#20201D] dark:text-[#F9E6B3] font-black' : 'hover:text-[#20201D] dark:hover:text-white'">اردو</button>
            <span>|</span>
            <button @click="selectLang('AR')" :class="currentLang === 'AR' ? 'text-[#20201D] dark:text-[#F9E6B3] font-black' : 'hover:text-[#20201D] dark:hover:text-white'">العربية</button>
          </div>
          <button @click="toggleTheme" class="px-3 py-1.5 rounded-full bg-[#F6F2EA] dark:bg-white/10 border border-[#E2D8C5] dark:border-white/15 text-xs text-[#20201D] dark:text-[#F9E6B3] flex items-center gap-1.5 cursor-pointer">
            <i v-if="isDark" class="fa-solid fa-sun"></i>
            <i v-else class="fa-solid fa-moon"></i>
            <span>{{ isDark ? 'Light' : 'Dark' }}</span>
          </button>
        </div>
      </div>
    </div>

  </header>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '../composables/useI18n.js'
import { openWhatsApp } from '../utils/whatsapp.js'
import logoImg from '../assets/logo.webp'

const emit = defineEmits(['open-start-project', 'open-add-property'])
const route = useRoute()

const { currentLang, setLanguage, initI18n } = useI18n()

const mobileMenuOpen = ref(false)
const mobileServicesOpen = ref(false)
const mobileWorkWithUsOpen = ref(false)
const workWithUsLoaded = ref(false)
const isDark = ref(false)
const isScrolled = ref(false)

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
  mobileServicesOpen.value = false
  mobileWorkWithUsOpen.value = false
}

watch(() => route.fullPath, () => {
  closeMobileMenu()
})

const handleScroll = () => {
  isScrolled.value = typeof window !== 'undefined' && window.scrollY > 24
}

const langHovered = ref(false)
const langDropdownRef = ref(null)

const toggleLangDropdown = (event) => {
  event.stopPropagation()
  langHovered.value = !langHovered.value
}

const handleClickOutside = (event) => {
  if (langDropdownRef.value && !langDropdownRef.value.contains(event.target)) {
    langHovered.value = false
  }
}

const activeLangLabel = computed(() => {
  if (currentLang.value === 'UR') return 'PK اردو'
  if (currentLang.value === 'AR') return 'SA العربية'
  return 'GB English'
})

const selectLang = (langCode) => {
  setLanguage(langCode)
  langHovered.value = false
}

const mobileServiceSubLinks = [
  { name: 'Architectural Floor Planning', path: '/design-services#arch' },
  { name: 'Luxury Interior Architecture', path: '/design-services#interior' },
  { name: 'Commercial & Office Design', path: '/design-services#commercial' },
  { name: '4K 3D Elevations & VR', path: '/design-services#3d-render' },
  { name: 'Complete House Renovation', path: '/design-services#renovation' }
]

const mobileWorkWithUsSubLinks = [
  { name: 'Full-Service Design', path: '/work-with-us/full-service' },
  { name: 'Construction & Cost Tools', path: '/tools' },
  { name: 'Area & Bylaw Guides', path: '/area-guides' },
  { name: 'Verified Properties', path: '/properties' },
  { name: 'Completed Case Studies', path: '/case-studies' }
]

const toggleTheme = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('hq-theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('hq-theme', 'light')
  }
}

const openRequestServiceFromMobile = () => {
  mobileMenuOpen.value = false
  emit('open-start-project')
}

onMounted(() => {
  initI18n()
  isDark.value = document.documentElement.classList.contains('dark')
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleClickOutside)
})
</script>
