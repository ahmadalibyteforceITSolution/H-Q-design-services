// Comprehensive 1,050+ Top Real Estate, Architecture, Interior Design & Construction Keywords in Pakistan

const houseSizesAndPlans = [
  // 3 Marla & 3.5 Marla
  '3 Marla House Design', '3 Marla Modern Elevation', '3 Marla Double Story Plan', '3 Marla Single Story Layout',
  '3 Marla 3D Elevation Render', '3 Marla House with Car Porch', '3 Marla Low Budget House Plan', '3 Marla 2 Bedroom House',
  '3 Marla 3 Bedroom Villa', '3 Marla Small Plot Architecture', '3 Marla Modern Facade', '3 Marla Corner Plot Design',
  '3 Marla Spanish House Design', '3 Marla Luxury Interior Plan', '3 Marla Front Elevation Design', '3 Marla Grey Structure Plan',
  '3 Marla House Plan in Lahore', '3 Marla House Map DHA Lahore', '3 Marla House Map Bahria Town', '3 Marla LDA Approved Map',
  '3 Marla 20x35 House Plan', '3 Marla 20x35 Elevation', '3 Marla Open Kitchen Plan', '3 Marla Modern Bedroom Interior',
  '3 Marla Fast Construction Plan', '3 Marla Contemporary House Map', '3 Marla Rental Unit Plan', '3 Marla Duplex Floor Plan',
  '3 Marla Rooftop Terrace Design', '3 Marla Modern Gate Design', '3 Marla Car Porch Tile Design', '3 Marla Small House Elevation',
  '3.5 Marla House Map Lahore', '3.5 Marla Front Elevation Design', '3.5 Marla 3 Bedroom House Plan', '3.5 Marla Modern Villa Plan',
  '3 Marla Spanish Elevation 3D', '3 Marla Budget Villa Map', '3 Marla Modern Living Room Layout', '3 Marla House Construction Cost',

  // 5 Marla
  '5 Marla House Design', '5 Marla Modern Elevation', '5 Marla Spanish Villa Plan', '5 Marla Contemporary House',
  '5 Marla Double Story House Plan', '5 Marla Single Story House Plan', '5 Marla 3 Bedroom House Layout', '5 Marla 4 Bedroom Luxury Villa',
  '5 Marla Corner Plot House Design', '5 Marla Front Elevation 3D Render', '5 Marla Basement House Plan', '5 Marla Luxury Interior Design',
  '5 Marla Grey Structure Cost 2026', '5 Marla Turnkey Finishing Cost', '5 Marla Modern Facade Lahore', '5 Marla LDA Approved Map',
  '5 Marla DHA Lahore Bylaws Plan', '5 Marla DHA Lahore House Map', '5 Marla Bahria Town House Layout', '5 Marla Lake City Modern Villa',
  '5 Marla Double Unit House Plan', '5 Marla Open Kitchen House Plan', '5 Marla Terrace Garden Design', '5 Marla Modern Villa Lahore',
  '5 Marla Victorian House Design', '5 Marla Minimalist Architecture', '5 Marla Modern Box Design', '5 Marla Luxury Elevation Design',
  '5 Marla 25x45 House Plan', '5 Marla 25x45 Front Elevation', '5 Marla 25x45 Modern Map', '5 Marla 25x45 3D Elevation',
  '5 Marla House for Sale Lahore', '5 Marla Brand New House DHA', '5 Marla Designer House DHA', '5 Marla Spanish Elevation 3D',
  '5 Marla Master Bedroom Plan', '5 Marla Drawing Dining Layout', '5 Marla Servant Quarter Plan', '5 Marla Car Porch for 2 Cars',
  '5 Marla False Ceiling Design', '5 Marla Kitchen Cabinet Layout', '5 Marla Powder Room Design', '5 Marla Double Height Lobby',
  '5 Marla Front Elevation with Balcony', '5 Marla Wooden Texture Elevation', '5 Marla Glass Facade Design', '5 Marla Rockwall Elevation',
  '5 Marla Low Cost House Plan', '5 Marla Luxury House Specification', '5 Marla Modern House Islamabad', '5 Marla House Design Karachi',
  '5 Marla House Map Rawalpindi', '5 Marla Elevation Multan', '5 Marla House Design Faisalabad', '5 Marla House Plan Gujranwala',
  '5 Marla Modern House Sialkot', '5 Marla Smart Home Design', '5 Marla Swimming Pool House Plan', '5 Marla 2 Car Garage Layout',
  '5 Marla Spanish Balcony Railing', '5 Marla CNC Cut Elevation', '5 Marla Modern Brick Facade', '5 Marla Luxury Powder Room',
  '5 Marla Contemporary Washroom Design', '5 Marla Master Suite Wardrobe', '5 Marla Skylight House Plan', '5 Marla Split Level Plan',

  // 6 & 7 & 8 Marla
  '6 Marla Modern House Plan', '6 Marla 30x45 House Design', '6 Marla Front Elevation 3D', '6 Marla Double Story Villa',
  '7 Marla House Design', '7 Marla Spanish Elevation', '7 Marla Modern House Plan', '7 Marla 4 Bedroom Layout',
  '7 Marla Double Story Villa', '7 Marla Corner House Architecture', '7 Marla 30x52.5 House Plan', '7 Marla Front Elevation 3D',
  '7 Marla Architectural Drawings', '7 Marla Double Kitchen House', '7 Marla Luxury Interior Lahore', '7 Marla Grey Structure Estimate',
  '7 Marla House Map Bahria Town', '7 Marla House Design DHA Lahore', '7 Marla Modern Facade Pakistan', '7 Marla Contemporary Villa',
  '7 Marla 5 Bedroom Floor Plan', '7 Marla Luxury Drawing Room', '7 Marla Modern Elevation with Terraces', '7 Marla Villa with Basement',
  '8 Marla House Plan', '8 Marla Front Elevation', '8 Marla Modern Villa Design', '8 Marla Spanish House Architecture',
  '8 Marla 30x60 House Plan', '8 Marla 30x60 Elevation Render', '8 Marla 5 Bedroom Floor Plan', '8 Marla Luxury Architecture Lahore',
  '8 Marla House Map Bahria Town', '8 Marla Interior Design Concepts', '8 Marla Modern Facade Design', '8 Marla Basement Plan',
  '8 Marla Double Story Villa', '8 Marla Contemporary Floor Plan', '8 Marla Double Unit House Design', '8 Marla Italian Style Elevation',
  '8 Marla House Design in DHA Lahore', '8 Marla Luxury Villa Bahria Town', '8 Marla Turnkey Cost 2026', '8 Marla 4 Bedroom Villa Map',
  '7 Marla Italian Facade Design', '7 Marla Open Terrace Villa', '8 Marla Smart House Design', '8 Marla Corner Front Elevation',

  // 10 Marla
  '10 Marla House Design', '10 Marla Spanish Villa', '10 Marla Modern Elevation', '10 Marla Contemporary House Plan',
  '10 Marla 5 Bedroom Floor Plan', '10 Marla 6 Bedroom Villa Layout', '10 Marla Double Story Luxury House', '10 Marla Corner House Architecture',
  '10 Marla House with Swimming Pool', '10 Marla Basement Floor Plan', '10 Marla Luxury Interior Design', '10 Marla Construction Cost 2026',
  '10 Marla Front Facade Lighting', '10 Marla DHA Lahore Elevation', '10 Marla DHA Lahore House Map', '10 Marla Victorian Style Villa',
  '10 Marla Italian Design House', '10 Marla 35x65 House Plan', '10 Marla 35x70 House Plan', '10 Marla 35x70 Modern Elevation',
  '10 Marla 35x70 Spanish Elevation', '10 Marla 3D Architectural Walkthrough', '10 Marla Double Height Lobby Design', '10 Marla Open Concept Villa',
  '10 Marla Modern House for Sale', '10 Marla Brand New Villa DHA 6', '10 Marla Designer House Lahore', '10 Marla Minimalist Villa Design',
  '10 Marla Grey Structure Cost Lahore', '10 Marla Turnkey House Cost', '10 Marla Approved Submission Drawing', '10 Marla Structure Stability Drawing',
  '10 Marla French Classical Elevation', '10 Marla Contemporary Glass Villa', '10 Marla House with Lift Elevator', '10 Marla Home Cinema Basement',
  '10 Marla Rooftop BBQ Pavilion', '10 Marla 2 Master Suites Plan', '10 Marla 3 Car Porch Architecture', '10 Marla Modern Boundary Wall',
  '10 Marla Dirty Kitchen Layout', '10 Marla Walk-in Closet Designs', '10 Marla Central Courtyard Plan', '10 Marla Luxury Tile Selection',
  '10 Marla Smart Home Wiring Plan', '10 Marla Spanish Tiles Elevation', '10 Marla Exterior Travertine Design', '10 Marla Corner Modern Elevation',
  '10 Marla Double Unit House Plan', '10 Marla Duplex Villa Design', '10 Marla Classical Facade Architecture', '10 Marla English Cottage Style Design',
  '10 Marla 35x70 Ultra Modern Elevation', '10 Marla Modern Facade with Planter Boxes', '10 Marla Wooden Screen Elevation', '10 Marla Italian Marble Foyer',

  // 1 Kanal
  '1 Kanal House Plan', '1 Kanal Modern Elevation', '1 Kanal Spanish Villa', '1 Kanal Contemporary Luxury Mansion',
  '1 Kanal 5 Bedroom Floor Plan', '1 Kanal 6 Bedroom Villa Layout', '1 Kanal House with Basement & Pool', '1 Kanal Front Elevation 3D Render',
  '1 Kanal Interior Design Lahore', '1 Kanal Construction Cost in Pakistan', '1 Kanal DHA Phase 6 Architecture', '1 Kanal DHA Phase 5 House Plan',
  '1 Kanal DHA Phase 7 Modern Villa', '1 Kanal DHA Phase 8 Luxury Design', '1 Kanal DHA Phase 9 Prism Mansion', '1 Kanal DHA Lahore House Map',
  '1 Kanal Bahria Town Mansion', '1 Kanal Corner Villa Elevation', '1 Kanal Classical House Design', '1 Kanal Minimalist Architecture',
  '1 Kanal Modern Farmhouse Design', '1 Kanal Executive Villa Plan', '1 Kanal 50x90 House Plan', '1 Kanal 50x90 Modern Elevation',
  '1 Kanal 50x90 Spanish Villa Design', '1 Kanal 50x90 Architectural Blueprint', '1 Kanal Double Height Lobby', '1 Kanal Luxury Master Suite Plan',
  '1 Kanal Spanish Elevation with Domes', '1 Kanal Italian Architecture Lahore', '1 Kanal French Classical Villa', '1 Kanal Smart Home Blueprint',
  '1 Kanal House for Sale in DHA Lahore', '1 Kanal Designer Villa DHA', '1 Kanal Luxury Mansion Gulberg', '1 Kanal Complete Turnkey Package',
  '1 Kanal Full Basement with Indoor Gym', '1 Kanal Infinity Pool Design', '1 Kanal 4 Car Garage Layout', '1 Kanal Servant Quarter Wing Plan',
  '1 Kanal Modern Cantilever Balcony', '1 Kanal Double Height Glass Facade', '1 Kanal Italian Marble Flooring Plan', '1 Kanal Rooftop Swimming Pool',
  '1 Kanal Modern Louver Elevation', '1 Kanal CNC Metal Gate Design', '1 Kanal Landscape Architecture Plan', '1 Kanal Central Air Conditioning Layout',
  '1 Kanal Solar Pergola Blueprint', '1 Kanal 7 Bedroom Floor Plan', '1 Kanal Lake City Mansion Design', '1 Kanal Bahria Orchard Villa Map',
  '1 Kanal 50x90 Modern Box Elevation', '1 Kanal Neo Classical Mansion', '1 Kanal Ultra Luxury Penthouse Suite', '1 Kanal Spanish Architecture Pakistan',
  '1 Kanal Classical Front Elevation with Pillars', '1 Kanal Modern Facade with LED Profile', '1 Kanal Villa with Waterfall Courtyard', '1 Kanal Basement Spa Design',

  // 2 Kanal & 4 Kanal & Commercial Plazas
  '2 Kanal Luxury Mansion', '2 Kanal Spanish Palace Design', '2 Kanal Modern Minimalist House', '2 Kanal Farmhouse Architecture',
  '2 Kanal Floor Plan with Basement', '2 Kanal Swimming Pool Villa', '2 Kanal Luxury Interior Design Pakistan', '2 Kanal DHA Phase 8 Mansion',
  '2 Kanal 75x120 House Plan', '2 Kanal 75x120 Modern Elevation', '2 Kanal Classical Architecture Lahore', '2 Kanal French Chateau Elevation',
  '2 Kanal Contemporary Residence', '2 Kanal Executive Estate Plan', '2 Kanal Landscape & Garden Design', '2 Kanal Basement Cinema Plan',
  '2 Kanal 6 Car Garage Architecture', '2 Kanal Double Height Royal Foyer', '2 Kanal Private Spa & Sauna Plan', '2 Kanal Elevator Shaft Blueprint',
  '4 Kanal Farmhouse Design', '4 Kanal Country Estate Architecture', '4 Kanal Resort Villa Plan', '4 Kanal Luxury Farmhouse Lahore',
  '4 Kanal Modern Elevation Bedian Road', '4 Kanal Modern Villa Barki Road', '4 Kanal Contemporary Farmhouse Plan', '4 Kanal Farmhouse with Pool',
  '4 Kanal Organic Farm & Orchard Plan', '4 Kanal Equestrian Stable Design', '4 Kanal Gazebo & Lake Architecture', '4 Kanal Luxury Outpost Plan',
  '8 Kanal Luxury Estate Design', 'Commercial Plaza 4 Marla Plan', 'Commercial Plaza 8 Marla Elevation', 'Commercial Plaza 1 Kanal Blueprint',
  'Commercial Plaza Basement Parking Plan', 'Shopping Mall Architectural Design', 'High Rise Apartment Floor Plan', 'Penthouse Luxury Interior Blueprint',
  'Corporate Office Building Layout', 'Bank Branch Architectural Layout', 'Restaurant Commercial Kitchen Layout', 'Modern Clinic & Diagnostic Center Plan',
  'Commercial Showroom Front Elevation', 'Hotel Building Architectural Design', 'Boutique Hotel Floor Plan', 'Wedding Hall Marquee Design Plan',
  'Commercial Plaza Structural Drawing', 'Fuel Station Layout Drawing', 'Industrial Factory Master Plan', 'Warehouse Structural Shed Design',
  '4 Marla Commercial Elevation', '8 Marla Commercial Plaza 3D', '1 Kanal Plaza Floor Plan', 'Commercial Arcade Map',
  'Studio Apartment Floor Plan', '2 Bed Luxury Flat Blueprint', 'Penthouse Terrace Garden Plan', 'Duplex Apartment 3D Model'
]

