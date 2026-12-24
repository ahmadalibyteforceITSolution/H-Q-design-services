import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const About = () => import('../views/About.vue')
const Services = () => import('../views/Services.vue')
const WorkWithUs = () => import('../views/WorkWithUs.vue')
const Portfolio = () => import('../views/Portfolio.vue')
const CaseStudies = () => import('../views/CaseStudies.vue')
const Blog = () => import('../views/Blog.vue')
const BlogPostDetail = () => import('../views/BlogPostDetail.vue')
const Contact = () => import('../views/Contact.vue')
const Properties = () => import('../views/Properties.vue')
const Tools = () => import('../views/Tools.vue')
const NewProjects = () => import('../views/NewProjects.vue')
const AreaGuides = () => import('../views/AreaGuides.vue')
const MarketTrends = () => import('../views/MarketTrends.vue')
const Agents = () => import('../views/Agents.vue')
const Forum = () => import('../views/Forum.vue')
const BacklinksHub = () => import('../views/BacklinksHub.vue')
const KeywordsDirectory = () => import('../views/KeywordsDirectory.vue')
const PrivacyPolicy = () => import('../views/PrivacyPolicy.vue')
const TermsOfService = () => import('../views/TermsOfService.vue')
const Disclaimer = () => import('../views/Disclaimer.vue')
const KeywordDetail = () => import('../views/KeywordDetail.vue')
const EmbedCalculator = () => import('../views/EmbedCalculator.vue')
const Reviews = () => import('../views/Reviews.vue')
const Faqs = () => import('../views/Faqs.vue')
const NotFound = () => import('../views/NotFound.vue')
const SlugResolver = () => import('../views/SlugResolver.vue')

