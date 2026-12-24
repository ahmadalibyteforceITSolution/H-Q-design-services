import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { allBlogs, getCategoryForKeyword, generateArticleContent, architectureImages, toTitleCase } from '../src/data/blogData.js'
import { userGscSlugs } from './gsc-urls.js'
import { homePageData } from './static-home.js'
import { staticPagesDetailed } from './static-pages-data.js'
import { allFlatKeywords, slugifyKeyword, topKeywordsData, keywordClusterMap } from '../src/data/keywordsData.js'
import { propertiesData } from '../src/data/propertiesData.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const distDir = path.join(__dirname, '../dist')

const baseTemplatePath = path.join(distDir, 'index.html')
if (!fs.existsSync(baseTemplatePath)) {
  console.error('dist/index.html not found! Run vite build first.')
  process.exit(1)
}

const baseTemplate = fs.readFileSync(baseTemplatePath, 'utf8')

const escapeXml = (str) => {
  if (!str) return ''
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

const optimizeTitle = (rawTitle, max = 60) => {
  let clean = String(rawTitle || '')
    .replace(/\s*\|\s*/g, ' - ')
    .replace(/\b(H&Q|H\s*&\s*Q|HANDQ)\s*(Design\s*Services)?\b/gi, '')
    .replace(/\s*[-–—:]\s*$/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (escapeXml(clean).length <= max) return clean

  let cut = clean.slice(0, max)
  while (cut.length > 5 && escapeXml(cut).length > max) {
    cut = cut.replace(/\s+\S*$/, '')
    if (cut.length >= max) {
      cut = cut.slice(0, cut.length - 1)
    }
  }
  return cut.replace(/[\s,:\-–—]+$/g, '').trim()
}

console.log('Starting comprehensive pre-rendering for Google AdSense compliance & high-value content...')

const seenCanonicals = new Map()

// Helper to write html file into target directory or root
const renderPage = (routePath, pageTitle, pageDesc, canonicalUrl, pageImage, pageContentHtml, extraHeadHtml = '', pageKeywords = '') => {
  if (seenCanonicals.has(canonicalUrl)) {
    console.warn(`[SEO WARNING] Duplicate canonical URL detected: "${canonicalUrl}" used by "${routePath}" and already used by "${seenCanonicals.get(canonicalUrl)}"`)
  } else {
    seenCanonicals.set(canonicalUrl, routePath)
  }

  let html = baseTemplate

  // Replace Title
  const titleTag = `<title>${escapeXml(pageTitle)}</title>`
  html = html.replace(/<title>.*?<\/title>/s, titleTag)

  // Replace Title Meta
  html = html.replace(/<meta name="title" content=".*?"\s*\/?>/i, `<meta name="title" content="${escapeXml(pageTitle)}">`)

  // Replace Meta Description
  html = html.replace(/<meta name="description" content=".*?"\s*\/?>/i, `<meta name="description" content="${escapeXml(pageDesc)}">`)

  // Replace Meta Keywords if provided
  if (pageKeywords) {
    const keywordsTag = `<meta name="keywords" content="${escapeXml(pageKeywords)}">`
    if (/<meta name="keywords" content=".*?"\s*\/?>/i.test(html)) {
      html = html.replace(/<meta name="keywords" content=".*?"\s*\/?>/i, keywordsTag)
    } else {
      html = html.replace('</head>', `  ${keywordsTag}\n</head>`)
    }
  }

  // Inject Canonical Tag
  const canonicalTag = `<link rel="canonical" href="${escapeXml(canonicalUrl)}">`
  if (html.includes('<link rel="canonical"')) {
    html = html.replace(/<link rel="canonical" href=".*?"\s*\/?>/i, canonicalTag)
  } else if (html.includes('<!-- Dynamic Canonical Tag')) {
    html = html.replace(/<!-- Dynamic Canonical Tag.*?-->/i, canonicalTag)
  } else {
    html = html.replace('</head>', `  ${canonicalTag}\n</head>`)
  }

  // Replace Open Graph Tags (Facebook & Pinterest Rich Pins)
  const ogType = routePath && allBlogs.some(b => b.slug === routePath) ? 'article' : 'website'
  html = html.replace(/<meta property="og:type" content=".*?"\s*\/?>/i, `<meta property="og:type" content="${ogType}">`)
  html = html.replace(/<meta property="og:title" content=".*?"\s*\/?>/i, `<meta property="og:title" content="${escapeXml(pageTitle)}">`)
  html = html.replace(/<meta property="og:description" content=".*?"\s*\/?>/i, `<meta property="og:description" content="${escapeXml(pageDesc)}">`)
  html = html.replace(/<meta property="og:url" content=".*?"\s*\/?>/i, `<meta property="og:url" content="${escapeXml(canonicalUrl)}">`)
  if (pageImage) {
    html = html.replace(/<meta property="og:image" content=".*?"\s*\/?>/i, `<meta property="og:image" content="${escapeXml(pageImage)}">`)
    html = html.replace(/<meta property="og:image:alt" content=".*?"\s*\/?>/i, `<meta property="og:image:alt" content="${escapeXml(pageTitle)}">`)
  }

  // Replace Twitter Tags
  html = html.replace(/<meta property="twitter:title" content=".*?"\s*\/?>/i, `<meta property="twitter:title" content="${escapeXml(pageTitle)}">`)
  html = html.replace(/<meta property="twitter:description" content=".*?"\s*\/?>/i, `<meta property="twitter:description" content="${escapeXml(pageDesc)}">`)
  html = html.replace(/<meta property="twitter:url" content=".*?"\s*\/?>/i, `<meta property="twitter:url" content="${escapeXml(canonicalUrl)}">`)
  if (pageImage) {
    html = html.replace(/<meta property="twitter:image" content=".*?"\s*\/?>/i, `<meta property="twitter:image" content="${escapeXml(pageImage)}">`)
  }

  const isHome = !routePath || routePath === '/'

  // Strip duplicated homepage-only JSON-LD blocks on subpages to keep <head> lean and text-to-HTML ratio high
  if (!isHome) {
    html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '')
  }

  // Inject Extra Head HTML (JSON-LD schemas)
  if (extraHeadHtml) {
    html = html.replace('</head>', `${extraHeadHtml}\n</head>`)
  }

  // Inject Pre-rendered Shell into #app (pixel-matching Tecture hero for '/', empty for subpages)
  // and place full semantic SEO HTML inside <noscript> so users never see unstyled default content onload.
  const homeHeroShell = `
    <div class="min-h-screen flex flex-col bg-[#20201D] text-slate-100 font-sans">
      <header class="sticky top-0 left-0 right-0 z-50 bg-[#20201D]/95 border-b border-white/10 shadow-2xl">
        <div class="bg-[#20201D] text-slate-300 py-2 px-3 sm:px-6 text-[11px] border-b border-white/5">
          <div class="max-w-[1440px] mx-auto flex items-center justify-between gap-2">
            <span class="font-extrabold text-white text-xs tracking-wider">H&amp;Q DESIGN SERVICES <span class="text-[#F9E6B3] ml-1.5 font-semibold">ARCHITECTURE</span></span>
            <span class="hidden sm:inline-flex text-[#F9E6B3] font-bold">Direct WhatsApp Desk: 0341-6887454</span>
          </div>
        </div>
        <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <span class="text-sm font-black tracking-wider text-white">H&amp;Q STUDIO</span>
          <nav class="hidden lg:flex items-center gap-6 text-xs font-bold text-slate-200 uppercase tracking-wider">
            <a href="/">Home</a>
            <a href="/services">Services</a>
            <a href="/portfolio">Portfolio</a>
            <a href="/tools">Calculator</a>
            <a href="/properties">Properties</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
      </header>
      <main class="flex-1 w-full bg-[#20201D]">
        <section class="w-full relative min-h-screen flex flex-col justify-between border-b border-white/10 overflow-hidden bg-[#20201D]">
          <div class="absolute inset-0 z-0">
            <img src="/images/portfolio/hero_landmark_building.webp" alt="Best Architects in Lahore - Interior &amp; 3D House Design" width="1920" height="1080" fetchpriority="high" decoding="async" class="w-full h-full object-cover object-center" />
            <div class="absolute inset-0 bg-gradient-to-r from-[#20201D]/95 via-[#20201D]/80 to-[#20201D]/50 pointer-events-none"></div>
            <div class="absolute inset-0 bg-gradient-to-t from-[#20201D] via-transparent to-[#20201D]/70 pointer-events-none"></div>
          </div>
          <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6 sm:pt-8 relative z-10">
            <span class="tecture-tag text-[#F9E6B3] inline-flex items-center gap-2 bg-[#20201D]/80 px-3.5 py-1.5 rounded-full border border-white/10">
              <span>ARCHITECTURAL DESIGN &amp; BLUEPRINTS</span>
            </span>
          </div>
          <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-6 sm:py-8 my-auto">
            <div class="max-w-3xl space-y-4 sm:space-y-6">
              <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tight text-white leading-[1.1]">
                <span class="block">Visionary Architectural</span>
                <span class="block text-[#F9E6B3]">Design &amp; Engineering Services</span>
              </h1>
              <p class="text-slate-200 text-base sm:text-lg lg:text-xl font-medium leading-relaxed max-w-2xl">
                Recognized among the best architects in Lahore, our licensed PCATP architects and PEC structural engineers deliver visionary architectural design, luxury interior design, and 3D house design for 5 Marla, 10 Marla, 1 Kanal, and 2 Kanal villas with LDA and DHA approved submission drawings.
              </p>
              <div class="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
                <a href="/contact" class="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#F9E6B3] text-[#20201D] text-xs sm:text-sm font-extrabold tracking-wider uppercase">Book Free Consultation</a>
                <a href="/services" class="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full border border-[#F9E6B3]/60 text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase bg-black/30">Explore All Services</a>
              </div>
            </div>
          </div>
        </section>
        ${pageContentHtml}
      </main>
    </div>
  `
  const appContainer = isHome
    ? `<div id="app" class="flex-1 flex flex-col min-h-screen">${homeHeroShell}</div>`
    : `<div id="app" class="flex-1 flex flex-col min-h-screen"></div>\n    <noscript>${pageContentHtml}</noscript>`
  html = html.replace(/<div id="app" class="flex-1 flex flex-col min-h-screen"><\/div>/i, appContainer)

  // Trim HTML comments and excessive blank/indent whitespace to improve text-to-HTML ratio
  html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/\n\s+/g, '\n')

  // Write to destination
  if (!routePath || routePath === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8')
  } else {
    const targetDir = path.join(distDir, routePath)
    fs.mkdirSync(targetDir, { recursive: true })
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8')

    // Also write dist/${routePath}.html for Vercel cleanUrls support
    const htmlFilePath = path.join(distDir, `${routePath}.html`)
    fs.mkdirSync(path.dirname(htmlFilePath), { recursive: true })
    fs.writeFileSync(htmlFilePath, html, 'utf8')
  }
}

