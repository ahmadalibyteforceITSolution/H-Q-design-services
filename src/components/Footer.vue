<template>
  <footer class="relative overflow-hidden border-t border-[#E2D8C5] dark:border-white/10 bg-[#F6F2EA] dark:bg-[#20201D] pt-8 md:pt-16 pb-6 md:pb-10 text-[#6B655C] dark:text-[#A49C8F] transition-colors duration-300 text-center md:text-left">
    <div class="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">

      <!-- 4-Column Architectural Directory Grid (sadesigns.com.pk footer style) -->
      <div class="grid grid-cols-1 gap-7 md:gap-12 md:grid-cols-12">

        <!-- Col 1: Brand Logo Only + Studio Bio + 4 Social Icons -->
        <div class="md:col-span-4 flex flex-col items-center md:items-start">
          <router-link to="/" class="inline-block group" aria-label="H&Q Design Services Home">
            <img
              :src="logoImg"
              alt="H&Q Design Services"
              width="48"
              height="49"
              loading="lazy"
              decoding="async"
              class="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </router-link>

          <p class="mt-3 md:mt-5 max-w-sm text-sm leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
            H&amp;Q Design Services is a luxury architecture and interior design studio based in Lahore, crafting timeless homes, workplaces and commercial spaces across Pakistan and for clients around the world. From concept and elevation to interiors, turnkey construction and final styling, every stage of your project lives under one roof.
          </p>

          <div class="mt-4 md:mt-6 flex items-center justify-center md:justify-start gap-3">
            <a
              href="https://www.instagram.com/hq_design_services/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              class="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#20201D] dark:text-[#F6F2EA] transition-colors hover:border-[#9C7A4C] hover:bg-[#F9E6B3] hover:text-[#20201D]"
            >
              <i class="fa-brands fa-instagram text-sm"></i>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100063665456115"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              class="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#20201D] dark:text-[#F6F2EA] transition-colors hover:border-[#9C7A4C] hover:bg-[#F9E6B3] hover:text-[#20201D]"
            >
              <i class="fa-brands fa-facebook-f text-sm"></i>
            </a>
            <a
              href="https://www.youtube.com/@HQDesignservices"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              class="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#20201D] dark:text-[#F6F2EA] transition-colors hover:border-[#9C7A4C] hover:bg-[#F9E6B3] hover:text-[#20201D]"
            >
              <i class="fa-brands fa-youtube text-sm"></i>
            </a>
            <a
              href="https://www.linkedin.com/company/h-q-design-services/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              class="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#20201D] dark:text-[#F6F2EA] transition-colors hover:border-[#9C7A4C] hover:bg-[#F9E6B3] hover:text-[#20201D]"
            >
              <i class="fa-brands fa-linkedin-in text-sm"></i>
            </a>
            <a
              href="https://x.com/Hqdesignservice"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              class="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#20201D] dark:text-[#F6F2EA] transition-colors hover:border-[#9C7A4C] hover:bg-[#F9E6B3] hover:text-[#20201D]"
            >
              <i class="fa-brands fa-x-twitter text-sm"></i>
            </a>
          </div>
        </div>

        <!-- Col 2: EXPLORE -->
        <div class="md:col-span-2 md:col-start-6">
          <span class="mb-5 block text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#5E584F] dark:text-[#B8B0A4]">
            Explore
          </span>
          <ul class="space-y-3 text-sm text-[#20201D] dark:text-[#F6F2EA]">
            <li>
              <router-link to="/design-services-portfolio" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">Work</router-link>
            </li>
            <li>
              <router-link to="/design-services" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">Services</router-link>
            </li>
            <li>
              <router-link to="/work-with-us/full-service" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">Work With Us</router-link>
            </li>
            <li>
              <router-link to="/about" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">Studio</router-link>
            </li>
            <li>
              <router-link to="/interior-design-blog-lahore" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">Journal</router-link>
            </li>
            <li>
              <router-link to="/contact" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">Contact</router-link>
            </li>
          </ul>
        </div>

        <!-- Col 3: COMPANY -->
        <div class="md:col-span-2">
          <span class="mb-5 block text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#5E584F] dark:text-[#B8B0A4]">
            Company
          </span>
          <ul class="space-y-3 text-sm text-[#20201D] dark:text-[#F6F2EA]">
            <li>
              <router-link to="/reviews" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">Reviews</router-link>
            </li>
            <li>
              <router-link to="/faqs" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">FAQs</router-link>
            </li>
            <li>
              <router-link to="/tools" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">Cost Calculator</router-link>
            </li>
            <li>
              <router-link to="/area-guides" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">Area Guides</router-link>
            </li>
            <li>
              <router-link to="/privacy-policy" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">Privacy Policy</router-link>
            </li>
            <li>
              <router-link to="/terms-of-service" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">Terms &amp; Conditions</router-link>
            </li>
          </ul>
        </div>

        <!-- Col 4: STUDIO -->
        <div class="md:col-span-3">
          <span class="mb-5 block text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#5E584F] dark:text-[#B8B0A4]">
            Studio
          </span>
          <ul class="space-y-2.5 md:space-y-3 text-sm text-[#20201D] dark:text-[#F6F2EA]">
            <li class="flex items-center md:items-start justify-center md:justify-start gap-2.5">
              <i class="fa-solid fa-location-dot md:mt-1 shrink-0 text-xs text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
              <span>DHA Lahore &amp; Park View City, Lahore, 54000</span>
            </li>
            <li class="flex items-center justify-center md:justify-start gap-2.5">
              <i class="fa-solid fa-phone shrink-0 text-xs text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
              <a href="tel:+923416887454" class="whitespace-nowrap transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">+92 341 688 7454</a>
            </li>
            <li class="flex items-center justify-center md:justify-start gap-2.5">
              <i class="fa-regular fa-envelope shrink-0 text-xs text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
              <a href="mailto:hqdesignservice@gmail.com" class="break-all transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]">hqdesignservice@gmail.com</a>
            </li>
            <li class="pt-1 text-xs text-[#6B655C] dark:text-[#A49C8F]">
              Mon to Sat · 10:00 to 19:00
            </li>
            <li class="text-xs text-[#5E584F] dark:text-[#B8B0A4]">
              Lahore · PKT · Est. 2011
            </li>
          </ul>
        </div>

      </div>

      <!-- Areas We Serve Inline Strip -->
      <div class="mt-8 md:mt-14 border-t border-[#E2D8C5] dark:border-white/10 pt-5 md:pt-8">
        <div class="flex flex-wrap items-center justify-center md:justify-start gap-x-4 md:gap-x-5 gap-y-2 text-xs text-[#6B655C] dark:text-[#A49C8F]">
          <span class="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#5E584F] dark:text-[#B8B0A4]">
            Areas We Serve
          </span>
          <router-link to="/dha-lahore-building-bylaws-2026-complete-guide" class="whitespace-nowrap hover:text-[#20201D] dark:hover:text-[#F9E6B3] transition-colors">DHA Lahore</router-link>
          <router-link to="/bahria-town-lahore-construction-rules-bylaws" class="whitespace-nowrap hover:text-[#20201D] dark:hover:text-[#F9E6B3] transition-colors">Bahria Town Lahore</router-link>
          <router-link to="/area-guides" class="whitespace-nowrap hover:text-[#20201D] dark:hover:text-[#F9E6B3] transition-colors">Gulberg Lahore</router-link>
          <router-link to="/area-guides" class="whitespace-nowrap hover:text-[#20201D] dark:hover:text-[#F9E6B3] transition-colors">Model Town Lahore</router-link>
          <router-link to="/park-view-city-lahore-house-design-construction-guide" class="whitespace-nowrap hover:text-[#20201D] dark:hover:text-[#F9E6B3] transition-colors">Park View City</router-link>
          <router-link to="/properties" class="whitespace-nowrap hover:text-[#20201D] dark:hover:text-[#F9E6B3] transition-colors">Lake City Lahore</router-link>
          <router-link to="/design-services-portfolio" class="whitespace-nowrap hover:text-[#20201D] dark:hover:text-[#F9E6B3] transition-colors">Multan</router-link>
          <router-link to="/design-services-portfolio" class="whitespace-nowrap hover:text-[#20201D] dark:hover:text-[#F9E6B3] transition-colors">Faisalabad</router-link>
          <router-link to="/properties" class="whitespace-nowrap hover:text-[#20201D] dark:hover:text-[#F9E6B3] transition-colors">Islamabad &amp; Rawalpindi</router-link>
          <router-link to="/contact" class="whitespace-nowrap hover:text-[#20201D] dark:hover:text-[#F9E6B3] transition-colors">International Clients</router-link>
        </div>
      </div>

      <!-- Oversized Subtle Watermark Wordmark -->
      <div
        aria-hidden="true"
        class="pointer-events-none select-none overflow-hidden whitespace-nowrap py-6 text-center font-display text-[clamp(3.2rem,11vw,9.5rem)] font-normal leading-none tracking-tight text-[#20201D]/[0.05] dark:text-[#F6F2EA]/[0.05]"
      >
        H&amp;Q Design
      </div>

      <!-- Bottom Single-Line Copyright Bar -->
      <div class="flex flex-col items-center justify-between gap-4 border-t border-[#E2D8C5] dark:border-white/10 pt-6 text-xs text-[#6B655C] dark:text-[#A49C8F] sm:flex-row">
        <span class="whitespace-nowrap">© 2026 H&amp;Q Design Services. All rights reserved.</span>

        <button
          type="button"
          @click="scrollToTop"
          class="cursor-pointer whitespace-nowrap transition-colors hover:text-[#20201D] dark:hover:text-[#F9E6B3]"
        >
          ↑ Back to top
        </button>

        <span class="whitespace-nowrap">Lahore · Architecture &amp; Interiors</span>
      </div>

    </div>
  </footer>
</template>

<script setup>
import logoImg from '../assets/logo.webp'

defineEmits(['open-start-project'])

const scrollToTop = () => {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>