const routes = [
  {
    path: '/',
    alias: ['/index', '/index.html', '/home'],
    name: 'Home',
    component: Home,
    meta: {
      title: 'Best Architects in Lahore - Interior & 3D House Design',
      description: 'Top architects and interior designers in Lahore offering 3D front elevations, 5 & 10 Marla and 1 Kanal house plans, luxury interiors, and turnkey building.',
      keywords: 'H&Q Design Services, Best Architect in Lahore, Interior Designer in Lahore, Architecture Company Lahore, Interior Design Services, Luxury Interior Design, Modern House Design Lahore, 3D Architectural Visualization, Architects in DHA Lahore'
    }
  },
  {
    path: '/properties',
    name: 'Properties',
    component: Properties,
    meta: {
      title: 'Properties & Houses for Sale in Pakistan (2026)',
      description: 'Browse 32+ verified 5 Marla, 10 Marla & 1 Kanal houses, plots, and commercial properties in Lahore, Islamabad, Rawalpindi & Karachi with approved bylaws.',
      keywords: 'Properties for sale Lahore, Plots in DHA Lahore, DHA Lahore houses for sale, Commercial plazas Gulberg, Bahria Town Karachi plots, verified properties, Luxury villa for sale Pakistan'
    }
  },
  {
    path: '/tools',
    name: 'Tools',
    component: Tools,
    meta: {
      title: 'House Construction Cost Calculator 2026 - Pakistan',
      description: 'Calculate 2026 grey structure and turnkey house construction costs in Pakistan with our plot finder, Marla to Sqft converter, and mortgage EMI.',
      keywords: 'House design cost Lahore, Construction cost calculator Pakistan 2026, House building cost 5 Marla, Plot finder map DHA Lahore, Area unit converter Marla to Sqft, Mortgage EMI calculator Pakistan, Grey structure cost per sqft'
    }
  },
  {
    path: '/projects',
    name: 'NewProjects',
    component: NewProjects,
    meta: {
      title: 'New Housing Projects & Installment Plans 2026 Pakistan',
      description: 'Explore LDA, CDA, and SBCA approved housing societies, corporate high-rises, and luxury apartments on installments in Lahore, Islamabad & Karachi.',
      keywords: 'New housing societies Lahore, DHA Lahore installments, DHA luxury apartments, Opal Residency flats, Islamabad new projects 2026, Off plan property booking Pakistan'
    }
  },
  {
    path: '/area-guides',
    name: 'AreaGuides',
    component: AreaGuides,
    meta: {
      title: 'DHA Lahore & Parkview City Area Guides - Building Bylaws',
      description: 'In-depth society area guides, block maps, average plot prices, possession status, and LDA/DHA building bylaws for DHA Lahore, Bahria Town & Gulberg.',
      keywords: 'Architect DHA Lahore, Interior designer DHA Lahore, DHA Lahore area guide, Bahria Town Lahore lifestyle score, Gulberg commercial rates, society price benchmarks, Lahore residential guides'
    }
  },
  {
    path: '/trends',
    name: 'MarketTrends',
    component: MarketTrends,
    meta: {
      title: 'Pakistan Property Price Index & Market Trends 2026',
      description: 'Explore 2026 Pakistan property price index charts, plot price trends, rental yields, and construction material rate forecasts in Lahore and Islamabad.',
      keywords: 'Pakistan property price index, Lahore real estate trends 2026, DHA price growth, housing market forecast Pakistan, commercial rental yield, property ROI Pakistan'
    }
  },
  {
    path: '/agents',
    name: 'Agents',
    component: Agents,
    meta: {
      title: 'Top Architects & Real Estate Consultants in Lahore',
      description: 'Connect directly with licensed PCATP architects, PEC structural engineers, luxury interior designers, and verified DHA & Bahria Town consultants.',
      keywords: 'Architects in Lahore, Professional Architect Lahore, Registered PEC engineers, Real estate agents DHA Lahore, Luxury interior designers Lahore, DHA authorized consultants, Verified property dealers'
    }
  },
  {
    path: '/forum',
    name: 'Forum',
    component: Forum,
    meta: {
      title: 'Real Estate & Construction Q&A Forum - Pakistan',
      description: 'Ask questions about plot prices, construction material rates, LDA and DHA building bylaws, and architectural floor plans answered by architects.',
      keywords: 'Real estate forum Pakistan, Construction Q&A Lahore, LDA building map approval questions, 5 Marla cost discussion, DHA bylaws forum, Property investment questions'
    }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: {
      title: 'About Our Architecture & Interior Design Studio Lahore',
      description: 'Learn about H&Q Design Services, a licensed PCATP architecture and luxury interior design studio in Lahore with PEC-registered structural engineers.',
      keywords: 'Best Architecture Firm in Lahore, Best Interior Design Company in Lahore, Professional Architect Lahore, Architecture Company Pakistan, Architectural Planning, Registered PCATP Architects Lahore, Architecture Firm Lahore'
    }
  },
  {
    path: '/design-services',
    name: 'Services',
    component: Services,
    meta: {
      title: 'Architectural, 3D Elevation & Interior Design Services',
      description: 'Full-scope architectural planning, 4K 3D front elevations, municipal map approvals, luxury interior design, and turnkey house renovation in Lahore.',
      keywords: 'Architectural Design Services, Interior Design Services, Best Interior Designer in Lahore, Commercial Interior Design Lahore, Renovation Services Lahore, 3D Rendering Services, Office Interior Design Lahore, Retail Interior Design, Villa Interior Design'
    }
  },
  {
    path: '/services',
    redirect: '/design-services'
  },
  {
    path: '/work-with-us/full-service',
    alias: ['/work-with-us'],
    name: 'WorkWithUs',
    component: WorkWithUs,
    meta: {
      title: 'Full-Service Architectural & Interior Design - Lahore',
      description: 'End-to-end architectural planning, luxury interior design, 4K 3D visualization, and turnkey construction delivery handled by one studio in Lahore.',
      keywords: 'Full-Service Architecture Lahore, Turnkey Interior Design Pakistan, H&Q Design Services, DHA Lahore Architects'
    }
  },
  {
    path: '/design-services-portfolio',
    name: 'Portfolio',
    component: Portfolio,
    meta: {
      title: '3D House Design & Front Elevation Portfolio - Lahore',
      description: 'Browse completed 5 Marla, 10 Marla, and 1 Kanal luxury villas, modern front elevations, 3D interior renders, and commercial plazas across Pakistan.',
      keywords: '3D House Design, Front Elevation Design, 3D Architectural Visualization, 5 Marla House Design, 10 Marla House Design, 1 Kanal House Design, Luxury Villa Design, Realistic Architectural Rendering, House Elevation Design'
    }
  },
  {
    path: '/portfolio',
    redirect: '/design-services-portfolio'
  },
  {
    path: '/case-studies',
    name: 'CaseStudies',
    component: CaseStudies,
    meta: {
      title: 'Architectural Case Studies & Villa Blueprints - Lahore',
      description: 'In-depth architectural case studies of 5 Marla, 10 Marla, and 1 Kanal modern and Spanish villas covering structural compliance and cost optimization.',
      keywords: 'HANDQ Case Studies, Architectural Case Studies Pakistan, Structural Calculations Lahore, Material cost savings design, Municipal Map approval rate'
    }
  },
  {
    path: '/interior-design-blog-lahore',
    name: 'Blog',
    component: Blog,
    meta: {
      title: 'Architecture, Floor Plans & Interior Design Guides',
      description: 'Explore expert architectural guides on 5 Marla to 1 Kanal floor plans, DHA and LDA bylaws, 3D front elevations, interior design, and 2026 costs.',
      keywords: 'Architecture blogs Pakistan, Real Estate design guidelines, DHA Lahore house bylaws, Bahria Town construction rules'
    }
  },
  {
    path: '/blog',
    redirect: '/interior-design-blog-lahore'
  },
  {
    path: '/blog/article-:slug',
    redirect: '/interior-design-blog-lahore'
  },
  {
    path: '/blog/:slug',
    redirect: to => `/${String(to.params.slug || '').replace(/^article-\d+-/i, '').replace(/^article-/i, '')}`
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact,
    meta: {
      title: 'Contact Architects in Lahore - Free Design Consultation',
      description: 'Book a consultation or request a design quote from top architects and interior designers in Lahore. Call or WhatsApp +92 341 688 7454 for studio fees.',
      keywords: 'Interior Designer Near Me, Architect Near Me, Interior Designer Consultation Lahore, Architect Consultation Lahore, Interior Design Quotation Lahore, House Design Cost Lahore, Interior Designer Charges Lahore, Architect Fees Lahore, Hire Interior Designer Lahore, Hire Architect Lahore'
    }
  },
  {
    path: '/partners',
    name: 'Partners',
    component: BacklinksHub,
    meta: {
      title: 'Engineering Partners & Building Material Collaborations',
      description: 'Explore verified architectural engineering partners, Grade 60 steel and cement manufacturers, luxury sanitary brands, and real estate associates.',
      keywords: 'architecture partners, engineering consultants Lahore, building material suppliers, construction partners Pakistan',
      noindex: true
    }
  },
  {
    path: '/keywords-directory',
    name: 'KeywordsDirectory',
    component: KeywordsDirectory,
    meta: {
      title: 'Architecture & House Construction Glossary - Pakistan',
      description: 'Comprehensive architectural glossary and planning directory covering 3 Marla to 4 Kanal layouts, 3D elevations, structural engineering, and 2026 costs.',
      keywords: 'architecture glossary, construction terminology Lahore, house planning standards, building bylaws Pakistan',
      noindex: true
    }
  },
  {
    path: '/keywords/:slug',
    redirect: to => `/${String(to.params.slug || '').replace(/^article-\d+-/i, '').replace(/^article-/i, '')}`
  },
  {
    path: '/keyword/:slug',
    redirect: to => `/${String(to.params.slug || '').replace(/^article-\d+-/i, '').replace(/^article-/i, '')}`
  },
  {
    path: '/privacy-policy',
    name: 'PrivacyPolicy',
    component: PrivacyPolicy,
    meta: {
      title: 'Privacy Policy - Data Protection & AdSense Disclosure',
      description: 'Learn how H&Q Design Services collects, uses, and protects visitor data, including Google AdSense, DoubleClick cookies, analytics, and user rights.',
      keywords: 'privacy policy, H&Q design services privacy, cookies disclosure, user privacy'
    }
  },
  {
    path: '/terms-of-service',
    name: 'TermsOfService',
    component: TermsOfService,
    meta: {
      title: 'Terms of Service - Architectural Drawings & Estimates',
      description: 'Terms and conditions governing architectural drawings, 3D elevation modeling, turnkey cost estimates, and website usage for H&Q Design Services.',
      keywords: 'terms of service, architectural terms, legal conditions H&Q'
    }
  },
  {
    path: '/disclaimer',
    name: 'Disclaimer',
    component: Disclaimer,
    meta: {
      title: 'Website Disclaimer - Construction Cost & Bylaws Guide',
      description: 'Official disclaimers covering house construction cost estimates, material price fluctuations, municipal building approvals, and property listings.',
      keywords: 'disclaimer, construction cost estimate disclaimer, architectural bylaws disclaimer'
    }
  },
  {
    path: '/embed/calculator',
    name: 'EmbedCalculator',
    component: EmbedCalculator,
    meta: {
      title: '2026 House Construction Cost Calculator Widget',
      description: 'Embeddable 2026 Pakistan house construction cost calculator widget for real estate websites, builders, and property portals with live rates.',
      hideHeaderFooter: true,
      noindex: true
    }
  },
  {
    path: '/reviews',
    name: 'Reviews',
    component: Reviews,
    meta: {
      title: 'Verified 5.0-Star Client Reviews - Architects in Lahore',
      description: 'Read verified 5.0-star Google client reviews for H&Q Design Services Lahore, praising our 3D front elevations, house floor plans, and turnkey building.',
      keywords: 'H&Q Design Services reviews, Google reviews H&Q, best architects in Lahore reviews, architect rating Lahore, architectural firm reviews DHA Lahore'
    }
  },
  {
    path: '/faqs',
    name: 'Faqs',
    component: Faqs,
    meta: {
      title: 'Architecture & House Construction FAQs - Lahore 2026',
      description: 'Answers from PCATP architects on 2026 Lahore house construction costs, DHA and LDA building bylaws, 3D elevation pricing, turnkey timelines, and remote work.',
      keywords: 'house construction FAQs Lahore, architect fees Pakistan, DHA Lahore bylaws FAQ, 3D elevation cost Pakistan, remote house design overseas Pakistanis'
    }
  },
  {
    path: '/:slug',
    name: 'SlugResolver',
    component: SlugResolver,
    meta: {
      title: 'Architectural Design & House Construction Guide',
      description: 'Detailed architectural analysis, 3D elevation tips, and house layout recommendations from senior PCATP architects in Lahore, Pakistan.',
      keywords: 'Architectural design advice, house construction guide, Pakistan real estate layouts'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
    meta: {
      title: 'Page Not Found (404) - Architecture & Design Studio',
      description: 'The requested page could not be found. Browse our architectural portfolio, 3D house design services, cost calculator, and blog guides.',
      noindex: true
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 100
      }
    }
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Dynamic Canonical Tag & Meta Management Guard for 100% SEO Indexing
router.afterEach(async (to) => {
  const envUrl = import.meta.env.VITE_SITE_URL
  const baseUrl = (envUrl && !envUrl.includes('vercel.app')) ? envUrl.replace(/\/$/, '') : 'https://www.hqdesignservices.com'
  const cleanPath = to.path === '/' ? '/' : to.path.replace(/\/+$/, '')
  let canonicalUrl = `${baseUrl}${cleanPath}`

  // Ensure Meta Robots tag respects noindex for thin/utility/404 routes
  let robotsMeta = document.querySelector('meta[name="robots"]')
  if (!robotsMeta) {
    robotsMeta = document.createElement('meta')
    robotsMeta.setAttribute('name', 'robots')
    document.head.appendChild(robotsMeta)
  }
  if (to.meta?.noindex) {
    robotsMeta.setAttribute('content', 'noindex, follow')
  } else {
    robotsMeta.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
  }

  const sanitizeMetaTitle = (raw, max = 60) => {
    let clean = String(raw || '')
      .replace(/\s*\|\s*/g, ' - ')
      .replace(/\b(H&Q|H\s*&\s*Q|HANDQ)\s*(Design\s*Services)?\b/gi, '')
      .replace(/\s*[-–—:]\s*$/g, '')
      .replace(/\s+/g, ' ')
      .trim()
    if (!clean) clean = 'Architectural Design & Interior Guide - Lahore'
    if (clean.length <= max) return clean
    const cut = clean.slice(0, max).replace(/\s+\S*$/, '').replace(/[\s,:\-–—]+$/g, '').trim()
    return cut || clean.slice(0, max).trim()
  }

  let resolvedTitle = to.meta?.title ? sanitizeMetaTitle(to.meta.title, 60) : 'Best Architects in Lahore - Interior & 3D House Design'
  let resolvedDesc = to.meta?.description || ''
  let resolvedKeywords = to.meta?.keywords || ''

  // Dynamic Root Slug metadata resolution (Blog post vs Keyword page vs 404)
  if ((to.name === 'SlugResolver' || to.name === 'BlogPostDetail') && to.params.slug) {
    const { allBlogs } = await import('../data/blogData.js')
    const rawSlug = String(to.params.slug)
    const cleanSlug = rawSlug.replace(/^article-\d+-/i, '').replace(/^article-/i, '')
    const matchedPost = allBlogs.find(b => b.slug === rawSlug) || allBlogs.find(b => b.slug === cleanSlug)
    if (matchedPost) {
      resolvedTitle = sanitizeMetaTitle(matchedPost.metaTitle || matchedPost.title, 60)
      resolvedDesc = matchedPost.metaDescription || matchedPost.excerpt || resolvedDesc
      resolvedKeywords = [matchedPost.keyword, matchedPost.category, 'Architecture Lahore', 'Pakistan'].filter(Boolean).join(', ')
      canonicalUrl = `${baseUrl}/${matchedPost.slug}`
    } else {
      const { getKeywordBySlug, slugifyKeyword } = await import('../data/keywordsData.js')
      const kw = getKeywordBySlug(rawSlug) || getKeywordBySlug(cleanSlug)
      if (kw) {
        const slug = slugifyKeyword(kw)
        const cleanKw = kw.replace(/\b(H&Q|H\s*&\s*Q|HANDQ)\s*(Design\s*Services)?\b/gi, 'Studio').replace(/\s+/g, ' ').trim()
        let finalTitle = `${cleanKw} - Plans & Cost Guide`
        if (finalTitle.length > 60) finalTitle = `${cleanKw} - Design Guide`
        if (finalTitle.length > 60) finalTitle = sanitizeMetaTitle(cleanKw, 60)
        resolvedTitle = sanitizeMetaTitle(finalTitle, 60)
        const fullDesc = `Explore 2026 floor plans, 3D elevations, and construction cost guides for ${cleanKw} in Pakistan.`
        resolvedDesc = fullDesc.length <= 160
          ? fullDesc
          : `2026 architectural plans, 3D elevations, and cost estimates for ${cleanKw}.`
        resolvedKeywords = `${cleanKw}, Architecture Lahore, Pakistan`
        canonicalUrl = `${baseUrl}/${slug}`
        robotsMeta.setAttribute('content', 'noindex, follow')
      } else {
        robotsMeta.setAttribute('content', 'noindex, follow')
        canonicalUrl = `${baseUrl}/blog`
      }
    }
  }

  // Update Page Title & Meta Title
  if (resolvedTitle) {
    document.title = resolvedTitle
    let titleMeta = document.querySelector('meta[name="title"]')
    if (!titleMeta) {
      titleMeta = document.createElement('meta')
      titleMeta.setAttribute('name', 'title')
      document.head.appendChild(titleMeta)
    }
    titleMeta.setAttribute('content', resolvedTitle)
  }

  // Update Meta Description
  if (resolvedDesc) {
    let descMeta = document.querySelector('meta[name="description"]')
    if (!descMeta) {
      descMeta = document.createElement('meta')
      descMeta.setAttribute('name', 'description')
      document.head.appendChild(descMeta)
    }
    descMeta.setAttribute('content', resolvedDesc)
  }

  // Update Meta Keywords
  if (resolvedKeywords) {
    let keywordsMeta = document.querySelector('meta[name="keywords"]')
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta')
      keywordsMeta.setAttribute('name', 'keywords')
      document.head.appendChild(keywordsMeta)
    }
    keywordsMeta.setAttribute('content', resolvedKeywords)
  }

  // Update OpenGraph & Twitter tags (handles both property="twitter:*" and name="twitter:*")
  if (resolvedTitle) {
    let ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', resolvedTitle)
    document.querySelectorAll('meta[property="twitter:title"], meta[name="twitter:title"]').forEach(el => {
      el.setAttribute('content', resolvedTitle)
    })
  }
  if (resolvedDesc) {
    let ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc) ogDesc.setAttribute('content', resolvedDesc)
    document.querySelectorAll('meta[property="twitter:description"], meta[name="twitter:description"]').forEach(el => {
      el.setAttribute('content', resolvedDesc)
    })
  }
  let ogUrl = document.querySelector('meta[property="og:url"]')
  if (ogUrl) ogUrl.setAttribute('content', canonicalUrl)
  document.querySelectorAll('meta[property="twitter:url"], meta[name="twitter:url"]').forEach(el => {
    el.setAttribute('content', canonicalUrl)
  })

  // Ensure Link Canonical Tag is strictly present and matches current route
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

  // Dynamic Schema.org JSON-LD injection
  const schemaId = 'dynamic-page-schema'
  let schemaScript = document.getElementById(schemaId)
  if (!schemaScript) {
    schemaScript = document.createElement('script')
    schemaScript.setAttribute('id', schemaId)
    schemaScript.setAttribute('type', 'application/ld+json')
    document.head.appendChild(schemaScript)
  }

  let schemaData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": resolvedTitle,
    "description": resolvedDesc,
    "url": canonicalUrl,
    "isPartOf": {
      "@type": "WebSite",
      "name": "H&Q Design Services",
      "url": `${baseUrl}/`
    }
  }

  if (to.path === '/reviews') {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "ArchitecturalService",
      "name": "H&Q Design Services Reviews & Ratings",
      "url": canonicalUrl
    }
  } else if (to.path === '/contact') {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": to.meta?.title,
      "description": to.meta?.description,
      "url": canonicalUrl,
      "mainEntity": {
        "@type": "ArchitecturalService",
        "name": "H&Q Design Services",
        "telephone": ["+923416887454"],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Topaz Block, Park View City & DHA Lahore Studio",
          "addressLocality": "Lahore",
          "addressRegion": "Punjab",
          "postalCode": "54000",
          "addressCountry": "PK"
        }
      }
    }
  } else if (to.path === '/about') {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": to.meta?.title,
      "description": to.meta?.description,
      "url": canonicalUrl
    }
  } else if (to.path === '/faqs') {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "name": to.meta?.title,
      "url": canonicalUrl,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the 2026 house construction cost in Lahore for 5 Marla, 10 Marla, and 1 Kanal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In 2026, grey structure rates in Lahore average PKR 2,900–3,400 per sq. ft., while A-category turnkey finishing ranges from PKR 5,500–6,600 per sq. ft. (A+ designer luxury: PKR 7,200–9,200 per sq. ft.)."
          }
        },
        {
          "@type": "Question",
          "name": "Do you handle DHA Lahore, Bahria Town, and LDA building map approvals?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Our licensed PCATP architects and PEC-registered structural engineers prepare complete 2D submission drawings, structural stability sets, and MEP layouts compliant with DHA Lahore, Bahria Town, Park View City, and LDA bylaws."
          }
        },
        {
          "@type": "Question",
          "name": "Can overseas Pakistanis work with H&Q Design Services remotely?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We serve overseas clients in the UAE, Saudi Arabia, UK, USA, and Canada with live Zoom/WhatsApp design reviews, 4K 3D elevations, complete BOQs, and weekly dated site supervision reports."
          }
        }
      ]
    }
  } else if (to.path === '/design-services') {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": to.meta?.title,
      "description": to.meta?.description,
      "url": canonicalUrl,
      "provider": {
        "@type": "ArchitecturalService",
        "name": "H&Q Design Services",
        "telephone": ["+923416887454"],
        "url": `${baseUrl}/`
      }
    }
  }

  schemaScript.textContent = JSON.stringify(schemaData, null, 2)

  // Google Analytics 4 (gtag.js) SPA pageview tracking
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('config', 'G-6D1G26RD80', {
      page_path: to.fullPath,
      page_title: document.title
    })
  }
})

export default router
