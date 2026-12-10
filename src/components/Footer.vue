<template>
  <footer class="bg-[#EFE7D9] dark:bg-[#20201D] text-[#6B655C] dark:text-[#F6F2EA]/75 border-t border-[#E2D8C5] dark:border-white/10 pt-20 pb-12 relative overflow-hidden">
    <!-- Editorial Accent Divider -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1440px] h-[2px] bg-gradient-to-r from-transparent via-[#F9E6B3] to-transparent"></div>
    
    <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
      
      <!-- Top Architectural Statement Banner -->
      <div class="pb-12 border-b border-[#E2D8C5] dark:border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div class="space-y-2 max-w-2xl">
          <span class="tecture-tag text-[#5E584F] dark:text-[#F9E6B3] flex items-center gap-2">
            <span class="w-8 h-px bg-[#F9E6B3]"></span>
            <span>LET'S CREATE ARCHITECTURAL EXCELLENCE</span>
          </span>
          <h3 class="font-display font-normal text-3xl sm:text-4xl text-[#20201D] dark:text-[#F6F2EA] tracking-tight">
            Have an architectural vision in mind? Let's bring it to life.
          </h3>
          <p class="text-sm text-[#6B655C] dark:text-[#F6F2EA]/75">
            From 5 Marla modern homes to grand 2 Kanal luxury villas in DHA Lahore, our team delivers complete 3D elevations, LDA approvals, and turnkey engineering.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-4 shrink-0">
          <button 
            type="button"
            @click="openWhatsApp('923416887454')" 
            class="px-6 py-3.5 rounded-full tecture-btn-gold text-xs shadow-xl cursor-pointer flex items-center gap-2"
          >
            <i class="fa-brands fa-whatsapp text-sm"></i>
            <span>WhatsApp Architect Desk</span>
          </button>
          <router-link 
            to="/contact" 
            class="px-6 py-3.5 rounded-full tecture-btn-outline text-xs cursor-pointer flex items-center gap-2"
          >
            <i class="fa-solid fa-compass-drafting text-xs"></i>
            <span>Book Studio Visit</span>
          </router-link>
        </div>
      </div>

      <!-- 5-Column Architectural Directory Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-[#E2D8C5] dark:border-white/10">
        
        <!-- Brand Info with Updated 3D Gold Logo -->
        <div class="space-y-5">
          <router-link to="/" class="flex items-center gap-3 group">
            <img 
              :src="logoImg" 
              alt="H&Q Design Services Logo" 
              width="48"
              height="48"
              loading="lazy"
              decoding="async"
              class="h-12 w-auto object-contain group-hover:scale-105 transition-transform shrink-0"
            />
            <span class="h-9 w-px bg-[#D9D2C3] dark:bg-white/20 shrink-0"></span>
            <div class="flex flex-col justify-center leading-none">
              <span class="font-display text-base font-normal tracking-tight text-[#20201D] dark:text-[#F6F2EA]">
                H<span class="text-[#9C7A4C] dark:text-[#F9E6B3]">&amp;</span>Q Design Services <span class="text-[#9C7A4C] dark:text-[#F9E6B3]">&amp;</span> Studio
              </span>
              <span class="text-[8.5px] font-medium tracking-[0.22em] text-[#6B655C] dark:text-[#F6F2EA]/70 uppercase mt-1">ARCHITECTURE &amp; INTERIORS</span>
            </div>
          </router-link>

          <p class="text-xs leading-relaxed text-[#6B655C] dark:text-[#F6F2EA]/75">
            Pakistan's Premier Architecture &amp; Interior Design Studio. Transforming spaces into luxury homes, corporate offices, and commercial landmarks across DHA, Gulberg, and Bahria Town Lahore.
          </p>

          <!-- Licensed PEC Architectural Status Indicator -->
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-[#E2D8C5] dark:border-white/10 text-xs">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F9E6B3] opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-[#F9E6B3]"></span>
            </span>
            <span class="text-[#20201D] dark:text-[#F6F2EA] font-mono text-[11px] flex items-center gap-1.5">
              <i class="fa-solid fa-award text-[#5E584F] dark:text-[#F9E6B3] text-xs"></i>
              Licensed PCATP &amp; PEC Architects
            </span>
          </div>

          <!-- Contact Snippet -->
          <div class="text-xs text-[#20201D] dark:text-[#F6F2EA]/85 space-y-1.5 pt-1">
            <p class="flex items-center gap-2">
              <i class="fa-solid fa-location-dot text-[#5E584F] dark:text-[#F9E6B3] text-xs"></i>
              <span>DHA Lahore &amp; Park View City, Pakistan</span>
            </p>
            <p class="flex items-center gap-2">
              <i class="fa-solid fa-phone text-[#5E584F] dark:text-[#F9E6B3] text-xs"></i>
              <span>0341-6887454</span>
            </p>
          </div>
        </div>

        <!-- Architecture & Studio Services -->
        <div class="space-y-4">
          <h4 class="text-xs font-bold uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F6F2EA] flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-[#F9E6B3]"></span>
            <span>Architecture &amp; Design</span>
          </h4>
          <ul class="space-y-2 text-xs">
            <li><router-link to="/services" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-pen-ruler text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Architectural Design</router-link></li>
            <li><router-link to="/portfolio" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-cubes text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> 3D Elevations &amp; Plans</router-link></li>
            <li><router-link to="/services" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-couch text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Luxury Interior Design</router-link></li>
            <li><router-link to="/case-studies" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-file-lines text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Design Case Studies</router-link></li>
            <li><router-link to="/about" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-building-user text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> About H&amp;Q Studio</router-link></li>
            <li><router-link to="/contact" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-headset text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Contact &amp; Location</router-link></li>
            <li><router-link to="/reviews" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5 text-[#5E584F] dark:text-[#F9E6B3] font-bold"><i class="fa-solid fa-star text-[10px] text-[#F9E6B3]"></i> Google Reviews (5.0 ★)</router-link></li>
          </ul>
        </div>

        <!-- Properties & Housing Portals -->
        <div class="space-y-4">
          <h4 class="text-xs font-bold uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F6F2EA] flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-[#F9E6B3]"></span>
            <span>Properties &amp; Portals</span>
          </h4>
          <ul class="space-y-2 text-xs">
            <li><router-link to="/properties?purpose=For Sale" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-house text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Homes for Sale in Lahore</router-link></li>
            <li><router-link to="/properties?purpose=Plots" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-map-location-dot text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Plots in DHA Lahore</router-link></li>
            <li><router-link to="/projects" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-city text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> New Housing Projects 2026</router-link></li>
            <li><router-link to="/properties?purpose=Commercial" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-store text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Commercial Plazas Gulberg</router-link></li>
            <li><router-link to="/agents" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-users-gear text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Licensed Architects &amp; Engineers</router-link></li>
            <li><router-link to="/blog" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-newspaper text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Architecture &amp; Design Guides</router-link></li>
          </ul>
        </div>

        <!-- Tools & Area Guides -->
        <div class="space-y-4">
          <h4 class="text-xs font-bold uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F6F2EA] flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-[#F9E6B3]"></span>
            <span>Tools &amp; Area Guides</span>
          </h4>
          <ul class="space-y-2 text-xs">
            <li><router-link to="/tools?tab=cost-calc" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-calculator text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Construction Cost Calculator</router-link></li>
            <li><router-link to="/tools?tab=plot-finder" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-map text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Plot Finder &amp; Master Maps</router-link></li>
            <li><router-link to="/tools?tab=unit-converter" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-ruler-combined text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Area Unit Converter</router-link></li>
            <li><router-link to="/tools?tab=mortgage-calc" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-landmark text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Mortgage EMI Calculator</router-link></li>
            <li><router-link to="/area-guides" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-location-dot text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Society Bylaw Guides</router-link></li>
            <li><router-link to="/trends" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-arrow-trend-up text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Price Index &amp; Trends</router-link></li>
            <li><router-link to="/embed/calculator" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors flex items-center gap-1.5"><i class="fa-solid fa-code text-[10px] text-[#5E584F] dark:text-[#F9E6B3]"></i> Embeddable Widget</router-link></li>
          </ul>
        </div>

        <!-- Newsletter & Direct Support -->
        <div class="space-y-4">
          <h4 class="text-xs font-bold uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F6F2EA] flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-[#F9E6B3]"></span>
            <span>Studio Updates</span>
          </h4>
          <p class="text-xs text-[#6B655C] dark:text-[#F6F2EA]/75">Subscribe for 3D villa releases, Pakistan construction rate indices, and society bylaws.</p>
          
          <form @submit.prevent="subscribe" class="space-y-2">
            <div class="relative">
              <input 
                v-model="email" 
                type="email" 
                required
                placeholder="hqdesignservice@gmail.com" 
                class="w-full px-3.5 py-2.5 rounded-full bg-white dark:bg-white/5 border border-[#E2D8C5] dark:border-white/10 text-xs text-[#20201D] dark:text-[#F6F2EA] placeholder-[#6B655C]/60 focus:outline-none focus:border-[#F9E6B3] transition-colors"
              />
              <button 
                type="submit"
                class="absolute right-1 top-1 bottom-1 px-4 tecture-btn-gold rounded-full text-xs font-bold transition-colors cursor-pointer"
              >
                Join
              </button>
            </div>
            <p v-if="subscribed" class="text-[11px] text-[#5E584F] dark:text-[#F9E6B3] flex items-center gap-1">
              <i class="fa-solid fa-circle-check text-[#5E584F] dark:text-[#F9E6B3]"></i> Subscribed successfully!
            </p>
          </form>

          <!-- Direct Architect Consultation Buttons -->
          <div class="pt-2 space-y-2">
            <button 
              type="button"
              @click="openWhatsApp('923416887454')" 
              class="w-full py-2.5 px-3 rounded-full tecture-btn-gold text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <i class="fa-brands fa-whatsapp text-sm"></i>
              <span>WhatsApp 0341-6887454</span>
            </button>
            <router-link 
              to="/contact" 
              class="w-full py-2.5 px-3 rounded-full tecture-btn-outline text-xs font-bold flex items-center justify-center gap-2"
            >
              <i class="fa-solid fa-building-user text-[#5E584F] dark:text-[#F9E6B3]"></i>
              <span>Book Lahore Studio Visit</span>
            </router-link>
          </div>
        </div>

      </div>

      <!-- Featured Editorial Guides -->
      <div class="pt-4 border-t border-[#E2D8C5] dark:border-white/10 space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="text-xs font-bold uppercase tracking-[0.16em] text-[#20201D] dark:text-[#F6F2EA]">Featured Architecture &amp; Cost Guides</h4>
          <router-link to="/blog" class="text-xs font-bold text-[#5E584F] dark:text-[#F9E6B3] hover:underline flex items-center gap-1">
            <span>View All Editorial Guides</span>
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </router-link>
        </div>
        <div class="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#6B655C] dark:text-[#F6F2EA]/75">
          <router-link to="/blog/5-marla-house-construction-cost-lahore-2026" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">5 Marla Construction Cost 2026</router-link>
          <span>·</span>
          <router-link to="/blog/dha-lahore-building-bylaws-2026-complete-guide" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">DHA Lahore Building Bylaws</router-link>
          <span>·</span>
          <router-link to="/blog/10-marla-modern-house-floor-plan-design-guide" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">10 Marla Floor Plan Guide</router-link>
          <span>·</span>
          <router-link to="/blog/1-kanal-luxury-villa-architecture-elevation-guide" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">1 Kanal Villa Architecture</router-link>
          <span>·</span>
          <router-link to="/blog/luxury-kitchen-interior-design-materials-pakistan" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">Modern Kitchen Materials</router-link>
          <span>·</span>
          <router-link to="/area-guides" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">Society Area Guides</router-link>
          <span>·</span>
          <router-link to="/tools?tab=cost-calc" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">Construction Cost Calculator</router-link>
          <span>·</span>
          <router-link to="/case-studies" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">Completed Case Studies</router-link>
          <span>·</span>
          <router-link to="/blog" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors font-bold text-[#20201D] dark:text-[#F6F2EA]">All 3,100+ Blog Guides</router-link>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs border-t border-[#E2D8C5] dark:border-white/10">
        <div class="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-[#6B655C] dark:text-[#F6F2EA]/75">
          <span>© 2026 H&amp;Q Design Services. All rights reserved.</span>
          <span class="hidden sm:inline text-[#E2D8C5] dark:text-white/20">|</span>
          <router-link to="/privacy-policy" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">Privacy Policy</router-link>
          <span>·</span>
          <router-link to="/terms-of-service" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">Terms of Service</router-link>
          <span>·</span>
          <router-link to="/disclaimer" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">Disclaimer</router-link>
          <span>·</span>
          <router-link to="/about" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">About Studio</router-link>
          <span>·</span>
          <router-link to="/contact" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors">Contact</router-link>
        </div>

        <!-- Social Icons -->
        <div class="flex items-center gap-4 text-[#6B655C] dark:text-[#F6F2EA]/75">
          <a href="https://www.facebook.com/profile.php?id=100063665456115" target="_blank" rel="noopener" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors text-base" title="Facebook">
            <i class="fa-brands fa-facebook"></i>
          </a>
          <a href="https://www.instagram.com/hq_design_services/?hl=en" target="_blank" rel="noopener" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors text-base" title="Instagram">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a href="https://www.linkedin.com/company/h-q-design-services/" target="_blank" rel="noopener" class="hover:text-[#0A66C2] transition-colors text-base" title="LinkedIn">
            <i class="fa-brands fa-linkedin"></i>
          </a>
          <a href="https://www.youtube.com/@HQDesignservices" target="_blank" rel="noopener" class="hover:text-red-500 transition-colors text-base" title="YouTube">
            <i class="fa-brands fa-youtube"></i>
          </a>
          <a href="https://www.tiktok.com/@hqdesignservices?lang=en" target="_blank" rel="noopener" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors text-base" title="TikTok">
            <i class="fa-brands fa-tiktok"></i>
          </a>
          <a href="https://www.pinterest.com/hq_design_services/" target="_blank" rel="noopener" class="hover:text-red-500 transition-colors text-base" title="Pinterest">
            <i class="fa-brands fa-pinterest-p"></i>
          </a>
          <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=hqdesignservice@gmail.com" target="_blank" rel="noopener" class="hover:text-[#5E584F] dark:hover:text-[#F9E6B3] transition-colors text-base" title="Email via Gmail">
            <i class="fa-solid fa-envelope"></i>
          </a>
        </div>
      </div>

    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { openWhatsApp } from '../utils/whatsapp.js'
import logoImg from '../assets/logo.png'

defineEmits(['open-start-project'])

const email = ref('')
const subscribed = ref(false)

const subscribe = () => {
  if (!email.value) return
  subscribed.value = true
  setTimeout(() => {
    email.value = ''
  }, 2000)
}
</script>
