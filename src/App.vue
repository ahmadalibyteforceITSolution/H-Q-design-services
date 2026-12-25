<template>
  <div class="min-h-screen flex flex-col bg-[#F6F2EA] dark:bg-[#20201D] text-[#20201D] dark:text-[#F6F2EA] transition-colors duration-300 font-sans selection:bg-[#F9E6B3] selection:text-[#20201D]">
    <!-- Main Top Navigation (Tecture Style) -->
    <Navbar 
      v-if="!route.meta?.hideHeaderFooter"
      @open-start-project="showLeadModal = true" 
      @open-add-property="showAddPropertyModal = true" 
    />

    <!-- Page Content Container with Smooth Router View Transitions -->
    <main
      class="flex-1 w-full"
      :class="route.meta?.hideHeaderFooter
        ? 'p-4 sm:p-6 bg-[#0B0E14] min-h-screen flex items-center justify-center'
        : 'pt-[57px] lg:pt-20 pb-16 md:pb-0'"
    >
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component 
            :is="Component" 
            @open-start-project="showLeadModal = true" 
            @open-add-property="showAddPropertyModal = true" 
          />
        </transition>
      </router-view>
    </main>

    <!-- Main Footer (Tecture Style) -->
    <Footer 
      v-if="!route.meta?.hideHeaderFooter"
      @open-start-project="showLeadModal = true" 
      @open-add-property="showAddPropertyModal = true" 
    />

    <!-- Interactive AI Advisor Chatbot Widget -->
    <ChatBot v-if="!route.meta?.hideHeaderFooter" />

    <!-- Multi-step Lead Consultation Modal -->
    <StartProjectModal v-if="!route.meta?.hideHeaderFooter && showModal" :isOpen="showModal" @close="showModal = false" />

    <!-- Add Property / Post Project Modal -->
    <AddPropertyModal v-if="!route.meta?.hideHeaderFooter && showAddPropertyModal" :isOpen="showAddPropertyModal" @close="showAddPropertyModal = false" />

    <!-- Floating Quick Contact & Social Sidebar (All Pages) -->
    <FloatingSideBar v-if="!route.meta?.hideHeaderFooter" @open-start-project="showLeadModal = true" />

    <!-- Global Lead Generation Pop-up Modal (Number, Email, Message -> KSA WhatsApp + Email) -->
    <LeadPopupModal 
      v-if="!route.meta?.hideHeaderFooter"
      :isOpen="showLeadModal" 
      @close="showLeadModal = false" 
      @open="showLeadModal = true" 
    />

    <!-- Mobile High-Converting Sticky Bottom Lead Bar -->
    <div 
      v-if="!route.meta?.hideHeaderFooter"
      class="md:hidden fixed bottom-0 left-0 right-0 z-50 grid grid-cols-4 bg-white dark:bg-[#20201D] border-t border-[#E2D8C5] dark:border-white/10 shadow-[0_-4px_20px_rgba(32,32,29,0.08)]"
    >
      <a 
        href="tel:03416887454"
        class="col-span-1 flex flex-col items-center justify-center gap-1 py-2.5 bg-white dark:bg-[#20201D] text-[#20201D] dark:text-[#F6F2EA] active:bg-[#EFE7D9] dark:active:bg-white/5 transition-colors"
      >
        <i class="fa-solid fa-phone text-lg"></i>
        <span class="text-xs font-bold leading-tight">Call</span>
      </a>

      <button 
        type="button"
        @click="openDirectWhatsApp"
        class="col-span-2 flex flex-col items-center justify-center gap-1 py-2.5 bg-[#F9E6B3] hover:bg-[#F2D99B] active:bg-[#B5ADA0] text-[#20201D] transition-colors cursor-pointer"
      >
        <i class="fa-brands fa-whatsapp text-xl"></i>
        <span class="text-xs font-bold leading-tight tracking-wide">WhatsApp us</span>
      </button>

      <button 
        type="button"
        @click="showLeadModal = true"
        class="col-span-1 flex flex-col items-center justify-center gap-1 py-2.5 bg-white dark:bg-[#20201D] text-[#20201D] dark:text-[#F6F2EA] active:bg-[#EFE7D9] dark:active:bg-white/5 transition-colors cursor-pointer"
      >
        <i class="fa-regular fa-calendar-check text-lg"></i>
        <span class="text-xs font-bold leading-tight">Book</span>
      </button>
    </div>

    <!-- Floating Direct WhatsApp Button (Desktop) -->
    <button 
      v-if="!route.meta?.hideHeaderFooter"
      type="button"
      @click="openDirectWhatsApp"
      aria-label="Direct WhatsApp Chat with Chief Architect"
      class="hidden md:flex fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full bg-[#F9E6B3] text-[#20201D] shadow-2xl flex items-center justify-center hover:bg-[#F2D99B] hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer border border-[#20201D]/15"
    >
      <i class="fa-brands fa-whatsapp text-2xl group-hover:rotate-12 transition-transform"></i>
      <span class="absolute left-full ml-3 px-3 py-1.5 rounded-xl bg-[#20201D] text-[#F6F2EA] text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-2xl pointer-events-none border border-white/10">
        WhatsApp: 0341-6887454
      </span>
    </button>

    <!-- Global Mouse Bubble Circle Cursor (Desktop fine pointer only) -->
    <CustomCursor v-if="isDesktopPointer" />
  </div>
