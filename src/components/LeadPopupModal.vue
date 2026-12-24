<template>
  <div>
    <!-- Modern 2-Step Guided Consultation Modal -->
    <Teleport to="body">
      <Transition name="lead-modal-fade">
        <div
          v-if="isOpen"
          class="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 overflow-y-auto bg-black/70 backdrop-blur-md"
          @click.self="handleClose"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div
            class="relative w-full max-w-[440px] max-h-[94vh] flex flex-col bg-[#FFFDF9] dark:bg-[#191815] text-slate-900 dark:text-slate-100 rounded-[28px] border border-[#E7DEC8] dark:border-white/10 shadow-[0_28px_80px_rgba(0,0,0,0.38)] overflow-hidden my-auto animate-modal-scale"
          >
            <!-- Top Animated Step Progress Bar -->
            <div class="h-1.5 w-full bg-[#EFE8D8] dark:bg-white/10 shrink-0">
              <div
                class="h-full bg-gradient-to-r from-[#20201D] via-[#9A7B3E] to-[#E5CD8E] transition-all duration-300 ease-out"
                :style="{ width: submitted ? '100%' : step === 1 ? '50%' : '92%' }"
              ></div>
            </div>

            <!-- Light Minimal Top Bar -->
            <div class="shrink-0 px-5 pt-4 pb-2 flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                <img
                  :src="logoImg"
                  alt="H&Q Design Services"
                  class="h-8 w-8 object-contain rounded-lg bg-[#20201D] p-1 shrink-0"
                />
                <div class="flex items-center gap-2">
                  <span
                    v-if="!submitted"
                    class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F9E6B3]/45 dark:bg-[#F9E6B3]/15 text-[#5E491F] dark:text-[#F9E6B3] border border-[#E5CD8E]/80 dark:border-[#F9E6B3]/25"
                  >
                    <span class="w-1.5 h-1.5 rounded-full bg-[#9A7B3E] dark:bg-[#F9E6B3] animate-pulse"></span>
                    Step {{ step }} of 2
                  </span>
                  <span
                    v-else
                    class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F9E6B3]/45 dark:bg-[#F9E6B3]/15 text-[#5E491F] dark:text-[#F9E6B3]"
                  >
                    <i class="fa-solid fa-check text-[10px]"></i>
                    Confirmed
                  </span>
                </div>
              </div>

              <button
                type="button"
                @click="handleClose"
                class="w-8 h-8 rounded-full bg-[#F3EDE0] dark:bg-white/10 hover:bg-[#E5DCC7] dark:hover:bg-white/20 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors cursor-pointer text-xs font-bold"
                aria-label="Close form"
              >
                ✕
              </button>
            </div>

            <!-- Modal Body -->
            <div class="px-5 pb-5 pt-2 overflow-y-auto flex-1">
              <!-- STEP 3: SUCCESS STATE -->
              <div v-if="submitted" class="text-center py-4 space-y-4">
                <div class="w-16 h-16 rounded-2xl bg-[#F9E6B3]/45 dark:bg-[#F9E6B3]/15 text-[#20201D] dark:text-[#F9E6B3] flex items-center justify-center mx-auto border border-[#E5CD8E]/60">
                  <i class="fa-solid fa-circle-check text-3xl"></i>
                </div>

                <div class="space-y-1">
                  <h3 id="modal-title" class="text-xl font-black text-slate-900 dark:text-white">
                    Query Received!
                  </h3>
                  <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xs mx-auto leading-relaxed">
                    Thank you{{ form.name ? `, ${form.name}` : '' }}. Our architect desk has received your query and will contact you on
                    <strong class="text-slate-900 dark:text-white">{{ formattedSubmittedPhone }}</strong>.
                  </p>
                </div>

                <div class="rounded-2xl bg-[#F7F3EA] dark:bg-white/5 border border-[#E7DEC8] dark:border-white/10 p-3.5 text-left text-xs space-y-2">
                  <div class="flex justify-between gap-2">
                    <span class="text-slate-500 dark:text-slate-400">Service</span>
                    <span class="font-bold text-slate-900 dark:text-white text-right">{{ form.serviceType }}</span>
                  </div>
                  <div class="flex justify-between gap-2">
                    <span class="text-slate-500 dark:text-slate-400">Plot &amp; Location</span>
                    <span class="font-bold text-slate-900 dark:text-white text-right">{{ form.plotSize }} • {{ form.location }}</span>
                  </div>
                  <div class="flex justify-between gap-2">
                    <span class="text-slate-500 dark:text-slate-400">Status</span>
                    <span class="font-bold text-[#8A6B2F] dark:text-[#F9E6B3] text-right">Sent to Studio Desk</span>
                  </div>
                </div>

                <div class="space-y-2 pt-1">
                  <a
                    :href="whatsappUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-full py-3.5 px-4 rounded-2xl bg-[#20201D] hover:bg-[#38291F] dark:bg-[#F9E6B3] dark:hover:bg-[#F2D99B] text-white dark:text-[#20201D] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#20201D]/20 transition-all border border-[#E5CD8E]/30"
                  >
                    <i class="fa-brands fa-whatsapp text-lg text-[#F9E6B3] dark:text-[#20201D]"></i>
                    <span>Chat on WhatsApp Now</span>
                  </a>

                  <div class="flex items-center justify-center gap-4 pt-1">
                    <button
                      type="button"
                      @click="resetForm"
                      class="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      New Query
                    </button>
                    <span class="text-slate-300 dark:text-slate-600">•</span>
                    <button
                      type="button"
                      @click="handleClose"
                      class="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>

              <!-- STEP 1: VISUAL 2-TAP PROJECT SELECTION -->
              <div v-else-if="step === 1" class="space-y-4">
                <div>
                  <h3 id="modal-title" class="text-xl font-black tracking-tight text-slate-900 dark:text-white leading-snug">
                    What are you planning to build?
                  </h3>
                  <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Tap your service &amp; plot size to get a free 2026 floor plan &amp; cost estimate.
                  </p>
                </div>

                <!-- 2x2 Visual Service Cards -->
                <div class="grid grid-cols-2 gap-2.5">
                  <button
                    v-for="srv in services"
                    :key="srv.label"
                    type="button"
                    @click="form.serviceType = srv.label"
                    :class="[
                      'relative p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col gap-1.5',
                      form.serviceType === srv.label
                        ? 'bg-[#FBF6E8] dark:bg-[#2A261B] border-[#20201D] dark:border-[#F9E6B3] shadow-sm'
                        : 'bg-white dark:bg-white/5 border-[#ECE5D5] dark:border-white/10 hover:border-[#D4C5A3]'
                    ]"
                  >
                    <span
                      v-if="form.serviceType === srv.label"
                      class="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-[#20201D] dark:bg-[#F9E6B3] text-[#F9E6B3] dark:text-[#20201D] flex items-center justify-center text-[9px]"
                    >
                      <i class="fa-solid fa-check"></i>
                    </span>
                    <div
                      :class="[
                        'w-8 h-8 rounded-xl flex items-center justify-center text-sm',
                        form.serviceType === srv.label
                          ? 'bg-[#20201D] dark:bg-[#F9E6B3] text-[#F9E6B3] dark:text-[#20201D]'
                          : 'bg-[#F3EDE0] dark:bg-white/10 text-slate-700 dark:text-[#F9E6B3]'
                      ]"
                    >
                      <i :class="srv.icon"></i>
                    </div>
                    <div>
                      <div class="text-xs font-extrabold text-slate-900 dark:text-white leading-tight">
                        {{ srv.label }}
                      </div>
                      <div class="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {{ srv.sub }}
                      </div>
                    </div>
                  </button>
                </div>

                <!-- Clean Plot Size Pills -->
                <div>
                  <label class="block text-xs font-extrabold text-slate-800 dark:text-slate-200 mb-2">
                    Select Plot Size
                  </label>
                  <div class="flex flex-wrap gap-1.5">
                    <button
                      v-for="size in plotSizes"
                      :key="size"
                      type="button"
                      @click="form.plotSize = size"
                      :class="[
                        'px-3 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer',
                        form.plotSize === size
                          ? 'bg-[#191815] dark:bg-[#F9E6B3] text-white dark:text-[#191815] border-[#191815] dark:border-[#F9E6B3] shadow-sm'
                          : 'bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 border-[#E2D9C4] dark:border-white/10 hover:border-slate-400'
                      ]"
                    >
                      {{ size }}
                    </button>
                  </div>
                </div>

                <!-- Continue Button -->
                <div class="pt-1 space-y-2.5">
                  <button
                    type="button"
                    @click="goToStep2"
                    class="w-full py-3.5 px-5 rounded-2xl bg-[#191815] hover:bg-[#2F2D27] dark:bg-[#F9E6B3] dark:hover:bg-[#F2D99B] text-white dark:text-[#191815] font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer active:scale-[0.99]"
                  >
                    <span>Next: Get Free Quote</span>
                    <i class="fa-solid fa-arrow-right text-xs"></i>
                  </button>

                  <div class="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 px-1">
                    <a href="tel:+923416887454" class="hover:text-slate-900 dark:hover:text-white font-semibold flex items-center gap-1">
                      <i class="fa-solid fa-phone text-[#9A7B3E] dark:text-[#F9E6B3]"></i> +92 341 688 7454
                    </a>
                    <button
                      type="button"
                      @click="handleClose"
                      class="hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      Maybe later
                    </button>
                  </div>
                </div>
              </div>

              <!-- STEP 2: SIMPLE CONTACT DETAILS & INSTANT SUBMIT -->
              <form v-else @submit.prevent="submitQuery('whatsapp')" class="space-y-3.5" novalidate>
                <div>
                  <h3 id="modal-title" class="text-xl font-black tracking-tight text-slate-900 dark:text-white leading-snug">
                    Where should we send your quote?
                  </h3>
                  <!-- Selected Summary Pill -->
                  <div class="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4EFE3] dark:bg-white/10 text-xs font-bold text-slate-800 dark:text-slate-200 border border-[#E7DEC8] dark:border-white/10">
                    <span>{{ form.plotSize }} • {{ form.serviceType }}</span>
                    <button
                      type="button"
                      @click="step = 1"
                      class="text-[#8A6B2F] dark:text-[#F9E6B3] underline underline-offset-2 text-[11px] cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <!-- Primary Required Field: Phone / WhatsApp -->
                <div>
                  <label for="lead-phone" class="flex items-center justify-between text-xs font-extrabold text-slate-800 dark:text-slate-200 mb-1.5">
                    <span>Your WhatsApp / Phone Number <span class="text-rose-500">*</span></span>
                    <span class="text-[11px] font-semibold text-[#8A6B2F] dark:text-[#F9E6B3]">Free Reply</span>
                  </label>
                  <div class="relative">
                    <i class="fa-brands fa-whatsapp absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-[#8A6B2F] dark:text-[#F9E6B3]"></i>
                    <input
                      ref="phoneInputRef"
                      id="lead-phone"
                      v-model="form.phone"
                      type="tel"
                      inputmode="tel"
                      autocomplete="tel"
                      required
                      @input="errorMsg = ''"
                      placeholder="e.g. 0300 1234567 or +92..."
                      :class="[
                        'w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white dark:bg-[#24221E] border-2 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm sm:text-base font-bold focus:outline-none transition-all',
                        errorMsg
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-[#E2D9C4] dark:border-white/15 focus:border-[#20201D] dark:focus:border-[#F9E6B3]'
                      ]"
                    />
                  </div>
                  <p v-if="errorMsg" class="text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1.5 mt-1.5">
                    <i class="fa-solid fa-circle-exclamation"></i>
                    <span>{{ errorMsg }}</span>
                  </p>
                </div>

                <!-- Optional Row: Name & Location -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label for="lead-name" class="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Your Name (optional)
                    </label>
                    <input
                      id="lead-name"
                      v-model="form.name"
                      type="text"
                      autocomplete="name"
                      placeholder="e.g. Usman"
                      class="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#24221E] border border-[#E2D9C4] dark:border-white/15 text-slate-900 dark:text-white placeholder:text-slate-400 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#20201D] dark:focus:border-[#F9E6B3]"
                    />
                  </div>

                  <div>
                    <label for="lead-location" class="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      City / Society
                    </label>
                    <select
                      id="lead-location"
                      v-model="form.location"
                      class="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#24221E] border border-[#E2D9C4] dark:border-white/15 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#20201D] dark:focus:border-[#F9E6B3] cursor-pointer"
                    >
                      <option value="DHA Lahore">DHA Lahore</option>
                      <option value="Bahria Town Lahore">Bahria Town Lahore</option>
                      <option value="Gulberg / Model Town Lahore">Gulberg / Model Town</option>
                      <option value="Park View / Lake City Lahore">Park View / Lake City</option>
                      <option value="Islamabad / Rawalpindi">Islamabad / Rawalpindi</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Overseas Pakistani">Overseas (UAE/UK/USA/KSA)</option>
                      <option value="Other City">Other City</option>
                    </select>
                  </div>
                </div>

                <!-- Optional 1-line Note -->
                <div>
                  <input
                    id="lead-notes"
                    v-model="form.message"
                    type="text"
                    placeholder="Optional note: e.g. Spanish elevation, basement..."
                    class="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#24221E] border border-[#E2D9C4] dark:border-white/15 text-slate-900 dark:text-white placeholder:text-slate-400 text-xs focus:outline-none focus:border-[#20201D] dark:focus:border-[#F9E6B3]"
                  />
                </div>

                <!-- Submit Actions -->
                <div class="space-y-2 pt-1">
                  <button
                    type="submit"
                    :disabled="loading"
                    class="w-full py-3.5 px-4 rounded-2xl bg-[#20201D] hover:bg-[#38291F] dark:bg-[#F9E6B3] dark:hover:bg-[#F2D99B] active:scale-[0.99] text-white dark:text-[#20201D] font-extrabold text-sm transition-all shadow-lg shadow-[#20201D]/20 border border-[#E5CD8E]/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    <span v-if="loading && submitMode === 'whatsapp'" class="inline-block animate-spin">⟳</span>
                    <i v-else class="fa-brands fa-whatsapp text-lg text-[#F9E6B3] dark:text-[#20201D]"></i>
                    <span>{{ loading && submitMode === 'whatsapp' ? 'Sending Query...' : 'Send & Get Quote on WhatsApp' }}</span>
                  </button>

                  <button
                    type="button"
                    :disabled="loading"
                    @click="submitQuery('callback')"
                    class="w-full py-2.5 px-4 rounded-xl bg-[#F4EFE3] hover:bg-[#EAE1CE] dark:bg-white/5 dark:hover:bg-white/10 text-[#20201D] dark:text-slate-200 font-bold text-xs border border-[#E2D8C5] dark:border-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    <span v-if="loading && submitMode === 'callback'" class="inline-block animate-spin">⟳</span>
                    <i v-else class="fa-solid fa-phone-volume text-[11px] text-[#8A6B2F] dark:text-[#F9E6B3]"></i>
                    <span>{{ loading && submitMode === 'callback' ? 'Submitting...' : 'Submit Query Only (Call Me Back)' }}</span>
                  </button>
                </div>

                <div class="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 px-1">
                  <button
                    type="button"
                    @click="step = 1"
                    class="hover:text-slate-900 dark:hover:text-white font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <i class="fa-solid fa-arrow-left text-[10px]"></i> Back
                  </button>
                  <span class="flex items-center gap-1">
                    <i class="fa-solid fa-lock text-[#8A6B2F] dark:text-[#F9E6B3] text-[10px]"></i> 100% Private
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Floating Reopen Pill Button (Desktop only) -->
    <div
      v-if="!isOpen"
      class="hidden md:block fixed bottom-24 right-6 z-40 animate-fade-in"
    >
      <button
        type="button"
        @click="openModal"
        class="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#191815]/95 text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-[#F9E6B3]/40 cursor-pointer backdrop-blur-md"
        title="Get Free Architectural Consultation &amp; Quote"
      >
        <span class="relative flex h-2.5 w-2.5">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F9E6B3] opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F9E6B3]"></span>
        </span>
        <i class="fa-solid fa-pen-to-square text-xs text-[#F9E6B3] group-hover:rotate-12 transition-transform"></i>
        <span class="text-xs font-bold tracking-wide text-slate-100">Free Design Quote</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import logoImg from '../assets/logo.png'