const architecturalStylesAndVisuals = [
  'Modern Front Elevation Lahore', 'Spanish House Elevation Pakistan', 'Contemporary Architecture Design', 'Classical European House Design',
  'Victorian Elevation Style', 'Italian Villa Architecture', 'Neo-Classical House Design', 'Ultra-Modern Glass Facade',
  'Brutalist Concrete Architecture', 'Minimalist House Elevation', 'Mediterranean Style Villa', 'Traditional Pakistani Architecture',
  'Mughal Inspired Facade', 'Industrial Architecture Style', 'Scandinavian Home Design', 'Rustic Modern Elevation',
  'Box Modern Architecture', 'Cantilever Elevation Design', 'Double Height Lobby Elevation', '3D Elevation Rendering Lahore',
  '4K Architectural Visualizations', '3D Floor Plan Walkthrough', 'Lumion Architectural Rendering', 'V-Ray Photorealistic Exterior',
  'Unreal Engine Real Estate Walkthrough', 'SketchUp 3D House Model', 'Revit BIM Architectural Model', 'AutoCAD 2D Working Drawings',
  'Municipal Submission Drawings', 'Structural Engineering Blueprint', 'MEP Mechanical Electrical Plumbing Drawings', 'Soil Testing & Foundation Design',
  'RCC Slab Reinforcement Plan', 'Columns & Beams Structural Plan', 'Underground Water Tank Design', 'Overhead Water Tank Sizing',
  'Retaining Wall Structural Calculation', 'Raft Foundation Design Lahore', 'Piles Foundation Blueprint', 'Cantilever Balcony Structural Details',
  'Exterior Louvers & Wooden Paneling', 'Rockwall Stone Cladding Elevation', 'Travertine Marble Exterior Facade', 'Grooved Plaster Modern Elevation',
  'CNC Cut Metal Jali Elevation', 'Curtain Wall Glazing Architecture', 'Structural Glazing Front Elevation', 'Thermal Insulated Glass Facades',
  'Architectural Scale Physical Models', 'Architectural Lighting Simulation', 'Daylight Analysis & Sun Path Design', 'Acoustic Wall Paneling Engineering',
  'Parametric Facade Architecture', 'Green Building LEED Certified Design', 'Passive Solar House Architecture', 'Rainwater Harvesting Architectural Plan',
  'Rooftop Terrace Pergola Design', 'Modern Boundary Wall Elevation', 'Main Gate Modern Metal Design', 'Car Porch Ceiling & Pillar Architecture',
  'Driveway Paver Tile Layout', 'Balcony Glass Railing Architecture', 'Skylight Glass Roof Engineering', 'Double Height Glass Curtain Wall',
  'Water Feature & Front Fountain Design', 'Exterior Uplighting Landscape Plan', 'Modern Commercial Elevation Lahore', 'Plaza Front Elevation 3D Render',
  'Showroom Glass Elevation Design', 'Restaurant Facade Architecture', 'Boutique Hotel Exterior Blueprint', 'Hospital & Medical Center Architecture',
  'School & College Campus Design', 'Mosque Modern Architectural Design', 'Masjid Dome & Minaret 3D Render', 'Community Center Architectural Plan',
  'Wedding Hall & Marquee Architecture', 'Petrol Pump Canopy & Building Plan', 'Warehouse & Industrial Shed Blueprint', 'Factory PEB Pre Engineered Building',
  'Residential Villa Exterior Lahore', 'Luxury House Architecture Pakistan', 'Architectural Renovation & Remodeling', 'Front Elevation Redesign Before After',
  'Historic Building Restoration Lahore', 'Heritage Architecture Preservation', 'Energy Efficient Home Design Pakistan', 'Solar Roof Tile Architectural Integration',
  'Luxury Penthouse Exterior Design', 'Modern Duplex Villa Architecture', 'Triplex Luxury Mansion Blueprint', 'Architectural Consultant Lahore',
  'Registered PCATP Architects Lahore', 'Chief Architect H&Q Design Services', 'Top 10 Architects in Lahore', 'Best Architecture Firm in Pakistan',
  'Affordable Architectural Services Lahore', 'Online House Design Service Pakistan', 'Overseas Pakistani Architect Consultation', 'Architectural Blueprints Delivery PK',
  'Turnkey Architectural Engineering', 'Comprehensive Building Design Package', 'Civil Engineering Structural Vetting', 'Vetting Consultant DHA Bahria',
  '3D House Animation Walkthrough', '360 Virtual Reality Tour Real Estate', 'Corona Renderer Photorealistic Renders', 'D5 Render Real-Time Architectural Vis',
  'Blender 3D Architecture Modeling', 'Drone Aerial Video Rendering Real Estate', 'Architectural Master Planning Pakistan', 'Urban Planning & Subdivision Layout',
  'Gated Community Entrance Gate Design', 'Monument Landmark Architectural Design', 'Landscape Architecture & Hardscape Blueprint', 'Zen Garden Japanese Architecture PK',
  'Tropical Modern Villa Elevation', 'French Windows & Arched Doors Architecture', 'Corinthian Pillar Classical Elevation', 'Fluted Stone Wall Exterior Cladding',
  'Black Matt Metal Facade Design', 'Perforated Aluminum Sheet Facade', 'Terracotta Louvers Elevation Style', 'Exposed Brickwork Modern Facade Lahore',
  'Fair Face Concrete House Elevation', 'Wood Plastic Composite WPC Exterior Panels', 'HPL High Pressure Laminate Exterior Cladding', 'Exterior Wall Weatherproof Texture Paint',
  'Double Glazed Low-E Glass Windows', 'Motorized Louver Pergola System', 'Automated Glass Sliding Doors Elevation', 'Modern Pivot Main Entrance Door Design',
  'Sleek Hidden Drain Gutter System', 'Rooftop Infinity Edge Pool Architecture', 'Sunken Courtyard Architecture Plan', 'Atrium Skylight Residential Architecture',
  'Split Level House Architectural Plan', 'Open Floor Plan Modern Villa Blueprint', 'Vastu & Feng Shui Compliant House Plans', 'Islamic Privacy Focused House Layout',
  'Joint Family System Multi Unit Villa', 'Independent Servant Entry Architectural Map', 'Soundproof Home Music Studio Design', 'Acoustic Cinema Room Blueprint Lahore',
  'Fire Safety & Emergency Exit Drawing', 'Civil Defense Approved Building Plans', 'Earthquake Resistant Structural Design', 'Seismic Zone 2B Structural Engineering PK',
  'Steel Structure Prefab House Design', 'Light Gauge Steel Framing LGSF Architecture', 'Container Home Modern Architecture Pakistan', 'Eco Friendly Bamboo House Design',
  'Farmhouse Swimming Pool Pavilion', 'Modern Gazebo & Outdoor Barbecue Station', 'Perimeter Security Wall & Razor Wire Design', 'Automated Boom Barrier Gate Architecture',
  'Architectural 3D Cut Section Plan', 'Isometric House Plan View', 'Birds Eye View 3D Architectural Site Plan', 'Architectural Sun Study Diagram',
  'Shadow Analysis for Residential Design', 'Zero Carbon House Architecture Pakistan', 'Smart Ventilation System House Plan', 'Greywater Recycling Plumbing Blueprint',
  'Basement Waterproofing Structural Detail', 'Foundation Raft Rebar Detail Drawing', 'Column Lap Length Structural Schedule', 'Beam Rebar Bending Schedule BBS',
  'Architectural Site Supervision Lahore', 'Project Management Real Estate PK', 'Quantity Surveying & Estimation Drawings', 'Bill of Quantities BOQ Preparation Architecture',
  '3D Isometric Floor Plan Render', 'Exterior Lighting Plan 3D', 'Residential Landscape 3D Master Plan', 'Commercial Front Facade 3D Video'
]