</template>

<script setup>
import { ref, defineAsyncComponent, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'

const CustomCursor = defineAsyncComponent(() => import('./components/CustomCursor.vue'))
const Footer = defineAsyncComponent(() => import('./components/Footer.vue'))
const ChatBot = defineAsyncComponent(() => import('./components/ChatBot.vue'))
const StartProjectModal = defineAsyncComponent(() => import('./components/StartProjectModal.vue'))
const AddPropertyModal = defineAsyncComponent(() => import('./components/AddPropertyModal.vue'))
const FloatingSideBar = defineAsyncComponent(() => import('./components/FloatingSideBar.vue'))
const LeadPopupModal = defineAsyncComponent(() => import('./components/LeadPopupModal.vue'))

const showModal = ref(false)
const showAddPropertyModal = ref(false)
const showLeadModal = ref(false)
const isDesktopPointer = ref(false)

const openDirectWhatsApp = () => {
  window.open(
    'https://api.whatsapp.com/send/?phone=923416887454&text=Hello%20H%26Q%20Design%20Services,%20I%20want%20to%20inquire%20about%20architectural%20and%20interior%20design%20services.&type=phone_number&app_absent=0',
    '_blank',
    'noopener,noreferrer'
  )
}

const route = useRoute()

let cleanupGsap = null
let cleanupLenis = null
let initTimer = null
let mountTimer = null
let animModulePromise = null
let isUnmounted = false

const loadAnimModule = () => {
  if (!animModulePromise) {
    animModulePromise = import('./composables/useGsapAnimations.js')
  }
  return animModulePromise
}

const setupAnimations = () => {
  if (initTimer) clearTimeout(initTimer)
  if (cleanupGsap) {
    cleanupGsap()
    cleanupGsap = null
  }
  nextTick(() => {
    initTimer = setTimeout(() => {
      loadAnimModule()
        .then(({ initSiteGsapAnimations }) => {
          if (!isUnmounted) {
            cleanupGsap = initSiteGsapAnimations()
          }
        })
        .catch(() => {})
    }, 150)
  })
}

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    isDesktopPointer.value = window.matchMedia('(pointer: fine)').matches
  }
  const initDeferred = () => {
    if (isUnmounted) return
    loadAnimModule()
      .then(({ initSmoothScroll }) => {
        if (!isUnmounted) {
          cleanupLenis = initSmoothScroll()
        }
      })
      .catch(() => {})
    setupAnimations()
  }
  if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
    window.requestIdleCallback(initDeferred, { timeout: 1500 })
  } else {
    mountTimer = setTimeout(initDeferred, 150)
  }
})

watch(() => route.fullPath, () => {
  loadAnimModule()
    .then(({ scrollToTopSmooth }) => scrollToTopSmooth())
    .catch(() => {})
  setupAnimations()
})

onUnmounted(() => {
  isUnmounted = true
  if (mountTimer) clearTimeout(mountTimer)
  if (initTimer) clearTimeout(initTimer)
  if (cleanupGsap) {
    cleanupGsap()
    cleanupGsap = null
  }
  if (cleanupLenis) {
    cleanupLenis()
    cleanupLenis = null
  }
})
</script>

<style>
/* Page Transition Animation */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
