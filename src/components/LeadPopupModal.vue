<template>
  <div>
    <!-- Pop-up Lead Generation Modal (Tecture Architectural Studio Aesthetic) -->
    <Teleport to="body">
      <Transition name="lead-modal-fade">
        <div 
          v-if="isOpen" 
          class="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md"
          @click.self="handleClose"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div 
            class="relative w-full max-w-lg max-h-[92vh] flex flex-col bg-white dark:bg-[#20201D] text-slate-900 dark:text-slate-100 rounded-3xl border border-[#E2D8C5] dark:border-white/10 shadow-2xl overflow-hidden transform transition-all my-auto animate-modal-scale"
          >
            <!-- Top Obsidian & Gold Header Banner -->
            <div class="shrink-0 relative bg-gradient-to-r from-[#20201D] via-[#161B26] to-[#20201D] px-5 sm:px-6 py-4 sm:py-5 text-white flex items-center justify-between border-b border-[#F9BB4F]/20 overflow-hidden">
              <div class="absolute -top-10 -right-10 w-40 h-40 bg-[#F9BB4F]/15 rounded-full blur-2xl pointer-events-none"></div>
              
              <div class="flex items-center gap-3 relative z-10">
                <img :src="logoImg" alt="H&Q Design Services" class="h-10 w-auto object-contain rounded-xl bg-white/10 p-1 border border-white/10" />
                <div>
                  <div class="flex items-center gap-2">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F9BB4F]/15 text-[#F9BB4F] border border-[#F9BB4F]/30 uppercase tracking-wider">
                      Studio Consultation Desk
                    </span>
                    <span class="flex h-2 w-2 relative">
                      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F9BB4F] opacity-75"></span>
                      <span class="relative inline-flex rounded-full h-2 w-2 bg-[#F9BB4F]"></span>
                    </span>
                  </div>
                  <h3 id="modal-title" class="text-base sm:text-lg font-black tracking-tight mt-1 text-white">
                    Get Free Architectural Consultation
                  </h3>
                </div>
              </div>
              <button 
                @click="handleClose"
                class="relative z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-[#F9BB4F] text-white/80 hover:text-[#20201D] flex items-center justify-center transition-all cursor-pointer text-sm font-bold border border-white/10"
                aria-label="Close form"
              >
                ✕
              </button>
            </div>

            <!-- Content Area -->
            <div class="p-5 sm:p-7 overflow-y-auto flex-1">
              <!-- Success State -->
              <div v-if="submitted" class="text-center py-6 sm:py-8 space-y-4">
                <div class="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto ring-8 ring-emerald-500/10">
                  <i class="fa-solid fa-check text-3xl"></i>
                </div>
                <h4 class="text-2xl font-black text-slate-900 dark:text-white">Inquiry Submitted Successfully!</h4>
                <p class="text-slate-600 dark:text-slate-300 text-sm max-w-sm mx-auto leading-relaxed">
                  Your project query has been sent to our team at <strong class="text-slate-900 dark:text-white">hqdesignservice@gmail.com</strong> and redirected to our WhatsApp desk (<strong class="text-[#B87D14] dark:text-[#F9BB4F]">0341-6887454</strong>).
                </p>

                <!-- WhatsApp Redirect Button Fallback -->
                <div class="pt-3 space-y-2.5">
                  <a 
                    :href="whatsappUrl" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    class="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all"
                  >
                    <i class="fa-brands fa-whatsapp text-lg"></i>
                    <span>Chat on WhatsApp (0341-6887454)</span>
                  </a>
                  <button 
                    @click="handleClose"
                    class="w-full py-2.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                  >
                    Done &amp; Return to Website
                  </button>
                </div>
              </div>

              <!-- Form State (Phone, Plot Size, Service, Optional Message) -->
              <div v-else class="space-y-4">
                <div class="space-y-1">
                  <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    Connect directly with licensed PCATP architects. Enter your WhatsApp number below to get free sample floor plans, 3D elevations, or a 2026 BOQ construction rate sheet:
                  </p>
                </div>

                <form @submit.prevent="submitQuery" class="space-y-3.5 text-left">
                  <!-- Field 1: Phone / WhatsApp Number (Primary & Required) -->
                  <div>
                    <label class="flex items-center justify-between text-xs font-extrabold text-slate-800 dark:text-slate-200 mb-1.5">
                      <span class="flex items-center gap-1.5">
                        <i class="fa-solid fa-phone text-[#F9BB4F] text-xs"></i>
                        WhatsApp / Phone Number <span class="text-rose-500">*</span>
                      </span>
                      <span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">1-Click WhatsApp Reply</span>
                    </label>
                    <input 
                      v-model="form.phone"
                      type="tel"
                      required
                      placeholder="e.g. 0341-6887454 (or Overseas with Country Code)"
                      class="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#F9BB4F] focus:ring-2 focus:ring-[#F9BB4F]/20 text-xs sm:text-sm transition-all font-semibold shadow-sm"
                    />
                  </div>

                  <!-- Field 2: 1-Click Plot Size Chips -->
                  <div>
                    <label class="block text-xs font-extrabold text-slate-800 dark:text-slate-200 mb-1.5">
                      Select Plot Scale
                    </label>
                    <div class="grid grid-cols-4 gap-1.5 text-xs font-bold">
                      <button 
                        v-for="size in ['5 Marla', '10 Marla', '1 Kanal', 'Commercial']" 
                        :key="size"
                        type="button"
                        @click="form.plotSize = size"
                        :class="[
                          'py-2 px-1 rounded-xl border text-[11px] font-extrabold transition-all cursor-pointer text-center',
                          form.plotSize === size 
                            ? 'bg-[#F9BB4F] text-[#20201D] border-[#F9BB4F] shadow-sm' 
                            : 'bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-[#E2D8C5] dark:border-white/10 hover:border-[#F9BB4F]'
                        ]"
                      >
                        {{ size }}
                      </button>
                    </div>
                  </div>

                  <!-- Field 3: 1-Click Service Needed -->
                  <div>
                    <label class="block text-xs font-extrabold text-slate-800 dark:text-slate-200 mb-1.5">
                      Service Required
                    </label>
                    <div class="grid grid-cols-2 gap-1.5 text-xs font-bold">
                      <button 
                        v-for="srv in ['Architectural Map & 3D', 'Turnkey Construction', 'Luxury Interior Design', 'House Renovation']" 
                        :key="srv"
                        type="button"
                        @click="form.serviceType = srv"
                        :class="[
                          'py-2 px-2 rounded-xl border text-[11px] font-bold transition-all cursor-pointer text-center truncate',
                          form.serviceType === srv 
                            ? 'bg-[#088C7E] text-white border-[#088C7E] shadow-sm' 
                            : 'bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-[#E2D8C5] dark:border-white/10 hover:border-[#088C7E]'
                        ]"
                      >
                        {{ srv }}
                      </button>
                    </div>
                  </div>

                  <!-- Field 4: Location / City -->
                  <div>
                    <label class="block text-xs font-extrabold text-slate-800 dark:text-slate-200 mb-1.5">
                      Plot Location / Society
                    </label>
                    <select 
                      v-model="form.location"
                      class="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-[#2A2723] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:border-[#F9BB4F] cursor-pointer"
                    >
                      <option value="DHA Lahore">DHA Lahore</option>
                      <option value="Bahria Town Lahore">Bahria Town Lahore</option>
                      <option value="Gulberg / Model Town Lahore">Gulberg / Model Town Lahore</option>
                      <option value="Lake City / Park View City">Lake City / Park View City</option>
                      <option value="Islamabad / Rawalpindi">Islamabad / Rawalpindi</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Overseas Pakistani (KSA / UAE / UK / USA)">Overseas Pakistani (KSA / UAE / UK / USA)</option>
                    </select>
                  </div>

                  <!-- Optional Message -->
                  <div>
                    <input 
                      v-model="form.message"
                      type="text"
                      placeholder="Optional notes: e.g. Spanish style, basement required..."
                      class="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-[#2A2723] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-xs focus:outline-none focus:border-[#F9BB4F]"
                    />
                  </div>

                  <!-- Privacy & Trust Badges -->
                  <div class="py-2 px-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-[#E2D8C5] dark:border-white/10 flex items-center justify-between text-[11px] text-slate-700 dark:text-slate-300 font-bold">
                    <span class="flex items-center gap-1.5">
                      <i class="fa-solid fa-shield-halved text-emerald-500"></i>
                      100% Privacy Guaranteed
                    </span>
                    <span class="flex items-center gap-1.5">
                      <i class="fa-solid fa-bolt text-[#F9BB4F]"></i>
                      Instant BOQ &amp; Blueprint Quote
                    </span>
                  </div>

                  <!-- Submit Button -->
                  <button 
                    type="submit" 
                    :disabled="loading"
                    class="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer border border-emerald-400/30 disabled:opacity-75"
                  >
                    <span v-if="loading" class="inline-block animate-spin mr-1">⟳</span>
                    <i v-else class="fa-brands fa-whatsapp text-lg"></i>
                    <span>{{ loading ? 'Preparing Consultation...' : 'Get Instant Blueprint & Quote on WhatsApp' }}</span>
                  </button>

                  <div class="text-center pt-0.5">
                    <button 
                      type="button" 
                      @click="handleClose"
                      class="text-[11px] text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      Maybe later, browse website first
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <!-- Footer Strip -->
            <div class="px-6 py-3 bg-slate-100 dark:bg-[#20201D] border-t border-[#E2D8C5] dark:border-white/10 flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 font-bold">
              <a href="tel:03416887454" class="flex items-center gap-1.5 hover:text-[#B87D14] dark:hover:text-[#F9BB4F] transition-colors">
                <i class="fa-solid fa-phone text-[#F9BB4F]"></i> 0341-6887454
              </a>
              <a href="mailto:hqdesignservice@gmail.com" class="flex items-center gap-1.5 hover:text-[#B87D14] dark:hover:text-[#F9BB4F] transition-colors">
                <i class="fa-solid fa-envelope text-[#F9BB4F]"></i> hqdesignservice@gmail.com
              </a>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Floating Reopen Pill Button (Lead Magnet when modal is closed - Desktop only) -->
    <div 
      v-if="!isOpen"
      class="hidden md:block fixed bottom-24 right-6 z-40 animate-fade-in"
    >
      <button 
        @click="openModal"
        class="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#2A2723]/95 text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-[#F9BB4F]/40 cursor-pointer backdrop-blur-md"
        title="Get Free Architectural Consultation &amp; Quote"
      >
        <span class="relative flex h-2.5 w-2.5">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F9BB4F] opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F9BB4F]"></span>
        </span>
        <i class="fa-solid fa-pen-to-square text-xs text-[#F9BB4F] group-hover:rotate-12 transition-transform"></i>
        <span class="text-xs font-bold tracking-wide text-slate-100">Free Design Quote</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import logoImg from '../assets/logo.png'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'open'])