import {
  buildWhatsAppQueryMessage,
  formatPhoneNumber,
  sendInquiryToGmail,
  STUDIO_WHATSAPP_NUMBER
} from '../utils/inquiry.js'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'open'])

const plotSizes = ['5 Marla', '10 Marla', '1 Kanal', '2 Kanal+', 'Commercial']

const services = [
  { label: 'Map & 3D Elevation', sub: 'Floor plans & 4K 3D', icon: 'fa-solid fa-compass-drafting' },
  { label: 'Turnkey Construction', sub: 'Grey to A+ finish', icon: 'fa-solid fa-helmet-safety' },
  { label: 'Interior Design', sub: 'Kitchen, living & rooms', icon: 'fa-solid fa-couch' },
  { label: 'House Renovation', sub: 'Modernize your home', icon: 'fa-solid fa-hammer' }
]

const form = reactive({
  name: '',
  phone: '',
  plotSize: '10 Marla',
  serviceType: 'Map & 3D Elevation',
  location: 'DHA Lahore',
  email: '',
  message: ''
})

const step = ref(1)
const phoneInputRef = ref(null)
const loading = ref(false)
const submitMode = ref('whatsapp')
const submitted = ref(false)
const errorMsg = ref('')
const whatsappUrl = ref('')

const formattedSubmittedPhone = computed(() => formatPhoneNumber(form.phone))

