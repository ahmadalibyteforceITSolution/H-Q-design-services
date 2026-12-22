<template>
  <div>
    <!-- Streamlined High-Converting Lead Consultation Modal -->
    <Teleport to="body">
      <Transition name="lead-modal-fade">
        <div
          v-if="isOpen"
          class="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 overflow-y-auto bg-black/75 backdrop-blur-sm"
          @click.self="handleClose"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div
            class="relative w-full max-w-[460px] max-h-[94vh] flex flex-col bg-white dark:bg-[#1C1B18] text-slate-900 dark:text-slate-100 rounded-3xl border border-[#E6DEC8] dark:border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.45)] overflow-hidden my-auto animate-modal-scale"
          >
            <!-- Compact Sleek Header -->
            <div class="shrink-0 relative bg-[#1B1A17] px-5 py-4 text-white flex items-center justify-between border-b border-[#F9E6B3]/20">
              <div class="absolute -top-10 -right-10 w-36 h-36 bg-[#F9E6B3]/15 rounded-full blur-2xl pointer-events-none"></div>

              <div class="flex items-center gap-3 relative z-10 min-w-0">
                <img
                  :src="logoImg"
                  alt="H&Q Design Services"
                  class="h-10 w-10 object-contain rounded-xl bg-white/10 p-1.5 border border-white/10 shrink-0"
                />
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5">
                    <span class="relative flex h-2 w-2 shrink-0">
                      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                    </span>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-[#F9E6B3]">
                      PCATP Architects Online • Free Quote
                    </span>
                  </div>
                  <h3 id="modal-title" class="text-base sm:text-[17px] font-extrabold tracking-tight text-white truncate mt-0.5">
                    Get Free Architectural Consultation
                  </h3>
                </div>
              </div>

              <button
                type="button"
                @click="handleClose"
                class="relative z-10 w-8 h-8 rounded-full bg-white/10 hover:bg-[#F9E6B3] text-white/80 hover:text-[#1B1A17] flex items-center justify-center transition-all cursor-pointer text-sm font-bold shrink-0"
                aria-label="Close form"
              >
                ✕
              </button>
            </div>

            <!-- Body -->
            <div class="p-4 sm:p-5 overflow-y-auto flex-1">
              <!-- Success Confirmation State -->
              <div v-if="submitted" class="text-center py-4 space-y-4">
                <div class="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto ring-8 ring-emerald-500/10">
                  <i class="fa-solid fa-check text-2xl"></i>
                </div>

                <div class="space-y-1">
                  <h4 class="text-xl font-black text-slate-900 dark:text-white">
                    Query Received!
                  </h4>
                  <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xs mx-auto leading-relaxed">
                    Our architect desk has received your details and will reply shortly on <strong class="text-slate-900 dark:text-white">{{ formattedSubmittedPhone }}</strong>.
                  </p>
                </div>

                <!-- Submitted Summary Pill Card -->
                <div class="rounded-2xl bg-[#FAF7F0] dark:bg-white/5 border border-[#E6DEC8] dark:border-white/10 p-3 text-left text-xs space-y-1.5">
                  <div class="flex justify-between gap-2">
                    <span class="text-slate-500 dark:text-slate-400">Plot &amp; Service</span>
                    <span class="font-bold text-slate-900 dark:text-white text-right">{{ form.plotSize }} • {{ form.serviceType }}</span>
                  </div>
                  <div class="flex justify-between gap-2">
                    <span class="text-slate-500 dark:text-slate-400">Location</span>
                    <span class="font-bold text-slate-900 dark:text-white text-right">{{ form.location }}</span>
                  </div>
                  <div class="flex justify-between gap-2">
                    <span class="text-slate-500 dark:text-slate-400">Sent To</span>
                    <span class="font-bold text-emerald-700 dark:text-emerald-400 text-right">Studio Email &amp; WhatsApp Desk</span>
                  </div>
                </div>

                <!-- Direct WhatsApp Follow-up -->
                <div class="space-y-2 pt-1">
                  <a
                    :href="whatsappUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-full py-3 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all"
                  >
                    <i class="fa-brands fa-whatsapp text-lg"></i>
                    <span>Continue on WhatsApp (+92 341 688 7454)</span>
                  </a>
                  <div class="flex items-center justify-center gap-4 pt-1">
                    <button
                      type="button"
                      @click="resetForm"
                      class="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      Send Another Query
                    </button>
                    <span class="text-slate-300 dark:text-slate-600">•</span>
                    <button
                      type="button"
                      @click="handleClose"
                      class="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      Back to Website
                    </button>
                  </div>
                </div>
              </div>

              <!-- Quick 10-Second Form -->
              <form v-else @submit.prevent="submitQuery('whatsapp')" class="space-y-3.5 text-left" novalidate>
                <!-- Row 1: Phone (Required) + Name (Optional) -->
                <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <div class="sm:col-span-7">
                    <label for="lead-phone" class="flex items-center justify-between text-[11px] font-extrabold text-slate-800 dark:text-slate-200 mb-1">
                      <span>WhatsApp / Phone <span class="text-rose-500">*</span></span>
                      <span class="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">Fast Reply</span>
                    </label>
                    <div class="relative">
                      <i class="fa-solid fa-phone absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400"></i>
                      <input
                        id="lead-phone"
                        v-model="form.phone"
                        type="tel"
                        inputmode="tel"
                        autocomplete="tel"
                        required
                        @input="errorMsg = ''"
                        placeholder="0300 1234567 or +92..."
                        :class="[
                          'w-full pl-8 pr-3 py-2.5 rounded-xl bg-[#FAF8F4] dark:bg-[#272520] border text-slate-900 dark:text-white placeholder:text-slate-400 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 transition-all',
                          errorMsg
                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                            : 'border-[#DDD4C0] dark:border-white/15 focus:border-[#1B1A17] dark:focus:border-[#F9E6B3] focus:ring-[#F9E6B3]/30'
                        ]"
                      />
                    </div>
                  </div>

                  <div class="sm:col-span-5">
                    <label for="lead-name" class="block text-[11px] font-extrabold text-slate-800 dark:text-slate-200 mb-1">
                      Your Name <span class="font-normal text-slate-400">(optional)</span>
                    </label>
                    <input
                      id="lead-name"
                      v-model="form.name"
                      type="text"
                      autocomplete="name"
                      placeholder="e.g. Ali Khan"
                      class="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F4] dark:bg-[#272520] border border-[#DDD4C0] dark:border-white/15 text-slate-900 dark:text-white placeholder:text-slate-400 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#1B1A17] dark:focus:border-[#F9E6B3] focus:ring-2 focus:ring-[#F9E6B3]/30 transition-all"
                    />
                  </div>
                </div>

                <!-- Inline Validation Error -->
                <p v-if="errorMsg" class="text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1.5 -mt-1.5">
                  <i class="fa-solid fa-circle-exclamation"></i>
                  <span>{{ errorMsg }}</span>
                </p>

                <!-- Row 2: Plot Scale 1-Tap Chips -->
                <div>
                  <label class="block text-[11px] font-extrabold text-slate-800 dark:text-slate-200 mb-1.5">
                    Plot Size
                  </label>
                  <div class="grid grid-cols-4 gap-1.5">
                    <button
                      v-for="size in plotSizes"
                      :key="size"
                      type="button"
                      @click="form.plotSize = size"
                      :class="[
                        'py-2 px-1.5 rounded-xl border text-[11px] font-extrabold transition-all cursor-pointer text-center',
                        form.plotSize === size
                          ? 'bg-[#F9E6B3] text-[#1B1A17] border-[#D8B96E] shadow-sm'
                          : 'bg-[#FAF8F4] dark:bg-white/5 text-slate-700 dark:text-slate-300 border-[#E4DCCB] dark:border-white/10 hover:border-[#C9B996]'
                      ]"
                    >
                      {{ size }}
                    </button>
                  </div>
                </div>

                <!-- Row 3: Service 1-Tap Chips -->
                <div>
                  <label class="block text-[11px] font-extrabold text-slate-800 dark:text-slate-200 mb-1.5">
                    What Do You Need?
                  </label>
                  <div class="grid grid-cols-2 gap-1.5">
                    <button
                      v-for="srv in services"
                      :key="srv.label"
                      type="button"
                      @click="form.serviceType = srv.label"
                      :class="[
                        'py-2 px-2.5 rounded-xl border text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 text-center',
                        form.serviceType === srv.label
                          ? 'bg-[#1B1A17] dark:bg-[#F9E6B3] text-white dark:text-[#1B1A17] border-[#1B1A17] dark:border-[#F9E6B3] shadow-sm'
                          : 'bg-[#FAF8F4] dark:bg-white/5 text-slate-700 dark:text-slate-300 border-[#E4DCCB] dark:border-white/10 hover:border-[#1B1A17]/40'
                      ]"
                    >
                      <i :class="[srv.icon, 'text-[10px] opacity-80']"></i>
                      <span class="truncate">{{ srv.label }}</span>
                    </button>
                  </div>
                </div>

                <!-- Row 4: Location + Optional Note (Compact 2-Column) -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label for="lead-location" class="block text-[11px] font-extrabold text-slate-800 dark:text-slate-200 mb-1">
                      Location / Society
                    </label>
                    <select
                      id="lead-location"
                      v-model="form.location"
                      class="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F4] dark:bg-[#272520] border border-[#DDD4C0] dark:border-white/15 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:border-[#1B1A17] dark:focus:border-[#F9E6B3] cursor-pointer"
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

                  <div>
                    <label for="lead-notes" class="block text-[11px] font-extrabold text-slate-800 dark:text-slate-200 mb-1">
                      Quick Note <span class="font-normal text-slate-400">(optional)</span>
                    </label>
                    <input
                      id="lead-notes"
                      v-model="form.message"
                      type="text"
                      placeholder="e.g. Spanish style, basement..."
                      class="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F4] dark:bg-[#272520] border border-[#DDD4C0] dark:border-white/15 text-slate-900 dark:text-white placeholder:text-slate-400 text-xs focus:outline-none focus:border-[#1B1A17] dark:focus:border-[#F9E6B3]"
                    />
                  </div>
                </div>

                <!-- Primary CTA: WhatsApp + Instant Query Delivery -->
                <div class="space-y-2 pt-1">
                  <button
                    type="submit"
                    :disabled="loading"
                    class="w-full py-3 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm tracking-wide transition-all shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    <span v-if="loading && submitMode === 'whatsapp'" class="inline-block animate-spin">⟳</span>
                    <i v-else class="fa-brands fa-whatsapp text-lg"></i>
                    <span>{{ loading && submitMode === 'whatsapp' ? 'Sending Query...' : 'Get Free Quote on WhatsApp' }}</span>
                  </button>

                  <!-- Secondary CTA: Callback / Email-only Submission (No WhatsApp App Needed) -->
                  <button
                    type="button"
                    :disabled="loading"
                    @click="submitQuery('callback')"
                    class="w-full py-2.5 px-4 rounded-xl bg-[#FAF7F0] hover:bg-[#F1EAD9] dark:bg-white/5 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200 font-bold text-xs border border-[#DDD4C0] dark:border-white/15 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    <span v-if="loading && submitMode === 'callback'" class="inline-block animate-spin">⟳</span>
                    <i v-else class="fa-solid fa-paper-plane text-[11px] text-slate-500 dark:text-[#F9E6B3]"></i>
                    <span>{{ loading && submitMode === 'callback' ? 'Submitting...' : 'Submit Query Only (Request Callback)' }}</span>
                  </button>
                </div>

                <!-- Minimal Trust & Dismiss Row -->
                <div class="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-0.5">
                  <span class="flex items-center gap-1">
                    <i class="fa-solid fa-shield-halved text-emerald-600 dark:text-emerald-400"></i>
                    100% Private • Free BOQ
                  </span>
                  <button
                    type="button"
                    @click="handleClose"
                    class="hover:text-slate-900 dark:hover:text-white underline underline-offset-2 cursor-pointer"
                  >
                    Maybe later
                  </button>
                </div>
              </form>
            </div>

            <!-- Compact Direct Contact Footer -->
            <div class="px-5 py-2.5 bg-[#FAF7F0] dark:bg-[#171613] border-t border-[#E6DEC8] dark:border-white/10 flex items-center justify-between text-[11px] text-slate-700 dark:text-slate-300 font-bold">
              <a href="tel:+923416887454" class="flex items-center gap-1.5 hover:text-emerald-700 dark:hover:text-[#F9E6B3] transition-colors">
                <i class="fa-solid fa-phone text-emerald-600 dark:text-[#F9E6B3]"></i> +92 341 688 7454
              </a>
              <a href="mailto:hqdesignservice@gmail.com" class="flex items-center gap-1.5 hover:text-emerald-700 dark:hover:text-[#F9E6B3] transition-colors truncate">
                <i class="fa-solid fa-envelope text-emerald-600 dark:text-[#F9E6B3]"></i> hqdesignservice@gmail.com
              </a>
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
        class="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#1B1A17]/95 text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-[#F9E6B3]/40 cursor-pointer backdrop-blur-md"
        title="Get Free Architectural Consultation &amp; Quote"
      >
        <span class="relative flex h-2.5 w-2.5">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
        </span>
        <i class="fa-solid fa-pen-to-square text-xs text-[#F9E6B3] group-hover:rotate-12 transition-transform"></i>
        <span class="text-xs font-bold tracking-wide text-slate-100">Free Design Quote</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue'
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