// 1. Pre-render Root Homepage (dist/index.html) with Rich Semantic HTML
renderPage('/', homePageData.title, homePageData.desc, 'https://www.hqdesignservices.com/', 'https://www.hqdesignservices.com/logo.png', homePageData.body)

const sharedInternalLinkingHtml = `
<section>
<h2>H&amp;Q Design Services — Licensed Architects &amp; Interior Designers in Lahore</h2>
<p>H&amp;Q Design Services (HANDQ) is a PCATP-registered architectural studio and PEC-affiliated structural engineering firm serving homeowners, real estate investors, and commercial developers across DHA Lahore, Bahria Town Lahore, Park View City, Gulberg, Model Town, Islamabad, and overseas Pakistani clients in the UAE, Saudi Arabia, UK, USA, and Canada.</p>
<p>Our full-scope residential and commercial packages cover 5 Marla (25x45), 10 Marla (35x65), 1 Kanal (50x90), and 2 Kanal luxury house floor plans, 4K photorealistic 3D front elevations, DHA and LDA municipal submission drawings, structural framing and MEP working sets, bespoke residential and corporate interior design, and transparent turnkey construction management with itemized Bills of Quantities (BOQ).</p>
<nav aria-label="Studio Resources">
<a href="/services">Architectural &amp; Interior Services</a> ·
<a href="/work-with-us/full-service">Full-Service Architecture</a> ·
<a href="/portfolio">3D Front Elevation &amp; Villa Portfolio</a> ·
<a href="/case-studies">Villa Case Studies</a> ·
<a href="/tools">2026 House Construction Cost Calculator</a> ·
<a href="/interior-design-blog-lahore">Lahore Interior &amp; Architecture Blog</a> ·
<a href="/trends">Pakistan Property Price Index</a> ·
<a href="/projects">New Housing Projects 2026</a> ·
<a href="/agents">Approved Architects &amp; Engineers</a> ·
<a href="/faqs">Architecture &amp; Construction FAQs</a> ·
<a href="/reviews">Verified 5.0-Star Client Reviews</a> ·
<a href="/contact">Book Free Consultation (0341-6887454)</a>
</nav>
</section>
`