const luxuryInteriorAndAesthetics = [
  'Luxury Interior Design Lahore', 'Best Interior Designer in Lahore', 'Modern Living Room Interior', 'Spanish Drawing Room Decor',
  'Minimalist Bedroom Design', 'Master Bedroom Interior with Walk-in Closet', 'Luxury Modular Kitchen Design', 'Open Concept Kitchen Layout',
  'Dirty Kitchen / Grease Kitchen Design', 'Double Height Lobby Interior', 'Gypsum False Ceiling Design', 'Wooden Ceiling Paneling',
  'Media Wall Design with Backlit Onyx', 'Accent Wall Fluted Panels', 'Powder Room Luxury Vanity', 'Italian Marble Flooring Lahore',
  'Spanish Porcelain Tile Fitting', 'Imported Granite Countertops', 'Grohe Sanitary Fittings Pakistan', 'Kohler Bathroom Fixtures',
  'Smart Home Automation Lahore', 'Concealed LED Profile Lighting', 'Chandelier Ceiling Decor', 'Custom Woodwork & Wardrobes',
  'Ash Wood Doors Design', 'Solid Teak Wood Furniture', 'Terrace Garden Landscaping', 'Indoor Courtyard with Water Fountain',
  'Basement Home Theater Design', 'Private Swimming Pool Construction', 'Glass Staircase Railing Design', 'Floating Wooden Stairs Interior',
  'Marble Staircase with Brass Inlay', 'Kids Bedroom Theme Design', 'Guest Bedroom Interior Package', 'Dining Room Luxury Table Decor',
  'Pantry Cabinetry & Island Kitchen', 'Corian Acrylic Kitchen Countertops', 'Quartz Stone Kitchen Slab', 'High Gloss UV Sheet Kitchen Cabinets',
  'Acrylic Kitchen Cabinets Lahore', 'Tactile Matt Finish Kitchen Design', 'Walk-in Wardrobe LED Lighting', 'Vanity Mirror with Touch Sensor',
  'Shower Enclosure Glass Partition', 'Jacuzzi & Bathtub Installation', 'Wall Hung WC Concealed Cistern', 'Gold Finish Sanitary Taps & Mixers',
  'Matte Black Bathroom Accessories', 'Onyx Stone Wash Basin Counter', 'Underfloor Heating System Pakistan', 'Central Air Conditioning Ducting Design',
  'VRF HVAC System Residential', 'Split AC Concealed Copper Piping', 'Custom Chesterfield Sofa Set', 'Velvet Upholstery Furniture Lahore',
  'Modern Minimalist Coffee Table', 'Dining Chairs Brass Accents', 'Custom Console Table with Mirror', 'Wall Sconces & Accent Lighting',
  'Magnetic Track Light System', 'COB Downlight Warm White Decor', 'Strip Light False Ceiling Cove', 'Smart WiFi Lighting Switches',
  'Motorized Curtain Track Automation', 'Blackout Curtains & Sheer Drapes', 'Wooden Flooring Laminated Sheets', 'Engineered Hardwood Flooring',
  'Terrazzo Flooring Design Lahore', 'Polished Concrete Floor Finish', 'Epoxy Flooring for Basements & Garages', 'Acoustic Wood Slat Wall Panels',
  'MDF CNC Carved Wall Panels', '3D PVC Wall Panels Design', 'Textured Wallpaper Lahore', 'Custom Hand Painted Wall Murals',
  'Interior Plant Landscaping Lahore', 'Vertical Green Wall Indoor', 'Indoor Bonsai & Zen Garden Decor', 'Bar Counter & Wine Rack Design',
  'Executive Home Office Interior', 'Library & Study Room Bookcases', 'Prayer Room / Home Mosque Decor', 'Mihrab Design for Home Prayer Area',
  'Home Gym & Fitness Room Interior', 'Spa & Sauna Room Residential', 'Games Room with Billiard Table', 'Kids Play Area Soft Flooring',
  'Laundry Room Modular Storage', 'Shoe Rack & Mudroom Cabinetry', 'Under Stairs Storage Solutions', 'Attic Conversion & Skylight Bedroom',
  'Basement Bar & Entertainment Lounge', 'Rooftop Barbecue Area & Pergola', 'Gazebo Outdoor Seating Design', 'Outdoor Fire Pit & Lounge Seating',
  'Commercial Interior Designer Lahore', 'Corporate Office Interior Fitout', 'Executive Boardroom Interior', 'Co-working Space Interior Design',
  'Restaurant Interior Design Lahore', 'Coffee Shop Cafe Interior Design', 'Fast Food Outlet Interior Plan', 'Boutique Retail Clothing Store Interior',
  'Jewelry Showroom Interior Design', 'Beauty Salon & Spa Interior Decor', 'Dental Clinic Interior Design', 'Pharmacy & Medical Store Interior',
  'Supermarket Grocery Store Layout', 'Hotel Lobby & Guest Room Interior', 'Interior 3D Rendering Service', 'Turnkey Interior Execution Lahore',
  'Scandinavian Interior Style Lahore', 'Boho Chic Home Decor Pakistan', 'Japandi Interior Design Aesthetic', 'Industrial Loft Interior Lahore',
  'Mid Century Modern Home Decor', 'Art Deco Luxury Interior Design', 'Traditional Pakistani Haveli Interior', 'Moroccan Style Interior Courtyard',
  'French Classical Moldings & Cornices', 'Wainscoting Wall Paneling Lahore', 'Herringbone Pattern Wood Flooring', 'Chevron Marble Tile Flooring Layout',
  'Imported Botticino Marble Floor', 'Statuario Marble Bathroom Walls', 'Calacatta Gold Countertops Design', 'Nero Marquina Black Marble Vanity',
  'Backlit Agate Stone Bar Counter', 'Smoked Glass Wardrobe Doors', 'Leather Finish Granite Kitchen Tops', 'Waterfall Edge Kitchen Island Counter',
  'Concealed Range Hood & Induction Hob', 'Built-in Microwave Oven Tower Unit', 'Soft Close Blum Drawer Runners Kitchen', 'Pull Out Spice Rack Hardware',
  'Corner Lazy Susan Kitchen Storage', 'Under Cabinet Task Lighting LED', 'Recessed Floor Step Lights', 'Pendant Lights over Dining Island',
  'Crystal Chandelier for Double Height Foyer', 'Modern Linear LED Chandelier', 'Brass Flush Mount Ceiling Lights', 'Dimmable Ambient Mood Lighting',
  'Soundproof Acoustic Doors Pakistan', 'Frameless Glass Partition Office', 'Frosted Glass Bathroom Shower Cubicle', 'Heated Towel Rail Radiator PK',
  'Freestanding Acrylic Soaking Tub', 'Rain Shower Head Ceiling Mounted', 'Thermostatic Shower Mixer Valve', 'Bidet Spray Concealed Installation',
  'Anti Fog LED Backlit Bathroom Mirror', 'Custom Floating Teak Vanity Unit', 'Double Bowl Undermount Granite Sink', 'Touchless Automatic Kitchen Tap',
  'Garbage Disposal Unit Sink Fitting', 'Central Vacuum Cleaner System Home', 'Whole House Water Softener Filter', 'RO Drinking Water Plant Kitchen',
  'Smart Motorized Roller Blinds', 'Roman Shades Window Treatment', 'Motorized Skylight Blinds', 'Custom Tufted Headboard Bedroom',
  'Accent Armchair Boucle Fabric', 'Marble Nesting Coffee Table Set', 'Console Table with Fluted Wood Base', 'Modern Metal Bookshelf Design',
  'Luxury Foyer Entrance Interior', 'Double Story Glass Stairwell Interior', 'Master Bathroom Jacuzzi Suite', 'Pantry Room Shelving Design'
]

