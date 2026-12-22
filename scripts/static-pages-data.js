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
    title: 'Construction Cost Calculator & Marla Converter 2026',
    desc: 'Free 2026 Pakistan house construction cost calculator (5 Marla, 10 Marla, 1 Kanal), Marla to Sqft area unit converter, plot finder & home loan EMI.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">House Construction Cost Calculator &amp; Area Unit Converter (Pakistan 2026)</h1>
        <p class="text-lg font-medium text-[#20201D]">Estimate 2026 grey structure and turnkey house construction costs in Lahore, Islamabad, and Karachi, convert Marla and Kanal to square feet, and calculate monthly home loan installments.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">2026 House Construction Cost Summary (Lahore &amp; Pakistan)</h2>
        <p>Compare updated per-square-foot construction rates for 3 Marla, 5 Marla, 10 Marla, 1 Kanal, and 2 Kanal residential plots across DHA, Bahria Town, Park View City, and LDA societies:</p>
        <ul class="list-disc pl-6 space-y-1.5">
          <li><strong>5 Marla House Construction Cost (1,950 sq. ft. covered):</strong> Grey structure PKR 2,400–2,750/sq.ft. | A+ Turnkey PKR 4,800–5,600/sq.ft.</li>
          <li><strong>10 Marla House Construction Cost (3,300 sq. ft. covered):</strong> Grey structure PKR 2,450–2,800/sq.ft. | A+ Turnkey PKR 5,000–5,900/sq.ft.</li>
          <li><strong>1 Kanal House Construction Cost (5,900 sq. ft. covered):</strong> Grey structure PKR 2,500–2,900/sq.ft. | Luxury Turnkey PKR 5,500–6,800/sq.ft.</li>
        </ul>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Pakistan Area Unit Converter (Marla to Square Feet &amp; Kanal)</h2>
        <p>Convert land measurements instantly between 225 sq. ft. Marla (DHA Lahore, Bahria Town, LDA) and 272.25 sq. ft. standard Marla, Kanal (20 Marlas), Square Yards (Gaj), Square Meters, and Acres.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Plot Finder &amp; Home Loan Mortgage Calculator</h2>
        <p>Check standard residential plot dimensions (25x45 ft for 5 Marla, 35x65 ft for 10 Marla, 50x90 ft for 1 Kanal) and estimate bank home financing EMIs before starting construction.</p>
        <p>Explore detailed guides: <a href="/blog/5-marla-house-construction-cost-lahore-2026" class="underline font-bold">5 Marla Cost Guide</a> · <a href="/blog/10-marla-house-construction-cost-lahore-2026" class="underline font-bold">10 Marla Cost Guide</a> · <a href="/blog/1-kanal-house-construction-cost-pakistan-2026" class="underline font-bold">1 Kanal Cost Guide</a> · <a href="/blog/marla-to-square-feet-plot-dimensions-guide-pakistan" class="underline font-bold">Marla to Sq. Ft. Guide</a> · <a href="/blog/building-material-rates-pakistan-2026-cement-steel-bricks" class="underline font-bold">2026 Cement &amp; Steel Rates</a>.</p>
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
    title: 'Houses & Plots for Sale in Lahore, Islamabad & Karachi',
    desc: 'Browse verified 5 Marla, 10 Marla & 1 Kanal designer houses, residential plots & commercial properties in DHA Lahore, Bahria Town & Park View City.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Houses, Plots &amp; Commercial Properties for Sale in Pakistan (2026)</h1>
        <p>Explore verified 5 Marla, 10 Marla, and 1 Kanal brand-new designer houses, residential plots, and commercial plazas for sale across DHA Lahore Phases 1–9, Bahria Town Lahore, Lake City, Park View City, Islamabad, and Karachi.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Architect-Verified Construction &amp; Bylaws Check</h2>
        <p>Unlike generic property portals, every listing and custom build advisory includes PCATP architectural review, LDA/DHA/CDA building bylaws verification, and transparent grey-structure and finishing quality inspection.</p>
        <p>Compare <a href="/area-guides" class="underline font-bold">Lahore Society Area Guides</a>, check the <a href="/trends" class="underline font-bold">2026 Property Price Index</a>, or estimate your build budget with our <a href="/tools" class="underline font-bold">House Construction Cost Calculator</a>.</p>
      </div>
    `
  },
  {
    route: 'projects',
    title: 'New Housing Projects & Installment Plans 2026 Pakistan',
    desc: 'Explore LDA, CDA & SBCA approved new housing projects, high-rise apartments & commercial plazas on installments in Lahore, Islamabad & Karachi.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">New Housing Projects &amp; High-Rise Developments in Pakistan (2026)</h1>
        <p>Review LDA, CDA, and SBCA approved residential societies, luxury apartment towers, and commercial plazas offering flexible monthly installment plans in Lahore, Islamabad, Rawalpindi, and Karachi.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Society NOC Verification &amp; Architectural Planning</h2>
        <p>Verify NOC approval status, possession timelines, plot dimensions, and map submission rules before investing. See our <a href="/blog/lda-lahore-house-map-approval-guide-2026" class="underline font-bold">LDA Map Approval Guide</a> and <a href="/blog/park-view-city-lahore-house-design-construction-guide" class="underline font-bold">Park View City Lahore Guide</a>.</p>
      </div>
    `
  },
  {
    route: 'area-guides',
    title: 'Lahore Area Guides: DHA, Bahria Town & Park View City',
    desc: 'Complete 2026 Pakistan area guides covering plot prices, sector maps, possession status & building bylaws for DHA Lahore, Bahria Town & Lake City.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Pakistan Real Estate Area Guides &amp; Building Bylaws (2026)</h1>
        <p>In-depth society guides for homeowners and investors comparing 5 Marla, 10 Marla, and 1 Kanal plot prices, development status, schools, hospitals, and municipal building bylaws across Pakistan.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Top Housing Societies Covered</h2>
        <ul class="list-disc pl-6 space-y-1.5">
          <li><strong>DHA Lahore (Phases 1 to 9 Prism &amp; Phase 13):</strong> Setback rules, basement bylaws, and 5 Marla to 2 Kanal elevation guidelines.</li>
          <li><strong>Bahria Town Lahore &amp; Bahria Orchard:</strong> Sector A–F plot rates, possession status, and map approval checklist.</li>
          <li><strong>Park View City, Lake City &amp; Gulberg Lahore:</strong> LDA-compliant floor plans, commercial FAR limits, and 2026 turnkey construction rates.</li>
        </ul>
        <p>Read society-specific bylaw guides: <a href="/blog/dha-lahore-building-bylaws-2026-complete-guide" class="underline font-bold">DHA Lahore Bylaws 2026</a> · <a href="/blog/bahria-town-lahore-construction-rules-bylaws" class="underline font-bold">Bahria Town Rules</a> · <a href="/blog/park-view-city-lahore-house-design-construction-guide" class="underline font-bold">Park View City Guide</a>.</p>
      </div>
    `
  },
  {
    route: 'trends',
    title: 'Pakistan Property Price Index & Material Rates 2026',
    desc: 'Track 2026 Pakistan property price index, Lahore & Islamabad plot price trends, rental yields, and today cement, steel saria & brick rates.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Pakistan Property Price Index &amp; Construction Material Trends (2026)</h1>
        <p>Track residential plot price indices, rental ROI, and live 2026 building material trends—including Grade 60 steel (saria) rate per ton, Portland cement bag prices, A-class bricks, Margalla crush, and finishing costs across Lahore, Islamabad, and Karachi.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Compare Construction vs. Ready House Buying</h2>
        <p>Use our <a href="/tools" class="underline font-bold">2026 Construction Cost Calculator</a> and <a href="/blog/building-material-rates-pakistan-2026-cement-steel-bricks" class="underline font-bold">Building Material Rates Guide</a> to benchmark grey structure and turnkey budgets before buying or building.</p>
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
