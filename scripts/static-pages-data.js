import { highAuthorityContentBacklinks } from '../src/data/citationsData.js'

const staticAuthorityLinksHtml = highAuthorityContentBacklinks.map(item => `
  <div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5">
    <div class="flex items-center justify-between text-[10px] font-bold uppercase text-[#20201D]">
      <span>${item.keyword}</span>
      <span>DA ${item.da} · Spam ${item.spamScore}</span>
    </div>
    <h3 class="text-sm font-bold text-slate-900 dark:text-white">${item.title}</h3>
    <p class="text-xs text-slate-600 dark:text-slate-400">${item.context}</p>
    <div class="pt-1 flex items-center justify-between text-xs">
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="font-bold text-[#20201D] hover:underline">${item.anchorText}</a>
      <a href="${item.internalPath}" class="text-slate-500 hover:underline">Guide →</a>
    </div>
  </div>
`).join('')

export const staticPagesDetailed = [
  {
    route: 'privacy-policy',
    title: 'Privacy Policy - Data Protection & AdSense Disclosure',
    desc: 'Learn how H&Q Design Services collects, uses, and protects visitor data, including Google AdSense, DoubleClick cookies, analytics, and user rights.',
    body: `
      <div class="py-12 max-w-4xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">Privacy Policy</h1>
        <p class="text-xs text-slate-500">Last updated: September 2, 2026 | Effective Date: January 1, 2026</p>
        <p>At <strong>H&Q Design Services</strong> (https://www.hqdesignservices.com/), the privacy of our visitors is of paramount importance. This document details the types of personal data received and collected and how it is used.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Google AdSense & DoubleClick DART Cookies</h2>
        <p>Google is a third-party advertising vendor on our website. Google uses cookies, specifically DoubleClick DART cookies, to serve targeted advertisements based on a user's prior visits to this website and other websites across the Internet. Visitors may opt out of the use of DART cookies by visiting the Google Ad and Content Network Privacy Policy at https://policies.google.com/technologies/ads.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Log Files & Web Analytics</h2>
        <p>Like most modern website operators, we collect non-personally identifiable server logs including IP addresses, browser variants, ISP details, timestamps, and referring pages to evaluate aggregate website traffic trends and improve user experience.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">User Rights under GDPR and CCPA</h2>
        <p>Users have the right to request disclosure, rectification, data portability, or erasure of any personal records maintained by H&Q Design Services. To exercise your rights, contact us at hqdesignservice@gmail.com or call 0341-6887454.</p>
      </div>
    `
  },
  {
    route: 'terms-of-service',
    title: 'Terms of Service - Architectural Drawings & Estimates',
    desc: 'Terms and conditions governing architectural drawings, 3D elevation modeling, turnkey cost estimates, and website usage for H&Q Design Services.',
    body: `
      <div class="py-12 max-w-4xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">Terms of Service</h1>
        <p class="text-xs text-slate-500">Last updated: September 2, 2026</p>
        <p>Welcome to <strong>H&Q Design Services</strong>. By accessing our website, design deliverables, or interactive calculators, you agree to adhere to these terms and conditions.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Architectural & Engineering Drawings</h2>
        <p>All conceptual layouts, 3D exterior renders, and cost estimates displayed on this platform are proprietary intellectual property. Official construction packages are finalized and stamped by registered PCATP architects and PEC engineers in compliance with municipal regulations.</p>
      </div>
    `
  },
  {
    route: 'disclaimer',
    title: 'Website Disclaimer - Construction Cost & Bylaws Guide',
    desc: 'Official disclaimers covering house construction cost estimates, material price fluctuations, municipal building approvals, and property listings.',
    body: `
      <div class="py-12 max-w-4xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">Website & Architectural Disclaimer</h1>
        <p class="text-xs text-slate-500">Last updated: September 2, 2026</p>
        <p>All information on <strong>H&Q Design Services</strong> is provided in good faith for general informational purposes.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Construction Cost Estimation Disclaimer</h2>
        <p>Calculations generated by our Construction Cost Calculator and BOQ tables are estimates based on market rates for concrete, steel rebar, and finishing materials. Actual construction expenses fluctuate depending on soil conditions, society bylaws, and material price indices.</p>
      </div>
    `
  },
  {
    route: 'about',
    title: 'About Our Architecture & Interior Design Studio Lahore',
    desc: 'Learn about H&Q Design Services, a licensed PCATP architecture and luxury interior design studio in Lahore with PEC-registered structural engineers.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">About H&Q Design Services</h1>
        <p class="text-lg font-medium text-[#20201D]">Crafting Iconic Architecture, Bespoke Interiors & Structural Excellence Across Pakistan.</p>
        <p>Founded with a vision to redefine residential and commercial architecture in Pakistan, <strong>H&Q Design Services (HANDQ)</strong> is a premier multidisciplinary studio based in Lahore. Our team unites licensed PCATP architects, PEC registered structural engineers, and luxury interior stylists.</p>
        <p>Our studio is located in DHA Lahore and Parkview City, with an international desk supporting clients in Saudi Arabia and the UAE. Call 0341-6887454 or email hqdesignservice@gmail.com.</p>
      </div>
    `
  },
  {
    route: 'services',
    title: 'Architectural, 3D Elevation & Interior Design Services',
    desc: 'Full-scope architectural planning, 4K 3D front elevations, municipal map approvals, luxury interior design, and turnkey house renovation in Lahore.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Architectural & Engineering Services</h1>
        <p class="text-lg font-medium text-[#20201D]">Turnkey Design Deliverables From Concept Blueprints to Handover.</p>
        <p>We provide full-service architectural planning, 4K 3D elevations, structural stability documentation, and luxury interior styling tailored to residential villas and commercial complexes.</p>
      </div>
    `
  },
  {
    route: 'portfolio',
    title: '3D House Design & Front Elevation Portfolio - Lahore',
    desc: 'Browse completed 5 Marla, 10 Marla, and 1 Kanal luxury villas, modern front elevations, 3D interior renders, and commercial plazas across Pakistan.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Architectural Portfolio & 3D Elevations</h1>
        <p class="text-lg font-medium text-[#20201D]">Showcasing 5 Marla, 10 Marla, 1 Kanal Villas and Commercial Landmarks.</p>
        <p>Explore our curated showcase of completed and ongoing architectural marvels across DHA Phase 5, Phase 6, Phase 7, Bahria Town, and Gulberg Lahore.</p>
      </div>
    `
  },
  {
    route: 'tools',
    title: 'House Construction Cost Calculator 2026 - Pakistan',
    desc: 'Calculate 2026 grey structure and turnkey house construction costs in Pakistan with our plot finder, Marla to Sqft converter, and mortgage EMI.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Construction Cost Calculator & Tools</h1>
        <p class="text-lg font-medium text-[#20201D]">Accurate 2026 Material Rates & Turnkey Estimation Calculators for Pakistan.</p>
        <p>Estimate the grey structure and turnkey construction cost of your 5 Marla, 10 Marla, or 1 Kanal home with itemized rates for cement, steel rebar, bricks, and finishing.</p>
      </div>
    `
  },
  {
    route: 'partners',
    title: 'Engineering Partners & Building Material Collaborations',
    desc: 'Explore verified architectural engineering partners, Grade 60 steel and cement manufacturers, luxury sanitary brands, and real estate associates.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Industry Partners & Strategic Collaborations</h1>
        <p class="text-lg font-medium text-[#20201D]">Delivering Quality Construction Through Certified Material & Engineering Partners.</p>
        <p>H&Q Design Services maintains rigorous engineering relationships with statutory regulatory bodies (PCATP, PEC) and certified manufacturers of Grade 60 steel, ready-mix concrete, and luxury sanitary fittings across Pakistan.</p>
        <div class="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800 space-y-3">
          <h2 class="text-xl font-bold text-slate-900 dark:text-white">National Media & Economic Research Citations</h2>
          <p class="text-xs text-slate-600 dark:text-slate-400">Featured editorial partner report on Pakistan macroeconomic logistics, fuel subsidies, and transport cost impacts:</p>
          <div class="pt-2">
            <a href="https://www.theopinion.com.pk/fuel-subsidy-pakistan-2026-check-new-petrol-token-system-and-eligibility-rules/" target="_blank" rel="noopener" class="text-xs font-bold text-[#20201D] hover:underline inline-flex items-center gap-1.5">
              <span>Fuel Subsidy Pakistan 2026: Check New Petrol Token System & Eligibility Rules – The Opinion Pakistan</span>
              <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
            </a>
          </div>
        </div>
        <div class="space-y-4">
          <h2 class="text-2xl font-black text-slate-900 dark:text-white">Verified High-DA Authority Backlinks & High-Volume Architectural Keywords (${highAuthorityContentBacklinks.length} Clean Links · 0% Spam Score)</h2>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Curated zero-spam-score editorial references linking to PCATP, PEC, LDA, DHA Lahore, CDA, SBCA, ASTM, ACI, ArchDaily, Dezeen, Autodesk, Lumion, GROHE, Kohler, Amreli Steels, and DG Cement alongside high-volume guides for Best Architects in Lahore, 5 Marla House Design, 10 Marla Spanish Villa, 1 Kanal House Plan, and 2026 House Construction Cost in Pakistan.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${staticAuthorityLinksHtml}
          </div>
        </div>
      </div>
    `
  },
  {
    route: 'reviews',
    title: 'Verified 5.0-Star Client Reviews - Architects in Lahore',
    desc: 'Read verified 5.0-star Google client reviews for H&Q Design Services Lahore, praising our 3D front elevations, house floor plans, and turnkey building.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Google Reviews & Client Ratings</h1>
        <p class="text-lg font-medium text-[#20201D]">Rated 5.0 / 5.0 Stars by Verified Homeowners & Commercial Developers.</p>
        <p>Explore 100% verified customer feedback from clients in DHA Lahore, Bahria Town, Park View City, Gulberg, and Saudi Arabia who partnered with H&Q Design Services for 3D elevation renders, floor plans, and turnkey construction.</p>
      </div>
    `
  },
  {
    route: 'keywords-directory',
    title: 'Architecture & House Construction Glossary - Pakistan',
    desc: 'Comprehensive architectural glossary and planning directory covering 3 Marla to 4 Kanal layouts, 3D elevations, structural engineering, and 2026 costs.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Architecture & Construction Knowledge Index</h1>
        <p class="text-lg font-medium text-[#20201D]">Authoritative Technical Glossary for Builders, Architects & Homeowners.</p>
        <p>Browse our indexed library of spatial dimensions, foundation vetting procedures, municipal bylaw guidelines, and material specifications for residential architecture in Pakistan.</p>
      </div>
    `
  },
  {
    route: 'contact',
    title: 'Contact Architects in Lahore - Free Design Consultation',
    desc: 'Book a consultation or request a design quote from top architects and interior designers in Lahore. Call or WhatsApp +92 341 688 7454 for studio fees.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Contact H&Q Design Services</h1>
        <p class="text-lg font-medium text-[#20201D]">Book An In-Person Consultation at Our Lahore Studio or Online Worldwide.</p>
        <p>Studio Address: DHA Lahore & Parkview City, Lahore, Punjab, Pakistan. Phone: 0341-6887454. WhatsApp KSA: 0341-6887454.</p>
      </div>
    `
  },
  {
    route: 'properties',
    title: 'Properties & Houses for Sale in Pakistan (2026)',
    desc: 'Browse 32+ verified 5 Marla, 10 Marla & 1 Kanal houses, plots, and commercial properties in Lahore, Islamabad, Rawalpindi & Karachi with approved bylaws.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Properties for Sale in Pakistan</h1>
        <p>Explore 32+ verified houses, residential plots, commercial plazas, and luxury apartments for sale with architectural blueprints across Lahore, Islamabad, Rawalpindi, and Karachi.</p>
      </div>
    `
  },
  {
    route: 'projects',
    title: 'New Housing Projects & Installment Plans 2026 Pakistan',
    desc: 'Explore LDA, CDA, and SBCA approved housing societies, corporate high-rises, and luxury apartments on installments in Lahore, Islamabad & Karachi.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">New Housing Projects & Master Communities</h1>
        <p>Review LDA, CDA, and SBCA approved housing projects, corporate high-rises, and luxury off-plan apartments with flexible installment plans in Pakistan.</p>
      </div>
    `
  },
  {
    route: 'area-guides',
    title: 'DHA Lahore & Parkview City Area Guides - Building Bylaws',
    desc: 'In-depth society area guides, block maps, average plot prices, possession status, and LDA/DHA building bylaws for DHA Lahore, Bahria Town & Gulberg.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Pakistan Real Estate Area Guides</h1>
        <p>Comprehensive neighborhood reviews, plot price trends, school and hospital proximity, and building bylaws for DHA Lahore Phases 1 to 13, Bahria Town, and Lake City.</p>
      </div>
    `
  },
  {
    route: 'trends',
    title: 'Pakistan Property Price Index & Market Trends 2026',
    desc: 'Explore 2026 Pakistan property price index charts, plot price trends, rental yields, and construction material rate forecasts in Lahore and Islamabad.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Real Estate Price Index & Market Trends 2026</h1>
        <p>Historical price growth charts, commercial rental yields, and inflation-indexed construction material rate forecasts across Lahore, Islamabad, and Karachi.</p>
      </div>
    `
  },
  {
    route: 'agents',
    title: 'Top Architects & Real Estate Consultants in Lahore',
    desc: 'Connect directly with licensed PCATP architects, PEC structural engineers, luxury interior designers, and verified DHA & Bahria Town consultants.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Meet Our Architects & Advisors</h1>
        <p>Connect with licensed architectural engineers, luxury interior stylists, and authorized DHA Lahore property consultants for personalized design and plot advisory.</p>
      </div>
    `
  },
  {
    route: 'forum',
    title: 'Real Estate & Construction Q&A Forum - Pakistan',
    desc: 'Ask questions about plot prices, construction material rates, LDA and DHA building bylaws, and architectural floor plans answered by architects.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Construction & Architecture Forum Q&A</h1>
        <p>Get professional answers from certified architects regarding plot approvals, soil tests, compulsory open spaces, and grey structure cost budgeting.</p>
      </div>
    `
  },
  {
    route: 'case-studies',
    title: 'Architectural Case Studies & Villa Blueprints - Lahore',
    desc: 'In-depth architectural case studies of 5 Marla, 10 Marla, and 1 Kanal modern and Spanish villas covering structural compliance and cost optimization.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Architectural Case Studies & Performance Metrics</h1>
        <p>In-depth architectural analysis showcasing spatial problem-solving, structural cost optimization, municipal bylaw approvals, and client satisfaction metrics.</p>
      </div>
    `
  },
  {
    route: 'blog',
    title: 'Architecture, Floor Plans & Interior Design Guides',
    desc: 'Explore expert architectural guides on 5 Marla to 1 Kanal floor plans, DHA and LDA bylaws, 3D front elevations, interior design, and 2026 costs.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Architectural Guides & Technical Library</h1>
        <p>Explore comprehensive guides on house planning, 3D elevation trends, interior woodwork, and material specifications authored by senior architects.</p>
      </div>
    `
  },
  {
    route: 'faqs',
    title: 'Architecture & House Construction FAQs - Lahore 2026',
    desc: 'Answers from PCATP architects on 2026 Lahore house construction costs, DHA and LDA building bylaws, 3D elevation pricing, turnkey timelines, and remote work.',
    body: `
      <div class="py-12 max-w-4xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Architecture & House Construction FAQs</h1>
        <p>Answers from H&amp;Q Design Services PCATP architects and PEC engineers on 2026 Lahore construction costs (5 Marla, 10 Marla, 1 Kanal), DHA and LDA building bylaws, 3D elevation packages, commercial interior fitouts, and remote design for overseas Pakistanis.</p>
      </div>
    `
  },
  {
    route: 'work-with-us/full-service',
    title: 'Full-Service Architectural & Interior Design - Lahore',
    desc: 'End-to-end architectural planning, luxury interior design, 4K 3D visualization, and turnkey construction delivery handled by one studio in Lahore.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Full-Service Architectural &amp; Interior Design</h1>
        <p class="text-lg font-medium text-[#20201D]">End-to-End Architectural Planning, 4K 3D Visualization &amp; Turnkey Delivery in Lahore.</p>
        <p>Work directly with licensed PCATP architects and PEC structural engineers from initial spatial programming and municipal bylaw approvals through 4K interior visualization and turnkey project completion.</p>
      </div>
    `
  }
]