const housingSocietiesAndCities = [
  'Lake City Lahore House Design', 'Lake City Plots for Sale', 'Lake City Sector M-1 Architecture', 'Lake City Sector M-7 Villas',
  'Lake City Golf View Commercial', 'Lake City Sector M-3 5 Marla', 'Lake City Roof Garden Plans', 'Lake City Building Bylaws',
  'Lake City Possession Plots', 'Lake City Transfer Rates', 'Lake City Construction Guidelines', 'Lake City Map HD Download',
  'Lake City Golf Course Plots', 'Lake City Terrace Apartments', 'Lake City Studio Office H&Q', 'Lake City Approved Builders',
  'Lake City Mall Commercial', 'Lake City Broadway Commercial', 'Lake City Fluted Wall Villas', 'Lake City Sector M-4 Plots',
  'Lake City Sector M-5 5 Marla', 'Lake City Sector M-2 10 Marla', 'Lake City Executive Block Plans', 'Lake City Sector M-6 Maps',

  'DHA Lahore Phase 1 House Map', 'DHA Lahore Phase 2 Architecture', 'DHA Phase 3 Commercial Plaza', 'DHA Phase 4 Modern Villas',
  'DHA Phase 5 Luxury Mansions', 'DHA Phase 6 Modern Elevations', 'DHA Phase 7 House Plans', 'DHA Phase 8 Villas & Mansions',
  'DHA Phase 9 Prism Plots & Architecture', 'DHA Phase 9 Town 5 Marla Plans', 'DHA Phase 10 File Rates Lahore', 'DHA Phase 11 Rahbar House Maps',
  'DHA Phase 12 EME Sector Houses', 'DHA Lahore Building Bylaws 2026', 'DHA Lahore Construction Rules', 'DHA Lahore Architect Vetting',
  'DHA Lahore Covered Area Calculation', 'DHA Lahore Basement Rules', 'DHA Lahore Commercial Bylaws', 'DHA Lahore Completion Certificate',
  'DHA Phase 6 CCA 1 Commercial Plaza', 'DHA Phase 6 MB Main Boulevard Plots', 'DHA Phase 7 Sector Z Modern Houses', 'DHA Phase 8 Air Avenue Villas',
  'DHA Phase 8 Park View Sector Houses', 'DHA Phase 8 Broadway Commercial', 'DHA Phase 9 Prism Sector A to R Plans', 'DHA Raya Golf Resort Villas Lahore',

  'Bahria Town Lahore House Design', 'Bahria Town Sector A to F Plans', 'Bahria Town Sector C Commercial', 'Bahria Town Sector E Villas',
  'Bahria Orchard Phase 1 to 4 House Plans', 'Bahria Nasheman Lahore Designs', 'Bahria Town Karachi Luxury Villas', 'Bahria Town Karachi Plots',
  'Bahria Town Islamabad Architecture', 'Bahria Enclave Islamabad House Plans', 'Bahria Town Building Bylaws', 'Bahria Town Map Approval Procedure',
  'Bahria Town Eiffel Tower Commercial', 'Bahria Grand Mosque Sector C Houses', 'Bahria Golf City Luxury Apartments', 'Bahria Town Safari Villas Map',

  'Lake City Lahore Modern Villas', 'Lake City Golf Course Plots', 'Lake City M-1 to M-8 House Plans', 'Gulberg Lahore Office Interior',
  'Gulberg III Commercial Plaza Architecture', 'Gulberg MM Alam Road Real Estate', 'Model Town Lahore Classical Houses', 'Johar Town Lahore Commercial Design',
  'LDA City Lahore Plot Plans', 'LDA City Jinnah Sector Houses', 'Central Park Housing Scheme Lahore', 'Valencia Town House Plans',
  'State Life Housing Society Lahore', 'Wapda Town Lahore Houses', 'New Lahore City Architecture', 'Al Kabir Town 3 Marla Plans',
  'Kings Town Lahore Houses', 'Etihad Town Raiwind Road Plots', 'Soul City Lahore Plots', 'Midland Farmhouses Lahore',
  'Bedian Road Farmhouse Architecture', 'Barki Road Farmhouses Lahore', 'Raiwind Road Residential Plots', 'Ferozepur Road Housing Schemes',
  'Canal Bank Housing Societies Lahore', 'Multan Road New Housing Schemes', 'GT Road Lahore Real Estate', 'Lahore Smart City Plots & Plans',
  'Sui Gas Housing Society Lahore Plans', 'NFC Phase 1 & 2 Lahore Maps', 'PCSIR Phase 1 & 2 House Designs', 'Punjab Govt Employees Society PGECHS',
  'Audit & Accounts Housing Society Lahore', 'Engineers Town Sector A B Lahore', 'Tariq Gardens Lahore Villas', 'Khayaban-e-Amin Lahore Houses',
  'Fazaia Housing Scheme Lahore Phase 1 2', 'Air Force Housing Scheme Lahore', 'Naval Anchorage Lahore Plans', 'Askari 10 & 11 Lahore Luxury Flats',

  'DHA Islamabad Phase 1 to 5 Houses', 'Gulberg Greens Islamabad Farmhouses', 'Eighteen Islamabad Luxury Villas', 'B-17 Multi Gardens Islamabad',
  'Faisal Hills Taxila House Plans', 'Park View City Islamabad Plots', 'Blue World City Islamabad Map', 'Mumtaz City Islamabad Architecture',
  'Top City 1 Islamabad Plots', 'Capital Smart City Islamabad Plans', 'CDA Islamabad Building Bylaws', 'DHA Islamabad Vetting Rules',
  'Bahria Golf City Islamabad', 'Naval Anchorage Islamabad', 'F-6 F-7 F-8 Islamabad Luxury Mansions', 'E-7 & E-11 Islamabad Villas',
  'G-13 G-14 Islamabad House Plans', 'I-8 I-9 Islamabad Commercial Plazas', 'PWD Housing Society Rawalpindi', 'Media Town Rawalpindi House Designs',

  'DHA Karachi Phase 1 to 8 Houses', 'Clifton Karachi Penthouse Interior', 'Bahria Town Karachi Precinct Plans', 'DHA City Karachi Plots',
  'Gulshan-e-Iqbal Karachi Properties', 'North Nazimabad Karachi Architecture', 'SBCA Karachi Building Bylaws', 'Sindh Real Estate Trends',
  'PECHS Karachi Luxury Houses', 'KDA Scheme 1 Karachi Mansions', 'Bath Island Karachi Luxury Apartments', 'Emaar Crescent Bay Karachi Flats',

  'DHA Multan Villas & Plots', 'Royal Orchard Multan House Plans', 'DHA Gujranwala Houses & Plots', 'Citi Housing Gujranwala Designs',
  'Citi Housing Sialkot House Maps', 'Citi Housing Faisalabad Plans', 'FDA City Faisalabad Architecture', 'DHA Peshawar House Maps',
  'Regi Model Town Peshawar Plans', 'DHA Quetta Plots & Guidelines', 'Gwadar Golf City Real Estate', 'Overseas Pakistani Property Investment PK',
  'Citi Housing Jhelum Plots & Houses', 'Citi Housing Kharian House Designs', 'DHA Bahawalpur Plots & Villas', 'Model Town Gujranwala Mansions',
  'Green Valley Sialkot Villas', 'Canal View Gujranwala House Plans', 'Wapda City Faisalabad Houses', 'University Town Islamabad Plans',
  'Silver City Rawalpindi Plots', 'Faisal Town F-18 Islamabad Plans', 'Multi Residencia B-17 Islamabad', 'Fazaia Housing Scheme Gujranwala',
  'DHA City Karachi Sector Plans', 'Gulshan-e-Maymar Karachi Villas', 'Scheme 33 Karachi Plots', 'DHA Valley Islamabad House Maps'
]