// 2. Pre-render Core Static Pages (Skip thin/doorway routes for AdSense compliance)
const excludedStaticRoutes = new Set(['keywords-directory', 'partners', 'forum'])
staticPagesDetailed.filter(p => !excludedStaticRoutes.has(p.route)).forEach(p => {
  const canonicalUrl = `https://www.hqdesignservices.com/${p.route}`
  let mainBody = p.body
  let extraHeadHtml = ''

  if (p.route === 'reviews') {
    const reviewsSchema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "H&Q Design Services Google Reviews & Ratings",
      "url": canonicalUrl,
      "telephone": ["+923416887454"]
    }
    extraHeadHtml = `<script type="application/ld+json">${JSON.stringify(reviewsSchema)}</script>`
  } else if (p.route === 'services') {
    const servicesSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Architectural & Interior Design Services Lahore",
      "url": canonicalUrl,
      "provider": {
        "@type": "LocalBusiness",
        "name": "H&Q Design Services",
        "telephone": ["+923416887454"],
        "url": "https://www.hqdesignservices.com/"
      }
    }
    extraHeadHtml = `<script type="application/ld+json">${JSON.stringify(servicesSchema)}</script>`
  } else if (p.route === 'contact') {
    const contactSchema = {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": p.title,
      "description": p.desc,
      "url": canonicalUrl,
      "mainEntity": {
        "@type": "LocalBusiness",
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
    extraHeadHtml = `<script type="application/ld+json">${JSON.stringify(contactSchema)}</script>`
  } else if (p.route === 'interior-design-blog-lahore') {
    const blogLinksList = allBlogs.map(b =>
      `<li><a href="/${b.slug}">${escapeXml(b.title)}</a> — ${escapeXml(b.excerpt)}</li>`
    ).join('\n')
    mainBody = `${mainBody}\n<section><h2>All Lahore Architecture, Interior Design &amp; Construction Guides (${allBlogs.length})</h2><ul>${blogLinksList}</ul></section>`
  } else if (p.route === 'keywords-directory') {
    const dirSchema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Architecture, Construction & Design Glossary - Pakistan",
      "url": canonicalUrl,
      "mainEntity": {
        "@type": "DefinedTermSet",
        "name": "Architecture & Real Estate Terminology Pakistan",
        "hasDefinedTerm": keywordClusterMap.map(c => ({
          "@type": "DefinedTerm",
          "name": c.name,
          "description": c.description,
          "url": `https://www.hqdesignservices.com${c.targetPage}`
        }))
      }
    }
    extraHeadHtml = `<script type="application/ld+json">${JSON.stringify(dirSchema)}</script>`

    let clustersHtml = `
      <div class="space-y-4">
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Targeted Keyword Strategy Hub (10 Core Pillars)</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${keywordClusterMap.map(cluster => `
            <div class="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
              <div class="flex items-center justify-between">
                <h3 class="font-extrabold text-slate-900 dark:text-white text-base">${escapeXml(cluster.name)}</h3>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-white dark:bg-slate-900 text-[#20201D]">${escapeXml(cluster.intent)}</span>
              </div>
              <p class="text-xs text-slate-600 dark:text-slate-400">${escapeXml(cluster.description)}</p>
              <div class="flex flex-wrap gap-1.5 pt-1">
                ${cluster.keywords.slice(0, 5).map(kw => `
                  <a href="/keywords/${slugifyKeyword(kw)}" class="px-2 py-1 rounded bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[#20201D]">
                    ${escapeXml(kw)}
                  </a>
                `).join('')}
              </div>
              <div class="pt-2 border-t border-slate-200 dark:border-slate-700">
                <a href="${cluster.targetPage}" class="text-xs font-bold text-[#20201D]">Explore ${escapeXml(cluster.targetPageLabel)} →</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `

    let categoriesHtml = ''
    topKeywordsData.forEach(cat => {
      categoriesHtml += `
        <div class="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-4">
          <h2 class="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-between">
            <span>${escapeXml(cat.category)}</span>
            <span class="text-xs text-[#20201D] font-bold">(${cat.keywords.length} Topics)</span>
          </h2>
          <p class="text-xs text-slate-600 dark:text-slate-400">${escapeXml(cat.description)}</p>
          <div class="flex flex-wrap gap-2 pt-2">
            ${cat.keywords.map(kw => `
              <a href="/keywords/${slugifyKeyword(kw)}" class="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#20201D] hover:border-[#20201D] transition-all">
                ${escapeXml(kw)}
              </a>
            `).join('')}
          </div>
        </div>
      `
    })
    mainBody = `
      <div class="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Architecture & Construction Knowledge Index</h1>
        <p class="text-base text-slate-600 dark:text-slate-300 max-w-3xl">Comprehensive architectural glossary and spatial planning resource covering 3 Marla to 4 Kanal layouts, 3D elevations, structural engineering, and construction costs in Pakistan.</p>
        ${clustersHtml}
        <div class="space-y-6 pt-6">
          ${categoriesHtml}
        </div>
      </div>
    `
  } else if (p.route === 'properties') {
    const propertiesSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Verified Properties & Houses for Sale in Pakistan 2026",
      "description": "Explore 32+ verified residential and commercial properties, plots, and luxury houses across Lahore, Islamabad, Rawalpindi, and Karachi with approved municipal bylaws.",
      "numberOfItems": propertiesData.length,
      "itemListElement": propertiesData.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "RealEstateListing",
          "name": item.title,
          "description": item.description,
          "url": `https://www.hqdesignservices.com/properties`,
          "image": item.images && item.images.length > 0 ? item.images[0] : "https://www.hqdesignservices.com/logo.png",
          "offers": {
            "@type": "Offer",
            "price": item.numericPrice || 0,
            "priceCurrency": "PKR",
            "availability": "https://schema.org/InStock"
          },
          "address": {
            "@type": "PostalAddress",
            "streetAddress": item.location,
            "addressLocality": item.city,
            "addressRegion": item.city === 'Karachi' ? 'Sindh' : (item.city === 'Islamabad' ? 'Islamabad Capital Territory' : 'Punjab'),
            "addressCountry": "PK"
          }
        }
      }))
    }
    extraHeadHtml = `<script type="application/ld+json">${JSON.stringify(propertiesSchema)}</script>`

    const cityStats = [
      { name: 'All Pakistan', count: propertiesData.length },
      { name: 'Lahore', count: propertiesData.filter(x => x.city === 'Lahore').length },
      { name: 'Islamabad', count: propertiesData.filter(x => x.city === 'Islamabad').length },
      { name: 'Rawalpindi', count: propertiesData.filter(x => x.city === 'Rawalpindi').length },
      { name: 'Karachi', count: propertiesData.filter(x => x.city === 'Karachi').length }
    ]

    const propertiesCardsHtml = propertiesData.map(item => `
      <article class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col transition-all hover:shadow-md">
        <div class="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
          <img src="${item.images && item.images[0] ? item.images[0] : 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'}" alt="${escapeXml(item.title)}" loading="lazy" class="w-full h-full object-cover" />
          <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span class="bg-[#20201D] text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-md shadow-sm">
              ${item.featured ? '★ Featured' : 'Verified'}
            </span>
            <span class="bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-md">
              ${escapeXml(item.type)}
            </span>
          </div>
          <div class="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm text-[#F9E6B3] font-bold text-[11px] px-2 py-0.5 rounded">
            ${escapeXml(item.possessionStatus || 'Possession Ready')}
          </div>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
          <div>
            <div class="text-xl font-black text-[#20201D]">${escapeXml(item.price)}</div>
            <h2 class="text-base font-bold text-slate-900 dark:text-white line-clamp-1 mt-1">${escapeXml(item.title)}</h2>
            <div class="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
              <span>📍</span> <span>${escapeXml(item.location)}</span>
            </div>
          </div>
          
          <div class="flex items-center gap-4 text-xs font-semibold text-slate-700 dark:text-slate-300 py-2 border-y border-slate-100 dark:border-slate-700/60">
            ${item.bedrooms ? `<span>🛏️ ${item.bedrooms} Beds</span>` : ''}
            ${item.bathrooms ? `<span>🚿 ${item.bathrooms} Baths</span>` : ''}
            <span>📐 ${escapeXml(item.area)}</span>
          </div>

          <div class="bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
            <div><strong class="text-slate-700 dark:text-slate-200">Bylaw Status:</strong> ${escapeXml(item.bylawCompliance || 'LDA Approved')}</div>
            ${item.installmentDetail ? `<div><strong class="text-[#5E584F] dark:text-[#F9E6B3]">Installments:</strong> ${escapeXml(item.installmentDetail)}</div>` : ''}
            <div class="text-[10px] text-slate-500 flex gap-2">
              <span>⚡ Elec</span> <span>🔥 Gas</span> <span>💧 Water</span> <span>🏗️ Structural Cert</span>
            </div>
          </div>

          <div class="pt-2 flex items-center gap-2">
            <a href="/contact" class="flex-1 text-center bg-[#20201D] hover:bg-[#20201D] text-white font-bold text-xs py-2 px-3 rounded-lg transition-colors">
              Schedule Inspection
            </a>
            <button type="button" onclick="window.open('https://wa.me/923416887454?text=${encodeURIComponent('Assalam-o-Alaikum, I am inquiring about property: ' + item.title + ' (' + item.price + ')')}', '_blank', 'noopener,noreferrer')" class="bg-[#20201D] hover:bg-[#38291F] text-white font-bold text-xs py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-1">
              WhatsApp
            </button>
          </div>
        </div>
      </article>
    `).join('')

    mainBody = `
      <section class="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <header class="space-y-4">
          <p class="flex items-center gap-2 text-xs font-bold text-[#20201D] uppercase tracking-wider">
            <span>Verified Pakistan Real Estate Portal</span> · <span>Zameen-Grade Due Diligence</span>
          </p>
          <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
            Properties &amp; Houses for Sale in Pakistan (2026) — Verified Listings
          </h1>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            Browse ${propertiesData.length} verified residential houses, commercial plazas, and developer plots across Lahore, Islamabad, Rawalpindi, and Karachi. Every property listing includes municipal bylaw verification (LDA, CDA, RDA, SBCA), PEC structural inspection stamps, 3D architectural floor plans, and utility connection statuses.
          </p>
          <ul class="flex flex-wrap gap-2 pt-2">
            ${cityStats.map(c => `
              <li class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                ${escapeXml(c.name)}: <strong class="text-[#20201D]">${c.count}</strong>
              </li>
            `).join('')}
          </ul>
        </header>

        <section aria-label="Verified Property Listings" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-4">
          ${propertiesCardsHtml}
        </section>

        <aside class="mt-12 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-3">
          <h2 class="font-extrabold text-slate-900 dark:text-white text-sm">Real Estate Buyer Protection &amp; Technical Verification</h2>
          <p>H&amp;Q Design Services acts as an independent architectural engineering authority. In compliance with PCATP (Pakistan Council of Architects and Town Planners) and PEC (Pakistan Engineering Council), our team provides structural audit certificates, zoning clearance checks, and complete turnkey BOQ construction cost assessments for buyers and investors in Pakistan and overseas.</p>
        </aside>
      </section>
    `
  }

  const bodyHtml = `
    <header class="bg-slate-900 text-white border-b border-slate-800 py-4 px-6">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4">
        <a href="/" class="text-xl font-extrabold text-[#20201D]">H&Q Design Services</a>
        <nav class="flex flex-wrap gap-4 text-xs font-semibold">
          <a href="/about" class="hover:text-[#F9E6B3]">About</a>
          <a href="/services" class="hover:text-[#F9E6B3]">Services</a>
          <a href="/portfolio" class="hover:text-[#F9E6B3]">Portfolio</a>
          <a href="/tools" class="hover:text-[#F9E6B3]">Cost Calculator</a>
          <a href="/area-guides" class="hover:text-[#F9E6B3]">Area Guides</a>
          <a href="/properties" class="hover:text-[#F9E6B3]">Properties</a>
          <a href="/reviews" class="hover:text-amber-400 font-bold text-amber-300">Reviews (5.0 ★)</a>
          <a href="/interior-design-blog-lahore" class="hover:text-[#F9E6B3]">Guides</a>
          <a href="/contact" class="hover:text-[#F9E6B3]">Contact</a>
        </nav>
      </div>
    </header>
    <main class="py-10">
      ${mainBody}
      ${sharedInternalLinkingHtml}
    </main>
    <footer class="bg-slate-950 text-slate-400 py-8 px-6 text-xs text-center border-t border-slate-800 space-y-3">
      <p>© 2026 H&Q Design Services (HANDQ). All rights reserved. DHA Lahore & Parkview City, Lahore, Pakistan.</p>
      <div class="flex justify-center gap-4 text-slate-300 flex-wrap">
        <a href="/">Home</a> ·
        <a href="/about">About Studio</a> ·
        <a href="/services">Services</a> ·
        <a href="/portfolio">3D Portfolio</a> ·
        <a href="/tools">Cost Calculator</a> ·
        <a href="/area-guides">Society Bylaws</a> ·
        <a href="/reviews">Google Reviews (5.0 ★)</a> ·
        <a href="/interior-design-blog-lahore">Editorial Guides</a> ·
        <a href="/contact">Contact</a> ·
        <a href="/privacy-policy">Privacy Policy</a> ·
        <a href="/terms-of-service">Terms</a> ·
        <a href="/disclaimer">Disclaimer</a>
      </div>
    </footer>
  `
  renderPage(p.route, optimizeTitle(p.title, 60), p.desc, canonicalUrl, 'https://www.hqdesignservices.com/logo.jpg', bodyHtml, extraHeadHtml)
})