const form = reactive({
  phone: '',
  plotSize: '10 Marla',
  serviceType: 'Architectural Map & 3D',
  location: 'DHA Lahore',
  email: '',
  message: ''
})

const loading = ref(false)
const submitted = ref(false)
const whatsappUrl = ref('')

const handleClose = () => {
  emit('close')
}

const openModal = () => {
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

const submitQuery = async () => {
  if (!form.phone) return

  loading.value = true

  const studioNumber = '923416887454'
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'H&Q Website'
  const pageTitle = typeof document !== 'undefined' ? document.title : 'Architectural Design Consultation'

  // 1. Build Pre-formatted WhatsApp message for Studio desk
  const waText = 
    `🏛️ *NEW ARCHITECTURAL INQUIRY (H&Q DESIGN SERVICES)*\n\n` +
    `📱 *Client Phone / WhatsApp:* ${form.phone}\n` +
    `📐 *Plot Size:* ${form.plotSize}\n` +
    `🏗️ *Service Required:* ${form.serviceType}\n` +
    `📍 *Plot Society / City:* ${form.location}\n` +
    (form.email ? `✉️ *Email:* ${form.email}\n` : '') +
    (form.message ? `💬 *Notes:* ${form.message}\n` : '') +
    `\n🌐 *Source Page:* ${pageTitle}\n` +
    `⚡ *Sent via Website Quick Consultation Desk*`

  whatsappUrl.value = `https://wa.me/${studioNumber}?text=${encodeURIComponent(waText)}`

  // 2. Submit to backend API (/api/contact)
  try {
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: `Website Client (${form.phone})`,
        email: form.email || `${form.phone.replace(/[^0-9]/g, '')}@lead.hqdesignservices.com`,
        phone: form.phone,
        service: `${form.serviceType} - ${form.plotSize}`,
        location: form.location,
        message: `Plot: ${form.plotSize} | Service: ${form.serviceType} | Location: ${form.location} | Notes: ${form.message || 'None'}`
      })
    }).catch(err => console.warn('Database logging warning:', err))
  } catch (err) {
    console.warn('API error:', err)
  }

  // 3. Submit directly to respective email: hqdesignservice@gmail.com
  try {
    fetch('https://formsubmit.co/ajax/hqdesignservice@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: `New Lead [${form.plotSize}]: ${form.phone} - ${form.serviceType}`,
        phone: form.phone,
        plot_size: form.plotSize,
        service_needed: form.serviceType,
        location: form.location,
        email: form.email || 'Not provided',
        notes: form.message || 'No additional notes',
        source_page: currentUrl,
        sent_to: 'hqdesignservice@gmail.com & WhatsApp (0341-6887454)'
      })
    }).catch(err => console.warn('Email dispatch warning:', err))
  } catch (err) {
    console.warn('Email error:', err)
  }

  // 4. Trigger WhatsApp redirection to 0341-6887454
  setTimeout(() => {
    loading.value = false
    submitted.value = true

    // Open WhatsApp in new tab/window
    try {
      window.open(whatsappUrl.value, '_blank')
    } catch (e) {
      console.warn('Popup blocked, using direct link:', e)
    }
  }, 400)
}
</script>

<style scoped>
.lead-modal-fade-enter-active,
.lead-modal-fade-leave-active {
  transition: opacity 0.25s ease;
}

.lead-modal-fade-enter-from,
.lead-modal-fade-leave-to {
  opacity: 0;
}

@keyframes modalScale {
  0% {
    transform: scale(0.92) translateY(12px);
    opacity: 0;
  }
  100% {
    transform: scale(1) translateY(0);
    opacity: 1;
  }
}

.animate-modal-scale {
  animation: modalScale 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-out forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>