const constructionMaterialsAndBylaws = [
  'House Construction Cost in Pakistan 2026', 'Grey Structure Cost per Sq Ft Lahore', 'A+ Premium Finishing Cost Pakistan', 'Turnkey Home Building Rates 2026',
  '5 Marla House Construction Cost 2026', '10 Marla House Construction Cost 2026', '1 Kanal House Construction Cost 2026', '2 Kanal Mansion Construction Cost',
  'Grey Structure vs Turnkey Finishing', 'Cost to Build Double Story House Pakistan', 'Basement Construction Cost per Sq Ft', 'Swimming Pool Construction Cost Pakistan',
  'Cement Rate in Pakistan Today', 'Fauji Cement Price per Bag', 'Maple Leaf Cement Rate Today', 'Bestway Cement Price Lahore',
  'Pioneer Cement Price Today', 'Grade 60 Steel Rate Today in Pakistan', 'Amreli Steel Price per Ton', 'Mughal Steel Rate per Kg',
  'FF Steel Rate Today', 'Model Steel Price Pakistan', 'Red Bricks Rate per Thousand Awwal Quality', 'Sand Rate Chenab and Ravi per Dumper',
  'Crush Stone Margalla & Sargodha Rates', 'Kassu Filling Rate per 1000 Cft', 'Damp Proof Course DPC Membrane Cost', 'Termite Proofing Treatment Cost per Sqft',
  'Roof Heat Proofing & Waterproofing Rates', 'Chemical Waterproofing for Basement Walls', 'Electrical Wiring Cost Pakistan', 'Pakistan Cables Rate List 2026',
  'Fast Cables Copper Wire Rates', 'Schneider Electric Switches Prices', 'Plumbing Pipe Rates Pakistan', 'Popular Pipes PPRC Rate List',
  'Master Pipes PVC Drainage Cost', 'Dura Pipes Fitting Price List', 'Sui Gas Pipeline Fitting Cost', 'Sanitary Fitting Packages Lahore',
  'Master Tile Prices in Lahore', 'Stile Tiles Rates per Sq Meter', 'Imported Spanish Floor Tiles Price', 'Italian Marble Rates per Sq Ft',
  'Badal Marble Price Lahore', 'Ziarat White Marble Rate per Sqft', 'Black Granite Countertop Price', 'Tavera Marble Price Pakistan',
  'Aluminium Window Rates per Sqft', 'Chawla Aluminium 1.6mm Price', 'Prime Aluminium Window Sections', 'Double Glazed Glass Window Rates',
  'Solid Ash Wood Door Price Pakistan', 'Semi Solid Wooden Door Rates', 'Deodar Wood Doors Cost', 'Malaysian Ply Wood Sheet Rates',
  'Laminated Wooden Flooring Price per Sqft', 'False Ceiling Gypsum Board Rate per Sqft', 'Elephant Brand Gypsum Board Cost', 'Paint Cost per Sq Ft in Pakistan',
  'Dulux Paint Price per Gallon', 'Berger Paint Rate List Pakistan', 'Brighto Paints Price List', 'Rockwall Texture Coating Price per Sqft',
  'Solar Panel Installation Rates Pakistan', '5KW Solar System Cost with Net Metering', '10KW Hybrid Solar System Cost Lahore', '15KW Solar System Cost Pakistan',
  '20KW On-Grid Solar System Price', 'Longi Solar Panels Price per Watt', 'Canadian Solar Tier 1 Panels Price', 'Inverex Solar Inverter Price',
  'Growatt Hybrid Inverter Rate', 'Huawei Smart Solar Inverter Price', 'Lithium Battery Storage Price Pakistan', 'Net Metering LESCO Approval Cost',
  'LDA Approval Fee Schedule 2026', 'DHA Lahore Construction Security Deposit', 'DHA Lahore Scrutiny Fee Chart', 'Bahria Town Map Approval Fee',
  'Cantonment Board Map Approval Fee', 'Structural Stability Certificate Cost', 'Soil Testing Geotechnical Report Fee', 'Topographical Land Survey Cost',
  'FAR Floor Area Ratio Guidelines LDA', 'Covered Area Calculation Formula', 'Compulsory Open Space Bylaws DHA', 'Setback Regulations 10 Marla 1 Kanal',
  'Building Height Restrictions Lahore', 'Demolition Cost per Marla Lahore', 'Labor Rate per Square Foot Lahore', 'Civil Contractor Rates in Lahore',
  'HVAC Central Air Conditioning Cost', 'Home Elevator Lift Cost in Pakistan', 'Smart Home Automation Packages', 'Security CCTV Installation Cost Pakistan',
  'Concrete Block Rates Solid vs Hollow', 'AAC Autoclaved Aerated Concrete Blocks', 'Steel Shuttering Rent per Sq Ft Lahore', 'Ready Mix Concrete RMC Rates Lahore',
  'Self Compacting Concrete Price PK', 'Sika Waterproofing Chemical Admixtures', 'Jotun Exterior Weather Barrier Paint', 'Nippon Paint Interior Emulsion Cost',
  'Tempered Glass 12mm Price per Sqft', 'Spider Fitting Glass Curtain Wall Cost', 'Stainless Steel 304 Grade Railing Rate', 'Wrought Iron Luxury Gate Cost per Kg',
  'Brass Main Gate Handle Fixtures', 'Porcelain Vanity Counter Fabrication Rate', 'Kitchen Quartz Counter Cutting & Polishing', 'Wood Polish Deco Finish Rate per Sqft',
  'PU Polyurethane Paint Polish Rates', 'DuPont Corian Sheet Installation Cost', 'Kalzip Metal Roof Sheet Rates', 'Bitumen Membrane Waterproofing Sheet 4mm',
  'Geotextile Membrane for Drainage', 'Submersible Water Pump Cost Lahore', 'Overhead Water Tank Fiber Glass Sizing', 'Pressure Pump for Bathroom Showers',
  'Instant Gas Geyser Price in Pakistan', 'Electric Water Heater Geyser Rates', 'Heat Pump Water Heater Energy Efficient', 'Solar Water Geyser Installation Cost',
  'Distribution Board DB Box Wiring Cost', 'Circuit Breakers Schneider vs ABB Rates', 'Earthing Boring Pit Installation Cost', 'Lightning Arrester Rod Price for Villas',
  'Cat6 Internet Network Cabling Rates', 'HDMI Conduit Wiring for Home Theater', 'Surround Sound Ceiling Speaker Wiring', 'Biometric Fingerprint Door Lock Price',
  'Video Door Phone Intercom System Cost', 'Automatic Sliding Gate Motor Price PK', 'Perimeter Infrared Sensor Security Rate', 'Fire Smoke Detector Installation Cost',
  'Fire Sprinkler System Commercial Plaza', 'Septic Tank Sizing for 1 Kanal House', 'Soakage Well Construction Cost Lahore', 'Rainwater Harvesting Filter Tank Cost',
  'Foundation Excavation Rate per Cft', 'Compaction Roller Machine Rent Lahore', 'Termite Treatment 10 Years Warranty PK', 'Anti Damp DPC Injection Chemical Cost',
  'Marble Polishing & Grinding Rates', 'Diamond Pad Floor Polishing Cost', 'Tile Grout & Epoxy Filling Price', 'Roof Insulation Thermopore Sheet Rates',
  'Rockwool Soundproofing Insulation Cost', 'Glass Wool Thermal Insulation Price', 'Corrugated Galvanized Iron CGI Sheets', 'Waterproofing Acrylic Polymer Rates',
  'Underground Sewerage Pipe Line Cost', 'Overhead Electric Transmission Charges', 'Gas Meter Installation Demand Note Fee', 'Electricity 3-Phase Meter Demand Note',
  'Steel Rebar Binding Wire Rates', 'Fly Ash Concrete Mix Design', 'Water Stopper PVC Construction Joint', 'Retaining Wall Weep Hole Drainage System'
]