const plotSizes = ['5 Marla', '10 Marla', '1 Kanal', 'Commercial']

const services = [
  { label: 'Map & 3D Elevation', icon: 'fa-solid fa-compass-drafting' },
  { label: 'Turnkey Construction', icon: 'fa-solid fa-helmet-safety' },
  { label: 'Interior Design', icon: 'fa-solid fa-couch' },
  { label: 'House Renovation', icon: 'fa-solid fa-hammer' }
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

const resetForm = () => {
  submitted.value = false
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

    // Auto-trigger lead modal once per session after 18 seconds of browsing
    try {
      const alreadyTriggered = sessionStorage.getItem('hq_lead_auto_triggered')
      if (!alreadyTriggered && !props.isOpen) {
        autoTimer = setTimeout(() => {
          if (!props.isOpen && !sessionStorage.getItem('hq_lead_auto_triggered')) {
            sessionStorage.setItem('hq_lead_auto_triggered', 'true')
            emit('open')
          }
        }, 18000)

        // Or trigger when scrolling 45% of page content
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
    return
  }

  errorMsg.value = ''
  submitMode.value = mode
  loading.value = true

  const inquiryPayload = {
    source: mode === 'whatsapp'
      ? 'Website Quick Consultation (WhatsApp)'
      : 'Website Quick Consultation (Callback Request)',
    name: form.name,
    phone: cleanedPhone,
    email: form.email,
    service: form.serviceType,
    plotSize: form.plotSize,
    location: form.location,
    notes: form.message
  }

  // 1. Build clean WhatsApp message URL
  const waText = buildWhatsAppQueryMessage(inquiryPayload)
  whatsappUrl.value = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`

  // 2. Dispatch structured inquiry to Gmail (FormSubmit) & /api/contact with keepalive
  const dispatchPromise = sendInquiryToGmail(inquiryPayload)

  // 3. If WhatsApp mode, open directly inside the click handler so mobile/Safari won't block popups
  if (mode === 'whatsapp' && typeof window !== 'undefined') {
    try {
      window.open(whatsappUrl.value, '_blank', 'noopener,noreferrer')
    } catch (e) {
      console.warn('Popup blocked, fallback button available:', e)
    }
  }

  // 4. Wait for inquiry delivery confirmation before showing final success screen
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
