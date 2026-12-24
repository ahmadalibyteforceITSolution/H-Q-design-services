<template>
  <div class="bg-transparent text-[#20201D] dark:text-[#F6F2EA] font-sans transition-colors duration-300">

    <!-- Centered Editorial Article Header (sadesigns.com.pk/blog/<slug> style) -->
    <header class="mx-auto max-w-3xl px-4 sm:px-6 pt-16 md:pt-24 pb-10 text-center">
      <router-link
        to="/interior-design-blog-lahore"
        class="mb-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:text-[#20201D] dark:hover:text-[#F9E6B3]"
      >
        <i class="fa-solid fa-arrow-left text-[10px]"></i>
        <span>Journal</span>
      </router-link>

      <div class="flex flex-wrap items-center justify-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.2em]">
        <span class="text-[#9C7A4C] dark:text-[#F9E6B3]">{{ activePost.category }}</span>
        <span class="text-[#A49C8F]">·</span>
        <span class="text-[#6B655C] dark:text-[#A49C8F]">{{ activePost.date }}</span>
        <span class="text-[#A49C8F]">·</span>
        <span class="text-[#6B655C] dark:text-[#A49C8F]">{{ activePost.readTime }}</span>
      </div>

      <h1 class="mt-6 font-display text-3xl font-normal leading-[1.08] text-[#20201D] dark:text-[#F6F2EA] sm:text-5xl md:text-6xl">
        {{ activePost.title }}
      </h1>

      <p
        v-if="activePost.excerpt"
        class="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#6B655C] dark:text-[#A49C8F] sm:text-lg"
      >
        {{ activePost.excerpt }}
      </p>

      <div class="mt-7 text-xs uppercase tracking-[0.2em] text-[#A49C8F]">
        By H&amp;Q Design &amp; Studio · Lahore
      </div>
    </header>

    <!-- Full-Width Sharp-Cornered Editorial Cover Image -->
    <div class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 mb-14 md:mb-20">
      <div class="aspect-[16/9] w-full overflow-hidden bg-[#EFE7D9] dark:bg-[#2A2723]">
        <img
          :src="activePost.image"
          :alt="activePost.title"
          loading="eager"
          fetchpriority="high"
          decoding="async"
          @error="onImgError"
          class="h-full w-full object-cover"
        />
      </div>
    </div>

    <!-- Centered Reading Column (max-w-[760px]) -->
    <div class="mx-auto max-w-[760px] px-4 sm:px-6 pb-16">

      <!-- AdSense Horizontal Slot -->
      <div class="mb-10">
        <AdSenseUnit format="horizontal" />
      </div>

      <!-- Article Prose Body -->
      <article class="prose-lux max-w-none text-[1.06rem] sm:text-[1.12rem] leading-[1.85] text-[#2A2723] dark:text-[#E8E2D8]">
        <div v-html="activePost.content || defaultContent"></div>
      </article>

      <!-- AdSense Auto Slot -->
      <div class="my-10">
        <AdSenseUnit format="auto" />
      </div>

      <!-- In-Article Editorial Studio Callout Box -->
      <div class="my-14 border-y border-[#E2D8C5] dark:border-white/10 bg-[#EFE7D9]/50 dark:bg-[#1E1C19] px-6 sm:px-10 py-12 text-center">
        <span class="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#6B655C] dark:text-[#A49C8F]">
          Work with us
        </span>
        <h2 class="mt-4 font-display text-3xl font-normal leading-snug text-[#20201D] dark:text-[#F6F2EA] md:text-4xl">
          Have a space you’d like to transform?
        </h2>
        <p class="mx-auto mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
          Speak directly with our senior PCATP architects regarding 5 Marla to 2 Kanal floor plans, 3D elevations, or turnkey construction.
        </p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <router-link
            to="/contact"
            class="tecture-btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs shadow-sm"
          >
            <span>Start a project</span>
            <span aria-hidden="true">↗</span>
          </router-link>
          <button
            type="button"
            @click="openWhatsApp('923416887454', `Hello H&Q Design Services! I read: ${activePost.title} and would like a consultation.`)"
            class="tecture-btn-outline inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-xs"
          >
            <i class="fa-brands fa-whatsapp text-sm text-[#9C7A4C] dark:text-[#F9E6B3]"></i>
            <span>WhatsApp Architect Desk</span>
          </button>
        </div>
      </div>

      <!-- Share & Back Row -->
      <div class="flex flex-col items-start justify-between gap-6 border-t border-[#E2D8C5] dark:border-white/10 pt-8 sm:flex-row sm:items-center">
        <div class="flex flex-wrap items-center gap-3">
          <span class="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#A49C8F]">
            Share
          </span>

          <button
            type="button"
            @click="openWhatsApp('923416887454', `${activePost.title} - ${currentUrl}`)"
            aria-label="Share on WhatsApp"
            title="Share on WhatsApp"
            class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:border-[#9C7A4C] hover:text-[#20201D] dark:hover:text-[#F9E6B3]"
          >
            <i class="fa-brands fa-whatsapp text-xs"></i>
          </button>

          <a
            :href="'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(currentUrl)"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Facebook"
            title="Share on Facebook"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:border-[#9C7A4C] hover:text-[#20201D] dark:hover:text-[#F9E6B3]"
          >
            <i class="fa-brands fa-facebook-f text-xs"></i>
          </a>

          <a
            :href="'https://twitter.com/intent/tweet?text=' + encodeURIComponent(activePost.title) + '&url=' + encodeURIComponent(currentUrl)"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on X"
            title="Share on X"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:border-[#9C7A4C] hover:text-[#20201D] dark:hover:text-[#F9E6B3]"
          >
            <i class="fa-brands fa-x-twitter text-xs"></i>
          </a>

          <a
            :href="'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(currentUrl)"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on LinkedIn"
            title="Share on LinkedIn"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:border-[#9C7A4C] hover:text-[#20201D] dark:hover:text-[#F9E6B3]"
          >
            <i class="fa-brands fa-linkedin-in text-xs"></i>
          </a>

          <a
            :href="buildPinterestShareUrl(activePost, currentUrl)"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pin on Pinterest"
            title="Pin on Pinterest"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D8C5] dark:border-white/15 text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:border-[#9C7A4C] hover:text-[#20201D] dark:hover:text-[#F9E6B3]"
          >
            <i class="fa-brands fa-pinterest-p text-xs"></i>
          </a>

          <button
            type="button"
            @click="copyLink"
            :title="copied ? 'Link Copied' : 'Copy Link'"
            class="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#E2D8C5] dark:border-white/15 px-3.5 text-[11px] font-medium text-[#6B655C] dark:text-[#A49C8F] transition-colors hover:border-[#9C7A4C] hover:text-[#20201D] dark:hover:text-[#F9E6B3]"
          >
            <i class="fa-solid" :class="copied ? 'fa-check text-[#9C7A4C] dark:text-[#F9E6B3]' : 'fa-link'"></i>
            <span>{{ copied ? 'Copied' : 'Copy link' }}</span>
          </button>
        </div>

        <router-link
          to="/interior-design-blog-lahore"
          class="inline-flex items-center gap-2 border-b border-transparent pb-0.5 text-xs font-medium uppercase tracking-[0.18em] text-[#20201D] dark:text-[#F6F2EA] transition-colors hover:border-[#20201D] dark:hover:border-[#F9E6B3]"
        >
          <span>← All articles</span>
        </router-link>
      </div>

    </div>

    <!-- Related Articles: Keep reading -->
    <section class="border-t border-[#E2D8C5] dark:border-white/10 bg-[#EFE7D9]/40 dark:bg-[#1E1C19]/70 py-20 md:py-24">
      <div class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div class="mb-12 flex items-end justify-between gap-6">
          <h2 class="font-display text-3xl font-normal text-[#20201D] dark:text-[#F6F2EA] md:text-4xl">
            Keep reading
          </h2>
          <router-link
            to="/interior-design-blog-lahore"
            class="border-b border-[#20201D] dark:border-[#F9E6B3] pb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#20201D] dark:text-[#F6F2EA] transition-colors hover:text-[#9C7A4C] dark:hover:text-[#F9E6B3]"
          >
            All articles →
          </router-link>
        </div>

        <div class="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
          <router-link
            v-for="rel in relatedPosts"
            :key="rel.id"
            :to="'/' + rel.slug"
            class="group block"
          >
            <div class="aspect-[16/11] w-full overflow-hidden rounded bg-[#EFE7D9] dark:bg-[#2A2723]">
              <img
                :src="rel.image"
                :alt="rel.title"
                loading="lazy"
                decoding="async"
                @error="onImgError"
                class="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </div>

            <div class="mt-5">
              <div class="flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.2em]">
                <span class="text-[#9C7A4C] dark:text-[#F9E6B3]">{{ rel.category }}</span>
                <span class="text-[#A49C8F]">·</span>
                <span class="text-[#6B655C] dark:text-[#A49C8F]">{{ rel.readTime }}</span>
              </div>

              <h3 class="mt-3 font-display text-xl font-normal leading-snug text-[#20201D] dark:text-[#F6F2EA] md:text-2xl">
                <span class="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                  {{ rel.title }}
                </span>
              </h3>

              <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6B655C] dark:text-[#A49C8F]">
                {{ rel.excerpt }}
              </p>

              <div class="mt-4 text-xs uppercase tracking-[0.18em] text-[#A49C8F]">
                {{ rel.date }}
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Comprehensive Internal Linking Network -->
    <InternalLinkingHub />

    <!-- Property Details Interactive Modal -->
    <PropertyDetailModal
      v-if="selectedProperty"
      :property="selectedProperty"
      @close="selectedProperty = null"
      @open-start-project="$emit('open-start-project')"
    />

  </div>
</template>

<script setup>
import { ref, computed, watchEffect, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { allBlogs, generateArticleContent, getCategoryForKeyword, architectureImages, toTitleCase } from '../data/blogData.js'
import InternalLinkingHub from '../components/InternalLinkingHub.vue'
import PropertyDetailModal from '../components/PropertyDetailModal.vue'
import AdSenseUnit from '../components/AdSenseUnit.vue'
import { buildPinterestShareUrl } from '../utils/pinterest.js'
import { openWhatsApp } from '../utils/whatsapp.js'

defineEmits(['open-start-project'])

const route = useRoute()
const copied = ref(false)
const selectedProperty = ref(null)

const currentUrl = computed(() => {
  const slug = route.params.slug || ''
  return `https://www.hqdesignservices.com/${slug}`
})

const copyLink = () => {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(typeof window !== 'undefined' ? window.location.href : currentUrl.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
}

const onImgError = (e) => {
  const img = e?.target
  if (!img || img.dataset.fallbackApplied) return
  img.dataset.fallbackApplied = '1'
  img.src = '/images/portfolio/hero_landmark_building.webp'
}

const activePost = computed(() => {
  let slug = route.params.slug
  if (!slug && route.params.pathMatch) {
    const pm = Array.isArray(route.params.pathMatch) ? route.params.pathMatch.join('/') : route.params.pathMatch
    slug = pm.split('/').filter(Boolean).pop()
  }
  if (!slug && typeof window !== 'undefined') {
    slug = window.location.pathname.split('/').filter(Boolean).pop()
  }
  if (!slug) return allBlogs[0]

  // 1. Exact match by slug in pre-defined blogs
  const found = allBlogs.find(b => b.slug === slug)
  if (found) return found

  // 2. Check if clean topic slug matches an existing curated blog
  const cleanTopicSlug = slug.replace(/^article-\d+-/i, '').replace(/^article-/i, '')
  const foundByCleanSlug = allBlogs.find(b => b.slug === cleanTopicSlug)
  if (foundByCleanSlug) return foundByCleanSlug

  // 3. Unknown / legacy deleted slug: do NOT fabricate templated thin content
  return {
    ...allBlogs[0],
    isMissingSlug: true
  }
})

const relatedPosts = computed(() => {
  if (!activePost.value) return []
  const cat = activePost.value.category
  const sameCat = allBlogs.filter(b => b.category === cat && b.slug !== activePost.value.slug)
  if (sameCat.length >= 3) {
    const startIdx = (activePost.value.id * 3) % (sameCat.length - 3)
    return sameCat.slice(startIdx, startIdx + 3)
  }
  return allBlogs.slice(0, 3)
})

// Dynamic SEO, Canonical Link, and Schema.org JSON-LD Updates
watchEffect(() => {
  if (activePost.value && typeof document !== 'undefined') {
    const post = activePost.value
    let pageTitle = String(post.metaTitle || post.title || '')
      .replace(/\s*\|\s*/g, ' - ')
      .replace(/\b(H&Q|H\s*&\s*Q|HANDQ)\s*(Design\s*Services)?\b/gi, '')
      .replace(/\s*[-–—:]\s*$/g, '')
      .replace(/\s+/g, ' ')
      .trim()
    if (pageTitle.length > 60) {
      pageTitle = pageTitle.slice(0, 60).replace(/\s+\S*$/, '').replace(/[\s,:\-–—]+$/g, '').trim()
    }
    const pageDesc = post.metaDescription || post.excerpt || `Detailed architectural plans, 3D front elevations, and 2026 cost guide for ${pageTitle}.`
    const pageImage = post.image && post.image.startsWith('/')
      ? `https://www.hqdesignservices.com${post.image}`
      : post.image
    const canonicalUrl = post.isMissingSlug
      ? 'https://www.hqdesignservices.com/blog'
      : `https://www.hqdesignservices.com/${post.slug}`

    // Robots meta: ensure missing/legacy slugs are never indexed as soft-404 thin pages
    let robotsMeta = document.querySelector('meta[name="robots"]')
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta')
      robotsMeta.setAttribute('name', 'robots')
      document.head.appendChild(robotsMeta)
    }
    robotsMeta.setAttribute(
      'content',
      post.isMissingSlug
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    )

    // Document Title & Meta Title
    document.title = pageTitle
    let titleMeta = document.querySelector('meta[name="title"]')
    if (!titleMeta) {
      titleMeta = document.createElement('meta')
      titleMeta.setAttribute('name', 'title')
      document.head.appendChild(titleMeta)
    }
    titleMeta.setAttribute('content', pageTitle)

    // Canonical Tag
    let canonicalLinks = document.querySelectorAll('link[rel="canonical"]')
    if (canonicalLinks.length > 1) {
      for (let i = 1; i < canonicalLinks.length; i++) {
        canonicalLinks[i].remove()
      }
    }
    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', canonicalUrl)

    // Meta Description
    let descMeta = document.querySelector('meta[name="description"]')
    if (!descMeta) {
      descMeta = document.createElement('meta')
      descMeta.setAttribute('name', 'description')
      document.head.appendChild(descMeta)
    }
    descMeta.setAttribute('content', pageDesc)

    // Meta Keywords (per-post SEO keyword targeting)
    const pageKeywords = [post.keyword, post.category, 'Architecture Lahore', 'Pakistan']
      .filter(Boolean)
      .join(', ')
    let keywordsMeta = document.querySelector('meta[name="keywords"]')
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta')
      keywordsMeta.setAttribute('name', 'keywords')
      document.head.appendChild(keywordsMeta)
    }
    keywordsMeta.setAttribute('content', pageKeywords)

    // Open Graph Tags
    const setMetaProp = (prop, content) => {
      let tag = document.querySelector(`meta[property="${prop}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('property', prop)
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', content)
    }

    setMetaProp('og:title', pageTitle)
    setMetaProp('og:description', pageDesc)
    setMetaProp('og:image', pageImage)
    setMetaProp('og:url', canonicalUrl)
    setMetaProp('og:type', 'article')
    setMetaProp('article:author', 'H&Q Design Services')
    setMetaProp('article:section', post.category || 'Architecture')
    setMetaProp('article:published_time', '2026-08-01T08:00:00+05:00')

    // Twitter Card Tags (reuse existing property="twitter:*" or name="twitter:*" tags)
    const setTwitterMeta = (name, content) => {
      const existing = document.querySelectorAll(`meta[property="${name}"], meta[name="${name}"]`)
      if (existing.length > 0) {
        existing.forEach(tag => tag.setAttribute('content', content))
      } else {
        const tag = document.createElement('meta')
        tag.setAttribute('property', name)
        tag.setAttribute('content', content)
        document.head.appendChild(tag)
      }
    }

    setTwitterMeta('twitter:title', pageTitle)
    setTwitterMeta('twitter:description', pageDesc)
    setTwitterMeta('twitter:image', pageImage)
    setTwitterMeta('twitter:url', canonicalUrl)
    setTwitterMeta('twitter:card', 'summary_large_image')

    // 1. Dynamic Schema.org JSON-LD (BlogPosting / Article)
    const blogSchemaId = 'blog-post-schema'
    let blogSchemaScript = document.getElementById(blogSchemaId)
    if (!blogSchemaScript) {
      blogSchemaScript = document.createElement('script')
      blogSchemaScript.setAttribute('id', blogSchemaId)
      blogSchemaScript.setAttribute('type', 'application/ld+json')
      document.head.appendChild(blogSchemaScript)
    }

    const blogSchemaData = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.title,
      "image": [pageImage],
      "datePublished": "2026-08-01T08:00:00+05:00",
      "dateModified": new Date().toISOString(),
      "author": [{
        "@type": "Organization",
        "name": "H&Q Design Services",
        "url": "https://www.hqdesignservices.com/"
      }],
      "publisher": {
        "@type": "Organization",
        "name": "H&Q Design Services",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.hqdesignservices.com/favicon.png"
        }
      },
      "description": pageDesc,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": canonicalUrl
      }
    }
    blogSchemaScript.textContent = JSON.stringify(blogSchemaData, null, 2)

    // 2. Dynamic Schema.org JSON-LD (BreadcrumbList)
    const breadcrumbSchemaId = 'breadcrumb-schema'
    let breadcrumbScript = document.getElementById(breadcrumbSchemaId)
    if (!breadcrumbScript) {
      breadcrumbScript = document.createElement('script')
      breadcrumbScript.setAttribute('id', breadcrumbSchemaId)
      breadcrumbScript.setAttribute('type', 'application/ld+json')
      document.head.appendChild(breadcrumbScript)
    }

    const breadcrumbData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.hqdesignservices.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Architectural Guides",
          "item": "https://www.hqdesignservices.com/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": post.title,
          "item": canonicalUrl
        }
      ]
    }
    breadcrumbScript.textContent = JSON.stringify(breadcrumbData, null, 2)

    // 3. Dynamic Schema.org JSON-LD (FAQPage)
    const faqSchemaId = 'faq-schema'
    let faqScript = document.getElementById(faqSchemaId)
    if (!faqScript) {
      faqScript = document.createElement('script')
      faqScript.setAttribute('id', faqSchemaId)
      faqScript.setAttribute('type', 'application/ld+json')
      document.head.appendChild(faqScript)
    }

    const faqData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": `How long does it take to complete architectural drawings for ${post.keyword || post.title}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Standard 2D architectural blueprints and submission drawings take 7 to 10 working days. A complete turnkey package with 4K 3D elevations, structural vetting, and MEP layouts takes approximately 2 to 3 weeks."
          }
        },
        {
          "@type": "Question",
          "name": `Will H&Q Design Services manage municipal map approval with DHA / LDA?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Our PCATP registered architects handle the full submission documentation, structural stability certificate, and liaison with building control authorities to guarantee NOC clearance."
          }
        },
        {
          "@type": "Question",
          "name": `Can the layout of ${post.keyword || post.title} be customized for a rental upper portion?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we design flexible double-unit layouts with separate exterior staircase access, individual electricity/gas meter provisions, and independent kitchen setups to maximize rental yields."
          }
        }
      ]
    }
    faqScript.textContent = JSON.stringify(faqData, null, 2)
  }
})

// Cleanup schemas on unmount
onUnmounted(() => {
  ['blog-post-schema', 'breadcrumb-schema', 'faq-schema'].forEach(id => {
    const el = document.getElementById(id)
    if (el) el.remove()
  })
})

const defaultContent = `
  <p>
    Building a dream villa or remodeling a commercial space in Lahore requires combining contemporary aesthetics with local municipal guidelines. In this guide, our senior architects walk you through essential design considerations.
  </p>
  <h3>Floor Plan Optimization &amp; Bylaw Compliance</h3>
  <p>
    In societies like DHA and Bahria Town Lahore, structural setbacks, height restrictions, and ventilation shafts must be strictly calculated. Our team creates precise 2D blueprints ensuring immediate municipal approval.
  </p>
  <h3>4K 3D Photorealistic Visualizations</h3>
  <p>
    Before ground excavation begins, seeing 3D photorealistic renderings of your villa facade and interior rooms prevents costly material alterations.
  </p>
  <h3>Luxury Interior Material Selection</h3>
  <p>
    From Italian Statuario marble to custom rosewood cabinetry, selecting durable yet luxurious materials ensures your living space maintains timeless elegance for decades to come.
  </p>
`
</script>

<style scoped>
.prose-lux :deep(p) {
  margin-bottom: 1.6rem;
}

.prose-lux :deep(h2) {
  font-family: 'Libre Caslon Text', Georgia, serif;
  font-weight: 400;
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  line-height: 1.18;
  margin-top: 3.5rem;
  margin-bottom: 1.25rem;
  color: inherit;
}

.prose-lux :deep(h3) {
  font-family: 'Libre Caslon Text', Georgia, serif;
  font-weight: 400;
  font-size: clamp(1.35rem, 2.2vw, 1.75rem);
  line-height: 1.25;
  margin-top: 2.5rem;
  margin-bottom: 0.9rem;
  color: inherit;
}

.prose-lux :deep(a) {
  color: #9C7A4C;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
  transition: color 0.2s ease;
}

.dark .prose-lux :deep(a) {
  color: #F9E6B3;
}

.prose-lux :deep(blockquote) {
  margin: 2.5rem 0;
  border-left: 2px solid #9C7A4C;
  padding-left: 1.5rem;
  font-family: 'Libre Caslon Text', Georgia, serif;
  font-style: italic;
  font-size: 1.35rem;
  line-height: 1.45;
}

.prose-lux :deep(ul),
.prose-lux :deep(ol) {
  margin: 1.5rem 0;
  padding-left: 1.25rem;
}

.prose-lux :deep(li) {
  margin-bottom: 0.6rem;
}

.prose-lux :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 2rem 0;
  font-size: 0.92rem;
}

.prose-lux :deep(th),
.prose-lux :deep(td) {
  border-bottom: 1px solid #E2D8C5;
  padding: 0.75rem 0.5rem;
  text-align: left;
}

.prose-lux :deep(figure) {
  margin: 1.75rem 0 2.25rem;
}

.prose-lux :deep(figure img) {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 0.75rem;
  background-color: #EFE7D9;
  border: 1px solid rgba(226, 216, 197, 0.7);
}

.dark .prose-lux :deep(figure img) {
  background-color: #2A2723;
  border-color: rgba(255, 255, 255, 0.1);
}

.prose-lux :deep(figcaption) {
  margin-top: 0.75rem;
  font-size: 0.82rem;
  line-height: 1.5;
  color: #6B655C;
  letter-spacing: 0.01em;
}

.dark .prose-lux :deep(figcaption) {
  color: #A49C8F;
}
</style>