watch(() => props.isOpen, (opened) => {
  if (opened) {
    errorMsg.value = ''
  }
})

const goToStep2 = async () => {
  step.value = 2
  await nextTick()
  phoneInputRef.value?.focus()
}

const resetForm = () => {
  submitted.value = false
  step.value = 1
  errorMsg.value = ''
  form.message = ''
}

const handleClose = () => {
  emit('close')
}

const openModal = () => {
  if (submitted.value) {
    resetForm()
  }
  emit('open')
}

const handleKeyDown = (e) => {
  if (e.key === 'Escape' && props.isOpen) {
    handleClose()
  }
}

let autoTimer = null
let scrollListener = null

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeyDown)

    try {
      // Disable intrusive auto-popup on mobile viewports (< 768px) to preserve mobile UX & SEO
      const isDesktop = window.innerWidth >= 768
      const alreadyTriggered = sessionStorage.getItem('hq_lead_auto_triggered')
      if (isDesktop && !alreadyTriggered && !props.isOpen) {
        autoTimer = setTimeout(() => {
          if (!props.isOpen && !sessionStorage.getItem('hq_lead_auto_triggered')) {
            sessionStorage.setItem('hq_lead_auto_triggered', 'true')
            emit('open')
          }
        }, 18000)

        scrollListener = () => {
          const scrollPct = (window.scrollY + window.innerHeight) / (document.documentElement.scrollHeight || 1)
          if (scrollPct >= 0.45 && !sessionStorage.getItem('hq_lead_auto_triggered')) {
            sessionStorage.setItem('hq_lead_auto_triggered', 'true')
            emit('open')
            if (scrollListener) window.removeEventListener('scroll', scrollListener)
          }
        }
        window.addEventListener('scroll', scrollListener, { passive: true })
      }
    } catch (e) {
      console.warn('Session storage error:', e)
    }
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeyDown)
    if (autoTimer) clearTimeout(autoTimer)
    if (scrollListener) window.removeEventListener('scroll', scrollListener)
  }
})

