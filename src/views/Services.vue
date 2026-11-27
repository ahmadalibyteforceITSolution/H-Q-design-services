<template>
  <div class="py-12 space-y-20 bg-transparent text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
    
    <!-- Services Hero in Tecture Architectural Style -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-br from-slate-900 via-[#121620] to-slate-900 text-white overflow-hidden border border-slate-800 dark:border-white/10 shadow-2xl">
        <div class="absolute -top-20 -right-20 w-80 h-80 bg-[#C5A880]/15 rounded-full blur-3xl pointer-events-none"></div>

        <div class="max-w-3xl space-y-4">
          <span class="tecture-tag text-[#DFC8A5] flex items-center gap-2 bg-[#0B0E14]/80 px-3.5 py-1.5 rounded-full border border-white/10 w-fit">
            <i class="fa-solid fa-compass-drafting text-[#C5A880]"></i>
            <span>Architecture &amp; Interior Catalog</span>
          </span>
          <h1 class="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
            Our Architectural <span class="text-gradient-gold">Services &amp; Deliverables</span>
          </h1>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
            From preliminary sketch drawings to <router-link to="/case-studies" class="underline hover:text-[#DFC8A5]">turnkey interior execution</router-link>, explore our comprehensive range of <router-link to="/portfolio" class="underline hover:text-[#DFC8A5]">design solutions</router-link> for <router-link to="/keywords/5-marla-house-design" class="underline hover:text-[#DFC8A5]">luxury residences</router-link> and <router-link to="/keywords/commercial-plaza-design" class="underline hover:text-[#DFC8A5]">commercial plazas</router-link> in <router-link to="/properties?city=Lahore" class="underline hover:text-[#DFC8A5]">Lahore</router-link>.
          </p>
        </div>
      </div>
    </section>

    <!-- Services Grid in Tecture Architectural Cards -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div 
          v-for="(service, idx) in fullServices" 
          :key="service.id"
          :id="service.id"
          class="p-8 sm:p-10 rounded-3xl tecture-card flex flex-col justify-between space-y-6 group scroll-mt-28"
        >
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="font-mono text-3xl font-black text-[#C5A880]">0{{ idx + 1 }}</span>
              <div class="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 group-hover:bg-[#C5A880] text-[#8C6A38] dark:text-[#DFC8A5] group-hover:text-[#0B0E14] flex items-center justify-center text-2xl transition-all">
                <i :class="service.icon"></i>
              </div>
            </div>
            
            <h3 class="text-2xl font-black text-slate-900 dark:text-white group-hover:text-[#8C6A38] dark:group-hover:text-[#DFC8A5] transition-colors">
              {{ service.title }}
            </h3>
            
            <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed" v-html="service.desc"></p>

            <!-- Deliverables Pills -->
            <div class="space-y-2 pt-2 border-t border-slate-200 dark:border-white/10">
              <span class="tecture-tag text-slate-700 dark:text-slate-400 block font-bold">Included Deliverables:</span>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                <li v-for="item in service.deliverables" :key="item" class="flex items-center gap-2">
                  <i class="fa-solid fa-circle-check text-[#C5A880] text-xs"></i>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <!-- Contextual Quick Action Links -->
            <div class="flex flex-wrap items-center gap-2 pt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <router-link to="/portfolio" class="hover:text-[#8C6A38] dark:hover:text-[#DFC8A5] flex items-center gap-1">
                <i class="fa-solid fa-cubes text-[#C5A880]"></i> 3D Elevation Portfolio
              </router-link>
              <span>·</span>
              <router-link to="/tools?tab=cost-calc" class="hover:text-[#8C6A38] dark:hover:text-[#DFC8A5] flex items-center gap-1">
                <i class="fa-solid fa-calculator text-[#C5A880]"></i> Cost Calculator
              </router-link>
              <span>·</span>
              <router-link to="/case-studies" class="hover:text-[#8C6A38] dark:hover:text-[#DFC8A5] flex items-center gap-1">
                <i class="fa-solid fa-file-invoice text-[#C5A880]"></i> Case Studies
              </router-link>
            </div>
          </div>

          <div class="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
            <span class="text-xs font-bold text-[#8C6A38] dark:text-[#DFC8A5] flex items-center gap-1.5">
              <i class="fa-solid fa-clock text-[#C5A880]"></i> Est. Delivery: {{ service.timeframe }}
            </span>
            <div class="flex items-center gap-3">
              <router-link 
                to="/contact" 
                class="px-4 py-2.5 rounded-full tecture-btn-outline text-xs"
              >
                Inquire
              </router-link>
              <button 
                @click="$emit('open-start-project')"
                class="px-5 py-2.5 rounded-full tecture-btn-gold text-xs shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <span>Get Custom Quote</span>
                <i class="fa-solid fa-arrow-right text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Strategic Keywords & Technical Standards Link Section -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="p-8 sm:p-10 rounded-3xl bg-[#121620] border border-white/10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div class="space-y-2 max-w-2xl">
          <span class="tecture-tag text-[#C5A880] inline-flex items-center gap-1.5">
            <i class="fa-solid fa-book-bookmark text-[#C5A880]"></i>
            <span>Architecture &amp; Design Knowledge Index</span>
          </span>
          <h3 class="text-xl sm:text-2xl font-black text-white">
            Looking for Specific Plot Dimensions, DHA Bylaws or 3D Visualizations?
          </h3>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Browse our comprehensive <router-link to="/keywords-directory" class="text-[#DFC8A5] underline font-bold">10-cluster directory</router-link> with technical specifications for <router-link to="/keywords/3-marla-house-design" class="text-[#DFC8A5] underline font-bold">3 Marla</router-link> to <router-link to="/keywords/2-kanal-house-design" class="text-[#DFC8A5] underline font-bold">2 Kanal</router-link> villas, <router-link to="/keywords/commercial-plaza-design" class="text-[#DFC8A5] underline font-bold">commercial plazas</router-link>, and <router-link to="/keywords/house-construction-cost-in-pakistan" class="text-[#DFC8A5] underline font-bold">turnkey construction cost benchmarks</router-link>.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <router-link 
            to="/portfolio"
            class="px-5 py-3 rounded-full tecture-btn-outline text-xs flex items-center gap-2"
          >
            <i class="fa-solid fa-images text-[#C5A880]"></i>
            <span>View 3D Portfolio</span>
          </router-link>
          <router-link 
            to="/keywords-directory"
            class="px-6 py-3 rounded-full tecture-btn-gold text-xs flex items-center gap-2"
          >
            <span>Explore 10-Cluster Hub</span>
            <i class="fa-solid fa-arrow-right text-xs"></i>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Estimator CTA -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <ProjectEstimator @request-quote="$emit('open-start-project')" />
    </section>

    <!-- Comprehensive Internal Linking Network -->
    <InternalLinkingHub />

  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import ProjectEstimator from '../components/ProjectEstimator.vue'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'

const route = useRoute()

const scrollToHash = (hash) => {
  if (!hash) return
  nextTick(() => {
    setTimeout(() => {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 150)
  })
}

watch(() => route.hash, (newHash) => {
  if (newHash) scrollToHash(newHash)
})

defineEmits(['open-start-project'])

const fullServices = ref([
  {
    id: 'arch',
    title: 'Architectural Floor Planning & Municipal Approvals',
    icon: 'fa-solid fa-compass-drafting',
    desc: 'Complete architectural layout design for <a href="/keywords/5-marla-house-design" class="underline text-[#8C6A38] dark:text-[#DFC8A5] font-semibold hover:text-slate-900 dark:hover:text-white transition-colors">5 Marla</a>, <a href="/keywords/10-marla-house-design" class="underline text-[#8C6A38] dark:text-[#DFC8A5] font-semibold hover:text-slate-900 dark:hover:text-white transition-colors">10 Marla</a>, <a href="/keywords/1-kanal-house-plan" class="underline text-[#8C6A38] dark:text-[#DFC8A5] font-semibold hover:text-slate-900 dark:hover:text-white transition-colors">1 Kanal</a>, and <a href="/keywords/2-kanal-house-design" class="underline text-[#8C6A38] dark:text-[#DFC8A5] font-semibold hover:text-slate-900 dark:hover:text-white transition-colors">2 Kanal</a> villas, including municipal submission drawings compliant with <a href="/area-guides?society=dha-lahore" class="underline text-[#8C6A38] dark:text-[#DFC8A5] hover:text-slate-900 dark:hover:text-white transition-colors">DHA Lahore</a>, <a href="/blog/lda-map-approval-process-guide" class="underline text-[#8C6A38] dark:text-[#DFC8A5] hover:text-slate-900 dark:hover:text-white transition-colors">LDA</a>, and <a href="/area-guides?society=bahria-town-lahore" class="underline text-[#8C6A38] dark:text-[#DFC8A5] hover:text-slate-900 dark:hover:text-white transition-colors">Bahria Town</a> bylaws.',
    timeframe: '2-3 Weeks',
    deliverables: ['2D Floor Plans & Sections', 'Front Elevation Design', 'Structural Calculations', 'DHA Submission Files']
  },
  {
    id: 'interior',
    title: 'Luxury Residential Interior Design & Styling',
    icon: 'fa-solid fa-couch',
    desc: 'Custom interior design concepts for living rooms, master bedrooms, kitchens, and dining spaces with curated lighting schemes, Italian marble selections, and bespoke joinery. Explore our <a href="/keywords/interior-designers-in-lahore" class="underline text-[#8C6A38] dark:text-[#DFC8A5] font-semibold hover:text-slate-900 dark:hover:text-white transition-colors">interior designer services</a> and <a href="/portfolio" class="underline text-[#8C6A38] dark:text-[#DFC8A5] hover:text-slate-900 dark:hover:text-white transition-colors">portfolio</a>.',
    timeframe: '3-4 Weeks',
    deliverables: ['3D Interior Renderings', 'Lighting & Ceiling Layout', 'Custom Wall Paneling', 'Furniture Specification']
  },
  {
    id: 'commercial',
    title: 'Commercial & Office Interior Design',
    icon: 'fa-solid fa-building',
    desc: 'Corporate office architecture, retail shop fitouts, executive showrooms, and restaurant/cafe interiors engineered for brand identity, ergonomic workflow, and customer engagement. See our <a href="/keywords/commercial-plaza-design" class="underline text-[#8C6A38] dark:text-[#DFC8A5] font-semibold hover:text-slate-900 dark:hover:text-white transition-colors">commercial plaza plans</a> in <a href="/properties?society=Gulberg+Lahore" class="underline text-[#8C6A38] dark:text-[#DFC8A5] hover:text-slate-900 dark:hover:text-white transition-colors">Gulberg Lahore</a>.',
    timeframe: '3-5 Weeks',
    deliverables: ['Corporate Workspace Layouts', 'Acoustic Wall Treatment', 'Retail Glass Facade & Display', 'Brand Themed Fitout']
  },
  {
    id: '3d-render',
    title: 'Photorealistic 4K 3D Architectural Visualization & VR',
    icon: 'fa-solid fa-cube',
    desc: 'Ultra HD 4K 3D visualizations and interactive VR video walkthroughs using Lumion and 3ds Max to preview daytime/nighttime lighting, material textures, and spatial flow before construction. Inspect our <a href="/keywords/4k-photorealistic-renders" class="underline text-[#8C6A38] dark:text-[#DFC8A5] font-semibold hover:text-slate-900 dark:hover:text-white transition-colors">4K render visualizations</a>.',
    timeframe: '1-2 Weeks',
    deliverables: ['4K HD Rendered Views', '360° Panorama Views', 'Animation Walkthrough Video', 'Material Sample Palette']
  },
  {
    id: 'renovation',
    title: 'Complete House Renovation & Remodeling',
    icon: 'fa-solid fa-hammer',
    desc: 'Turnkey residential and commercial renovation in Lahore. Transform existing homes with <a href="/keywords/modern-front-elevation" class="underline text-[#8C6A38] dark:text-[#DFC8A5] font-semibold hover:text-slate-900 dark:hover:text-white transition-colors">modern front elevations</a>, luxury kitchen/bathroom overhauls, structural retrofitting, and energy upgrades. Estimate your budget on our <a href="/tools?tab=cost-calc" class="underline text-[#8C6A38] dark:text-[#DFC8A5] hover:text-slate-900 dark:hover:text-white transition-colors">cost calculator</a>.',
    timeframe: '4-8 Weeks',
    deliverables: ['Demolition & Civil Retrofit', 'Kitchen & Bath Remodeling', 'Front Elevation Redesign', 'Turnkey Handover']
  },
  {
    id: 'furniture',
    title: 'Custom Furniture & Woodwork Crafting',
    icon: 'fa-solid fa-chair',
    desc: 'Handcrafted luxury solid wood sofas, dining tables, media console units, and fitted walk-in wardrobes manufactured specifically for your room layout. Inspected by our <a href="/agents" class="underline text-[#8C6A38] dark:text-[#DFC8A5] hover:text-slate-900 dark:hover:text-white transition-colors">registered architects</a> and detailed in our <a href="/case-studies" class="underline text-[#8C6A38] dark:text-[#DFC8A5] hover:text-slate-900 dark:hover:text-white transition-colors">case studies</a>.',
    timeframe: '3-5 Weeks',
    deliverables: ['Bespoke Woodworking', 'Custom Upholstery', 'Built-in Closet Systems', 'On-Site Fitting']
  }
])

onMounted(() => {
  const schemaId = 'services-page-schema'
  let script = document.getElementById(schemaId)
  if (!script) {
    script = document.createElement('script')
    script.setAttribute('id', schemaId)
    script.setAttribute('type', 'application/ld+json')
    document.head.appendChild(script)
  }

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Architectural & Interior Design Services Lahore",
    "provider": {
      "@type": "ArchitecturalService",
      "name": "H&Q Design Services",
      "telephone": "+923416887454",
      "url": "https://www.hqdesignservices.com/"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "H&Q Design Services Portfolio",
      "itemListElement": fullServices.value.map(s => ({
        "@type": "Service",
        "name": s.title,
        "description": s.desc
      }))
    }
  }

  script.textContent = JSON.stringify(servicesSchema, null, 2)

  if (route.hash) {
    scrollToHash(route.hash)
  }
})
</script>
