import { highAuthorityContentBacklinks } from '../src/data/citationsData.js'

const staticAuthorityLinksHtml = highAuthorityContentBacklinks.map(item => `
  <div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5">
    <div class="flex items-center justify-between text-[10px] font-bold uppercase text-[#20201D]">
      <span>${item.keyword}</span>
      <span>${item.cluster}</span>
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
    title: 'Privacy Policy: Data Protection & AdSense Disclosure',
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
    title: 'Terms of Service: Architectural Drawings & Estimates',
    desc: 'Terms and conditions governing architectural drawings, 3D elevation modeling, turnkey cost estimates, and website usage for H&Q Design Services.',
    body: `
      <div class="py-12 max-w-4xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">Terms of Service</h1>
        <p class="text-xs text-slate-500">Last updated: September 2, 2026</p>
        <p>Welcome to <strong>H&Q Design Services</strong>. By accessing our website, design deliverables, or interactive calculators, you agree to adhere to these terms and conditions.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Architectural & Engineering Drawings</h2>
        <p>All conceptual layouts, 3D exterior renders, and cost estimates displayed on this platform are proprietary intellectual property. Official construction packages are finalized and stamped by registered PCATP architects and PEC engineers in compliance with municipal regulations.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Design Milestones &amp; Revisions</h2>
        <p>Every architectural, interior design, and 3D visualization commission follows defined stages: initial plot feasibility, 2D floor plan layout approval, 3D elevation modeling, working drawings, and optional municipal submission. Reasonable design revisions are included inside each active phase before the client approves sign-off to move to the next milestone, ensuring predictable project timelines and budget control.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Intellectual Property &amp; Drawing Licensing</h2>
        <p>Stamped CAD blueprints, structural steel schedules, MEP layouts, and 4K architectural renders produced by H&amp;Q Design Services are licensed specifically for the client's contracted plot address. Reproduction, resale, or reuse of these drawings on another property without written studio consent is strictly prohibited.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Site Supervision &amp; Turnkey Scope</h2>
        <p>Where site supervision or turnkey execution is engaged, deliverables, inspection schedules, and material specifications are governed by a separate written agreement and itemized Bill of Quantities (BOQ). Third-party contractor workmanship executed without our supervision remains outside studio liability.</p>
      </div>
    `
  },
  {
    route: 'disclaimer',
    title: 'Website Disclaimer: Construction Cost & Bylaws Guide',
    desc: 'Official disclaimers covering house construction cost estimates, material price fluctuations, municipal building approvals, and property listings.',
    body: `
      <div class="py-12 max-w-4xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">Website & Architectural Disclaimer</h1>
        <p class="text-xs text-slate-500">Last updated: September 2, 2026</p>
        <p>All information on <strong>H&Q Design Services</strong> is provided in good faith for general informational purposes.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Construction Cost Estimation Disclaimer</h2>
        <p>Calculations generated by our Construction Cost Calculator and BOQ tables are estimates based on market rates for concrete, steel rebar, and finishing materials. Actual construction expenses fluctuate depending on soil conditions, society bylaws, and material price indices.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Municipal Building Approvals</h2>
        <p>Building bylaws enforced by DHA Lahore, LDA, Bahria Town, CDA, and other housing authorities are revised periodically. All submission drawings are prepared against active codes at the time of filing, though final permit issuance remains solely at the discretion of the respective regulatory authority.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Structural Engineering Scope</h2>
        <p>Conceptual floor plans and 3D front elevations published on this website are illustrative architectural examples. Before breaking ground on any plot, clients must obtain site-specific geotechnical soil testing and PEC-stamped structural foundation drawings tailored to local load conditions.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Material Rate Benchmarks</h2>
        <p>Published cement, Grade 60 steel, brick, and finishing material rates represent indicative market averages in Lahore and major Pakistani cities. Always verify current supplier quotations before locking in procurement or turnkey construction contracts.</p>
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
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">PCATP &amp; PEC Accredited Practice</h2>
        <p>Every residential villa, renovation, and commercial plaza engineered by our studio adheres to the Building Code of Pakistan, seismic Zone 2B reinforcement standards, and local municipal setbacks for DHA Lahore, LDA, Bahria Town, Lake City, and Park View City.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Our Four-Stage Design Methodology</h2>
        <ul class="list-disc pl-6 space-y-1.5">
          <li><strong>Plot Brief &amp; Feasibility:</strong> Evaluating orientation, daylight paths, privacy zoning, and realistic 2026 construction budgets.</li>
          <li><strong>2D Planning &amp; 4K 3D Visualization:</strong> Creating efficient floor plans and photorealistic exterior and interior renders before construction starts.</li>
          <li><strong>Structural, MEP &amp; Submission Drawings:</strong> Delivering stamped blueprints, electrical/plumbing layouts, and municipal approval files.</li>
          <li><strong>Site Supervision &amp; Turnkey Delivery:</strong> Guiding grey structure milestones, interior joinery, marble installation, and final handover.</li>
        </ul>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Serving Lahore &amp; Overseas Clients</h2>
        <p>From 5 Marla starter homes to 2 Kanal flagship estates and corporate offices in Gulberg, we support local homeowners and overseas Pakistanis across the UAE, Saudi Arabia, UK, USA, and Canada with structured remote design coordination. Explore our <a href="/design-services" class="underline font-bold">architectural services</a> or <a href="/design-services-portfolio" class="underline font-bold">3D villa portfolio</a>.</p>
      </div>
    `
  },
  {
    route: 'design-services',
    title: 'Architecture, 3D Elevation & Interior Design in Lahore',
    desc: 'PCATP-licensed architects in Lahore for 2D floor plans, 4K 3D front elevations, DHA & LDA map approvals, luxury interior design, and turnkey builds.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Architecture, 3D House Design &amp; Interior Design Services in Lahore</h1>
        <p class="text-lg font-medium text-[#20201D]">End-to-End PCATP Architectural Planning, 4K 3D Front Elevations, Structural &amp; MEP Engineering, and Luxury Turnkey Execution.</p>
        <p>Whether you are building a 5 Marla modern home in Park View City, a 10 Marla villa in Bahria Town, or a 1 to 2 Kanal residence in DHA Lahore, our studio delivers complete, build-ready architectural and interior packages engineered for Pakistan's climate and municipal bylaws.</p>

        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Six Core Architectural &amp; Interior Design Disciplines</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li><strong>2D Architectural Floor Plans &amp; Bylaws Compliance:</strong> Space-optimized residential and commercial layouts for 5 Marla, 10 Marla, 1 Kanal, and 2 Kanal plots engineered for DHA Lahore, LDA, Bahria Town, Lake City, and Park View City approvals.</li>
          <li><strong>4K 3D Front Elevations &amp; VR Walkthroughs:</strong> Photorealistic modern minimalist, contemporary, Spanish, and neoclassical facade renders produced in Lumion and 3ds Max with daytime and nighttime lighting studies.</li>
          <li><strong>Luxury Residential &amp; Commercial Interior Design:</strong> Complete room-by-room 3D styling for drawing rooms, double-height lounges, master suites, show and dirty kitchens, offices, and retail showrooms covering false ceilings, Italian marble, fluted walnut joinery, and lighting schedules.</li>
          <li><strong>PEC Structural &amp; MEP Working Drawings:</strong> Stamped foundation details, Seismic Zone 2B Grade 60 steel bar-bending schedules, water supply, sewerage, HVAC ducting, and electrical conduit blueprints.</li>
          <li><strong>Turnkey Construction &amp; Site Supervision:</strong> Transparent milestone supervision tied to an itemized 2026 Bill of Quantities (BOQ) from excavation and grey structure through finishing handover.</li>
          <li><strong>House Renovation &amp; Commercial Plazas:</strong> Complete facade modernization, kitchen and bathroom remodeling, structural retrofitting, and curtain-wall commercial plaza design in Gulberg and DHA Lahore.</li>
        </ul>

        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">2026 Design Deliverables by Plot Size in Lahore</h2>
        <div class="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
          <table class="w-full text-left text-sm">
            <thead class="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold">
              <tr>
                <th class="p-3">Plot Category</th>
                <th class="p-3">Typical Covered Area</th>
                <th class="p-3">Core Package Deliverables</th>
                <th class="p-3">Timeline</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-700">
              <tr><td class="p-3 font-semibold">5 Marla (25' × 45')</td><td class="p-3">1,950 – 2,150 sq. ft.</td><td class="p-3">2D Floor Plans, 4K 3D Elevation, Submission Map, Structural &amp; MEP Drawings</td><td class="p-3">2 – 3 Weeks</td></tr>
              <tr><td class="p-3 font-semibold">10 Marla (35' × 65')</td><td class="p-3">3,200 – 3,600 sq. ft.</td><td class="p-3">Complete Architecture, Day/Night 3D Facade, Full Working Set &amp; Interior Concept</td><td class="p-3">3 – 4 Weeks</td></tr>
              <tr><td class="p-3 font-semibold">1 Kanal (50' × 90')</td><td class="p-3">5,500 – 6,200 sq. ft.</td><td class="p-3">Bespoke Villa Architecture, Basement/Landscape Design, 3D Interiors &amp; BOQ</td><td class="p-3">4 – 6 Weeks</td></tr>
              <tr><td class="p-3 font-semibold">Commercial Plazas</td><td class="p-3">4 Marla – 4 Kanal+</td><td class="p-3">LDA Commercial Submission, Curtain-Wall Elevation, Fire Safety &amp; MEP Package</td><td class="p-3">4 – 8 Weeks</td></tr>
            </tbody>
          </table>
        </div>

        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">What Is Included in Our Working &amp; Submission Drawings?</h2>
        <p>A 3D render alone cannot be built accurately on site without technical working drawings. Every full-scope package includes dimensioned masonry plans, column and beam reinforcement schedules, door/window joinery schedules, kitchen and wardrobe elevations, false ceiling layouts, plumbing isometric diagrams, and electrical load distribution plans so your contractor builds without guesswork.</p>

        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Frequently Asked Questions About Architectural Services in Lahore</h2>
        <div class="space-y-4">
          <div>
            <h3 class="font-bold text-slate-900 dark:text-white">Do you handle DHA Lahore, LDA, and Bahria Town map approvals?</h3>
            <p>Yes. All submission drawings are prepared and stamped by registered PCATP architects and PEC structural engineers strictly according to current 2026 DHA, LDA, and Bahria Town compulsory open space (COS) and height bylaws.</p>
          </div>
          <div>
            <h3 class="font-bold text-slate-900 dark:text-white">Can overseas Pakistanis book remote 3D house design and supervision?</h3>
            <p>Yes. Over half of our residential clients live in the UAE, Saudi Arabia, UK, USA, and Canada. We conduct structured Zoom/WhatsApp design reviews, share 4K walkthroughs, and provide weekly on-site supervision reports in Lahore.</p>
          </div>
          <div>
            <h3 class="font-bold text-slate-900 dark:text-white">Can I hire your studio for design-only consultancy without turnkey construction?</h3>
            <p>Yes. You can commission a design-only package (floor plans, 3D elevations, interior design, and complete working drawings) to execute with your own contractor, or choose our turnkey construction and site supervision package.</p>
          </div>
        </div>

        <p>Estimate your 2026 build budget with our <a href="/tools" class="underline font-bold">House Construction Cost Calculator</a>, browse completed <a href="/design-services-portfolio" class="underline font-bold">3D elevations and interiors</a>, or <a href="/contact" class="underline font-bold">book a free studio consultation</a>.</p>
      </div>
    `
  },
  {
    route: 'design-services-portfolio',
    title: '3D House Design & Front Elevation Portfolio Lahore',
    desc: 'Browse completed 5 Marla, 10 Marla, and 1 Kanal luxury villas, modern front elevations, 3D interior renders, and commercial plazas in Lahore.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">3D House Design, Front Elevations &amp; Interior Portfolio in Lahore</h1>
        <p class="text-lg font-medium text-[#20201D]">Showcasing Completed &amp; Ongoing 5 Marla, 10 Marla, 1 Kanal &amp; 2 Kanal Villas, Luxury Interiors, and Commercial Landmarks Across Lahore.</p>
        <p>Explore our curated portfolio of photorealistic 4K 3D elevations, space-efficient residential floor plans, and turnkey interiors delivered across DHA Phase 5, Phase 6, Phase 7, Phase 8, Bahria Town, Park View City, Lake City, and Gulberg Lahore.</p>

        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Portfolio Categories by Plot Scale</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li><strong>5 Marla Modern Homes (25' × 45'):</strong> Smart double-storey layouts with efficient natural light, recessed balconies, open double-height lounges, and cost-effective travertine-and-louvre front elevation cladding.</li>
          <li><strong>10 Marla Spanish &amp; Contemporary Villas (35' × 65'):</strong> Grand arched porticos, cantilevered concrete volumes, basement entertainment suites, and custom stone-and-timber exterior palettes.</li>
          <li><strong>1 Kanal &amp; 2 Kanal Luxury Estates (50' × 90'+):</strong> Expansive front lawns, courtyard water features, show and dirty kitchens, home cinemas, and private master suite wings.</li>
          <li><strong>Bespoke Interior Design Projects:</strong> Calacatta marble feature walls, fluted walnut acoustic paneling, false ceiling cove lighting, modular kitchens, and custom vanity joinery.</li>
          <li><strong>Commercial Plazas &amp; Corporate Fitouts:</strong> Glass curtain-wall facades, retail showrooms, executive offices, and basement parking layouts engineered for high commercial yield.</li>
        </ul>

        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Featured Lahore Residential &amp; Commercial Projects</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">1 Kanal Contemporary Travertine Villa — DHA Phase 6, Lahore</h3>
            <p class="text-xs font-semibold text-slate-500">Plot: 50' × 90' | Covered Area: 5,950 sq. ft. | Style: Modern Contemporary</p>
            <p>Double-height entrance atrium, cantilevered terrace slabs, honed travertine cladding with warm teak soffits, 5 en-suite bedrooms, basement home theater, and full smart-lighting interior fitout.</p>
          </div>
          <div class="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">10 Marla Spanish Luxury Residence — Bahria Town, Lahore</h3>
            <p class="text-xs font-semibold text-slate-500">Plot: 35' × 65' | Covered Area: 3,450 sq. ft. | Style: Mediterranean Spanish</p>
            <p>Sculpted arched portico, terracotta roof accents, wrought-iron balcony balustrades, open-concept drawing/dining lounge, custom ash-wood kitchen cabinetry, and weather-shielded exterior stucco.</p>
          </div>
          <div class="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">5 Marla Minimalist Daylight Home — Park View City, Lahore</h3>
            <p class="text-xs font-semibold text-slate-500">Plot: 25' × 45' | Covered Area: 2,050 sq. ft. | Style: Modern Minimalist</p>
            <p>Budget-optimized 4-bedroom double-storey floor plan with vertical wet-wall alignment, crisp white facade with warm oak louvers, recessed LED grazing, and thermally insulated roof slab.</p>
          </div>
          <div class="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">Corporate Headquarters &amp; Commercial Plaza — Gulberg III, Lahore</h3>
            <p class="text-xs font-semibold text-slate-500">Commercial Multi-Storey | Style: Glass Curtain-Wall &amp; Fair-Face Concrete</p>
            <p>LDA-compliant multi-storey commercial elevation featuring double-glazed low-E curtain walls, executive boardroom interiors, acoustic ceiling baffles, and basement parking layout.</p>
          </div>
        </div>

        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">From 4K 3D Visualization to Build-Ready Blueprints</h2>
        <p>Every portfolio project pairs PCATP-compliant floor planning with photorealistic 4K exterior and interior renders so homeowners approve exact materials, lighting, and proportions before construction begins. Explore our <a href="/design-services" class="underline font-bold">architectural design services</a>, read detailed <a href="/case-studies" class="underline font-bold">villa case studies</a>, check our <a href="/10-marla-front-elevation-design-ideas-pakistan-2026" class="underline font-bold">10 Marla front elevation guide</a>, or <a href="/contact" class="underline font-bold">request a custom project proposal</a>.</p>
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
          <li><strong>5 Marla House Construction Cost (1,950 sq. ft. covered):</strong> Grey structure PKR 2,400 to 2,750/sq.ft. and A+ Turnkey PKR 4,800 to 5,600/sq.ft.</li>
          <li><strong>10 Marla House Construction Cost (3,300 sq. ft. covered):</strong> Grey structure PKR 2,450 to 2,800/sq.ft. and A+ Turnkey PKR 5,000 to 5,900/sq.ft.</li>
          <li><strong>1 Kanal House Construction Cost (5,900 sq. ft. covered):</strong> Grey structure PKR 2,500 to 2,900/sq.ft. and Luxury Turnkey PKR 5,500 to 6,800/sq.ft.</li>
        </ul>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Pakistan Area Unit Converter (Marla to Square Feet &amp; Kanal)</h2>
        <p>Convert land measurements instantly between 225 sq. ft. Marla (DHA Lahore, Bahria Town, LDA) and 272.25 sq. ft. standard Marla, Kanal (20 Marlas), Square Yards (Gaj), Square Meters, and Acres.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Plot Finder &amp; Home Loan Mortgage Calculator</h2>
        <p>Check standard residential plot dimensions (25x45 ft for 5 Marla, 35x65 ft for 10 Marla, 50x90 ft for 1 Kanal) and estimate bank home financing EMIs before starting construction.</p>
        <p>Explore detailed guides: <a href="/5-marla-house-construction-cost-lahore-2026" class="underline font-bold">5 Marla Cost Guide</a> · <a href="/10-marla-house-construction-cost-lahore-2026" class="underline font-bold">10 Marla Cost Guide</a> · <a href="/1-kanal-house-construction-cost-pakistan-2026" class="underline font-bold">1 Kanal Cost Guide</a> · <a href="/marla-to-square-feet-plot-dimensions-guide-pakistan" class="underline font-bold">Marla to Sq. Ft. Guide</a> · <a href="/building-material-rates-pakistan-2026-cement-steel-bricks" class="underline font-bold">2026 Cement &amp; Steel Rates</a>.</p>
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
        <div class="space-y-4">
          <h2 class="text-2xl font-black text-slate-900 dark:text-white">Statutory Building Codes &amp; Architectural Engineering References</h2>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Official engineering and regulatory references covering PCATP, PEC, LDA, DHA Lahore, CDA, SBCA, ASTM, ACI, ArchDaily, Dezeen, Autodesk, Lumion, GROHE, Kohler, Amreli Steels, and DG Cement alongside guides for Best Architects in Lahore, 5 Marla House Design, 10 Marla Spanish Villa, 1 Kanal House Plan, and 2026 House Construction Cost in Pakistan.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${staticAuthorityLinksHtml}
          </div>
        </div>
      </div>
    `
  },
  {
    route: 'reviews',
    title: 'Verified 5.0-Star Client Reviews for Architects in Lahore',
    desc: 'Read verified 5.0-star Google client reviews for H&Q Design Services Lahore, praising our 3D front elevations, house floor plans, and turnkey building.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Google Reviews & Client Ratings</h1>
        <p class="text-lg font-medium text-[#20201D]">Rated 5.0 / 5.0 Stars by Verified Homeowners & Commercial Developers.</p>
        <p>Explore 100% verified customer feedback from clients in DHA Lahore, Bahria Town, Park View City, Gulberg, and Saudi Arabia who partnered with H&Q Design Services for 3D elevation renders, floor plans, and turnkey construction.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Why Homeowners &amp; Developers Rate Us 5.0 Stars</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li><strong>Smart Space Optimization:</strong> Clients consistently highlight how our 2D layouts maximize natural ventilation, bedroom dimensions, and storage even on compact 5 Marla and 10 Marla plots.</li>
          <li><strong>Accurate 4K 3D Previews:</strong> Finished elevations and interiors match the approved Lumion and 3ds Max renders, reducing costly on-site rework and guesswork.</li>
          <li><strong>Smooth DHA &amp; LDA Approvals:</strong> Accurate submission drawings prevent repeated objections, saving weeks during municipal permitting in Lahore.</li>
          <li><strong>Transparent BOQ &amp; Overseas Support:</strong> Clients in the UAE, Saudi Arabia, UK, and North America value weekly site updates, clear material rates, and honest cost tracking from grey structure to turnkey handover.</li>
        </ul>
        <p>Ready to start your own residential or commercial project? Review our <a href="/case-studies" class="underline font-bold">completed case studies</a> or <a href="/contact" class="underline font-bold">schedule a free design consultation</a> with our principal architect desk.</p>
      </div>
    `
  },
  {
    route: 'keywords-directory',
    title: 'Architecture & House Construction Glossary Pakistan',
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
    title: 'Contact Architects in Lahore for Free Consultation',
    desc: 'Book a consultation or request a design quote from top architects and interior designers in Lahore. Call or WhatsApp +92 341 688 7454 for studio fees.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Contact H&Q Design Services</h1>
        <p class="text-lg font-medium text-[#20201D]">Book An In-Person Consultation at Our Lahore Studio or Online Worldwide.</p>
        <p>Studio Address: DHA Lahore & Parkview City, Lahore, Punjab, Pakistan. Phone: 0341-6887454. WhatsApp KSA: 0341-6887454.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Studio Hours &amp; Direct Desk</h2>
        <ul class="list-disc pl-6 space-y-1.5">
          <li><strong>Office Hours:</strong> Monday to Saturday, 9:00 AM to 7:00 PM PKT (Sunday by prior appointment).</li>
          <li><strong>Phone &amp; WhatsApp Desk:</strong> +92-341-6887454 (direct consultation with our architectural team).</li>
          <li><strong>Official Email:</strong> hqdesignservice@gmail.com for plot drawings, BOQ requests, and corporate RFPs.</li>
          <li><strong>Studio Locations:</strong> Topaz Block, Park View City (Multan Road) &amp; DHA Lahore consultation desk.</li>
        </ul>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">What to Bring to Your Consultation</h2>
        <p>For the fastest feasibility review, please share your plot size (5 Marla, 10 Marla, 1 Kanal, or commercial), housing society and phase, street width or corner status, preferred architectural style (modern, contemporary, Spanish, or classical), approximate room requirements, and target construction timeline.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Remote Design for Overseas Clients</h2>
        <p>Over half of our custom villa commissions originate from overseas Pakistanis residing in the UAE, Saudi Arabia, United Kingdom, United States, and Canada. We conduct structured video reviews for 2D plans, 3D elevation iterations, material mood boards, and itemized 2026 cost estimates.</p>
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
        <p>Explore verified 5 Marla, 10 Marla, and 1 Kanal brand-new designer houses, residential plots, and commercial plazas for sale across DHA Lahore Phases 1 to 9, Bahria Town Lahore, Lake City, Park View City, Islamabad, and Karachi.</p>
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
        <p>Verify NOC approval status, possession timelines, plot dimensions, and map submission rules before investing. See our <a href="/lda-lahore-house-map-approval-guide-2026" class="underline font-bold">LDA Map Approval Guide</a> and <a href="/park-view-city-lahore-house-design-construction-guide" class="underline font-bold">Park View City Lahore Guide</a>.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Pre-Investment Architectural Feasibility Checklist</h2>
        <ul class="list-disc pl-6 space-y-1.5">
          <li><strong>Regulatory Status:</strong> Confirm active LDA, CDA, SBCA, or DHA approval and utility connection availability before paying booking installments.</li>
          <li><strong>Possession vs. File Buying:</strong> Ready-to-build possession plots allow immediate soil testing and municipal submission without uncertain development delays.</li>
          <li><strong>Plot Orientation &amp; Bylaws:</strong> Compare north/south sun exposure, corner plot bonuses, compulsory front and rear setbacks, and allowable basement coverage.</li>
          <li><strong>All-In Construction Budget:</strong> Pair your plot price with realistic 2026 grey structure and turnkey estimates using our <a href="/tools" class="underline font-bold">construction cost calculator</a>.</li>
        </ul>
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
          <li><strong>Bahria Town Lahore &amp; Bahria Orchard:</strong> Sector A to F plot rates, possession status, and map approval checklist.</li>
          <li><strong>Park View City, Lake City &amp; Gulberg Lahore:</strong> LDA-compliant floor plans, commercial FAR limits, and 2026 turnkey construction rates.</li>
        </ul>
        <p>Read society-specific bylaw guides: <a href="/dha-lahore-building-bylaws-2026-complete-guide" class="underline font-bold">DHA Lahore Bylaws 2026</a> · <a href="/bahria-town-lahore-construction-rules-bylaws" class="underline font-bold">Bahria Town Rules</a> · <a href="/park-view-city-lahore-house-design-construction-guide" class="underline font-bold">Park View City Guide</a>.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">How Society Bylaws Impact Floor Area &amp; Budget</h2>
        <p>Each Lahore housing authority enforces distinct front, rear, and side open-space setbacks, maximum height limits, parapet heights, and basement excavation rules. Understanding these parameters before finalizing your plot helps preserve covered area efficiency, maximize natural light, and avoid redesign fees during municipal plan submission.</p>
        <p>Whether you are comparing a 10 Marla corner plot in DHA Phase 6 against a Park View City or Bahria Town residence, our licensed architects evaluate allowable FAR (Floor Area Ratio), driveway widths, and 2026 turnkey construction costs upfront.</p>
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
        <p>Track residential plot price indices, rental ROI, and live 2026 building material trends, including Grade 60 steel (saria) rate per ton, Portland cement bag prices, A-class bricks, Margalla crush, and finishing costs across Lahore, Islamabad, and Karachi.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Compare Construction vs. Ready House Buying</h2>
        <p>Use our <a href="/tools" class="underline font-bold">2026 Construction Cost Calculator</a> and <a href="/building-material-rates-pakistan-2026-cement-steel-bricks" class="underline font-bold">Building Material Rates Guide</a> to benchmark grey structure and turnkey budgets before buying or building.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Key 2026 Cost &amp; Market Drivers</h2>
        <ul class="list-disc pl-6 space-y-1.5">
          <li><strong>Structural Materials:</strong> Grade 60 deformed steel bars, Portland cement bags, A-class clay bricks, and Margalla crush account for the majority of grey structure expenditure.</li>
          <li><strong>Finishing Upgrades:</strong> Imported porcelain tiles, aluminum thermal-break windows, solid ash or oak joinery, and European sanitary fittings drive variance between A-grade and luxury turnkey rates.</li>
          <li><strong>Custom Build ROI:</strong> Building on your own plot with PEC-supervised drawings gives full control over foundation quality, waterproofing, and modern elevation appeal, typically commanding stronger resale value in DHA and Bahria Town.</li>
        </ul>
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
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Core Studio Team &amp; Specializations</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li><strong>PCATP Principal Architects:</strong> Lead residential villa design, spatial zoning, daylight optimization, and signature facade composition for 5 Marla to 2 Kanal residences and commercial plazas.</li>
          <li><strong>PEC Structural Engineers:</strong> Prepare soil-tested foundation schedules, seismic Zone 2B reinforcement calculations, slab deflection checks, and steel bar-bending schedules.</li>
          <li><strong>Interior Architecture Specialists:</strong> Design cohesive interior palettes covering Italian marble layouts, fluted wood paneling, modular kitchens, lighting plans, and custom furniture joinery.</li>
          <li><strong>3D Visualization &amp; BIM Artists:</strong> Produce 4K Lumion and 3ds Max exterior elevations, interior renders, and animated virtual walkthroughs so every material choice is verified before site execution.</li>
          <li><strong>DHA &amp; LDA Bylaw Advisory Desk:</strong> Guide clients through plot selection, municipal drawing submission, NOC checks, and turnkey BOQ benchmarking across Lahore, Islamabad, and overseas commissions.</li>
        </ul>
        <p>Book a direct one-on-one session with our engineering desk via the <a href="/contact" class="underline font-bold">consultation page</a> or review our <a href="/design-services" class="underline font-bold">full list of design services</a>.</p>
      </div>
    `
  },
  {
    route: 'forum',
    title: 'Real Estate & Construction Q&A Forum Pakistan',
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
    title: 'Architectural Case Studies & Villa Blueprints Lahore',
    desc: 'In-depth architectural case studies of 5 Marla, 10 Marla, and 1 Kanal modern and Spanish villas covering structural compliance and cost optimization.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Architectural Case Studies & Performance Metrics</h1>
        <p>In-depth architectural analysis showcasing spatial problem-solving, structural cost optimization, municipal bylaw approvals, and client satisfaction metrics.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Featured Residential &amp; Commercial Case Studies</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li><strong>1 Kanal Modern Villa, DHA Phase 6, Lahore:</strong> Maximized south-facing daylight through a double-height courtyard atrium while maintaining full DHA rear and side setbacks. Value-engineered structural slab spans reduced steel tonnage without compromising column-free lounge proportions.</li>
          <li><strong>10 Marla Spanish Luxury Residence, Bahria Town Lahore:</strong> Balanced classic stucco arches, clay roof tiles, and wrought-iron balconies with thermally insulated glazing to reduce peak summer cooling loads across five ensuite bedrooms.</li>
          <li><strong>5 Marla Compact Urban Home, Park View City, Lahore:</strong> Delivered three spacious bedrooms, open kitchen-lounge flow, servant quarter access, and rooftop terrace seating within a strict 25×45 ft footprint and controlled 2026 grey structure budget.</li>
          <li><strong>Corporate Office &amp; Facade Retrofit, Gulberg Lahore:</strong> Modernized an aging commercial floor plate with acoustic partitions, energy-efficient lighting zones, and a sleek glass-and-timber front elevation completed on a tight operational timeline.</li>
        </ul>
        <p>Explore corresponding renders in our <a href="/design-services-portfolio" class="underline font-bold">3D villa portfolio</a> or calculate your own project estimate with our <a href="/tools" class="underline font-bold">2026 BOQ calculator</a>.</p>
      </div>
    `
  },
  {
    route: 'interior-design-blog-lahore',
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
    title: 'Architecture & House Construction FAQs Lahore 2026',
    desc: 'Answers from PCATP architects on 2026 Lahore house construction costs, DHA and LDA building bylaws, 3D elevation pricing, turnkey timelines, and remote work.',
    body: `
      <div class="py-12 max-w-4xl mx-auto px-4 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Architecture & House Construction FAQs</h1>
        <p>Answers from H&amp;Q Design Services PCATP architects and PEC engineers on 2026 Lahore construction costs (5 Marla, 10 Marla, 1 Kanal), DHA and LDA building bylaws, 3D elevation packages, commercial interior fitouts, and remote design for overseas Pakistanis.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">How much does house construction cost in Lahore in 2026?</h2>
        <p>Grey structure typically ranges from PKR 2,400 to 2,900 per square foot depending on plot size and foundation design. Complete A+ turnkey finishing generally falls between PKR 4,800 and 6,800 per square foot. Use our <a href="/tools" class="underline font-bold">2026 cost calculator</a> for an itemized estimate.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">How long do DHA and LDA map approvals take?</h2>
        <p>Drawing preparation normally takes 2 to 4 weeks depending on revision rounds. Authority scrutiny and formal approval generally require another 3 to 6 weeks once complete stamped architectural and structural files are submitted.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">What is included in a 4K 3D elevation package?</h2>
        <p>Packages include exterior 3D modeling in modern, contemporary, Spanish, or classical styles, high-resolution daylight and evening renders, material texture callouts (stone, tile, timber, paint), and optional animated walkthroughs.</p>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Do you work with overseas Pakistani clients?</h2>
        <p>Yes. Clients in the UAE, Saudi Arabia, UK, USA, and Canada complete entire 2D, 3D, structural, and interior design scopes remotely via video meetings and structured milestone approvals.</p>
      </div>
    `
  },
  {
    route: 'work-with-us/full-service',
    title: 'Full-Service Architectural & Interior Design in Lahore',
    desc: 'End-to-end architectural planning, luxury interior design, 4K 3D visualization, and turnkey construction delivery handled by one studio in Lahore.',
    body: `
      <div class="py-12 max-w-5xl mx-auto px-4 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Full-Service Architectural &amp; Interior Design</h1>
        <p class="text-lg font-medium text-[#20201D]">End-to-End Architectural Planning, 4K 3D Visualization &amp; Turnkey Delivery in Lahore.</p>
        <p>Work directly with licensed PCATP architects and PEC structural engineers from initial spatial programming and municipal bylaw approvals through 4K interior visualization and turnkey project completion.</p>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">What Our Full-Service Engagement Covers</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li><strong>Phase 1: Discovery &amp; Plot Feasibility:</strong> Orientation analysis, family lifestyle programming, setback checks, and realistic 2026 grey structure and finishing budgets.</li>
          <li><strong>Phase 2: Architectural Concept &amp; 3D Design:</strong> Iterative 2D floor plans paired with photorealistic 4K front elevations, interior mood boards, lighting concepts, and material palettes.</li>
          <li><strong>Phase 3: Technical &amp; Submission Drawings:</strong> Complete working blueprints, PEC structural steel reinforcement sets, plumbing/electrical MEP plans, and DHA/LDA submission packages.</li>
          <li><strong>Phase 4: Procurement, Supervision &amp; Handover:</strong> Itemized Bill of Quantities (BOQ), material specification vetting, milestone site inspections, bespoke joinery coordination, and final walk-through handover.</li>
        </ul>
        <p>Working with a single coordinated studio prevents mismatches between architect drawings, structural engineers, and interior contractors. Reach out on our <a href="/contact" class="underline font-bold">consultation page</a> to discuss your plot in Lahore or remotely anywhere worldwide.</p>
      </div>
    `
  }
]