const baseCategoriesMeta = [
  {
    category: 'House Sizes & Layout Plans (3 Marla to 4 Kanal)',
    icon: 'fa-solid fa-house-chimney',
    description: 'Floor plans, elevations, blueprints, and architectural layouts categorized by plot dimensions.',
    keywords: houseSizesAndPlans
  },
  {
    category: 'Architectural Styles & 3D Visualizations',
    icon: 'fa-solid fa-cube',
    description: 'Elevation designs, facade styles, photorealistic 3D rendering, and BIM CAD engineering.',
    keywords: architecturalStylesAndVisuals
  },
  {
    category: 'Luxury Interior Design & Bespoke Room Aesthetics',
    icon: 'fa-solid fa-couch',
    description: 'Room-by-room luxury interior design, bespoke joinery, false ceiling decor, and modern aesthetics.',
    keywords: luxuryInteriorAndAesthetics
  },
  {
    category: 'Top Housing Societies & City Real Estate Searches',
    icon: 'fa-solid fa-map-location-dot',
    description: 'Society maps, plot rates, building bylaws, and residential guides across major cities of Pakistan.',
    keywords: housingSocietiesAndCities
  },
  {
    category: '2026 Construction Rates, Material Costs & Bylaws',
    icon: 'fa-solid fa-calculator',
    description: 'Per square foot rates, material price benchmarks, structural calculations, and regulatory approvals.',
    keywords: constructionMaterialsAndBylaws
  }
]