const submitQuery = async (mode = 'whatsapp') => {
  const cleanedPhone = String(form.phone || '').trim()
  const digits = cleanedPhone.replace(/[^0-9]/g, '')

  if (digits.length < 7) {
    errorMsg.value = 'Please enter a valid WhatsApp or phone number (at least 7 digits).'
    phoneInputRef.value?.focus()
    return
  }

  errorMsg.value = ''
  submitMode.value = mode
  loading.value = true

  const inquiryPayload = {
    source: mode === 'whatsapp'
      ? 'Website 2-Step Consultation (WhatsApp)'
      : 'Website 2-Step Consultation (Callback Request)',
    name: form.name,
    phone: cleanedPhone,
    email: form.email,
    service: form.serviceType,
    plotSize: form.plotSize,
    location: form.location,
    notes: form.message
  }

  const waText = buildWhatsAppQueryMessage(inquiryPayload)
  whatsappUrl.value = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`

  const dispatchPromise = sendInquiryToGmail(inquiryPayload)

  if (mode === 'whatsapp' && typeof window !== 'undefined') {
    try {
      window.open(whatsappUrl.value, '_blank', 'noopener,noreferrer')
    } catch (e) {
      console.warn('Popup blocked, fallback button available:', e)
    }
  }

  await dispatchPromise
  loading.value = false
  submitted.value = true
}
</script>

<style scoped>
.lead-modal-fade-enter-active,
.lead-modal-fade-leave-active {
  transition: opacity 0.22s ease;
}

.lead-modal-fade-enter-from,
.lead-modal-fade-leave-to {
  opacity: 0;
}

@keyframes modalScale {
  0% {
    transform: scale(0.95) translateY(10px);
    opacity: 0;
  }
  100% {
    transform: scale(1) translateY(0);
    opacity: 1;
  }
}

.animate-modal-scale {
  animation: modalScale 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-out forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