// 3. Pre-render Blog Pages
const renderedSlugs = new Set()
let renderedBlogCount = 0

const renderSingleBlog = (b, slugOverride = null) => {
  const targetSlug = slugOverride || b.slug
  if (renderedSlugs.has(targetSlug)) return
  renderedSlugs.add(targetSlug)

  const routePath = `${targetSlug}`
  const canonicalUrl = `https://www.hqdesignservices.com/${targetSlug}`
  const pageTitle = optimizeTitle(b.metaTitle || b.title, 60)
  const blogH1 = b.title.trim().toLowerCase() === pageTitle.trim().toLowerCase()
    ? `${b.title} — Complete Architect's Guide`
    : b.title
  const pageDesc = b.metaDescription || b.excerpt || `Detailed architectural design, floor plans, and 2026 construction cost analysis for ${b.title}.`
  const bIdx = allBlogs.findIndex(item => item.slug === b.slug)
  const relatedBlogs = bIdx >= 0
    ? [1, 2, 3].map(offset => allBlogs[(bIdx + offset) % allBlogs.length]).filter(r => r && r.slug !== b.slug)
    : allBlogs.slice(0, 3)
  const relatedBlogsHtml = `<section><h2>Related Lahore Architecture &amp; Interior Guides</h2><ul>${relatedBlogs.map(r => `<li><a href="/${r.slug}">${escapeXml(r.title)}</a></li>`).join('')}</ul></section>`

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": b.title,
    "image": [b.image],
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

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.hqdesignservices.com/" },
      { "@type": "ListItem", "position": 2, "name": "Architectural Guides", "item": "https://www.hqdesignservices.com/interior-design-blog-lahore" },
      { "@type": "ListItem", "position": 3, "name": b.title, "item": canonicalUrl }
    ]
  }

  const schemasHtml = `
    <meta property="article:author" content="H&amp;Q Design Services" />
    <meta property="article:section" content="${escapeXml(b.category)}" />
    <meta property="article:published_time" content="2026-08-01T08:00:00+05:00" />
    <script type="application/ld+json">${JSON.stringify(blogPostingSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
  `

  const bodyHtml = `
    <header class="bg-slate-900 text-white border-b border-slate-800 py-4 px-6">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4">
        <a href="/" class="text-xl font-extrabold text-[#20201D]">H&Q Design Services</a>
        <nav class="flex flex-wrap gap-4 text-xs font-semibold">
          <a href="/about" class="hover:text-[#F9E6B3]">About</a>
          <a href="/services" class="hover:text-[#F9E6B3]">Services</a>
          <a href="/portfolio" class="hover:text-[#F9E6B3]">Portfolio</a>
          <a href="/tools" class="hover:text-[#F9E6B3]">Cost Calculator</a>
          <a href="/area-guides" class="hover:text-[#F9E6B3]">Area Guides</a>
          <a href="/properties" class="hover:text-[#F9E6B3]">Properties</a>
          <a href="/reviews" class="hover:text-amber-400 font-bold text-amber-300">Reviews (5.0 ★)</a>
          <a href="/interior-design-blog-lahore" class="hover:text-[#F9E6B3]">Guides</a>
          <a href="/contact" class="hover:text-[#F9E6B3]">Contact</a>
        </nav>
      </div>
    </header>

    <div class="py-12 space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-slate-500">
        <a href="/" class="hover:text-[#20201D]">Home</a>
        <span>/</span>
        <a href="/interior-design-blog-lahore" class="hover:text-[#20201D]">Architectural Guides</a>
        <span>/</span>
        <span class="text-slate-900 dark:text-white font-semibold truncate">${escapeXml(b.title)}</span>
      </nav>

      <div class="space-y-3">
        <span class="px-3 py-1 rounded-full text-xs font-extrabold bg-[#20201D]/10 text-[#20201D] border border-[#20201D]/30 uppercase tracking-wider">${escapeXml(b.category)}</span>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white leading-tight">${escapeXml(blogH1)}</h1>
        <div class="text-xs text-slate-500 border-b border-slate-200 dark:border-slate-800 pb-3">
          By H&Q Chief Architect • PCATP Registered • Parkview City Studio, Lahore
        </div>
      </div>

      <div class="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 h-80 sm:h-[440px] lg:h-[540px] shadow-2xl relative">
        <img src="${escapeXml(b.image)}" alt="${escapeXml(b.title)}" class="w-full h-full object-cover" />
      </div>

      <article class="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 space-y-6 leading-relaxed text-base">
        <p class="text-lg font-medium text-slate-900 dark:text-white">${escapeXml(b.excerpt)}</p>
        ${b.content}
      </article>

      <div class="p-8 rounded-3xl bg-slate-900 text-white space-y-3">
        <h4 class="font-extrabold text-lg">Consult With H&Q Senior Architects</h4>
        <p class="text-xs text-slate-300">Plot consultations, 4K elevation rendering, and municipal map approval in DHA & Bahria Town.</p>
        <div class="flex flex-wrap gap-3 pt-2">
          <a href="tel:03416887454" class="inline-block px-5 py-2.5 rounded-xl bg-[#20201D] text-white text-xs font-bold uppercase">Call Studio (0341-6887454)</a>
          <a href="tel:03416887454" class="inline-block px-5 py-2.5 rounded-xl bg-slate-800 text-white text-xs font-bold uppercase">Call (0341-6887454)</a>
          <button type="button" onclick="window.open('https://wa.me/923416887454','_blank','noopener,noreferrer')" class="inline-block px-5 py-2.5 rounded-xl bg-[#20201D] text-white text-xs font-bold uppercase cursor-pointer border-0">KSA WhatsApp Desk</button>
        </div>
      </div>

      ${relatedBlogsHtml}
      ${sharedInternalLinkingHtml}
    </div>

    <footer class="bg-slate-950 text-slate-400 py-8 px-6 text-xs text-center border-t border-slate-800 space-y-3">
      <p>© 2026 H&Q Design Services (HANDQ). All rights reserved. DHA Lahore & Parkview City, Lahore, Pakistan.</p>
      <div class="flex justify-center gap-4 text-slate-300 flex-wrap">
        <a href="/">Home</a> ·
        <a href="/about">About Studio</a> ·
        <a href="/services">Services</a> ·
        <a href="/portfolio">3D Portfolio</a> ·
        <a href="/tools">Cost Calculator</a> ·
        <a href="/area-guides">Society Bylaws</a> ·
        <a href="/reviews">Google Reviews (5.0 ★)</a> ·
        <a href="/interior-design-blog-lahore">Editorial Guides</a> ·
        <a href="/contact">Contact</a> ·
        <a href="/privacy-policy">Privacy Policy</a> ·
        <a href="/terms-of-service">Terms</a> ·
        <a href="/disclaimer">Disclaimer</a>
      </div>
    </footer>
  `

  const pageKeywords = [b.keyword, b.category, 'Architecture Lahore', 'Pakistan'].filter(Boolean).join(', ')
  renderPage(routePath, pageTitle, pageDesc, canonicalUrl, b.image, bodyHtml, schemasHtml, pageKeywords)
  renderedBlogCount++
}