// 10 Structured Keyword Clusters for Interior Design & Architecture in Lahore / Pakistan
export const keywordClusterMap = [
  {
    id: 'interior-design',
    name: 'Interior Design',
    icon: 'fa-solid fa-couch',
    intent: 'Commercial / Transactional',
    targetPage: '/design-services',
    targetPageLabel: 'Interior Design Services',
    description: 'Bespoke residential, luxury, and commercial interior styling across Lahore & Pakistan.',
    keywords: [
      'Interior Design', 'Interior Designer', 'Interior Design Services', 'Interior Designers in Pakistan',
      'Interior Designer in Lahore', 'Interior Design Lahore', 'Interior Design Company Lahore',
      'Best Interior Designer in Lahore', 'Best Interior Design Company in Lahore', 'Professional Interior Designer Lahore',
      'Residential Interior Design', 'Residential Interior Designer', 'Home Interior Design', 'Home Interior Designer',
      'Luxury Interior Design', 'Luxury Interior Designer', 'Modern Interior Design', 'Modern Interior Designer',
      'Contemporary Interior Design', 'Interior Decoration', 'Interior Decoration Services', 'Interior Decorator Lahore',
      'House Interior Design', 'Apartment Interior Design', 'Villa Interior Design', 'Bedroom Interior Design',
      'Living Room Interior Design', 'Kitchen Interior Design', 'Bathroom Interior Design', 'Dining Room Interior Design',
      'Office Interior Design', 'Commercial Interior Design', 'Retail Interior Design', 'Restaurant Interior Design', 'Hotel Interior Design'
    ]
  },
  {
    id: 'architecture',
    name: 'Architecture & Planning',
    icon: 'fa-solid fa-landmark',
    intent: 'Commercial / High Intent',
    targetPage: '/design-services',
    targetPageLabel: 'Architectural Planning',
    description: 'PCATP & PEC compliant architectural blueprints, building bylaws, and structural consultancy.',
    keywords: [
      'Architecture', 'Architectural Design', 'Architecture Services', 'Architectural Design Services',
      'Architect in Lahore', 'Architects in Lahore', 'Architecture Company Lahore', 'Architecture Firm Lahore',
      'Best Architect in Lahore', 'Best Architecture Firm in Lahore', 'Professional Architect Lahore',
      'Residential Architect Lahore', 'House Architect Lahore', 'Home Architect Lahore', 'Villa Architect Lahore',
      'Commercial Architect Lahore', 'Building Architect Lahore', 'House Design Architect', 'Modern House Design',
      'Modern House Architecture', 'Contemporary Architecture', 'Residential Architecture', 'Commercial Architecture',
      'Architectural Planning', 'Architectural Consultancy', 'Architecture Consultant Lahore'
    ]
  },
  {
    id: 'house-home-design',
    name: 'House & Home Design',
    icon: 'fa-solid fa-house-chimney',
    intent: 'Commercial / Informational',
    targetPage: '/design-services-portfolio',
    targetPageLabel: 'Villa Elevations & Plans',
    description: 'Floor plans, elevations, and layout designs tailored for 5 Marla, 10 Marla, and 1 Kanal homes.',
    keywords: [
      'House Design Lahore', 'House Designer Lahore', 'Home Design Lahore', 'Home Designer Lahore',
      'House Plan Lahore', 'House Planning Lahore', 'House Map Design Lahore', 'Home Architecture Lahore',
      'House Architecture Lahore', 'Luxury House Design Lahore', 'Modern House Design Lahore',
      'Contemporary House Design Lahore', 'Villa Design Lahore', 'Luxury Villa Design', 'Villa Architect Lahore',
      '5 Marla House Design', '10 Marla House Design', '1 Kanal House Design', 'Double Story House Design',
      'Single Story House Design', 'Front Elevation Design', 'House Elevation Design', '3D House Design', '3D House Visualization'
    ]
  },
  {
    id: '3d-visualization',
    name: '3D Visualization & VR',
    icon: 'fa-solid fa-cube',
    intent: 'Commercial / Design Intent',
    targetPage: '/design-services-portfolio',
    targetPageLabel: '3D Renderings & Walkthroughs',
    description: '4K photorealistic architectural 3D elevations, interior renderings, and Lumion video walkthroughs.',
    keywords: [
      '3D Architectural Visualization', 'Architectural 3D Visualization', '3D Interior Design',
      '3D Interior Visualization', '3D Rendering Services', 'Architectural Rendering',
      '3D Architectural Rendering', 'Interior Rendering', 'Exterior Rendering', '3D House Rendering',
      '3D Floor Plan', '3D Floor Plan Design', 'Realistic Architectural Rendering', 'Photorealistic Rendering',
      'Architectural Visualization Lahore', '3D Visualization Lahore', '3D Rendering Company Lahore'
    ]
  },
  {
    id: 'commercial',
    name: 'Commercial Architecture & Interiors',
    icon: 'fa-solid fa-building',
    intent: 'B2B / Commercial',
    targetPage: '/design-services',
    targetPageLabel: 'Commercial Fitouts',
    description: 'Corporate office architecture, retail shops, showrooms, cafes, and restaurant spaces.',
    keywords: [
      'Commercial Interior Design Lahore', 'Commercial Interior Designer Lahore', 'Office Interior Design Lahore',
      'Office Interior Designer Lahore', 'Corporate Office Design', 'Office Architecture Lahore',
      'Retail Interior Design Lahore', 'Shop Interior Design Lahore', 'Restaurant Interior Design Lahore',
      'Cafe Interior Design Lahore', 'Hotel Interior Design Lahore', 'Commercial Architecture Lahore',
      'Commercial Architect Lahore', 'Showroom Interior Design Lahore', 'Workspace Interior Design', 'Corporate Interior Design'
    ]
  },
  {
    id: 'renovation',
    name: 'Renovation & Remodeling',
    icon: 'fa-solid fa-hammer',
    intent: 'High Intent / Renovation',
    targetPage: '/design-services',
    targetPageLabel: 'Turnkey Renovation',
    description: 'Complete home remodeling, facade modernization, kitchen and bathroom renovations.',
    keywords: [
      'Home Renovation Lahore', 'House Renovation Lahore', 'Interior Renovation Lahore', 'Renovation Services Lahore',
      'Renovation Company Lahore', 'Home Remodeling Lahore', 'House Remodeling Lahore', 'Interior Remodeling Lahore',
      'Kitchen Renovation Lahore', 'Bathroom Renovation Lahore', 'Office Renovation Lahore', 'Commercial Renovation Lahore',
      'Villa Renovation Lahore', 'Apartment Renovation Lahore', 'Complete Home Renovation Lahore'
    ]
  },
  {
    id: 'lahore-local',
    name: 'Lahore Local SEO (Societies)',
    icon: 'fa-solid fa-location-dot',
    intent: 'Local SEO / High Relevance',
    targetPage: '/area-guides',
    targetPageLabel: 'Society Bylaws & Guides',
    description: 'Hyper-localized architect and interior design services for DHA, Gulberg, Bahria Town, and Model Town.',
    keywords: [
      'Interior Designer DHA Lahore', 'Interior Design DHA Lahore', 'Interior Designer DHA Phase 5',
      'Interior Designer DHA Phase 6', 'Interior Designer DHA Phase 8', 'Interior Designer Gulberg Lahore',
      'Interior Designer Model Town Lahore', 'Interior Designer Bahria Town Lahore', 'Interior Designer Johar Town Lahore',
      'Interior Designer Wapda Town Lahore', 'Interior Designer Cantt Lahore', 'Architect DHA Lahore',
      'Architect Gulberg Lahore', 'Architect Bahria Town Lahore', 'Architect Model Town Lahore',
      'Architect Johar Town Lahore', 'Architecture Firm DHA Lahore'
    ]
  },
  {
    id: 'buyer-intent',
    name: 'Commercial & Buyer-Intent',
    icon: 'fa-solid fa-wallet',
    intent: 'Transactional / Ready to Hire',
    targetPage: '/contact',
    targetPageLabel: 'Consultation & Quotation',
    description: 'High-converting search phrases used by clients searching for prices, packages, and architects near them.',
    keywords: [
      'Interior Designer Near Me', 'Architect Near Me', 'Interior Design Company Near Me', 'Architecture Firm Near Me',
      'Best Interior Designer Near Me', 'Best Architect Near Me', 'Interior Designer Price Lahore',
      'Interior Design Cost Lahore', 'Interior Design Packages Lahore', 'Interior Designer Consultation Lahore',
      'Architect Consultation Lahore', 'Interior Design Quotation Lahore', 'Interior Design Company Price',
      'Home Interior Design Cost Lahore', 'Office Interior Design Cost Lahore', 'House Design Cost Lahore'
    ]
  },
  {
    id: 'pakistan-wide',
    name: 'Pakistan-Wide Authority',
    icon: 'fa-solid fa-globe',
    intent: 'National Brand Authority',
    targetPage: '/about',
    targetPageLabel: 'National Studio Profile',
    description: 'Country-wide search terms establishing H&Q as Pakistan’s leading architectural practice.',
    keywords: [
      'Interior Designer Pakistan', 'Interior Design Company Pakistan', 'Interior Design Services Pakistan',
      'Best Interior Designer Pakistan', 'Architecture Company Pakistan', 'Architecture Firm Pakistan',
      'Architect Pakistan', 'Architectural Design Pakistan', 'Home Design Pakistan', 'House Design Pakistan',
      'Residential Architect Pakistan', 'Commercial Architect Pakistan', '3D Visualization Pakistan',
      '3D Rendering Pakistan', 'Interior Decoration Pakistan', 'Home Renovation Pakistan'
    ]
  },
  {
    id: 'long-tail',
    name: 'High-Conversion Long-Tail',
    icon: 'fa-solid fa-bullseye',
    intent: 'Long-Tail / Specific Search',
    targetPage: '/reviews',
    targetPageLabel: 'Verified Client Results',
    description: 'Detailed search queries reflecting specific customer requirements with very high conversion rates.',
    keywords: [
      'Best Interior Designer for Home in Lahore', 'Affordable Interior Designer in Lahore',
      'Luxury Interior Designer in Lahore', 'Modern Interior Designer in Lahore',
      'Residential Interior Design Company Lahore', 'Professional Home Interior Designer Lahore',
      'Best Architect for House Design Lahore', 'Residential Architecture Firm Lahore',
      'Modern House Architect Lahore', 'Luxury Villa Interior Designer Lahore',
      'Complete Home Interior Design Lahore', 'Complete House Design Services Lahore',
      'Interior and Architecture Design Company Lahore', 'Interior Design and Architectural Services Lahore',
      '3D House Design and Rendering Lahore', 'Home Renovation and Interior Design Lahore',
      'Office Interior Design and Renovation Lahore', 'Commercial Interior Design Company Lahore'
    ]
  }
]

