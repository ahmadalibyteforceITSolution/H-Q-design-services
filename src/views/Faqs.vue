<template>
  <div class="min-h-screen bg-white dark:bg-[#090D16] pt-24 pb-20">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-12 space-y-4">
        <span class="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#088C7E]/10 text-[#088C7E]">
          Architecture &amp; Construction Knowledge Base
        </span>
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Frequently Asked Questions
        </h1>
        <p class="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Clear, honest answers from our PCATP architects and PEC engineers on 2026 house construction costs, DHA/LDA map approvals, 3D elevations, and remote overseas design.
        </p>
      </div>

      <!-- FAQ Accordion -->
      <div class="space-y-4">
        <div
          v-for="(item, idx) in faqs"
          :key="idx"
          class="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] overflow-hidden transition-colors"
        >
          <button
            type="button"
            class="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-bold text-slate-900 dark:text-white hover:text-[#088C7E] transition-colors"
            @click="toggle(idx)"
          >
            <span class="text-base sm:text-lg">{{ item.q }}</span>
            <span class="text-xl font-black text-[#088C7E] shrink-0">{{ openIndex === idx ? '−' : '+' }}</span>
          </button>
          <div
            v-show="openIndex === idx"
            class="px-6 pb-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/70 dark:border-white/10 pt-4"
          >
            {{ item.a }}
          </div>
        </div>
      </div>

      <!-- CTA Box -->
      <div class="mt-14 rounded-3xl bg-[#20201D] text-white p-8 sm:p-10 text-center space-y-4">
        <h2 class="text-2xl sm:text-3xl font-black">Have a Specific Plot or Project Question?</h2>
        <p class="text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
          Share your plot size, society (DHA, Bahria Town, Park View City, LDA), or commercial space requirements for a tailored architectural consultation.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-4 pt-2">
          <router-link
            to="/contact"
            class="px-6 py-3 rounded-xl bg-[#088C7E] hover:bg-[#07766A] text-white font-bold text-sm transition-colors"
          >
            Book Free Consultation
          </router-link>
          <router-link
            to="/tools"
            class="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors"
          >
            Try 2026 Cost Calculator
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const openIndex = ref(0)
const toggle = (idx) => {
  openIndex.value = openIndex.value === idx ? -1 : idx
}

const faqs = [
  {
    q: 'What is the 2026 house construction cost in Lahore for 5 Marla, 10 Marla, and 1 Kanal?',
    a: 'In 2026, grey structure rates in Lahore average PKR 2,900–3,400 per sq. ft., while A-category turnkey finishing ranges from PKR 5,500–6,600 per sq. ft. (A+ designer luxury: PKR 7,200–9,200 per sq. ft.). That puts a 5 Marla turnkey home at PKR 11.3M–18M, a 10 Marla home at PKR 19.5M–31.5M, and a 1 Kanal luxury villa at PKR 33M–58M+ depending on basement and finish selections.'
  },
  {
    q: 'Do you handle DHA Lahore, Bahria Town, and LDA building map approvals?',
    a: 'Yes. Our licensed PCATP architects and PEC-registered structural engineers prepare complete 2D submission drawings, structural stability sets, and MEP layouts compliant with DHA Lahore, Bahria Town, Park View City, and LDA bylaws.'
  },
  {
    q: 'Can overseas Pakistanis (UAE, Saudi Arabia, UK, USA, Canada) work with H&Q Design Services remotely?',
    a: 'Absolutely. Over half of our residential villa clients live abroad. We conduct live Zoom/WhatsApp floor-plan reviews across your time zone, deliver 4K photorealistic 3D elevations and interior renders, provide complete BOQ tender documents, and send weekly dated site supervision reports.'
  },
  {
    q: 'What is included in your complete architectural & interior design package?',
    a: 'A full design package includes conceptual 2D floor plans, municipal submission drawings, 4K 3D exterior front elevations, detailed structural framing drawings, electrical/plumbing/HVAC (MEP) drawings, interior 3D renders, woodwork/cabinetry schedules, and an itemized Bill of Quantities (BOQ).'
  },
  {
    q: 'How long does it take to design a house and get 3D elevations ready?',
    a: 'Initial 2D floor plan concepts are typically delivered within 5–7 working days. Once the layout is finalized, 4K 3D exterior elevations take 7–10 working days, and full working/structural drawings are completed within 2–3 weeks.'
  },
  {
    q: 'Do you also design commercial plazas, corporate offices, cafes, and retail showrooms?',
    a: 'Yes. We provide B2B commercial architectural planning, workspace strategy, corporate office interior fitouts, retail brand showrooms, hospitality/cafe interiors, and turnkey commercial execution across Lahore, Islamabad, and Karachi.'
  },
  {
    q: 'How much does a 3D front elevation or interior design package cost?',
    a: 'Architectural and 3D design fees depend on plot size (5 Marla, 10 Marla, 1 Kanal, 2 Kanal, or commercial covered area) and scope (architecture only vs. full architecture + interior + working drawings). Contact us on +92-341-6887454 or via our Contact page for an itemized quote.'
  },
  {
    q: 'Why should I hire a PCATP architect instead of going straight to a local contractor?',
    a: 'An architect fee is typically only 2–4% of your construction budget, yet complete working drawings and a BOQ prevent costly on-site demolition rework, maximize usable room space, guarantee DHA/LDA bylaw approval, and significantly increase your home’s resale value.'
  }
]
</script>