// Render ONLY curated, genuinely unique high-value architectural guides (AdSense & E-E-A-T Compliance)
// No bulk auto-generated GSC doorway slugs or templated keyword pages.
allBlogs.forEach(b => renderSingleBlog(b))

let gscCustomCount = 0
let renderedKeywordCount = 0

// 5. Generate dist/404.html as a full SPA fallback so Vercel can never show a generic 404 error
const fallback404Path = path.join(distDir, '404.html')
const fallback404Title = 'Page Not Found (404) - Architecture & Design Studio'
const fallback404Desc = 'The requested page could not be found. Browse our architectural portfolio, 3D house design services, cost calculator, and blog guides.'
const fallbackHtml = baseTemplate
  .replace(/<title>.*?<\/title>/s, `<title>${escapeXml(fallback404Title)}</title>`)
  .replace(/<meta name="title" content=".*?"\s*\/?>/i, `<meta name="title" content="${escapeXml(fallback404Title)}">`)
  .replace(/<meta name="description" content=".*?"\s*\/?>/i, `<meta name="description" content="${escapeXml(fallback404Desc)}">`)
  .replace(/<meta name="robots" content=".*?"\s*\/?>/i, '<meta name="robots" content="noindex, follow">')
  .replace(/<meta property="og:title" content=".*?"\s*\/?>/i, `<meta property="og:title" content="${escapeXml(fallback404Title)}">`)
  .replace(/<meta property="og:description" content=".*?"\s*\/?>/i, `<meta property="og:description" content="${escapeXml(fallback404Desc)}">`)
  .replace(/<meta property="twitter:title" content=".*?"\s*\/?>/i, `<meta property="twitter:title" content="${escapeXml(fallback404Title)}">`)
  .replace(/<meta property="twitter:description" content=".*?"\s*\/?>/i, `<meta property="twitter:description" content="${escapeXml(fallback404Desc)}">`)
fs.writeFileSync(fallback404Path, fallbackHtml, 'utf8')
console.log('Successfully generated dist/404.html SPA fallback.')

console.log(`Successfully pre-rendered home page, ${staticPagesDetailed.length} detailed static pages, ${allBlogs.length} dataset blogs, ${renderedKeywordCount} respective keyword pages, and ${gscCustomCount} custom GSC target URLs into dist/!`)
