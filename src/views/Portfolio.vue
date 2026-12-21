<template>
  <div class="pt-14 md:pt-20 pb-16 space-y-16 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 bg-transparent text-[#20201D] dark:text-[#F6F2EA] font-sans transition-colors duration-300">
    
    <!-- Editorial Portfolio Header (sadesigns.com.pk style) -->
    <div class="max-w-4xl space-y-5 pb-2">
      <p class="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#F6F2EA]/70">
        Portfolio
      </p>
      <h1 class="font-display text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.05] text-[#20201D] dark:text-[#F6F2EA] tracking-tight">
        Selected work
      </h1>
      <p class="max-w-xl text-base md:text-lg leading-relaxed text-[#6B655C] dark:text-[#F6F2EA]/75">
        A curated showcase from 500+ projects completed across Lahore and Pakistan — <router-link to="/keywords/5-marla-house-design" class="underline hover:text-[#20201D] dark:hover:text-[#F9E6B3]">5 Marla</router-link>, <router-link to="/keywords/10-marla-house-design" class="underline hover:text-[#20201D] dark:hover:text-[#F9E6B3]">10 Marla</router-link> &amp; <router-link to="/keywords/1-kanal-house-plan" class="underline hover:text-[#20201D] dark:hover:text-[#F9E6B3]">1 Kanal residences</router-link>, <router-link to="/keywords/commercial-plaza-design" class="underline hover:text-[#20201D] dark:hover:text-[#F9E6B3]">commercial plazas</router-link>, and <router-link to="/keywords/interior-designers-in-lahore" class="underline hover:text-[#20201D] dark:hover:text-[#F9E6B3]">bespoke interiors</router-link> shaped by site, brief, and material palette.
      </p>
    </div>

    <!-- Filter Bar + Search Input -->
    <div class="mb-12 flex flex-col gap-5 border-b border-[#E2D8C5] dark:border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
      <div class="flex flex-wrap items-center gap-2">
        <button 
          v-for="cat in categories" 
          :key="cat"
          @click="activeCategory = cat"
          :class="[
            'rounded-full border px-5 py-2 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer',
            activeCategory === cat 
              ? 'border-[#20201D] bg-[#20201D] text-[#F6F2EA] dark:border-[#F9E6B3] dark:bg-[#F9E6B3] dark:text-[#20201D]' 
              : 'border-[#E2D8C5] text-[#6B655C] hover:border-[#20201D] hover:text-[#20201D] dark:border-white/15 dark:text-[#F6F2EA]/70 dark:hover:border-[#F9E6B3] dark:hover:text-[#F9E6B3]'
          ]"
        >
          <span>{{ cat }}</span>
          <span class="ml-2 text-[0.65rem] opacity-60">{{ getCategoryCount(cat) }}</span>
        </button>
      </div>

      <!-- Search Input -->
      <div class="relative lg:w-72 shrink-0">
        <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#A49C8F]"></i>
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Search projects, locations..." 
          class="w-full rounded-full border border-[#E2D8C5] dark:border-white/15 bg-transparent py-2.5 pl-9 pr-9 text-sm text-[#20201D] dark:text-[#F6F2EA] placeholder:text-[#A49C8F] focus:border-[#20201D] dark:focus:border-[#F9E6B3] focus:outline-none transition-colors"
        />
        <button 
          v-if="searchQuery"
          type="button"
          @click="searchQuery = ''"
          aria-label="Clear search"
          class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#6B655C] hover:text-[#20201D] dark:hover:text-[#F9E6B3] cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>

    <!-- 3-Column Borderless Editorial Portfolio Grid -->
    <div v-if="visibleProjects.length" class="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      <article 
        v-for="(project, idx) in visibleProjects" 
        :key="project.id"
        @click="selectedProject = project"
        class="group block cursor-pointer sa-portfolio-card"
      >
        <div class="relative overflow-hidden rounded bg-[#EFE7D9] dark:bg-[#2A2723] aspect-[4/5]">
          <img 
            :src="project.image" 
            :alt="project.title" 
            :loading="idx < 3 ? 'eager' : 'lazy'"
            :fetchpriority="idx < 3 ? 'high' : 'auto'"
            decoding="async"
            @error="onImgError"
            class="w-full h-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </div>

        <div class="mt-4 flex items-baseline justify-between gap-4">
          <div class="min-w-0">
            <h3 class="font-display text-lg sm:text-xl font-normal text-[#20201D] dark:text-[#F6F2EA] group-hover:text-[#9C7A4C] dark:group-hover:text-[#F9E6B3] transition-colors truncate">
              {{ project.title }}
            </h3>
            <p class="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#F6F2EA]/65">
              {{ project.category || (project.isCommercial ? 'Commercial Architecture' : 'Residential Interior') }}
            </p>
          </div>
          <span class="shrink-0 text-right text-xs text-[#A49C8F] dark:text-[#F6F2EA]/55 whitespace-nowrap">
            {{ project.location }} · {{ project.plotSize }}
          </span>
        </div>
      </article>
    </div>

    <!-- Empty Search State -->
    <div v-else class="py-16 text-center space-y-3 border border-[#E2D8C5] dark:border-white/10 rounded-xl bg-white/60 dark:bg-[#2A2723]/50">
      <p class="font-display text-2xl text-[#20201D] dark:text-[#F6F2EA]">No matching projects found</p>
      <p class="text-sm text-[#6B655C] dark:text-[#F6F2EA]/70">Try clearing your search or selecting a different architectural category.</p>
      <button type="button" @click="activeCategory = 'All Projects'; searchQuery = ''" class="tecture-btn-outline px-6 py-2.5 rounded-full text-xs cursor-pointer">
        Reset Filters
      </button>
    </div>

    <!-- Load More / Showing Counter -->
    <div class="mt-12 flex flex-col items-center gap-4">
      <div v-if="visibleProjects.length < filteredProjects.length" class="flex flex-wrap items-center justify-center gap-3">
        <button 
          type="button"
          @click="visibleCount += 12"
          class="tecture-btn-outline px-7 py-3.5 rounded-full text-xs cursor-pointer"
        >
          View more +
        </button>
        <button 
          type="button"
          @click="visibleCount = filteredProjects.length"
          class="tecture-btn-gold px-7 py-3.5 rounded-full text-xs cursor-pointer"
        >
          Show all {{ filteredProjects.length }}
        </button>
      </div>
      <span class="text-xs uppercase tracking-[0.18em] text-[#A49C8F] dark:text-[#F6F2EA]/55">
        Showing {{ visibleProjects.length }} of {{ filteredProjects.length }}
      </span>
    </div>

    <!-- Next Steps & Technical Planning Bar -->
    <div class="p-8 sm:p-10 rounded-2xl bg-white dark:bg-[#2A2723] border border-[#E2D8C5] dark:border-white/10 space-y-4 shadow-xl">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <span class="tecture-tag text-[#5E584F] dark:text-[#F9E6B3]">TURNKEY ENGINEERING WORKFLOW</span>
          <h3 class="text-xl sm:text-2xl text-[#20201D] dark:text-[#F6F2EA] mt-1">Ready to Design or Estimate Your House?</h3>
        </div>
        <div class="flex flex-wrap items-center gap-3 text-xs font-bold">
          <router-link to="/tools?tab=cost-calc" class="px-5 py-3 rounded-full tecture-btn-gold flex items-center gap-2">
            <i class="fa-solid fa-calculator"></i>
            <span>Calculate Cost</span>
          </router-link>
          <router-link to="/services" class="px-5 py-3 rounded-full tecture-btn-outline flex items-center gap-2">
            <i class="fa-solid fa-compass-drafting text-[#F9E6B3]"></i>
            <span>All Services</span>
          </router-link>
          <router-link to="/area-guides" class="px-5 py-3 rounded-full tecture-btn-outline flex items-center gap-2">
            <i class="fa-solid fa-location-dot text-[#F9E6B3]"></i>
            <span>Society Bylaws</span>
          </router-link>
          <router-link to="/case-studies" class="px-5 py-3 rounded-full tecture-btn-outline flex items-center gap-2">
            <i class="fa-solid fa-file-invoice text-[#F9E6B3]"></i>
            <span>Case Studies</span>
          </router-link>
          <router-link to="/contact" class="px-5 py-3 rounded-full tecture-btn-gold flex items-center gap-2">
            <i class="fa-solid fa-calendar-check"></i>
            <span>Book Consultation</span>
          </router-link>
        </div>
      </div>
    </div>

    <!-- Comprehensive Internal Linking Network -->
    <InternalLinkingHub />

    <!-- Project Detail Modal in Tecture Style -->
    <div 
      v-if="selectedProject" 
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      @click.self="selectedProject = null"
    >
      <div class="bg-white dark:bg-[#2A2723] text-slate-900 dark:text-slate-100 max-w-3xl w-full rounded-3xl overflow-hidden border border-[#E2D8C5] dark:border-white/15 shadow-2xl space-y-6 p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
        <button 
          @click="selectedProject = null" 
          class="absolute top-5 right-5 w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-[#F9E6B3] text-slate-600 dark:text-slate-400 hover:text-[#20201D] flex items-center justify-center font-bold text-base cursor-pointer border border-[#E2D8C5] dark:border-white/10 transition-colors"
        >
          ✕
        </button>

        <div class="rounded-2xl overflow-hidden h-72 bg-black">
          <img :src="selectedProject.image" :alt="selectedProject.title" class="w-full h-full object-cover" />
        </div>

        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <span class="px-4 py-1.5 rounded-full tecture-btn-gold text-xs font-black">
              {{ selectedProject.price }}
            </span>
            <span class="text-xs font-bold text-[#5E584F] dark:text-[#F9E6B3] flex items-center gap-1.5">
              <i class="fa-solid fa-certificate text-[#F9E6B3]"></i> Verified Premium Standard
            </span>
          </div>

          <h3 class="text-2xl font-black text-slate-900 dark:text-white">{{ selectedProject.title }}</h3>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{{ selectedProject.description }}</p>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-[#20201D] border border-[#E2D8C5] dark:border-white/10 text-xs font-bold text-center">
            <div>
              <span class="text-slate-500 dark:text-slate-400 block text-[10px] uppercase tracking-wider font-extrabold">LOCATION</span>
              <span class="text-slate-900 dark:text-white">{{ selectedProject.location }}</span>
            </div>
            <div>
              <span class="text-slate-500 dark:text-slate-400 block text-[10px] uppercase tracking-wider font-extrabold">PLOT SCALE</span>
              <span class="text-slate-900 dark:text-white">{{ selectedProject.plotSize }}</span>
            </div>
            <div>
              <span class="text-slate-500 dark:text-slate-400 block text-[10px] uppercase tracking-wider font-extrabold">PROJECT TYPE</span>
              <span class="text-slate-900 dark:text-white">{{ selectedProject.isCommercial ? selectedProject.type : selectedProject.beds + ' / ' + selectedProject.baths }}</span>
            </div>
            <div>
              <span class="text-slate-500 dark:text-slate-400 block text-[10px] uppercase tracking-wider font-extrabold">FLOORS</span>
              <span class="text-slate-900 dark:text-white">{{ selectedProject.floors }}</span>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E2D8C5] dark:border-white/10">
            <div class="text-xs text-slate-600 dark:text-slate-400 font-bold">
              <span>Direct Architect Desk: </span>
              <strong class="text-[#5E584F] dark:text-[#F9E6B3] font-mono">+92 341 688 7454</strong>
            </div>
            <button 
              @click="requestThisProject"
              class="w-full sm:w-auto px-8 py-3.5 rounded-full tecture-btn-gold text-xs shadow-xl cursor-pointer"
            >
              Get Floor Plan Quote
            </button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'
