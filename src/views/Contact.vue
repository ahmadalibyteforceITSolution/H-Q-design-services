<template>
  <div class="bg-transparent text-[#20201D] dark:text-[#F6F2EA] font-sans transition-colors duration-300">

    <!-- Top Editorial Header (sadesigns.com.pk/contact style) -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-14">
      <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
        Contact
      </span>
      <h1 class="mt-4 max-w-3xl font-display text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.05] text-[#20201D] dark:text-[#F6F2EA]">
        Let’s start a conversation.
      </h1>
      <p class="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
        Tell us a little about your project and we’ll be in touch, usually within one business day. Explore our <router-link to="/design-services-portfolio" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">selected work</router-link>, <router-link to="/design-services" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">studio disciplines</router-link>, or <router-link to="/tools?tab=cost-calc" class="underline decoration-[#9C7A4C]/50 text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors">cost estimator</router-link> before we meet.
      </p>
    </section>

    <!-- Asymmetric 12-Column Grid: Consultation Form + Studio Sidebar -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-16 pb-20 md:grid-cols-12 md:gap-16">

      <!-- Left: Consultation Form -->
      <div class="md:col-span-7">
        <form @submit.prevent="submitForm" class="space-y-6">
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label for="contact-name" class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
                Name *
              </label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                required
                placeholder="Your full name"
                class="mt-2 w-full rounded border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-[#2A2723] px-4 py-3 text-sm text-[#20201D] dark:text-[#F6F2EA] outline-none placeholder:text-[#A49C8F] focus:border-[#9C7A4C] focus:ring-2 focus:ring-[#F9E6B3]/40 transition-colors"
              />
            </div>

            <div>
              <label for="contact-phone" class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
                Phone *
              </label>
              <input
                id="contact-phone"
                v-model="form.phone"
                type="tel"
                required
                placeholder="+92 341 688 7454"
                class="mt-2 w-full rounded border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-[#2A2723] px-4 py-3 text-sm text-[#20201D] dark:text-[#F6F2EA] outline-none placeholder:text-[#A49C8F] focus:border-[#9C7A4C] focus:ring-2 focus:ring-[#F9E6B3]/40 transition-colors"
              />
            </div>
          </div>

          <div>
            <label for="contact-email" class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
              Email
            </label>
            <input
              id="contact-email"
              v-model="form.email"
              type="email"
              placeholder="you@domain.com"
              class="mt-2 w-full rounded border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-[#2A2723] px-4 py-3 text-sm text-[#20201D] dark:text-[#F6F2EA] outline-none placeholder:text-[#A49C8F] focus:border-[#9C7A4C] focus:ring-2 focus:ring-[#F9E6B3]/40 transition-colors"
            />
          </div>

          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label for="contact-location" class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
                Location / Society
              </label>
              <select
                id="contact-location"
                v-model="form.location"
                class="mt-2 w-full cursor-pointer rounded border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-[#2A2723] px-4 py-3 text-sm text-[#20201D] dark:text-[#F6F2EA] outline-none focus:border-[#9C7A4C] focus:ring-2 focus:ring-[#F9E6B3]/40 transition-colors"
              >
                <option value="DHA Lahore">DHA Lahore</option>
                <option value="Gulberg Lahore">Gulberg 3, Lahore</option>
                <option value="Bahria Town">Bahria Town, Lahore</option>
                <option value="Park View City">Park View City, Lahore</option>
                <option value="Overseas Client (Saudi Arabia / UAE / UK)">Overseas Client (KSA / UAE / UK)</option>
              </select>
            </div>

            <div>
              <label for="contact-plotsize" class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
                Plot Size / Project Type
              </label>
              <select
                id="contact-plotsize"
                v-model="form.plotSize"
                class="mt-2 w-full cursor-pointer rounded border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-[#2A2723] px-4 py-3 text-sm text-[#20201D] dark:text-[#F6F2EA] outline-none focus:border-[#9C7A4C] focus:ring-2 focus:ring-[#F9E6B3]/40 transition-colors"
              >
                <option value="5 Marla">5 Marla Residence</option>
                <option value="10 Marla">10 Marla Residence</option>
                <option value="1 Kanal">1 Kanal Villa</option>
                <option value="2 Kanal Estate">2 Kanal Estate</option>
                <option value="Commercial Plaza">Commercial Plaza / Corporate</option>
                <option value="Interior Design Only">Interior Design Only</option>
              </select>
            </div>
          </div>

          <div>
            <label for="contact-message" class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
              Message
            </label>
            <textarea
              id="contact-message"
              v-model="form.message"
              rows="5"
              placeholder="Share your plot status, spatial goals, design preferences, or timeline..."
              class="mt-2 w-full resize-none rounded border border-[#E2D8C5] dark:border-white/15 bg-white dark:bg-[#2A2723] px-4 py-3 text-sm text-[#20201D] dark:text-[#F6F2EA] outline-none placeholder:text-[#A49C8F] focus:border-[#9C7A4C] focus:ring-2 focus:ring-[#F9E6B3]/40 transition-colors"
            ></textarea>
          </div>

          <div class="flex flex-wrap items-center gap-5 pt-2">
            <button
              type="submit"
              class="tecture-btn-gold cursor-pointer rounded-full px-8 py-3.5 text-xs shadow-sm"
            >
              Send enquiry
            </button>
            <span class="text-xs text-[#6B655C] dark:text-[#A49C8F]">
              We reply within one business day.
            </span>
          </div>

          <p v-if="submitted" class="flex items-center gap-2 text-xs font-medium text-[#9C7A4C] dark:text-[#F9E6B3]">
            <i class="fa-solid fa-circle-check"></i>
            <span>Inquiry sent to hqdesignservice@gmail.com &amp; opening WhatsApp (+92 341 688 7454)...</span>
          </p>
        </form>
      </div>

      <!-- Right: Studio & Contact Sidebar -->
      <aside class="space-y-9 md:col-span-4 md:col-start-9 md:border-l md:border-[#E2D8C5] dark:md:border-white/10 md:pl-10">
        <div>
          <span class="block text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#A49C8F]">
            Call
          </span>
          <a
            href="tel:+923416887454"
            class="mt-2 inline-block font-display text-2xl text-[#20201D] dark:text-[#F6F2EA] hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3] transition-colors"
          >
            +92 341 688 7454
          </a>
        </div>

        <div>
          <span class="block text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#A49C8F]">
            WhatsApp
          </span>
          <button
            type="button"
            @click="openWhatsApp('923416887454')"
            class="mt-2 inline-flex cursor-pointer items-center gap-2 font-display text-2xl text-[#20201D] dark:text-[#F6F2EA] hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3] transition-colors"
          >
            <span>Message us</span>
            <span class="text-base" aria-hidden="true">↗</span>
          </button>
        </div>

        <div>
          <span class="block text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#A49C8F]">
            Email
          </span>
          <a
            href="mailto:hqdesignservice@gmail.com"
            class="mt-2 inline-block break-all text-base font-medium text-[#20201D] dark:text-[#F6F2EA] hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3] transition-colors"
          >
            hqdesignservice@gmail.com
          </a>
        </div>

        <div>
          <span class="block text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#A49C8F]">
            Studio
          </span>
          <p class="mt-2 text-sm leading-relaxed text-[#20201D] dark:text-[#F6F2EA]">
            DHA Lahore &amp; Park View City,<br />
            Lahore, 54000
          </p>
          <a
            href="https://maps.google.com/?q=DHA+Phase+6+Lahore"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-2 inline-flex items-center gap-1.5 border-b border-[#9C7A4C]/50 pb-0.5 text-xs font-medium uppercase tracking-[0.18em] text-[#9C7A4C] dark:text-[#F9E6B3] hover:text-[#20201D] dark:hover:text-white transition-colors"
          >
            <span>Get directions</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div>
          <span class="block text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#A49C8F]">
            Hours
          </span>
          <p class="mt-2 text-sm text-[#20201D] dark:text-[#F6F2EA]">
            Mon to Sat · 10:00 to 19:00
          </p>
        </div>

        <div>
          <span class="block text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#A49C8F]">
            Follow
          </span>
          <div class="mt-3 flex items-center gap-3">
            <a
              href="https://www.instagram.com/hq_design_services/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              class="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#20201D] dark:text-[#F6F2EA] hover:border-[#9C7A4C] hover:bg-[#F9E6B3] hover:text-[#20201D] transition-colors"
            >
              <i class="fa-brands fa-instagram text-sm"></i>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100063665456115"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              class="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#20201D] dark:text-[#F6F2EA] hover:border-[#9C7A4C] hover:bg-[#F9E6B3] hover:text-[#20201D] transition-colors"
            >
              <i class="fa-brands fa-facebook-f text-sm"></i>
            </a>
            <a
              href="https://www.linkedin.com/company/h-q-design-services/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              class="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#20201D] dark:text-[#F6F2EA] hover:border-[#9C7A4C] hover:bg-[#F9E6B3] hover:text-[#20201D] transition-colors"
            >
              <i class="fa-brands fa-linkedin-in text-sm"></i>
            </a>
            <a
              href="https://www.youtube.com/@HQDesignservices"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              class="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#20201D] dark:text-[#F6F2EA] hover:border-[#9C7A4C] hover:bg-[#F9E6B3] hover:text-[#20201D] transition-colors"
            >
              <i class="fa-brands fa-youtube text-sm"></i>
            </a>
          </div>
        </div>
      </aside>

    </section>

    <!-- Full-Width Warm Monochrome Map Band -->
    <section class="border-t border-[#E2D8C5] dark:border-white/10 py-16 md:py-20">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative h-[440px] md:h-[520px] overflow-hidden rounded ring-1 ring-[#20201D]/10 dark:ring-white/10 bg-[#EFE7D9] dark:bg-[#2A2723]">
          <iframe
            title="H&Q Design & Studio Lahore Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54455.0645607317!2d74.32688849999999!3d31.4807455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190603c7c61725%3A0xf3db69fecf1450a2!2sDHA%20Phase%206%20Lahore!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk"
            class="h-full w-full border-0 grayscale contrast-[1.08] brightness-[1.04] sepia-[0.12]"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>

          <!-- Bottom-Left Floating White Address Card -->
          <div class="absolute bottom-6 left-6 max-w-xs rounded border border-[#E2D8C5] dark:border-white/10 bg-white/95 dark:bg-[#20201D]/95 p-6 shadow-xl backdrop-blur-sm">
            <div class="mb-3 h-px w-10 bg-[#9C7A4C]"></div>
            <h2 class="font-display text-xl font-normal text-[#20201D] dark:text-[#F6F2EA]">
              H&amp;Q Design &amp; Studio
            </h2>
            <p class="mt-1.5 text-xs leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
              DHA Lahore &amp; Park View City, Lahore
            </p>
            <a
              href="https://maps.google.com/?q=DHA+Phase+6+Lahore"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-4 inline-flex items-center gap-1.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#20201D] dark:text-[#F9E6B3] hover:text-[#9C7A4C] transition-colors"
            >
              <span>Get directions</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Comprehensive Internal Linking Network -->
    <InternalLinkingHub />

  </div>
</template>

<script setup>
import { ref } from 'vue'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'
import { openWhatsApp } from '../utils/whatsapp.js'
import {
  buildWhatsAppQueryMessage,
  sendInquiryToGmail,
  STUDIO_WHATSAPP_NUMBER
} from '../utils/inquiry.js'

const form = ref({
  name: '',
  phone: '',
  email: '',
  location: 'DHA Lahore',
  plotSize: '10 Marla',
  message: ''
})

const submitted = ref(false)

const submitForm = () => {
  if (!form.value.name || !form.value.phone) return

  submitted.value = true

  const inquiryPayload = {
    source: 'Contact Page Form',
    name: form.value.name,
    phone: form.value.phone,
    email: form.value.email,
    service: 'Architectural & Interior Consultation',
    plotSize: form.value.plotSize,
    location: form.value.location,
    notes: form.value.message || 'Floor plan & 3D render consultation requested.'
  }

  sendInquiryToGmail(inquiryPayload)
  const waText = buildWhatsAppQueryMessage(inquiryPayload)

  setTimeout(() => {
    openWhatsApp(STUDIO_WHATSAPP_NUMBER, waText)
    submitted.value = false
  }, 400)
}
</script>
