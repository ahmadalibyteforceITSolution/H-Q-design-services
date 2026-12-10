<template>
  <header class="sticky top-0 left-0 right-0 z-50 transition-colors duration-300 shadow-2xl">
    
    <!-- TOP ARCHITECTURAL UTILITY STRIP -->
    <div class="bg-[#20201D] text-[#F6F2EA]/80 py-2 px-3 sm:px-6 text-[11px] border-b border-white/10">
      <div class="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        
        <!-- Mobile Header Bar: Logo on Left, Controls on Right -->
        <div class="flex lg:hidden items-center justify-between w-full gap-2">
          <router-link to="/" class="flex items-center gap-2 shrink-0 py-0.5 min-w-0">
            <img 
              :src="logoImg" 
              alt="H&Q Design Services Logo" 
              width="35"
              height="36"
              decoding="async"
              class="h-9 w-auto object-contain drop-shadow-md shrink-0"
            />
            <div class="flex flex-col min-w-0">
              <span class="font-extrabold text-white text-[11px] sm:text-xs tracking-wider truncate">H&amp;Q DESIGN SERVICES</span>
              <span class="text-[8px] sm:text-[9px] text-[#F4F1E9] tracking-widest uppercase font-semibold">ARCHITECTURE</span>
            </div>
          </router-link>

          <div class="flex items-center gap-1.5 shrink-0">
            <!-- Mobile Call Button -->
            <a 
              href="tel:03416887454" 
              class="bg-white/5 hover:bg-[#F4F1E9]/20 text-white w-8 h-8 rounded-lg text-xs border border-white/10 flex items-center justify-center cursor-pointer transition-colors"
              title="Call Studio Lahore"
            >
              <i class="fa-solid fa-phone text-xs text-[#F4F1E9]"></i>
            </a>

            <!-- Mobile WhatsApp Button -->
            <button 
              type="button" 
              @click="openWhatsApp('923416887454')" 
              class="bg-[#20201D]/30 hover:bg-[#38291F]/50 text-white w-8 h-8 rounded-lg text-xs border border-[#D9D2C3]/30 flex items-center justify-center cursor-pointer transition-colors"
              title="WhatsApp 0341-6887454"
            >
              <i class="fa-brands fa-whatsapp text-sm text-[#F4F1E9]"></i>
            </button>

            <!-- Mobile Hamburger Toggle (Always Visible & Prominent) -->
            <button 
              @click="mobileMenuOpen = !mobileMenuOpen"
              class="bg-[#F4F1E9] hover:bg-[#E8E3D6] text-[#20201D] w-9 h-9 rounded-lg text-base focus:outline-none cursor-pointer flex items-center justify-center font-bold shadow-lg shrink-0 ml-1"
              aria-label="Toggle Navigation Menu"
            >
              <i v-if="!mobileMenuOpen" class="fa-solid fa-bars text-sm"></i>
              <i v-else class="fa-solid fa-xmark text-sm"></i>
            </button>
          </div>
        </div>

        <!-- Left Side / Marquee Announcement Ticker (Smooth Continuous Moving Left Ticker) -->
        <div class="hidden lg:flex items-center overflow-hidden flex-1 mr-4 relative mask-gradient">
          <div class="animate-announcement-ticker text-xs text-slate-300 font-semibold flex items-center gap-10 whitespace-nowrap">
            <div class="flex items-center gap-8 shrink-0">
              <span class="flex items-center gap-1.5 text-slate-200">
                <i class="fa-solid fa-award text-[#F4F1E9] text-xs"></i>
                <span>Licensed PCATP &amp; PEC Architects · 15+ Years Experience</span>
              </span>
              <span class="text-white/20">|</span>
              <span class="flex items-center gap-1.5 text-slate-200">
                <i class="fa-solid fa-location-dot text-[#F4F1E9] text-xs"></i>
                <span>Lahore Studio · DHA &amp; Park View City</span>
              </span>
              <span class="text-white/20">|</span>
              <a href="tel:03416887454" class="hover:text-[#F4F1E9] transition-colors flex items-center gap-1.5 text-[#F4F1E9] font-bold" title="Call Studio Lahore">
                <i class="fa-solid fa-phone text-[#F4F1E9] text-xs"></i>
                <span>0341-6887454</span>
              </a>
              <span class="text-white/20">|</span>
              <span class="flex items-center gap-1.5 text-[#F4F1E9] font-bold">
                <i class="fa-brands fa-whatsapp text-sm"></i>
                <span>Direct WhatsApp Desk: 0341-6887454</span>
              </span>
              <span class="text-white/20">|</span>
              <span class="flex items-center gap-1.5 text-amber-300">
                <i class="fa-solid fa-star text-xs"></i>
                <span>5.0 Google Rating · 500+ Luxury Residences</span>
              </span>
            </div>
            <!-- Duplicate for Seamless Infinite Loop -->
            <div class="flex items-center gap-8 shrink-0">
              <span class="flex items-center gap-1.5 text-slate-200">
                <i class="fa-solid fa-award text-[#F4F1E9] text-xs"></i>
                <span>Licensed PCATP &amp; PEC Architects · 15+ Years Experience</span>
              </span>
              <span class="text-white/20">|</span>
              <span class="flex items-center gap-1.5 text-slate-200">
                <i class="fa-solid fa-location-dot text-[#F4F1E9] text-xs"></i>
                <span>Lahore Studio · DHA &amp; Park View City</span>
              </span>
              <span class="text-white/20">|</span>
              <a href="tel:03416887454" class="hover:text-[#F4F1E9] transition-colors flex items-center gap-1.5 text-[#F4F1E9] font-bold" title="Call Studio Lahore">
                <i class="fa-solid fa-phone text-[#F4F1E9] text-xs"></i>
                <span>0341-6887454</span>
              </a>
              <span class="text-white/20">|</span>
              <span class="flex items-center gap-1.5 text-[#F4F1E9] font-bold">
                <i class="fa-brands fa-whatsapp text-sm"></i>
                <span>Direct WhatsApp Desk: 0341-6887454</span>
              </span>
              <span class="text-white/20">|</span>
              <span class="flex items-center gap-1.5 text-amber-300">
                <i class="fa-solid fa-star text-xs"></i>
                <span>5.0 Google Rating · 500+ Luxury Residences</span>
              </span>
            </div>
          </div>
        </div>

        <!-- Right Side (Desktop): WhatsApp Desk, Blog, Keywords, Lang, Theme -->
        <div class="hidden lg:flex items-center gap-4 shrink-0 font-bold text-xs lg:text-[12.5px]">
          <button 
            type="button" 
            @click="openWhatsApp('923416887454')" 
            class="hover:text-[#F4F1E9] transition-colors flex items-center gap-1.5 text-[#F4F1E9] font-bold cursor-pointer bg-transparent border-0 p-0 text-xs lg:text-[12.5px] whitespace-nowrap"
          >
            <i class="fa-brands fa-whatsapp text-[#F4F1E9] text-sm"></i>
            <span>WhatsApp Desk</span>
          </button>

          <span class="text-white/20">|</span>

          <div class="flex items-center gap-3.5 uppercase tracking-[0.14em] text-slate-400 text-[11.5px] whitespace-nowrap">
            <router-link to="/blog" class="hover:text-[#5E584F] dark:hover:text-[#F4F1E9] transition-colors" active-class="text-[#F4F1E9] font-black">GUIDES</router-link>
            <router-link to="/portfolio" class="hover:text-[#5E584F] dark:hover:text-[#F4F1E9] transition-colors" active-class="text-[#F4F1E9] font-black">PORTFOLIO</router-link>
            <router-link to="/tools" class="hover:text-[#5E584F] dark:hover:text-[#F4F1E9] transition-colors" active-class="text-[#F4F1E9] font-black">COST CALCULATOR</router-link>
          </div>

          <span class="text-white/20">|</span>

          <!-- Language Selector -->
          <div ref="langDropdownRef" class="relative cursor-pointer">
            <button 
              @click="toggleLangDropdown" 
              class="flex items-center gap-1.5 hover:text-[#5E584F] dark:hover:text-[#F4F1E9] bg-white/5 hover:bg-white/10 px-2 py-1 rounded border border-white/10 text-xs text-slate-300 whitespace-nowrap"
            >
              <i class="fa-solid fa-globe text-xs text-[#F4F1E9]"></i>
              <span>{{ activeLangLabel }}</span>
              <i class="fa-solid fa-caret-down text-[10px] text-slate-400"></i>
            </button>

            <div 
              v-if="langHovered" 
              class="absolute right-0 top-full mt-1.5 w-40 bg-[#2A2723] text-slate-200 rounded-xl shadow-2xl py-2 border border-white/10 z-50 text-xs font-bold"
            >
              <button @click="selectLang('EN')" class="w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-white/5 hover:text-[#5E584F] dark:hover:text-[#F4F1E9]">
                <span>GB English</span>
              </button>
              <button @click="selectLang('UR')" class="w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-white/5 hover:text-[#5E584F] dark:hover:text-[#F4F1E9]">
                <span>PK اردو</span>
              </button>
              <button @click="selectLang('AR')" class="w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-white/5 hover:text-[#5E584F] dark:hover:text-[#F4F1E9]">
                <span>SA العربية</span>
              </button>
            </div>
          </div>

          <!-- Theme Switcher -->
          <button 
            @click="toggleTheme" 
            aria-label="Settings Theme Toggle"
            class="hover:text-[#5E584F] dark:hover:text-[#F4F1E9] p-1 cursor-pointer text-sm text-slate-400 hover:bg-white/5 rounded"
            title="Toggle Light/Dark Theme"
          >
            <i v-if="isDark" class="fa-solid fa-sun text-amber-300"></i>
            <i v-else class="fa-solid fa-moon text-slate-300"></i>
          </button>
        </div>

      </div>
    </div>

    <!-- MAIN ARCHITECTURAL SERVICES NAVIGATION BAR -->
    <div class="hidden lg:block bg-white/90 dark:bg-[#20201D]/90 backdrop-blur-md text-[#20201D] dark:text-[#F6F2EA] border-b border-[#E2D8C5] dark:border-white/10 transition-colors duration-300">
      <div class="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
        <div class="flex items-center justify-between h-20 gap-3 xl:gap-6 flex-nowrap">
          
          <!-- Brand Logo (Only Logo Emblem) -->
          <router-link to="/" class="h-full flex items-center group focus:outline-none shrink-0 py-2" title="H&Q Design Services Home">
            <img 
              :src="logoImg" 
              alt="H&Q Design Services Logo" 
              width="55"
              height="56"
              decoding="async"
              class="h-12 xl:h-14 w-auto object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-300"
            />
          </router-link>

          <!-- Core Service Business Navigation Links -->
          <nav class="hidden lg:flex items-center gap-4 xl:gap-7 2xl:gap-8 text-[11px] xl:text-xs font-semibold text-[#20201D] dark:text-[#F6F2EA] uppercase tracking-[0.16em] shrink-0 whitespace-nowrap">
            
            <router-link 
              to="/" 
              class="hover:text-[#5E584F] dark:hover:text-[#F4F1E9] transition-colors py-2 relative group whitespace-nowrap"
              active-class="text-[#20201D] dark:text-[#F4F1E9] font-bold"
            >
              <span>HOME</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-[#20201D] dark:bg-[#F4F1E9] transition-all duration-300 group-hover:w-full"></span>
            </router-link>

            <!-- SERVICES DROPDOWN -->
            <div class="relative group py-2 whitespace-nowrap">
              <router-link 
                to="/services" 
                class="flex items-center gap-1.5 hover:text-[#5E584F] dark:hover:text-[#F4F1E9] transition-colors font-semibold uppercase cursor-pointer whitespace-nowrap"
                active-class="text-[#20201D] dark:text-[#F4F1E9] font-bold"
              >
                <span>SERVICES</span>
                <i class="fa-solid fa-angle-down text-[10px] text-[#5E584F] dark:text-[#F4F1E9]/70 transition-transform group-hover:rotate-180"></i>
              </router-link>

              <div class="absolute left-0 top-full hidden group-hover:block w-72 bg-white dark:bg-[#2A2723] text-[#20201D] dark:text-[#F6F2EA] rounded-2xl shadow-2xl py-3 border border-[#E2D8C5] dark:border-white/10 z-50 text-xs normal-case tracking-normal">
                <router-link to="/services#arch" class="block px-4 py-2.5 hover:bg-[#F4F1E9] dark:hover:bg-white/5 hover:text-[#20201D] dark:hover:text-[#F4F1E9] font-bold flex items-center gap-3">
                  <i class="fa-solid fa-compass-drafting text-[#5E584F] dark:text-[#F4F1E9] w-4 text-center"></i>
                  <div>
                    <span class="block">Architectural Floor Planning</span>
                    <span class="text-[10px] text-[#6B655C] dark:text-[#F6F2EA]/70 block font-normal">2D Blueprints, Sections, DHA Submissions</span>
                  </div>
                </router-link>
                <router-link to="/services#interior" class="block px-4 py-2.5 hover:bg-[#F4F1E9] dark:hover:bg-white/5 hover:text-[#20201D] dark:hover:text-[#F4F1E9] font-bold flex items-center gap-3">
                  <i class="fa-solid fa-couch text-[#5E584F] dark:text-[#F4F1E9] w-4 text-center"></i>
                  <div>
                    <span class="block">Luxury Interior Architecture</span>
                    <span class="text-[10px] text-[#6B655C] dark:text-[#F6F2EA]/70 block font-normal">Italian Marble, False Ceilings, Bespoke Woodwork</span>
                  </div>
                </router-link>
                <router-link to="/services#commercial" class="block px-4 py-2.5 hover:bg-[#F4F1E9] dark:hover:bg-white/5 hover:text-[#20201D] dark:hover:text-[#F4F1E9] font-bold flex items-center gap-3">
                  <i class="fa-solid fa-building text-[#5E584F] dark:text-[#F4F1E9] w-4 text-center"></i>
                  <div>
                    <span class="block">Commercial &amp; Office Design</span>
                    <span class="text-[10px] text-[#6B655C] dark:text-[#F6F2EA]/70 block font-normal">Glass Plazas, Retail Showrooms, Fitouts</span>
                  </div>
                </router-link>
                <router-link to="/services#3d-render" class="block px-4 py-2.5 hover:bg-[#F4F1E9] dark:hover:bg-white/5 hover:text-[#20201D] dark:hover:text-[#F4F1E9] font-bold flex items-center gap-3">
                  <i class="fa-solid fa-cube text-[#5E584F] dark:text-[#F4F1E9] w-4 text-center"></i>
                  <div>
                    <span class="block">4K 3D Elevations &amp; VR</span>
                    <span class="text-[10px] text-[#6B655C] dark:text-[#F6F2EA]/70 block font-normal">Photorealistic Lumion Exteriors &amp; Walkthroughs</span>
                  </div>
                </router-link>
                <router-link to="/services#renovation" class="block px-4 py-2.5 hover:bg-[#F4F1E9] dark:hover:bg-white/5 hover:text-[#20201D] dark:hover:text-[#F4F1E9] font-bold flex items-center gap-3">
                  <i class="fa-solid fa-hammer text-[#5E584F] dark:text-[#F4F1E9] w-4 text-center"></i>
                  <div>
                    <span class="block">Complete House Renovation</span>
                    <span class="text-[10px] text-[#6B655C] dark:text-[#F6F2EA]/70 block font-normal">Facade Updates, Bathroom &amp; Kitchen Remodeling</span>
                  </div>
                </router-link>
              </div>
            </div>

            <router-link 
              to="/portfolio" 
              class="hover:text-[#5E584F] dark:hover:text-[#F4F1E9] transition-colors py-2 relative group whitespace-nowrap"
              active-class="text-[#20201D] dark:text-[#F4F1E9] font-bold"
            >
              <span>PORTFOLIO</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-[#20201D] dark:bg-[#F4F1E9] transition-all duration-300 group-hover:w-full"></span>
            </router-link>

            <router-link 
              to="/tools" 
              class="hover:text-[#5E584F] dark:hover:text-[#F4F1E9] transition-colors py-2 relative group whitespace-nowrap"
              active-class="text-[#20201D] dark:text-[#F4F1E9] font-bold"
            >
              <span>CALCULATOR</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-[#20201D] dark:bg-[#F4F1E9] transition-all duration-300 group-hover:w-full"></span>
            </router-link>

            <router-link 
              to="/about" 
              class="hover:text-[#5E584F] dark:hover:text-[#F4F1E9] transition-colors py-2 relative group whitespace-nowrap"
              active-class="text-[#20201D] dark:text-[#F4F1E9] font-bold"
            >
              <span>ABOUT</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-[#20201D] dark:bg-[#F4F1E9] transition-all duration-300 group-hover:w-full"></span>
            </router-link>

            <router-link 
              to="/blog" 
              class="hover:text-[#5E584F] dark:hover:text-[#F4F1E9] transition-colors py-2 relative group whitespace-nowrap"
              active-class="text-[#20201D] dark:text-[#F4F1E9] font-bold"
            >
              <span>GUIDES</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-[#20201D] dark:bg-[#F4F1E9] transition-all duration-300 group-hover:w-full"></span>
            </router-link>

            <router-link 
              to="/contact" 
              class="hover:text-[#5E584F] dark:hover:text-[#F4F1E9] transition-colors py-2 relative group whitespace-nowrap"
              active-class="text-[#20201D] dark:text-[#F4F1E9] font-bold"
            >
              <span>CONTACT</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-[#20201D] dark:bg-[#F4F1E9] transition-all duration-300 group-hover:w-full"></span>
            </router-link>

          </nav>

          <!-- Right Action CTA Buttons -->
          <div class="hidden lg:flex items-center gap-3 shrink-0">
            <!-- Book Studio Consultation CTA Button -->
            <button 
              @click="$emit('open-start-project')"
              class="px-4 xl:px-6 py-2.5 xl:py-3 rounded-full tecture-btn-gold text-xs xl:text-xs shadow-sm cursor-pointer flex items-center gap-2 whitespace-nowrap"
            >
              <i class="fa-solid fa-calendar-check text-xs"></i>
              <span>Book Consultation</span>
            </button>
          </div>

        </div>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div 
      v-if="mobileMenuOpen"
      class="lg:hidden border-t border-white/10 bg-white dark:bg-[#20201D] text-slate-800 dark:text-slate-200 px-4 pt-4 pb-6 space-y-2 shadow-2xl border-t border-[#E2D8C5] dark:border-white/10 max-h-[85vh] overflow-y-auto"
    >
      <div class="pb-3 border-b border-[#E2D8C5] dark:border-white/10 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <img :src="logoImg" alt="H&Q Logo" width="31" height="32" decoding="async" class="h-8 w-auto object-contain" />
          <span class="text-xs font-black tracking-wider text-slate-900 dark:text-white">H&amp;Q DESIGN SERVICES</span>
        </div>
        <span class="text-[10px] text-[#5E584F] dark:text-[#F4F1E9] font-bold">ARCHITECTURE STUDIO</span>
      </div>

      <router-link 
        v-for="item in mobileNavLinks" 
        :key="item.path" 
        :to="item.path"
        @click="mobileMenuOpen = false"
        class="block px-4 py-2.5 rounded-xl text-xs font-bold text-[#20201D] dark:text-[#F6F2EA] hover:bg-[#F4F1E9] dark:hover:bg-white/5 hover:text-[#20201D] dark:hover:text-[#F4F1E9] transition-colors flex items-center gap-3"
        active-class="bg-[#F4F1E9] dark:bg-white/10 text-[#20201D] dark:text-[#F4F1E9] font-black border border-[#D9D2C3] dark:border-white/20"
      >
        <i :class="item.iconClass + ' text-[#5E584F] dark:text-[#F4F1E9] w-5 text-center'"></i>
        <span>{{ item.name }}</span>
      </router-link>

      <div class="pt-4 border-t border-white/10 space-y-3">
        <button 
          @click="openRequestServiceFromMobile"
          class="w-full py-3 rounded-xl tecture-btn-gold text-xs text-center flex items-center justify-center gap-2 cursor-pointer shadow-xl"
        >
          <i class="fa-solid fa-calendar-check text-xs"></i>
          <span>Book Architectural Consultation</span>
        </button>

        <div class="flex flex-wrap justify-between items-center gap-3 pt-3 border-t border-white/5 text-xs font-bold text-slate-400">
          <div class="flex items-center gap-2">
            <button @click="selectLang('EN')" :class="currentLang === 'EN' ? 'text-[#F4F1E9] font-black' : 'hover:text-white'">GB English</button>
            <span>|</span>
            <button @click="selectLang('UR')" :class="currentLang === 'UR' ? 'text-[#F4F1E9] font-black' : 'hover:text-white'">PK اردو</button>
            <span>|</span>
            <button @click="selectLang('AR')" :class="currentLang === 'AR' ? 'text-[#F4F1E9] font-black' : 'hover:text-white'">SA العربية</button>
          </div>
          <button @click="toggleTheme" class="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300 flex items-center gap-1.5 cursor-pointer">
            <i v-if="isDark" class="fa-solid fa-sun text-amber-300"></i>
            <i v-else class="fa-solid fa-moon text-slate-300"></i>
            <span>{{ isDark ? 'Light' : 'Dark' }}</span>
          </button>
        </div>
      </div>
    </div>

  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../composables/useI18n.js'
import { openWhatsApp } from '../utils/whatsapp.js'
import logoImg from '../assets/logo.png'

const emit = defineEmits(['open-start-project', 'open-add-property'])

const { currentLang, setLanguage, initI18n } = useI18n()

const mobileMenuOpen = ref(false)
const isDark = ref(false)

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

const mobileNavLinks = [
  { name: 'ARCHITECTURAL & INTERIOR SERVICES', path: '/services', iconClass: 'fa-solid fa-compass-drafting' },
  { name: 'FEATURED 3D PORTFOLIO & ELEVATIONS', path: '/portfolio', iconClass: 'fa-solid fa-cubes' },
  { name: '2026 CONSTRUCTION COST ESTIMATOR', path: '/tools?tab=cost-calc', iconClass: 'fa-solid fa-calculator' },
  { name: 'ABOUT OUR ARCHITECTURAL STUDIO', path: '/about', iconClass: 'fa-solid fa-building-user' },
  { name: 'COMPLETED CASE STUDIES', path: '/case-studies', iconClass: 'fa-solid fa-file-invoice' },
  { name: 'GOOGLE CLIENT REVIEWS (5.0 ★)', path: '/reviews', iconClass: 'fa-solid fa-star' },
  { name: 'CONTACT & STUDIO LOCATION', path: '/contact', iconClass: 'fa-solid fa-headset' },
  { name: 'PROPERTIES & HOUSING PORTAL', path: '/properties', iconClass: 'fa-solid fa-house' },
  { name: 'NEW MEGA PROJECTS', path: '/projects', iconClass: 'fa-solid fa-city' },
  { name: 'AREA BYLAW GUIDES', path: '/area-guides', iconClass: 'fa-solid fa-location-dot' },
  { name: 'PRICE TRENDS & MARKET INDEX', path: '/trends', iconClass: 'fa-solid fa-arrow-trend-up' },
  { name: 'CERTIFIED CONSULTANTS & DEALERS', path: '/agents', iconClass: 'fa-solid fa-users' },
  { name: 'FORUM Q&A', path: '/forum', iconClass: 'fa-solid fa-comments' },
  { name: 'BLOG GUIDES', path: '/blog', iconClass: 'fa-solid fa-newspaper' },
  { name: 'PARTNERS & MATERIAL NETWORK', path: '/partners', iconClass: 'fa-solid fa-link' },
  { name: 'KEYWORDS DIRECTORY', path: '/keywords-directory', iconClass: 'fa-solid fa-tags' }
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
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
