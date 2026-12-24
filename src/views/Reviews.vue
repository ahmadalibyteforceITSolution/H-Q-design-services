<template>
  <div class="bg-transparent text-[#20201D] dark:text-[#F6F2EA] font-sans transition-colors duration-300">

    <!-- Left-Aligned Editorial Reviews Header -->
    <section class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-8">
      <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
        Client Reviews
      </span>
      <h1 class="mt-4 max-w-4xl font-display text-4xl font-normal leading-[1.05] text-[#20201D] dark:text-[#F6F2EA] sm:text-6xl md:text-7xl">
        Trusted across Lahore &amp; beyond.
      </h1>
      <p class="mt-6 max-w-2xl text-base leading-relaxed text-[#6B655C] dark:text-[#A49C8F] md:text-lg">
        Verified feedback from homeowners, developers, and overseas clients across DHA Lahore, Bahria Town, Gulberg, and Saudi Arabia.
      </p>

      <div class="mt-8 flex flex-wrap items-center gap-4">
        <a
          :href="businessData.writeReviewUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="tecture-btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs shadow-sm"
        >
          <span>Leave a Google review</span>
          <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          @click="openWhatsApp(businessData.whatsappKSA)"
          class="tecture-btn-outline inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-xs"
        >
          <i class="fa-brands fa-whatsapp text-sm text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
          <span>Talk to an architect</span>
        </button>
      </div>
    </section>

    <!-- Editorial Google Reviews Section -->
    <GoogleReviews />

    <!-- Why Clients Trust H&Q -->
    <section class="border-t border-[#E2D8C5] dark:border-white/10 bg-[#EFE7D9]/40 dark:bg-[#1E1C19] py-20">
      <div class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div class="mb-12 max-w-2xl">
          <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
            The H&amp;Q Standard
          </span>
          <h2 class="mt-3 font-display text-3xl font-normal text-[#20201D] dark:text-[#F6F2EA] md:text-4xl">
            Why clients recommend our studio
          </h2>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div class="border border-[#E2D8C5] dark:border-white/10 bg-[#F6F2EA] dark:bg-[#2A2723] p-8 space-y-4">
            <div class="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 bg-white/70 dark:bg-[#20201D] text-[#9C7A4C] dark:text-[#F9E6B3]">
              <i class="fa-solid fa-file-signature text-sm"></i>
            </div>
            <h3 class="font-display text-2xl font-normal text-[#20201D] dark:text-[#F6F2EA]">
              Submission Approval
            </h3>
            <p class="text-sm leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
              All floor plans, elevations, and structural drawings comply strictly with DHA Lahore, LDA, and Bahria Town building bylaws for clean NOC clearance.
            </p>
          </div>

          <div class="border border-[#E2D8C5] dark:border-white/10 bg-[#F6F2EA] dark:bg-[#2A2723] p-8 space-y-4">
            <div class="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 bg-white/70 dark:bg-[#20201D] text-[#9C7A4C] dark:text-[#F9E6B3]">
              <i class="fa-solid fa-cube text-sm"></i>
            </div>
            <h3 class="font-display text-2xl font-normal text-[#20201D] dark:text-[#F6F2EA]">
              4K Spatial Previews
            </h3>
            <p class="text-sm leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
              Before site excavation begins, clients review photorealistic 4K exterior and interior visualizations so every material and proportion is settled.
            </p>
          </div>

          <div class="border border-[#E2D8C5] dark:border-white/10 bg-[#F6F2EA] dark:bg-[#2A2723] p-8 space-y-4">
            <div class="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 bg-white/70 dark:bg-[#20201D] text-[#9C7A4C] dark:text-[#F9E6B3]">
              <i class="fa-solid fa-headset text-sm"></i>
            </div>
            <h3 class="font-display text-2xl font-normal text-[#20201D] dark:text-[#F6F2EA]">
              Overseas Client Desk
            </h3>
            <p class="text-sm leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
              Structured milestone reviews and dedicated coordination for families building in Pakistan from Saudi Arabia, the UAE, the UK, and North America.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Closing Dark CTA Band -->
    <section class="bg-[#20201D] text-[#F6F2EA]">
      <div class="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:px-8 py-16 md:flex-row md:items-center md:py-20">
        <div>
          <h2 class="font-display text-3xl font-normal leading-tight md:text-4xl">
            Experience 5-star architectural services
          </h2>
          <p class="mt-2 text-sm text-[#F6F2EA]/75">
            Explore completed residences, calculate construction costs, or book a studio meeting.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <router-link
            to="/design-services-portfolio"
            class="tecture-btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs"
          >
            <span>Explore portfolio</span>
            <span aria-hidden="true">↗</span>
          </router-link>
          <router-link
            to="/contact"
            class="inline-flex items-center gap-2 rounded-full border border-[#F6F2EA]/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F6F2EA] transition-colors hover:border-[#F9E6B3] hover:text-[#F9E6B3]"
          >
            <span>Contact studio</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Comprehensive Internal Linking Network -->
    <InternalLinkingHub />

  </div>
</template>

<script setup>
import GoogleReviews from '../components/GoogleReviews.vue'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'
import { GOOGLE_BUSINESS } from '../data/googleReviewsData.js'
import { openWhatsApp } from '../utils/whatsapp.js'

const businessData = GOOGLE_BUSINESS
</script>
