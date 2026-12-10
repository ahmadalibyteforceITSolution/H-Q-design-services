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
      <button 
        v-if="visibleProjects.length < filteredProjects.length"
        type="button"
        @click="visibleCount += 9"
        class="tecture-btn-outline px-7 py-3.5 rounded-full text-xs cursor-pointer"
      >
        View more +
      </button>
      <span class="text-xs uppercase tracking-[0.18em] text-[#A49C8F] dark:text-[#F6F2EA]/55">
        Showing {{ visibleProjects.length }} of {{ filteredProjects.length }}
      </span>
    </div>

    <!-- 4K Cinematic Commercial Showcase -->
    <div class="space-y-4 pt-6 border-t border-[#E2D8C5] dark:border-white/10">
      <div class="flex items-center justify-between pb-2">
        <div>
          <p class="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#F6F2EA]/70">In Motion</p>
          <h2 class="font-display text-2xl sm:text-3xl font-normal text-[#20201D] dark:text-[#F6F2EA] mt-1">
            Official 4K Cinematic Showcase
          </h2>
        </div>
        <span class="text-xs font-medium uppercase tracking-[0.16em] text-[#5E584F] dark:text-[#F9E6B3] bg-[#F9E6B3] dark:bg-[#2A2723] px-3.5 py-1.5 rounded-full border border-[#E5CD8E] dark:border-white/15">
          60-Second Tour
        </span>
      </div>
      <CinematicShowreel />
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
              <strong class="text-[#5E584F] dark:text-[#F9E6B3] font-mono">0341-6887454</strong>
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
import CinematicShowreel from '../components/CinematicShowreel.vue'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'
import { openWhatsApp } from '../utils/whatsapp.js'

const emit = defineEmits(['open-start-project'])

const categories = [
  'All Projects',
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
const visibleCount = ref(9)

const selectedProject = ref(null)

const projects = ref([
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
  visibleCount.value = 9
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