// Function to expand keywords dynamically to at least 3,000 high-quality SEO combinations
const generateExpandedKeywords = (baseKeywords) => {
  const result = [...baseKeywords]
  
  // Explicitly inject all cluster keywords into the master pool
  keywordClusterMap.forEach(cluster => {
    cluster.keywords.forEach(kw => {
      if (!result.includes(kw)) {
        result.push(kw)
      }
    })
  })

  const locations = [
    'DHA Lahore', 'Gulberg Lahore', 'Bahria Town Lahore', 'DHA Islamabad', 
    'Bahria Town Islamabad', 'DHA Karachi', 'Bahria Town Karachi', 
    'Johar Town Lahore', 'Model Town Lahore', 'State Life Lahore', 
    'Valencia Lahore', 'Lake City Lahore', 'Wapda Town Lahore', 
    'Askari Lahore', 'Emaar Karachi', 'Clifton Karachi'
  ]
  const styles = [
    'Modern', 'Spanish', 'Classical', 'Minimalist', 'Contemporary', 
    'Victorian', 'Scandinavian', 'Industrial', 'Rustic'
  ]
  const prefixes = [
    'Best', 'Top', 'Luxury', 'Budget', 'Affordable', 'Custom', 'Professional'
  ]

  // Add the user's specific new keywords from the image!
  const imageKeywords = [
    // Interior Design
    "Interior Designers in Lahore", "Interior Design Services Lahore", "Best Interior Designers in Lahore",
    "Interior Designers in DHA Lahore", "Interior Designers in Gulberg Lahore", "Interior Designers in Bahria Town Lahore",
    "Residential Interior Design", "Modern House Interior Design", "Luxury Home Interior Projects",
    "Living Room & Bedroom Interiors", "Modern Kitchen Interior Design", "Office Interior Design",
    "Corporate Workspace Design", "Restaurant Interior Design", "Cafe & Hospitality Interiors",
    // Architecture
    "Architects in Lahore", "Architectural Design Services", "Best Architectural Firms in Lahore",
    "Architects in DHA Lahore", "Architects in Bahria Town Lahore", "Architects in Gulberg Lahore",
    "Front Elevation Design Lahore", "3D House Elevation Design", "Modern Front Facade Design",
    "Contemporary Elevation Plans", "Residential Architectural Design", "Residential Architecture Projects",
    "Modern House Architectural Plans", "Luxury Villa Design Lahore", "Turnkey House Construction Plans",
    // Furniture
    "Furniture Stores in Lahore", "Furniture Showrooms in DHA Lahore", "Furniture Manufacturers in Lahore",
    "Modern Furniture Design", "Customized Furniture Lahore", "Bespoke Made-to-Order Furniture",
    "Custom Wood Furniture", "Residential Home Furniture", "Luxury Living Room Furniture",
    "Modern Bedroom Furniture", "Commercial Furniture Solutions", "Office & Executive Furniture",
    "Office Desks & Workstations", "Luxury Dining Sets & Sofas", "Home Decor & Furnishings"
  ]

  for (const kw of imageKeywords) {
    if (!result.includes(kw)) {
      result.push(kw)
    }
  }

  let baseIndex = 0
  let locIndex = 0
  let styleIndex = 0
  let prefIndex = 0

  while (result.length < 3100 && baseIndex < baseKeywords.length) {
    const base = baseKeywords[baseIndex]
    const loc = locations[locIndex % locations.length]
    const style = styles[styleIndex % styles.length]
    const pref = prefixes[prefIndex % prefixes.length]

    const var1 = `${pref} ${base}`
    if (!result.includes(var1) && var1.length < 100) result.push(var1)

    const var2 = `${base} in ${loc}`
    if (!result.includes(var2) && var2.length < 100) result.push(var2)

    const var3 = `${style} ${base}`
    if (!result.includes(var3) && var3.length < 100) result.push(var3)

    baseIndex++
    locIndex++
    styleIndex++
    prefIndex++

    if (baseIndex >= baseKeywords.length && result.length < 3100) {
      baseIndex = 0
    }
  }

  return Array.from(new Set(result))
}

export const essentialKeywords = [
  'House Construction Cost in Pakistan',
  'House Construction Cost in Pakistan 2026',
  'Best Architects in Lahore',
  'Interior Designers in Lahore',
  'Architects in DHA Lahore',
  '3D House Elevation Design',
  'Interior Designers in Karachi',
  'Luxury Villas Karachi',
  'Commercial Architects Karachi',
  '3D Elevation Karachi',
  '3 Marla House Design',
  '5 Marla House Design',
  '5 Marla Spanish House Design',
  '7 Marla House Design',
  '10 Marla House Design',
  '10 Marla Spanish Villa',
  '1 Kanal House Plan',
  '1 Kanal Classical House',
  '2 Kanal House Design',
  'Corner Plot House Design',
  'Basement House Design',
  'Modern Front Elevation',
  'Spanish Front Elevation',
  'Commercial Plaza Design',
  'Farmhouse Design Pakistan',
  'Swimming Pool Villa Design',
  'Duplex House Design',
  '4K Photorealistic Renders',
  '3D Front Elevation Lahore',
  '3 Marla House Map Bahria Town',
  '10 Marla 35x70 Spanish Elevation',
  'DHA Lahore Covered Area Calculation',
  'Municipal Submission Drawings',
  'Structural Engineer DHA Lahore',
  'Luxury Bedroom Interior Lahore',
  'Turnkey Construction Contractor'
]

const baseFlatKeywords = baseCategoriesMeta.flatMap(cat => cat.keywords)
export const allFlatKeywords = Array.from(new Set([...essentialKeywords, ...generateExpandedKeywords(baseFlatKeywords)]))

const categorizeKeywords = (flatList) => {
  const catMap = {
    'House Sizes & Layout Plans (3 Marla to 4 Kanal)': [],
    'Architectural Styles & 3D Visualizations': [],
    'Luxury Interior Design & Bespoke Room Aesthetics': [],
    'Top Housing Societies & City Real Estate Searches': [],
    '2026 Construction Rates, Material Costs & Bylaws': []
  }

  for (const kw of flatList) {
    const lower = kw.toLowerCase()
    if (lower.includes('marla') || lower.includes('kanal') || lower.includes('house plan') || lower.includes('floor plan') || lower.includes('bedroom') || lower.includes('story') || lower.includes('villa') || lower.includes('layout') || lower.includes('porch') || lower.includes('duplex') || lower.includes('basement') || lower.includes('farmhouse') || lower.includes('apartment') || lower.includes('plaza') || lower.includes('commercial')) {
      catMap['House Sizes & Layout Plans (3 Marla to 4 Kanal)'].push(kw)
    } else if (lower.includes('elevation') || lower.includes('3d') || lower.includes('facade') || lower.includes('render') || lower.includes('modern') || lower.includes('spanish') || lower.includes('classical') || lower.includes('minimalist') || lower.includes('contemporary') || lower.includes('victorian') || lower.includes('scandinavian') || lower.includes('bim') || lower.includes('cad') || lower.includes('architect') || lower.includes('architectural')) {
      catMap['Architectural Styles & 3D Visualizations'].push(kw)
    } else if (lower.includes('interior') || lower.includes('kitchen') || lower.includes('living') || lower.includes('furniture') || lower.includes('ceiling') || lower.includes('wardrobe') || lower.includes('marble') || lower.includes('decor') || lower.includes('joinery') || lower.includes('sofa') || lower.includes('dining') || lower.includes('lighting') || lower.includes('washroom') || lower.includes('bathroom') || lower.includes('foyer')) {
      catMap['Luxury Interior Design & Bespoke Room Aesthetics'].push(kw)
    } else if (lower.includes('dha') || lower.includes('bahria') || lower.includes('lda') || lower.includes('society') || lower.includes('lahore') || lower.includes('islamabad') || lower.includes('karachi') || lower.includes('gulberg') || lower.includes('city') || lower.includes('model town') || lower.includes('johar') || lower.includes('valencia') || lower.includes('lake city') || lower.includes('wapda')) {
      catMap['Top Housing Societies & City Real Estate Searches'].push(kw)
    } else {
      catMap['2026 Construction Rates, Material Costs & Bylaws'].push(kw)
    }
  }

  return baseCategoriesMeta.map(meta => ({
    ...meta,
    keywords: Array.from(new Set(catMap[meta.category] || []))
  }))
}

export const topKeywordsData = categorizeKeywords(allFlatKeywords)

export const slugifyKeyword = (kw) => {
  if (!kw) return ''
  return String(kw)
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

let slugMapCache = null

export const getKeywordBySlug = (slug) => {
  if (!slug) return null
  const cleanSlug = String(slug).toLowerCase().trim()
  
  if (!slugMapCache) {
    slugMapCache = new Map()
    for (const kw of allFlatKeywords) {
      const s = slugifyKeyword(kw)
      slugMapCache.set(s, kw)
    }
  }

  if (slugMapCache.has(cleanSlug)) {
    return slugMapCache.get(cleanSlug)
  }

  // Fallback: If slug has 'article-123-slug' format
  const articleMatch = cleanSlug.match(/^article-\d+-(.+)$/)
  if (articleMatch && slugMapCache.has(articleMatch[1])) {
    return slugMapCache.get(articleMatch[1])
  }

  // Fallback fuzzy: match case-insensitively with spaces
  const unslugged = cleanSlug.replace(/-/g, ' ')
  const matched = allFlatKeywords.find(k => k.toLowerCase() === unslugged)
  if (matched) return matched

  // Fallback partial match
  const partial = allFlatKeywords.find(k => cleanSlug.includes(slugifyKeyword(k)) || slugifyKeyword(k).includes(cleanSlug))
  if (partial) return partial

  return unslugged.charAt(0).toUpperCase() + unslugged.slice(1)
}

export const getAllKeywordsWithSlugs = () => {
  return allFlatKeywords.map((kw, idx) => ({
    id: idx + 1,
    name: kw,
    slug: slugifyKeyword(kw)
  }))
}

export const getKeywordCluster = (keywordName) => {
  if (!keywordName) return null
  const lower = String(keywordName).toLowerCase().trim()
  for (const cluster of keywordClusterMap) {
    if (cluster.keywords.some(k => k.toLowerCase() === lower)) {
      return cluster
    }
  }
  for (const cluster of keywordClusterMap) {
    if (cluster.keywords.some(k => lower.includes(k.toLowerCase()) || k.toLowerCase().includes(lower))) {
      return cluster
    }
  }
  return null
}