import { openWhatsApp } from '../utils/whatsapp.js'

const emit = defineEmits(['open-start-project'])

const categories = [
  'All Projects',
  'Mosques & Civic',
  'Commercial Plazas',
  '1 Kanal Estates',
  '10 Marla Luxury',
  '5 Marla Villas',
  'Luxury Interiors',
  'Master Suites',
  'Kitchens & Dining'
]
const activeCategory = ref('All Projects')
const searchQuery = ref('')
const visibleCount = ref(12)

const selectedProject = ref(null)

const projects = ref([
  {
    id: 200,
    title: 'The Arch — Neo-Classical Limestone Commercial Arcade',
    category: 'Commercial Plazas',
    isCommercial: true,
    location: 'DHA & Gulberg Boulevard, Lahore',
    plotSize: '2 Kanal Commercial Complex',
    price: 'PKR 10.5 Lac Complete Architectural Package',
    type: 'Luxury Retail & Corporate Commercial Plaza',
    floors: 'Ground Retail Showrooms + First Floor Executive Studios',
    parking: 'Dedicated Front Boulevard & Landscaped Plaza Parking',
    image: '/images/portfolio/the_arch_commercial_plaza.jpg',
    description: 'Bespoke neo-classical limestone commercial arcade featuring monumental double-height bronze-framed arched storefront glazing, a grand central arched entrance portal, decorative geometric parapet grilles, boutique retail showrooms, and landscaped olive-tree boulevard parking.'
  },
  {
    id: 199,
    title: 'Contemporary Jamia Masjid Elevation (Daylight Facade View)',
    category: 'Mosques & Civic',
    isCommercial: true,
    location: 'Lahore & Middle East',
    plotSize: '2 Kanal Mosque Complex',
    price: 'PKR 8.5 Lac Complete Architectural Package',
    type: 'Contemporary Islamic Mosque Elevation',
    floors: 'Ground + First Floor Prayer Hall + Minaret',
    parking: 'Dedicated Street & Forecourt Parking',
    image: '/images/portfolio/masjid_elevation_day.webp',
    description: 'Daylight architectural elevation showcasing natural travertine stone cladding, recessed geometric lattice archways, traditional crenellated roofline detailing, slender minaret, palm-lined perimeter, and dedicated ablution and entrance bays.'
  },
  {
    id: 201,
    title: 'Gulberg 14-Story Corporate High-Rise Tower',
    category: 'Commercial Plazas',
    isCommercial: true,
    location: 'Gulberg Main Boulevard, Lahore',
    plotSize: '16 Marla Commercial (18,000 sq.ft)',
    price: 'PKR 12.5 Lac Complete Blueprint',
    type: '14-Story Commercial & Residential Tower',
    floors: '2 Basements + G + 14 Floors',
    parking: 'Double Basement Parking',
    image: '/images/portfolio/NAHD.webp',
    description: 'Modern high-rise architectural blueprint featuring perforated gold mashrabiya solar screens, double-glazed energy-efficient curtain walls, high-speed lift shafts, and DHA/LDA municipal submission approval compliance.'
  },
  {
    id: 202,
    title: 'DHA Phase 8 Commercial Arcade & Hypermart Complex',
    category: 'Commercial Plazas',
    isCommercial: true,
    location: 'DHA Phase 8 Commercial Broadway, Lahore',
    plotSize: '24 Marla Commercial Complex',
    price: 'PKR 9.8 Lac Design Package',
    type: 'Hypermart & Retail Arcade Complex',
    floors: 'Basement + Ground + Mezzanine + 1st',
    parking: 'Front Dedicated Customer Parking Bay',
    image: '/images/portfolio/VA.webp',
    description: 'Monumental retail shopping arcade featuring arched double-height showroom glass facades, classical pilasters, integrated hypermart anchor store layout, and pedestrian colonnade walkway.'
  },
  {
    id: 203,
    title: 'Executive Arabesque Retail Strip Plaza & Showrooms',
    category: 'Commercial Plazas',
    isCommercial: true,
    location: 'Bahria Town Main Boulevard, Lahore',
    plotSize: '18 Marla Commercial (6 Showroom Bays)',
    price: 'PKR 7.5 Lac Architectural Blueprint',
    type: 'Multi-Unit Retail Strip Arcade',
    floors: 'Ground + Mezzanine + Rooftop Terrace',
    parking: 'Full Front Parking Paved Forecourt',
    image: '/images/portfolio/0111.webp',
    description: 'Linear commercial shopping arcade showcasing monumental Moorish archways, intricate laser-cut jaali screens, bronze LED signage pelmets, and high-visibility glass entrance doors.'
  },
  {
    id: 204,
    title: 'Dual-Bay Flagship Commercial Showroom Plaza',
    category: 'Commercial Plazas',
    isCommercial: true,
    location: 'Canal Road Commercial Zone, Lahore',
    plotSize: '8 Marla Commercial (4,500 sq.ft)',
    price: 'PKR 5.8 Lac Architectural Blueprint',
    type: 'Double-Height Commercial Showrooms',
    floors: 'G + Mezzanine + First Floor',
    parking: 'Dedicated 8-Car Customer Parking',
    image: '/images/portfolio/A_FINAL.webp',
    description: 'Symmetric double-bay retail plaza elevation with arched two-story glass entrance portals, decorative stone jaali panels, wood-slat rooftop privacy parapet, and integrated night illumination.'
  },
  {
    id: 205,
    title: 'Palatial Neoclassical 2 Kanal Royal Mansion Elevation',
    category: '1 Kanal Estates',
    isCommercial: false,
    location: 'DHA Phase 5, Lahore',
    plotSize: '2 Kanal (100x90)',
    price: 'PKR 8.5 Lac Architectural Package',
    beds: '6 Master Suites',
    baths: '7 En-Suite Baths',
    floors: 'Triple Story + Basement',
    image: '/images/portfolio/D.webp',
    description: 'Stately neoclassical estate elevation featuring symmetrical Corinthian pilasters, balustraded first-floor viewing balconies, warm exterior up/down sconce lighting, and grand arched portico.'
  },
  {
    id: 206,
    title: 'Grand Royal Classical 1 Kanal Villa Elevation',
    category: '1 Kanal Estates',
    isCommercial: false,
    location: 'Bahria Town Golf View Residencia, Lahore',
    plotSize: '1 Kanal (50x90)',
    price: 'PKR 6.2 Lac Design Package',
    beds: '5 Master Suites',
    baths: '6 Baths',
    floors: 'Double Story + Grand Arch Portal',
    image: '/images/portfolio/KHATABII.webp',
    description: 'Monumental central horseshoe arch entryway with solid timber double doors, geometric Islamic brickwork parapet cornice, illuminated side pilasters, and 4-car paved driveway court.'
  },
  {
    id: 207,
    title: 'Contemporary 1 Kanal Executive Villa Elevation',
    category: '1 Kanal Estates',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal (50x90)',
    price: 'PKR 5.8 Lac Design Package',
    beds: '5 Beds',
    baths: '6 Baths',
    floors: 'Double Story + Louvered Parapet',
    image: '/images/portfolio/V011.webp',
    description: 'Minimalist modern rectangular villa elevation with illuminated geometric stone jaali rooftop border, warm architectural wall sconces, integrated window louvers, and recessed entryway.'
  },
  {
    id: 208,
    title: 'Modern Geometric 1 Kanal Luxury Villa & Reflection Pool',
    category: '1 Kanal Estates',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal (50x90)',
    price: 'PKR 6.5 Lac Design Package',
    beds: '5 Beds',
    baths: '6 Baths',
    floors: 'Double Story + Pool',
    image: '/images/scene1_villa.jpg',
    description: 'Contemporary geometric villa exterior featuring cantilevered limestone slabs, floor-to-ceiling thermal glass facades, infinity reflection pool, and warm integrated architectural LED illumination.'
  },
  {
    id: 209,
    title: 'Modern 10 Marla Architectural Villa Elevation with Garden Entry',
    category: '10 Marla Luxury',
    isCommercial: false,
    location: 'DHA Phase 7, Lahore',
    plotSize: '10 Marla (35x70)',
    price: 'PKR 3.8 Lac Design Package',
    beds: '4 Beds',
    baths: '5 Baths',
    floors: 'Double Story + Car Porch',
    image: '/images/portfolio/ATTIBI.webp',
    description: 'Modern vertical volume villa design featuring warm architectural LED wash lighting, textured travertine boundary wall, rooftop louvered parapet, and manicured entryway greenery.'
  },
  {
    id: 210,
    title: 'Open-Concept Family Living Room with Gold Ring Chandelier',
    category: '10 Marla Luxury',
    isCommercial: false,
    location: 'DHA Phase 8, Lahore',
    plotSize: '10 Marla (35x70)',
    price: 'PKR 3.4 Lac Interior Plan',
    beds: 'Family Lounge',
    baths: 'Powder Room',
    floors: 'Ground Floor Lounge',
    image: '/images/portfolio/interior_render_33.webp',
    description: 'Open-concept family living room featuring bookmatched marble and geometric wood media wall, open glass display shelving, gold halo ring chandelier, and bespoke modular seating.'
  },
  {
    id: 211,
    title: 'Double-Height Staircase Gallery with Grey Marble Cladding',
    category: '10 Marla Luxury',
    isCommercial: false,
    location: 'DHA Phase 5, Lahore',
    plotSize: '10 Marla Luxury Foyer',
    price: 'PKR 3.2 Lac Interior Plan',
    beds: 'Staircase Foyer',
    baths: 'Powder Room',
    floors: 'Double-Height Foyer',
    image: '/images/portfolio/interior_render_52.webp',
    description: 'Spectacular double-height foyer with vertical bookmatched grey marble wall panels, frameless tempered glass railings, architectural sconce lights, and cascading tiered gold ring chandelier.'
  },
  {
    id: 212,
    title: '5 Marla Master Bedroom with Illuminated Horizon Mural',
    category: '5 Marla Villas',
    isCommercial: false,
    location: 'DHA Phase 9 Prism, Lahore',
    plotSize: '5 Marla (25x45)',
    price: 'PKR 2.2 Lac Interior Plan',
    beds: '3 Beds',
    baths: '4 Baths',
    floors: 'Double Story',
    image: '/images/portfolio/interior_render_28.webp',
    description: 'Space-optimized luxury master bedroom with backlit textured landscape headboard mural, full-height walnut storage wardrobes, compact vanity station, and warm ceiling cove LED lighting.'
  },
  {
    id: 213,
    title: '5 Marla Compact Living Room with Backlit Marble TV Console',
    category: '5 Marla Villas',
    isCommercial: false,
    location: 'DHA Phase 9 Town, Lahore',
    plotSize: '5 Marla (25x45)',
    price: 'PKR 2.1 Lac Complete Package',
    beds: 'Ground Floor Lounge',
    baths: 'Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_45.webp',
    description: 'Smart 5 Marla floor plan interior featuring fluted oak wall paneling, floating marble TV panel with LED halo glow, illuminated vertical shelving, and wall moldings.'
  },
  {
    id: 214,
    title: 'Grey Structure to Turnkey Luxury Transformation',
    category: '5 Marla Villas',
    isCommercial: false,
    location: 'DHA Phase 8, Lahore',
    plotSize: '5 Marla (25x45)',
    price: 'PKR 2.2 Lac',
    beds: '3 Beds',
    baths: '4 Baths',
    floors: 'Double Story',
    image: '/images/scene8_transformation.jpg',
    description: 'Complete before-and-after construction execution converting raw grey-structure concrete into an opulent, turnkey luxury residence with modern Venetian plaster and LED cove lighting.'
  },
  {
    id: 215,
    title: 'Walk-in Dressing Suite with Backlit Oval Mirror & Glass Closets',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal Master Dressing Room',
    price: 'PKR 4.2 Lac Interior Plan',
    beds: 'Dressing Suite',
    baths: 'Vanity Suite',
    floors: 'Upper Floor Suite',
    image: '/images/portfolio/interior_render_01.webp',
    description: 'Bespoke walk-in wardrobe dressing suite featuring full-height illuminated smoked glass wardrobes, suspended slatted partition with backlit oval vanity mirror, and marble dressing table with ottoman.'
  },
  {
    id: 216,
    title: 'Executive Club Lounge & Cigar Salon with Chesterfield Banquettes',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: 'Basement Executive Salon',
    price: 'PKR 5.5 Lac Interior Plan',
    beds: 'Executive Club Salon',
    baths: 'Powder Room',
    floors: 'Basement Entertainment Suite',
    image: '/images/portfolio/interior_render_08.webp',
    description: 'Sophisticated executive club lounge featuring tufted caramel Chesterfield leather banquettes, coffered grid ceiling with brass globe pendants, dark navy wainscoting, and marble cocktail tables.'
  },
  {
    id: 217,
    title: 'Executive Media Wall & Fireplace with Backlit Bookcase Library',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'Gulberg 3, Lahore',
    plotSize: 'Executive Lounge Suite',
    price: 'PKR 4.8 Lac Interior Plan',
    beds: 'Media Salon',
    baths: 'Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_11.webp',
    description: 'Dramatic media entertainment centerpiece with bookmatched grey-veined marble slab, integrated panoramic electric flame fireplace, and twin navy display bookcases with ambient shelf LED lighting.'
  },
  {
    id: 218,
    title: 'High-Rise Penthouse Private Elevator Lobby & Hallway Gallery',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 6 Boulevard, Lahore',
    plotSize: 'Penthouse Private Lobby',
    price: 'PKR 3.5 Lac Interior Plan',
    beds: 'Private Elevator Foyer',
    baths: 'Gallery Corridor',
    floors: 'Penthouse Level',
    image: '/images/portfolio/interior_render_07.webp',
    description: 'Private penthouse elevator vestibule featuring bookmatched marble lift cladding with digital floor indicator, matte graphite wainscot paneling, botanical accent mural, and marble console table.'
  },
  {
    id: 219,
    title: 'Biophilic Commercial Reception & Waiting Foyer',
    category: 'Luxury Interiors',
    isCommercial: true,
    location: 'Gulberg 3 Corporate Hub, Lahore',
    plotSize: 'Commercial Reception Hub',
    price: 'PKR 4.0 Lac Interior Plan',
    type: 'Commercial Reception Foyer',
    floors: 'Ground Floor Reception',
    parking: 'Dedicated Customer Parking',
    image: '/images/portfolio/interior_render_15.webp',
    description: 'Biophilic architectural reception space with integrated indoor planter box partitions, fluted timber canopy ceiling, chartreuse sofa seating, marble accent columns, and track spotlights.'
  },
  {
    id: 220,
    title: 'Italian Grey Marble Designer Powder Room',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 5, Lahore',
    plotSize: 'VIP Guest Powder Room',
    price: 'PKR 2.8 Lac Interior Plan',
    beds: 'Powder Room',
    baths: '1 Bath',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_18.webp',
    description: 'Italian grey marble slab walls, polished Nero Marquina marble floor with inlaid brass geometric dividing strips, round backlit vanity mirror, concrete cylindrical pendant lamps, and floating marble vanity.'
  },
  {
    id: 221,
    title: 'Grand Master Bedroom Suite with Timber Slat Partitions',
    category: 'Master Suites',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal Master Suite',
    price: 'PKR 4.8 Lac Interior Plan',
    beds: 'Master Suite',
    baths: 'En-Suite Spa Bath',
    floors: 'Upper Floor Master',
    image: '/images/portfolio/interior_render_04.webp',
    description: 'Expansive luxury master bedroom featuring vertical oak acoustic slat partition walls, diamond-coffered ceiling with recessed perimeter cove lighting, black-and-gold marble columns, and garden window views.'
  },
  {
    id: 222,
    title: 'Walk-in Wardrobe Corridor & Dressing Suite',
    category: 'Master Suites',
    isCommercial: false,
    location: 'DHA Phase 5, Lahore',
    plotSize: '10 Marla Master Dressing Suite',
    price: 'PKR 3.9 Lac Interior Plan',
    beds: 'Master Suite',
    baths: 'Dressing Area',
    floors: 'First Floor',
    image: '/images/portfolio/interior_render_02.webp',
    description: 'Curated master dressing hallway with backlit capsule vanity mirrors, textured metallic feature wall, bronze-tinted glass wardrobes with internal sensor lighting, and contemporary vanity station.'
  },
  {
    id: 223,
    title: 'Modern Chef Kitchen with Calacatta Backsplash & Island',
    category: 'Kitchens & Dining',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal Modern Villa',
    price: 'PKR 4.5 Lac Interior Plan',
    beds: 'Chef Kitchen',
    baths: 'Scullery Pantry',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_21.webp',
    description: 'Contemporary open-plan kitchen with dual-tone charcoal and warm walnut upper cabinetry, full-height Calacatta marble backsplash, quartz waterfall breakfast bar with stools, and matte black drum pendants.'
  },
  {
    id: 224,
    title: 'Monolithic Charcoal Kitchen with Nero Marquina Island',
    category: 'Kitchens & Dining',
    isCommercial: false,
    location: 'Gulberg 3, Lahore',
    plotSize: '1 Kanal Luxury Villa Kitchen',
    price: 'PKR 4.9 Lac Interior Plan',
    beds: 'Show Kitchen',
    baths: 'Dirty Kitchen',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_54.webp',
    description: 'Floor-to-ceiling handleless charcoal cabinetry with integrated microwave and espresso station, Nero Marquina marble waterfall island with cantilevered timber dining table, and modern rectangular suspended LED fixture.'
  },
  {
    id: 225,
    title: 'Warm Minimalist Living Room with Black Glass & Fluted Wood Media Wall',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 7, Lahore',
    plotSize: '10 Marla Luxury Lounge',
    price: 'PKR 3.6 Lac Interior Plan',
    beds: 'Living Suite',
    baths: 'Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_26.webp',
    description: 'Minimalist living room showcase featuring high-gloss black glass TV panel with brass inlay reveals, vertical natural oak fluted paneling, floating media credenza, and embedded electric flame fireplace.'
  },
  {
    id: 226,
    title: 'Traditional Limestone Mosque Side Elevation & Courtyard Facade',
    category: 'Mosques & Civic',
    isCommercial: true,
    location: 'Bahria Town, Lahore',
    plotSize: '2 Kanal Mosque Complex',
    price: 'PKR 7.8 Lac Architectural Package',
    type: 'Traditional Islamic Mosque Architecture',
    floors: 'Ground + Mezzanine Prayer Hall',
    parking: 'Perimeter Street Parking',
    image: '/images/portfolio/04.webp',
    description: 'Symmetrical sandstone-toned mosque elevation featuring a grand arched entrance portal, tall arched windows with timber mashrabiya louvers, crenulated roof parapet, and palm-lined forecourt.'
  },
  {
    id: 227,
    title: 'Corner Jamia Mosque & Tall Minaret (Daylight Perspective)',
    category: 'Mosques & Civic',
    isCommercial: true,
    location: 'DHA Lahore',
    plotSize: '2.5 Kanal Corner Plot',
    price: 'PKR 9.2 Lac Complete Blueprint',
    type: 'Corner Jamia Masjid & Minaret',
    floors: 'Double-Height Prayer Hall + Minaret',
    parking: 'Dedicated Forecourt Parking',
    image: '/images/portfolio/05.webp',
    description: 'Corner perspective of a contemporary Islamic mosque featuring a soaring slender minaret with golden crescent finial, triple-arched prayer hall openings, warm beige stone cladding, and landscaped palm forecourt.'
  },
  {
    id: 228,
    title: 'Corner Jamia Mosque & Illuminated Minaret (Twilight View)',
    category: 'Mosques & Civic',
    isCommercial: true,
    location: 'DHA Lahore',
    plotSize: '2.5 Kanal Corner Plot',
    price: 'PKR 9.2 Lac Complete Blueprint',
    type: 'Corner Jamia Masjid Night Lighting',
    floors: 'Double-Height Prayer Hall + Minaret',
    parking: 'Dedicated Forecourt Parking',
    image: '/images/portfolio/13.webp',
    description: 'Twilight rendering of the corner Jamia Masjid highlighting warm architectural uplighting along the tall minaret shaft, glowing arched prayer hall glazing, and evening perimeter illumination.'
  },
  {
    id: 229,
    title: 'Al-Bala Grand Arched Commercial Retail Arcade',
    category: 'Commercial Plazas',
    isCommercial: true,
    location: 'DHA Phase 8 Broadway, Lahore',
    plotSize: '20 Marla L-Shaped Commercial',
    price: 'PKR 8.8 Lac Architectural Blueprint',
    type: 'Multi-Bay Commercial Retail Arcade',
    floors: 'Ground + Mezzanine Showrooms',
    parking: 'Stone-Paved Central Parking Court',
    image: '/images/portfolio/ALBLA.webp',
    description: 'L-shaped commercial shopping arcade featuring rhythmic double-height illuminated arched showroom portals, bronze architectural framing, stone-clad piers, and an expansive stone-paved customer parking courtyard.'
  },
  {
    id: 230,
    title: '11-Story Contemporary Mixed-Use Corporate & Apartment Tower',
    category: 'Commercial Plazas',
    isCommercial: true,
    location: 'Gulberg 3 Main Boulevard, Lahore',
    plotSize: '12 Marla High-Rise Commercial',
    price: 'PKR 11.5 Lac Complete Blueprint',
    type: '11-Story Mixed-Use High-Rise Tower',
    floors: 'Basement + Ground + 10 Floors',
    parking: 'Basement & Forecourt Parking',
    image: '/images/portfolio/NADI.webp',
    description: 'Eleven-story modern urban high-rise featuring clean white facade grid framing, recessed vertical window bays, warm timber-toned louvered accents, ground-floor retail lobby arcade, and palm-lined frontage.'
  },
  {
    id: 231,
    title: 'Contemporary 1 Kanal Corner Residence with Islamic Parapet Detailing',
    category: '1 Kanal Estates',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal Corner (50x90)',
    price: 'PKR 6.0 Lac Design Package',
    beds: '5 Master Suites',
    baths: '6 Baths',
    floors: 'Double Story + Mumty',
    image: '/images/portfolio/V011_UMER.webp',
    description: 'Modern two-story white stucco and natural stone-clad corner residence featuring geometric Islamic tile parapet frieze, recessed timber-accented windows, warm exterior wall sconces, and paved corner driveway.'
  },
  {
    id: 232,
    title: 'Grand Landmark Commercial Boulevard & Mixed-Use Complex',
    category: 'Commercial Plazas',
    isCommercial: true,
    location: 'Lahore Ring Road Commercial Corridor',
    plotSize: '4 Kanal Commercial Master Complex',
    price: 'PKR 16.5 Lac Master Blueprint',
    type: 'Landmark Mixed-Use Boulevard Complex',
    floors: 'Basement + Ground + 3 Upper Floors',
    parking: 'Landscaped Drop-Off & Basement Parking',
    image: '/images/portfolio/hero_landmark_building.webp',
    description: 'Monumental U-shaped commercial and hospitality complex featuring rhythmic arched sandstone facade bays, double-height ground retail colonnade, landscaped central courtyard with water features, and sunset elevation lighting.'
  },
  {
    id: 233,
    title: 'Bespoke Walk-in Wardrobe with Backlit Oval Mirror Partition',
    category: 'Master Suites',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal Master Dressing Corridor',
    price: 'PKR 4.2 Lac Interior Plan',
    beds: 'Master Dressing Suite',
    baths: 'En-Suite Vanity',
    floors: 'First Floor',
    image: '/images/portfolio/interior_render_03.webp',
    description: 'Luxury dressing corridor featuring smoked-glass illuminated wardrobes, bronze-framed ribbed screen with backlit oval vanity mirror, marble dressing counter, and dark wood flooring.'
  },
  {
    id: 234,
    title: 'Neoclassical Charcoal Gallery Corridor with Brass Lattice Doors',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 5, Lahore',
    plotSize: '1 Kanal Formal Gallery',
    price: 'PKR 3.8 Lac Interior Plan',
    beds: 'Formal Hallway',
    baths: 'Guest Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_05.webp',
    description: 'Refined hallway gallery with matte charcoal wall moldings, full-height bronze lattice glass double doors, warm gold-lined circular ceiling lights, crystal wall sconces, and marble console table.'
  },
  {
    id: 235,
    title: 'Executive Lobby Transition & Stone Feature Wall Corridor',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 5, Lahore',
    plotSize: '1 Kanal Entrance Foyer',
    price: 'PKR 3.8 Lac Interior Plan',
    beds: 'Entrance Foyer',
    baths: 'Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_06.webp',
    description: 'Architectural foyer corridor combining dark paneled walls and brass-trimmed glass doors with a warm travertine stone feature wall, recessed spotlighting, and indoor bamboo planter.'
  },
  {
    id: 236,
    title: 'Executive Club Dining & Lounge with Coffered Ceiling',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: 'Basement Executive Dining & Lounge',
    price: 'PKR 5.4 Lac Interior Plan',
    beds: 'Club Dining & Salon',
    baths: 'Powder Room',
    floors: 'Basement Entertainment Suite',
    image: '/images/portfolio/interior_render_09.webp',
    description: 'Formal club lounge and dining room featuring a geometric coffered ceiling with cascading brass globe pendants, navy paneled walls with gold sconces, tufted cognac leather banquettes, and timber dining table.'
  },
  {
    id: 237,
    title: 'Bespoke Cigar Salon & Fireplace Lounge with Brass Glass Partitions',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: 'Basement Executive Salon',
    price: 'PKR 5.6 Lac Interior Plan',
    beds: 'Executive Fireplace Salon',
    baths: 'Powder Room',
    floors: 'Basement Entertainment Suite',
    image: '/images/portfolio/interior_render_10.webp',
    description: 'Opulent social lounge with bookmatched dark marble fireplace and TV media wall, backlit navy shelving, tufted leather booth seating, coffered ceiling with globe pendants, and vertical brass-bar glass partitions.'
  },
  {
    id: 238,
    title: 'Botanical Private Elevator Vestibule with Gold Arch Portal',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'Gulberg 3, Lahore',
    plotSize: 'Penthouse Lift Vestibule',
    price: 'PKR 3.4 Lac Interior Plan',
    beds: 'Elevator Vestibule',
    baths: 'Lobby Suite',
    floors: 'Penthouse Level',
    image: '/images/portfolio/interior_render_12.webp',
    description: 'Boutique penthouse elevator lobby featuring an illuminated gold-framed arched botanical mural, chartreuse velvet armchair, white-veined marble lift wall, and cascading cylindrical pendant lights.'
  },
  {
    id: 239,
    title: 'Contemporary Elevator Foyer & Waiting Lounge',
    category: 'Luxury Interiors',
    isCommercial: true,
    location: 'Gulberg 3 Corporate Hub, Lahore',
    plotSize: 'Executive Lift Lobby',
    price: 'PKR 3.5 Lac Interior Plan',
    type: 'Private Elevator Waiting Lounge',
    floors: 'Upper Floor Lobby',
    parking: 'Basement Valet Parking',
    image: '/images/portfolio/interior_render_13.webp',
    description: 'Bright luxury lift foyer with olive-green accent wall, framed botanical art and oval mirror, chartreuse sofa with twin grey armchairs, white marble elevator surround, and recessed linear lighting.'
  },
  {
    id: 240,
    title: 'Luxury Lift Lobby with Recessed Cove Ceiling & Botanical Accent',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 6 Boulevard, Lahore',
    plotSize: 'Penthouse Elevator Landing',
    price: 'PKR 3.5 Lac Interior Plan',
    beds: 'Private Lift Landing',
    baths: 'Gallery Corridor',
    floors: 'Penthouse Level',
    image: '/images/portfolio/interior_render_14.webp',
    description: 'High-end private elevator landing showcasing matte graphite elevator doors framed in Calacatta marble, warm cove-lit ceiling, gold-rimmed botanical arch, and tropical accent artwork.'
  },
  {
    id: 241,
    title: 'Minimalist Travertine & Wood-Vein Master Bathroom Suite',
    category: 'Master Suites',
    isCommercial: false,
    location: 'DHA Phase 7, Lahore',
    plotSize: '1 Kanal Master Bath',
    price: 'PKR 2.6 Lac Interior Plan',
    beds: 'Master Suite',
    baths: 'Spa En-Suite Bath',
    floors: 'First Floor',
    image: '/images/portfolio/interior_render_16.webp',
    description: 'Dual-angle contemporary bathroom featuring vertical wood-vein stone wall slabs, frameless walk-in glass shower enclosure, floating white vanity with rectangular mirror, pendant lights, and linear ceiling slots.'
  },
  {
    id: 242,
    title: 'Calacatta Marble & Walnut Vanity Luxury Bath Suite',
    category: 'Master Suites',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal En-Suite Bath',
    price: 'PKR 2.8 Lac Interior Plan',
    beds: 'Master Suite',
    baths: 'Designer En-Suite Bath',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_17.webp',
    description: 'Bright spa-inspired bathroom with white Calacatta marble walls, warm walnut vertical feature panel, oversized backlit oval mirror, marble-topped floating vanity, and frameless glass shower enclosure.'
  },
  {
    id: 243,
    title: 'White Statuario Marble Media Wall with Panoramic Fireplace',
    category: '10 Marla Luxury',
    isCommercial: false,
    location: 'DHA Phase 8, Lahore',
    plotSize: '10 Marla (35x70)',
    price: 'PKR 3.2 Lac Interior Plan',
    beds: 'Family TV Lounge',
    baths: 'Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_19.webp',
    description: 'Modern living room feature wall clad in bookmatched white Statuario marble with brass vertical inlay lines, recessed electric flame fireplace, floating timber console, and minimalist gold ring chandelier.'
  },
  {
    id: 244,
    title: 'Dual-Tone Matte Charcoal & White Marble Chef Kitchen',
    category: 'Kitchens & Dining',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal Modern Kitchen',
    price: 'PKR 4.4 Lac Interior Plan',
    beds: 'Show Kitchen',
    baths: 'Scullery Pantry',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_20.webp',
    description: 'Contemporary open-plan kitchen featuring matte charcoal cabinetry, Calacatta marble backsplash and waterfall island, matte black dome pendants, built-in double oven tower, and breakfast seating.'
  },
  {
    id: 245,
    title: 'Contemporary Master Bedroom with Acoustic Wall Paneling & Jaali Screen',
    category: 'Master Suites',
    isCommercial: false,
    location: 'DHA Phase 7, Lahore',
    plotSize: '1 Kanal Master Bedroom',
    price: 'PKR 4.5 Lac Interior Plan',
    beds: 'Master Suite',
    baths: 'En-Suite Bath',
    floors: 'First Floor',
    image: '/images/portfolio/interior_render_22.webp',
    description: 'Serene master bedroom featuring tall upholstered headboard, dark grey fluted paneling with brass vertical inlays, circular lunar wall art, warm pendant lamps, and geometric wooden sliding partition.'
  },
  {
    id: 246,
    title: 'Open-Plan Master Suite with Geometric Timber Room Divider',
    category: 'Master Suites',
    isCommercial: false,
    location: 'DHA Phase 7, Lahore',
    plotSize: '1 Kanal Master Bedroom & Lounge',
    price: 'PKR 4.6 Lac Interior Plan',
    beds: 'Master Suite + Lounge',
    baths: 'En-Suite Bath',
    floors: 'First Floor',
    image: '/images/portfolio/interior_render_23.webp',
    description: 'Expansive master bedroom connecting to a private sitting lounge via floor-to-ceiling geometric wood-and-glass sliding screens, linear ceiling light tracks, and contemporary neutral furnishings.'
  },
  {
    id: 247,
    title: 'Master Suite Private Lounge with Interlocking Gold Ring Chandelier',
    category: 'Master Suites',
    isCommercial: false,
    location: 'DHA Phase 7, Lahore',
    plotSize: '1 Kanal Master Sitting Lounge',
    price: 'PKR 4.2 Lac Interior Plan',
    beds: 'Master Sitting Lounge',
    baths: 'En-Suite Bath',
    floors: 'First Floor',
    image: '/images/portfolio/interior_render_24.webp',
    description: 'Integrated master suite seating area featuring L-shaped cream sectional sofa, interlocking gold halo ring chandelier, floor-to-ceiling sheer drapes, and geometric timber divider to the sleeping quarters.'
  },
  {
    id: 248,
    title: 'Formal Drawing Room & Media Lounge with Classic Moldings',
    category: '10 Marla Luxury',
    isCommercial: false,
    location: 'DHA Phase 5, Lahore',
    plotSize: '10 Marla (35x70)',
    price: 'PKR 3.5 Lac Interior Plan',
    beds: 'Drawing & TV Lounge',
    baths: 'Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_25.webp',
    description: 'Elegant formal living room combining neoclassical wall molding frames and botanical prints with a modern bookmatched grey marble TV wall, ribbed timber ceiling detail, and tiered gold ring chandelier.'
  },
  {
    id: 249,
    title: '5 Marla Master Bedroom with Backlit Ocean Wave Mural & Walnut Wardrobes',
    category: '5 Marla Villas',
    isCommercial: false,
    location: 'DHA Phase 9 Prism, Lahore',
    plotSize: '5 Marla (25x45)',
    price: 'PKR 2.2 Lac Interior Plan',
    beds: 'Master Bedroom',
    baths: 'En-Suite Bath',
    floors: 'First Floor',
    image: '/images/portfolio/interior_render_27.webp',
    description: 'Warm compact master suite featuring a floor-to-ceiling backlit blue-and-sand textured horizon mural behind the bed, built-in walnut full-height wardrobes, cove-lit ceiling, and modern brass sconces.'
  },
  {
    id: 250,
    title: '10-Seater Formal Dining Room with Bookmatched Onyx Feature Wall',
    category: 'Kitchens & Dining',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal Formal Dining Hall',
    price: 'PKR 4.0 Lac Interior Plan',
    beds: 'Formal Dining Hall',
    baths: 'Adjacent Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_29.webp',
    description: 'Grand formal dining room showcasing a long marble-top table with emerald velvet dining chairs, dramatic backlit bookmatched onyx marble feature wall, linear gold geometric chandelier, and full-height drapes.'
  },
  {
    id: 251,
    title: 'Open-Concept Living & Dining Hall with Integrated Fireplace',
    category: '10 Marla Luxury',
    isCommercial: false,
    location: 'DHA Phase 8, Lahore',
    plotSize: '10 Marla (35x70)',
    price: 'PKR 3.6 Lac Interior Plan',
    beds: 'Open Living & Dining',
    baths: 'Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_30.webp',
    description: 'Spacious open-plan ground floor combining a plush L-shaped living lounge, marble TV and electric fireplace media wall, and an adjacent 8-seater dining space with triple globe pendant lights.'
  },
  {
    id: 252,
    title: 'Double-Height Living Room Atrium with Textured Stone Feature Wall',
    category: '1 Kanal Estates',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal (50x90)',
    price: 'PKR 5.2 Lac Interior Plan',
    beds: 'Double-Height Atrium',
    baths: 'Powder Room',
    floors: 'Ground + Mezzanine Gallery',
    image: '/images/portfolio/interior_render_31.webp',
    description: 'Dramatic double-height family living hall featuring a two-story textured grey stone accent wall, cascading golden tubular chandelier, upper-floor glass mezzanine gallery, and recessed fireplace media console.'
  },
  {
    id: 253,
    title: 'Modern Open Dining & Lounge Suite with Brass Accent Paneling',
    category: 'Kitchens & Dining',
    isCommercial: false,
    location: 'Bahria Town, Lahore',
    plotSize: '10 Marla Dining & Lounge',
    price: 'PKR 3.4 Lac Interior Plan',
    beds: 'Dining & Sitting Area',
    baths: 'Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_32.webp',
    description: 'Light-filled dining and sitting area featuring matte taupe wall paneling with vertical brass inlay strips, marble dining table with triple spherical pendants, and dual halo ring chandeliers.'
  },
  {
    id: 254,
    title: 'Two-Tone Graphite & Pearl White Kitchen with Island Bar',
    category: 'Kitchens & Dining',
    isCommercial: false,
    location: 'DHA Phase 7, Lahore',
    plotSize: '1 Kanal Villa Kitchen',
    price: 'PKR 4.3 Lac Interior Plan',
    beds: 'Show Kitchen',
    baths: 'Utility Pantry',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_34.webp',
    description: 'Sleek contemporary kitchen with floor-to-ceiling graphite tall pantry units, glossy white base cabinets, glass-front upper display cabinets, waterfall quartz island with bar stools, and triple black dome pendants.'
  },
  {
    id: 255,
    title: 'Modern Family Kitchen Layout with Quartz Island & Glass Cabinets',
    category: 'Kitchens & Dining',
    isCommercial: false,
    location: 'DHA Phase 7, Lahore',
    plotSize: '1 Kanal Villa Kitchen',
    price: 'PKR 4.3 Lac Interior Plan',
    beds: 'Family Kitchen',
    baths: 'Dirty Kitchen',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_35.webp',
    description: 'Wide architectural view of a high-function contemporary kitchen featuring dual-tone dark grey and white cabinetry, integrated refrigerator and oven wall, backlit glass wall cabinets, and central breakfast island.'
  },
  {
    id: 256,
    title: 'Calacatta Backsplash Modern Kitchen & Breakfast Counter',
    category: 'Kitchens & Dining',
    isCommercial: false,
    location: 'DHA Phase 7, Lahore',
    plotSize: '10 Marla Modern Kitchen',
    price: 'PKR 3.8 Lac Interior Plan',
    beds: 'Open Kitchen',
    baths: 'Utility Area',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_36.webp',
    description: 'Bright modern kitchen showcasing gold-veined Calacatta marble wall cladding, sleek stainless range hood, illuminated smoked-glass upper cabinets, and marble-top breakfast island.'
  },
  {
    id: 257,
    title: 'Executive Director Office Suite with Custom Shelving & Wood Ceiling',
    category: 'Commercial Plazas',
    isCommercial: true,
    location: 'Gulberg 3 Corporate Hub, Lahore',
    plotSize: '1,200 sq.ft Executive Office',
    price: 'PKR 4.5 Lac Commercial Interior',
    type: 'Corporate Executive Office',
    floors: 'Corporate Floor Suite',
    parking: 'Dedicated Basement Parking',
    image: '/images/portfolio/interior_render_37.webp',
    description: 'Contemporary corporate executive office featuring a custom walnut desk, backlit display bookcase with brass framing, concrete-textured accent wall, warm wood ceiling trim, and linear LED pendant.'
  },
  {
    id: 258,
    title: 'Corporate Office Corridor with Slatted Timber Ceiling & Marble Floor',
    category: 'Commercial Plazas',
    isCommercial: true,
    location: 'Gulberg 3 Corporate Hub, Lahore',
    plotSize: 'Corporate Floor Circulation',
    price: 'PKR 3.2 Lac Commercial Interior',
    type: 'Corporate Office Gallery',
    floors: 'Corporate Floor Suite',
    parking: 'Dedicated Basement Parking',
    image: '/images/portfolio/interior_render_38.webp',
    description: 'Refined commercial office hallway featuring a slatted dark walnut ceiling with integrated linear LED strips, white Carrara marble floor tiles, gold-framed abstract wall art, and slim console table.'
  },
  {
    id: 259,
    title: '10-Seater Corporate Boardroom with Acoustic Timber Ceiling',
    category: 'Commercial Plazas',
    isCommercial: true,
    location: 'Gulberg 3 Corporate Hub, Lahore',
    plotSize: 'Corporate Conference Suite',
    price: 'PKR 4.2 Lac Commercial Interior',
    type: 'Executive Boardroom Interior',
    floors: 'Corporate Floor Suite',
    parking: 'Dedicated Basement Parking',
    image: '/images/portfolio/interior_render_39.webp',
    description: 'Modern executive conference room with a 10-seat white conference table, slatted walnut ceiling with recessed linear lighting, acoustic dark grey presentation wall, and bold chartreuse accent pillar.'
  },
  {
    id: 260,
    title: 'Architectural CAD Working Drawing & Interior Elevation Blueprint',
    category: '5 Marla Villas',
    isCommercial: false,
    location: 'Lahore & Nationwide',
    plotSize: 'Detailed CAD Working Set',
    price: 'PKR 1.8 Lac Technical Drawings',
    beds: 'Complete Floor Plan',
    baths: 'Elevation & Joinery Details',
    floors: 'Full Architectural Drawing Set',
    image: '/images/portfolio/interior_render_40.webp',
    description: 'Detailed technical architectural floor plan, furniture layout, and interior wall elevation CAD working drawings prepared for precise site execution, carpentry fabrication, and municipal approval.'
  },
  {
    id: 261,
    title: 'Chevron Wood & Dark Marble Living Lounge with Fireplace',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal Family Lounge',
    price: 'PKR 4.4 Lac Interior Plan',
    beds: 'Sitting Lounge',
    baths: 'Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_41.webp',
    description: 'Intimate luxury sitting room featuring warm chevron-patterned oak wall paneling, bookmatched dark grey marble TV wall with electric fireplace, backlit display bookcases, and sculptural linear chandelier.'
  },
  {
    id: 262,
    title: 'Statuario Marble Guest Bath with Triple Circular Mirrors',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 5, Lahore',
    plotSize: 'Designer Guest Bathroom',
    price: 'PKR 2.5 Lac Interior Plan',
    beds: 'Guest Suite',
    baths: '1 Designer Bath',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_42.webp',
    description: 'Crisp white Statuario marble bathroom featuring vertical black metallic accent strips, three circular vanity mirrors, floating dark stone countertop with vessel basin, and walk-in glass shower.'
  },
  {
    id: 263,
    title: 'Minimalist White Marble Shower Suite with Black Accents',
    category: 'Luxury Interiors',
    isCommercial: false,
    location: 'DHA Phase 5, Lahore',
    plotSize: 'Designer Shower Suite',
    price: 'PKR 2.5 Lac Interior Plan',
    beds: 'Guest Suite',
    baths: '1 Designer Bath',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_43.webp',
    description: 'Perspective view of a contemporary marble bath showcasing seamless large-format white veined tiles, matte black recessed shower niche, pendant sconce lighting, and frameless glass partition.'
  },
  {
    id: 264,
    title: 'Blue Agate & White Marble Dual-Zone Master Bathroom',
    category: 'Master Suites',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal Master Spa Bath',
    price: 'PKR 3.1 Lac Interior Plan',
    beds: 'Master Suite',
    baths: 'Luxury Spa Bath',
    floors: 'First Floor',
    image: '/images/portfolio/interior_render_44.webp',
    description: 'Luxury master bath combining a dramatic deep blue veined marble vanity wall with a soft white striated marble shower enclosure, floating timber-and-white vanity, and recessed linear ceiling lighting.'
  },
  {
    id: 265,
    title: 'Minimalist Textured Stone Media Wall with Electric Fireplace',
    category: '5 Marla Villas',
    isCommercial: false,
    location: 'DHA Phase 9 Town, Lahore',
    plotSize: '5 Marla (25x45)',
    price: 'PKR 1.9 Lac Interior Plan',
    beds: 'TV Lounge',
    baths: 'Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_46.webp',
    description: 'Clean, space-efficient living room media wall featuring a light grey textured stone backing panel with triple recessed spotlights, wall-mounted TV, recessed flame fireplace, and floating matte grey console.'
  },
  {
    id: 266,
    title: 'White Marble & Brass Shelving Living Room TV Console',
    category: '5 Marla Villas',
    isCommercial: false,
    location: 'DHA Phase 9 Prism, Lahore',
    plotSize: '5 Marla (25x45)',
    price: 'PKR 2.1 Lac Interior Plan',
    beds: 'Family TV Lounge',
    baths: 'Powder Room',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_47.webp',
    description: 'Contemporary media wall combining bookmatched white marble slabs, fluted walnut upper soffit, dark charcoal storage cabinet with gold-framed open display shelving, and built-in panoramic fireplace.'
  },
  {
    id: 267,
    title: 'Architectural Floating Staircase with LED Step Lighting',
    category: '10 Marla Luxury',
    isCommercial: false,
    location: 'DHA Phase 8, Lahore',
    plotSize: '10 Marla (35x70)',
    price: 'PKR 3.4 Lac Interior Plan',
    beds: 'Staircase Lobby',
    baths: 'Ground Foyer',
    floors: 'Double Story',
    image: '/images/portfolio/interior_render_48.webp',
    description: 'Dramatic modern staircase gallery featuring dark marble treads with recessed warm LED under-step lighting, smoked glass balustrades, white vertical louver screen, and framed monochrome wall art.'
  },
  {
    id: 268,
    title: 'Double-Height Glass Courtyard Atrium & Concrete Villa Foyer',
    category: '1 Kanal Estates',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal (50x90)',
    price: 'PKR 5.8 Lac Architectural Interior',
    beds: 'Courtyard Atrium',
    baths: 'Powder Room',
    floors: 'Double-Height Villa Foyer',
    image: '/images/portfolio/interior_render_49.webp',
    description: 'Sunlit double-height villa foyer featuring floor-to-ceiling courtyard glazing, raw architectural concrete columns, vertical timber slat privacy screen, and seamless indoor-outdoor garden connection.'
  },
  {
    id: 269,
    title: 'Rooftop Pergola Terrace & Architectural Outdoor Lounge',
    category: '1 Kanal Estates',
    isCommercial: false,
    location: 'DHA Phase 6, Lahore',
    plotSize: '1 Kanal Upper Terrace',
    price: 'PKR 3.2 Lac Landscape & Terrace Plan',
    beds: 'Outdoor Lounge',
    baths: 'Terrace Deck',
    floors: 'First Floor / Rooftop Terrace',
    image: '/images/portfolio/interior_render_50.webp',
    description: 'Contemporary outdoor terrace and balcony lounge featuring a white louvered pergola canopy, concrete-textured feature wall with warm bi-directional sconce lights, built-in stone bench, and integrated planters.'
  },
  {
    id: 270,
    title: 'Modern Cantilevered Marble Staircase & Timber Soffit',
    category: '10 Marla Luxury',
    isCommercial: false,
    location: 'Bahria Town, Lahore',
    plotSize: '10 Marla (35x70)',
    price: 'PKR 3.3 Lac Interior Plan',
    beds: 'Stairwell Gallery',
    baths: 'Ground Lobby',
    floors: 'Double Story',
    image: '/images/portfolio/interior_render_51.webp',
    description: 'Sleek residential stairwell with dark veined marble steps, frameless glass handrail with warm timber cap, wooden underside stair cladding, textured stone feature wall, and curated gallery wall.'
  },
  {
    id: 271,
    title: 'Matte Graphite Full-Height Kitchen with Illuminated Bar Display',
    category: 'Kitchens & Dining',
    isCommercial: false,
    location: 'Gulberg 3, Lahore',
    plotSize: '1 Kanal Luxury Kitchen',
    price: 'PKR 4.8 Lac Interior Plan',
    beds: 'Show Kitchen',
    baths: 'Dirty Kitchen',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_53.webp',
    description: 'Ultra-modern handleless matte graphite kitchen featuring integrated appliance tower, illuminated timber-lined glass bar cabinet, Nero Marquina marble backsplash and island, and warm under-cabinet lighting.'
  },
  {
    id: 272,
    title: 'Warm Taupe & Calacatta Marble U-Shaped Family Kitchen',
    category: 'Kitchens & Dining',
    isCommercial: false,
    location: 'DHA Phase 7, Lahore',
    plotSize: '10 Marla Modern Kitchen',
    price: 'PKR 3.9 Lac Interior Plan',
    beds: 'Family Kitchen',
    baths: 'Utility Pantry',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_55.webp',
    description: 'Sophisticated warm-neutral U-shaped kitchen featuring matte taupe handleless cabinetry, bookmatched gold-veined marble backsplash and waterfall counter, backlit walnut display niche, and minimalist linear pendant.'
  },
  {
    id: 273,
    title: 'Warm Minimalist Taupe Kitchen & Breakfast Bar Perspective',
    category: 'Kitchens & Dining',
    isCommercial: false,
    location: 'DHA Phase 7, Lahore',
    plotSize: '10 Marla Modern Kitchen',
    price: 'PKR 3.9 Lac Interior Plan',
    beds: 'Breakfast Bar & Kitchen',
    baths: 'Utility Pantry',
    floors: 'Ground Floor',
    image: '/images/portfolio/interior_render_56.webp',
    description: 'Opposite perspective of the warm minimalist kitchen highlighting the marble waterfall breakfast bar with upholstered stools, smoked-glass display cabinets, black double-door refrigerator, and linear LED suspension light.'
  }
])

const getCategoryCount = (cat) => {
  if (cat === 'All Projects') return projects.value.length
  return projects.value.filter(p => p.category === cat).length
}

const filteredProjects = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return projects.value.filter(p => {
    const matchesCat = activeCategory.value === 'All Projects' || p.category === activeCategory.value
    if (!matchesCat) return false
    if (!q) return true
    return (
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.plotSize.toLowerCase().includes(q)
    )
  })
})

const visibleProjects = computed(() => filteredProjects.value.slice(0, visibleCount.value))

watch([activeCategory, searchQuery], () => {
  visibleCount.value = 12
})

const requestThisProject = () => {
  selectedProject.value = null
  emit('open-start-project')
}

const onImgError = (e) => {
  const img = e?.target
  if (!img || img.dataset.fallbackApplied) return
  img.dataset.fallbackApplied = '1'
  img.src = '/images/portfolio/hero_landmark_building.webp'
}
</script>
