export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
}

export interface ProductFacility {
  id: string;
  number: string;
  name: string;
  role: string;
  description: string;
  specs: string;
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  vehicleTypes?: string[];
}

export interface ProcessStep {
  stepNumber: string;
  code: string;
  title: string;
  description: string;
  technicalNote: string;
  durationEstimate: string;
}

export interface SafetyFeature {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  protocol: string;
}

export interface TeamMember {
  id: string;
  order: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  focusAreas: string[];
  initials: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Station & Solar' | 'Vehicle Charging' | 'Battery Swapping' | 'Lounge & SOS';
  description: string;
  imageUrl?: string;
  blueprintType?: 'solar' | 'bays' | 'lounge' | 'sos' | 'team' | 'bus';
  locationTag: string;
}

export const PROJECT_INFO = {
  name: 'ELECTRA EXCHANGE',
  tagline: 'ZERO WAIT, INFINITE DRIVE.',
  secondaryTagline: 'Charge. Swap. Go Green.',
  subtitle: 'Hybrid EV Charging & Battery Swapping Station',
  headline: 'Powering the future of electric mobility with 50% solar and 50% grid hybrid energy.',
  intro:
    'Welcome to ELECTRA EXCHANGE, a proposed next-generation electric vehicle charging and battery-swapping project designed to support clean, smart and sustainable transportation. Our aim is to provide convenient EV charging solutions for electric cars, bikes, scooters and buses, alongside compatible battery-swapping services to reduce waiting time.',
  location: {
    facility: 'Fachhochschule Innovation and Technology Park (FITP)',
    institution: 'PAF-IAST (Pak-Austria Fachhochschule: Institute of Applied Sciences and Technology)',
    road: 'Khanpur Road',
    area: 'Mang',
    city: 'Haripur',
    province: 'Khyber Pakhtunkhwa',
    country: 'Pakistan',
    fullAddress:
      'Fachhochschule Innovation and Technology Park (FITP), PAF-IAST, Khanpur Road, Mang, Haripur, Khyber Pakhtunkhwa, Pakistan',
    coordinates: '33.9072° N, 72.9181° E',
  },
  contact: {
    email: 'info.electraexchange@gmail.com',
    phone: '+92 (995) 645-110 (FITP Project Desk)',
    youtubeUrl: 'https://www.youtube.com/@ELECTRA_EXCHANGE',
    youtubeHandle: '@ELECTRA_EXCHANGE',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61597097646466',
    facebookHandle: 'ELECTRA EXCHANGE',
    instagramUrl: 'https://www.instagram.com/electraexchange',
    instagramHandle: '@electraexchange',
  },
  teamMotto: 'Four Members. One Vision. A Greener Future.',
  secondaryMotto: 'Together, We Power the Future!',
};

export const HOME_KEY_FEATURES: FeatureItem[] = [
  {
    id: 'ev-charging',
    number: '01',
    title: 'Fast EV Charging Facilities',
    category: 'Multi-Vehicle Support',
    summary:
      'Dedicated AC and DC fast-charging bays engineered for electric cars, bikes, scooters, and electric buses.',
    details: [
      'Multi-standard connectors matched to vehicle requirements',
      'Dedicated heavy-duty transit bay for electric buses',
      'Rapid two-wheeler charging docks for bikes and scooters',
    ],
  },
  {
    id: 'battery-swapping',
    number: '02',
    title: 'Compatible Battery Swapping',
    category: 'Zero-Wait Exchange',
    summary:
      'Exchange a depleted compatible battery for a fully charged unit in minutes instead of waiting in a charging queue.',
    details: [
      'Two-minute target battery exchange tested during pilot phase',
      'Automated state-of-health (SoH) and model compatibility verification',
      'Climate-monitored charging bays for returned battery packs',
    ],
  },
  {
    id: 'hybrid-energy',
    number: '03',
    title: '50% Solar + 50% Grid Hybrid System',
    category: 'Renewable Architecture',
    summary:
      'Rooftop solar canopy generation combined with utility grid power and intelligent power distribution.',
    details: [
      '50% daytime renewable solar electricity design target',
      '50% grid electricity backup for continuous 24/7 station reliability',
      'Integrated power management and stationary buffer storage',
    ],
  },
  {
    id: 'smart-safety',
    number: '04',
    title: 'Smart Safety & BMS Monitoring',
    category: 'Engineering Protection',
    summary:
      'Continuous thermal, electrical, and Battery Management System (BMS) telemetry across all bays.',
    details: [
      'Real-time temperature monitoring and active bay ventilation',
      'Circuit protection and automated fault isolation',
      'Trained inspection staff and fire-safety equipment protocols',
    ],
  },
  {
    id: 'app-booking',
    number: '05',
    title: 'Mobile App-Based Booking',
    category: 'Digital Convenience',
    summary:
      'Check live charger and battery inventory availability and reserve your slot before arriving at the station.',
    details: [
      'Real-time bay and swapped battery stock visibility',
      'Advance slot reservation to eliminate queuing time',
      'Membership plans, promotional discounts, and loyalty rewards',
    ],
  },
  {
    id: 'lounge-cafe',
    number: '06',
    title: 'Proposed Solar Lounge & Café',
    category: 'Customer Experience',
    summary:
      'A climate-controlled, solar-powered customer lounge where drivers can relax with refreshments while charging.',
    details: [
      'Comfortable seating, refreshments, and specialty coffee',
      'High-speed workspace and live charging progress display',
      'Glass-walled view overlooking the solar charging canopy',
    ],
  },
  {
    id: 'sos-assistance',
    number: '07',
    title: 'Proposed SOS Mobile Assistance',
    category: 'Roadside Support',
    summary:
      'On-call SOS mobile van and app-triggered support for EV drivers experiencing range depletion or roadside issues.',
    details: [
      'App-activated emergency SOS dispatch request',
      'Mobile roadside battery boost and compatible pack delivery',
      'Coverage along Khanpur Road and Haripur corridor',
    ],
  },
];

export const ABOUT_GOALS = [
  {
    number: '01',
    title: 'Promote Electric Vehicle Adoption',
    description:
      'Eliminate range anxiety and long charging delays so commuters, students, and transit operators can confidently transition to EVs.',
  },
  {
    number: '02',
    title: 'Support Sustainable Transportation',
    description:
      'Reduce tailpipe emissions and air pollution across Haripur and Khyber Pakhtunkhwa through clean mobility infrastructure.',
  },
  {
    number: '03',
    title: 'Introduce Smart Charging Solutions',
    description:
      'Combine multi-vehicle fast chargers, automated battery swapping, and digital app booking under one unified roof.',
  },
  {
    number: '04',
    title: 'Increase the Use of Solar Energy',
    description:
      'Harness high-efficiency rooftop solar arrays to target a 50% renewable energy contribution for daily station operations.',
  },
  {
    number: '05',
    title: 'Improve Convenience for EV Users',
    description:
      'Pair rapid energy replenishment with a Solar Lounge & Café and emergency SOS roadside assistance.',
  },
];

export const PRODUCTS_FACILITIES: ProductFacility[] = [
  {
    id: 'solar-panel-system',
    number: '01',
    name: 'Solar Panel System',
    role: 'Renewable Electricity Generation',
    description:
      'High-efficiency photovoltaic array mounted across the station canopy to harvest daylight solar energy directly for charging and battery storage.',
    specs: '50% Proposed Energy Share · Canopy PV Array · MPPT Inverters',
  },
  {
    id: 'ev-fast-chargers',
    number: '02',
    name: 'EV Fast Chargers',
    role: 'Multi-Vehicle Charging Facilities',
    description:
      'Dedicated AC and DC fast charging terminals configured for electric cars, electric bikes, electric scooters, and heavy-duty electric buses.',
    specs: 'CCS2 / Type 2 / Two-Wheeler Docks · Multi-Voltage Output',
  },
  {
    id: 'battery-swapping-units',
    number: '03',
    name: 'Battery Swapping Units',
    role: 'Rapid Battery Exchange Kiosks',
    description:
      'Modular battery exchange stations designed for compatible two-wheelers, three-wheelers, and light EVs to swap depleted batteries in minutes.',
    specs: '2-Min Pilot Target · Smart Lock Slots · Compatibility Verification',
  },
  {
    id: 'battery-charging-bays',
    number: '04',
    name: 'Battery Charging Bays',
    role: 'Monitored Pack Recharging & Storage',
    description:
      'Climate-controlled, fire-rated charging racks where returned depleted batteries are safely recharged and conditioned for the next customer.',
    specs: 'Active Thermal Ventilation · Isolated Rack Compartments',
  },
  {
    id: 'bms',
    number: '05',
    name: 'Battery Management System (BMS)',
    role: 'Battery Monitoring & Protection',
    description:
      'Intelligent diagnostic hardware and software monitoring cell voltage, temperature, charge cycles, and state-of-health during charging and swapping.',
    specs: 'Cell-Level Telemetry · Over-Charge & Thermal Cut-Off',
  },
  {
    id: 'pms',
    number: '06',
    name: 'Power Management System (PMS)',
    role: 'Hybrid Solar & Grid Distribution',
    description:
      'Centralized energy controller balancing 50% solar generation, 50% utility grid power, and stationary battery buffer storage based on station demand.',
    specs: 'Dynamic Load Balancing · Peak Shaving · Grid Synchronization',
  },
];

export const SERVICES_LIST: ServiceOffering[] = [
  {
    id: 'service-charging',
    number: '01',
    title: 'Fast EV Charging',
    subtitle: 'Cars · Bikes · Scooters · Buses',
    description:
      'Convenient charging facilities tailored to vehicle requirements and connector compatibility across four distinct electric vehicle classes.',
    highlights: [
      'Passenger Electric Cars (DC Fast & AC Type 2)',
      'Electric Bikes & Commuter Motorcycles',
      'Urban Electric Scooters & Light Mobility',
      'High-Capacity Electric Transit & Campus Buses',
    ],
    vehicleTypes: ['Electric Cars', 'Electric Bikes', 'Electric Scooters', 'Electric Buses'],
  },
  {
    id: 'service-swapping',
    number: '02',
    title: 'Compatible Battery Swapping',
    subtitle: '2-Minute Pilot Target Exchange',
    description:
      'An instant alternative to conventional plug-in charging for compatible electric vehicles—exchange a depleted battery for a fully charged pack.',
    highlights: [
      'Staff & BMS verification of battery model compatibility',
      'Two-minute target swap time during pilot testing phase',
      'Returned battery placed immediately in monitored charging bay',
    ],
    vehicleTypes: ['Compatible Electric Bikes', 'Compatible Electric Scooters', 'Swappable Light EVs'],
  },
  {
    id: 'service-app',
    number: '03',
    title: 'Mobile App-Based Booking',
    subtitle: 'Explore · Check Availability · Reserve',
    description:
      'Our proposed mobile application empowers drivers to inspect real-time station status, verify charged battery inventory, and book time slots.',
    highlights: [
      'Live bay occupancy and charged battery pack counter',
      'One-tap slot booking for charging or swapping',
      'Digital service history and estimated wait time alerts',
    ],
  },
  {
    id: 'service-lounge',
    number: '04',
    title: 'Customer Solar Lounge & Café',
    subtitle: 'Relax · Refresh · Recharge',
    description:
      'A comfortable, modern waiting space where visitors can enjoy coffee, refreshments, and workspace amenities while their vehicles charge.',
    highlights: [
      'Air-conditioned lounge powered by rooftop solar canopy',
      'Fresh coffee, snacks, and ergonomic work tables',
      'Live bay status screen showing vehicle state-of-charge',
    ],
  },
  {
    id: 'service-sos',
    number: '05',
    title: 'SOS Mobile Assistance Van',
    subtitle: 'Roadside Support When Required',
    description:
      'Proposed emergency roadside assistance feature allowing stranded EV drivers to request on-site mobile support or emergency battery delivery.',
    highlights: [
      'Dedicated Electra Exchange SOS Mobile Van unit',
      'Emergency portable charger and compatible replacement packs',
      'Direct dispatch integration inside the mobile app',
    ],
  },
  {
    id: 'service-membership',
    number: '06',
    title: 'Membership, Rewards & EV Accessories',
    subtitle: 'Plans · Loyalty Rewards · Hardware',
    description:
      'Proposed subscription tiers for daily commuters and fleet operators alongside essential EV charging cables, adapters, and safety accessories.',
    highlights: [
      'Monthly battery-swap & fast-charge membership packages',
      'Promotional discounts and green mileage loyalty rewards',
      'Certified EV adapters, portable cables, and vehicle accessories',
    ],
  },
];

export const SWAP_PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    code: 'STEP 01 – ARRIVE',
    title: 'Arrive at the Station',
    description:
      'The customer arrives at the Electra Exchange station (or checks in with an app reservation) and selects the required charging or swapping lane.',
    technicalNote: 'Dedicated drive-through lanes separate heavy buses, passenger cars, and two-wheeler swap bays.',
    durationEstimate: '0:00 – 0:30 min',
  },
  {
    stepNumber: '02',
    code: 'STEP 02 – CHECK',
    title: 'Verify Compatibility & Safety',
    description:
      'Trained station staff and automated diagnostics verify the vehicle type, connector standard, battery model, and safety parameters.',
    technicalNote: 'BMS handshake checks pack serial ID, voltage class (48V/60V/72V), and thermal integrity.',
    durationEstimate: '0:30 – 1:00 min',
  },
  {
    stepNumber: '03',
    code: 'STEP 03 – SWAP',
    title: 'Exchange Depleted Battery',
    description:
      'The depleted compatible battery is safely unlocked and exchanged for a 100% charged, thermally conditioned battery from the swapping unit.',
    technicalNote: 'Secure latch check and instant power continuity verification before vehicle departure.',
    durationEstimate: '1:00 – 1:45 min',
  },
  {
    stepNumber: '04',
    code: 'STEP 04 – RECHARGE',
    title: 'Monitored Bay Recharging & App Sync',
    description:
      'The returned battery is placed in a monitored charging bay powered by our 50:50 solar-grid system while the customer continues their journey.',
    technicalNote: 'Smart BMS profiles recharge the pack at optimal C-rate to maximize battery lifespan.',
    durationEstimate: '1:45 – 2:00 min (Customer departs)',
  },
];

export const GENERAL_STATION_STEPS = [
  {
    step: 'Step 1',
    title: 'Visit the Station',
    description: 'Customers arrive at the proposed charging station at FITP, Haripur with their electric vehicles.',
  },
  {
    step: 'Step 2',
    title: 'Select a Service',
    description: 'Customers choose between EV fast charging and battery swapping, depending on vehicle compatibility.',
  },
  {
    step: 'Step 3',
    title: 'Start Charging or Swapping',
    description: 'The selected service is provided according to the vehicle requirements and strict safety guidelines.',
  },
  {
    step: 'Step 4',
    title: 'Complete the Process',
    description: 'After charging or the target 2-minute battery swap is completed, customers continue their journey.',
  },
  {
    step: 'Step 5',
    title: 'Use the Mobile Application',
    description: 'The proposed mobile application supports advance service booking, slot checking, and SOS assistance.',
  },
];

export const SAFETY_FEATURES: SafetyFeature[] = [
  {
    id: 'electrical-protection',
    number: '01',
    title: 'Electrical Protection & Circuit Breakers',
    category: 'Fault Prevention',
    description:
      'Industrial electrical protection systems planned to prevent over-current, short circuits, ground faults, and unsafe charging conditions.',
    protocol: 'RCBO / Surge Arresters · Automated Ground Fault Isolation',
  },
  {
    id: 'bms-monitoring',
    number: '02',
    title: 'Battery Management System (BMS)',
    category: 'Cell-Level Diagnostics',
    description:
      'Advanced BMS technology monitors battery voltage, current, state-of-charge (SoC), and state-of-health (SoH) during charging and swapping.',
    protocol: 'Real-Time Pack Telemetry · Over-Voltage Prevention',
  },
  {
    id: 'temperature-monitoring',
    number: '03',
    title: 'Temperature Monitoring & Ventilation',
    category: 'Thermal Safety',
    description:
      'Multi-point thermal sensors and active ventilation identify unusual temperature conditions early and automatically throttle or isolate bays.',
    protocol: 'Infrared & NTC Thermal Sensors · Forced Air Cooling',
  },
  {
    id: 'charging-compatibility',
    number: '04',
    title: 'Charging & Battery Compatibility Verification',
    category: 'Hardware Verification',
    description:
      'Charging equipment and battery-swapping services are strictly matched to verified vehicle models, connector pins, and voltage ratings.',
    protocol: 'Pre-Service Staff Check · Electronic Handshake Lock',
  },
  {
    id: 'smart-monitoring',
    number: '05',
    title: 'Smart Station Monitoring Technology',
    category: 'Operational Supervision',
    description:
      'Centralized smart monitoring supervises all charging terminals, solar inverters, grid load balances, and secure battery storage racks.',
    protocol: '24/7 Supervisory Dashboard · Automated Anomaly Alerts',
  },
  {
    id: 'fire-safety',
    number: '06',
    title: 'Fire Safety & Trained Staff Procedures',
    category: 'Emergency Preparedness',
    description:
      'Fire detection systems, specialized Class-D/EV fire suppression equipment, ventilated storage, and trained staff inspection protocols.',
    protocol: 'Smoke & Thermal Alarms · Emergency Shut-Off · Trained Personnel',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'qamar-niaz',
    order: '01',
    name: 'Qamar Niaz',
    role: 'Founder & Project Lead',
    department: 'Strategy, Architecture & Hybrid Energy Vision',
    bio: 'Leads the overall concept, strategic roadmap, and hybrid solar-grid station architecture for Electra Exchange at FITP, PAF-IAST.',
    focusAreas: ['Project Leadership', 'Hybrid 50:50 Energy Model', 'Stakeholder & Academic Integration'],
    initials: 'QN',
  },
  {
    id: 'azmat-ali-khan',
    order: '02',
    name: 'Azmat Ali Khan',
    role: 'Team Member',
    department: 'EV Infrastructure & Power Systems',
    bio: 'Focuses on multi-vehicle charging hardware, solar PV integration, and electrical protection standards across car, bike, and bus bays.',
    focusAreas: ['Solar PV & Grid Integration', 'EV Fast Charging Systems', 'Electrical Safety Planning'],
    initials: 'AA',
  },
  {
    id: 'hamza-pervaiz',
    order: '03',
    name: 'Hamza Pervaiz',
    role: 'Team Member',
    department: 'Battery Swapping & Operations',
    bio: 'Develops the two-minute pilot battery-swapping workflow, battery charging bay layout, and compatibility verification protocols.',
    focusAreas: ['Battery Swapping Operations', 'BMS & Storage Racks', '2-Minute Swap Workflow'],
    initials: 'HP',
  },
  {
    id: 'moheed-khan',
    order: '04',
    name: 'Moheed Khan',
    role: 'Team Member',
    department: 'Digital App, Customer Experience & SOS Services',
    bio: 'Architects the proposed mobile booking experience, Solar Lounge & Café concept, membership rewards, and SOS Mobile Assistance van workflow.',
    focusAreas: ['Mobile App Booking Concept', 'Solar Lounge & Café', 'SOS Roadside Assistance'],
    initials: 'MK',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Electra Exchange Master Concept Emblem & Multi-Vehicle Hub',
    category: 'Station & Solar',
    description:
      'Official Electra Exchange station concept highlighting the solar canopy roof, electric car, electric scooter, and electric bus bays alongside our five core pillars.',
    imageUrl: '/assets/aistudio/image_4be500c5.png',
    locationTag: 'Concept Masterplan · FITP Haripur',
  },
  {
    id: 'gal-2',
    title: 'Six-Service Ecosystem Overview Poster',
    category: 'Battery Swapping',
    description:
      'Visual showcase of EV Charging, Battery Swapping kiosks, Solar Energy array, Mobile App Booking, SOS Mobile Van, and the Solar Lounge & Café.',
    imageUrl: '/assets/aistudio/image_1ddce9b8.png',
    locationTag: 'Full Service Suite · Zero Wait, Infinite Drive',
  },
  {
    id: 'gal-3',
    title: 'Rooftop Solar Panel Canopy & Passenger Car Fast-Charging Hub',
    category: 'Station & Solar',
    description:
      'Aerial view of the high-density solar photovoltaic roof canopy directly powering multiple passenger EV fast-charging bays below.',
    imageUrl: '/assets/aistudio/image_2744fca8.png',
    locationTag: '50% Solar Generation Canopy',
  },
  {
    id: 'gal-4',
    title: 'Multi-Modal EV Charging: Scooters, Three-Wheelers & Electric Bus',
    category: 'Vehicle Charging',
    description:
      'Inclusive charging infrastructure designed for two-wheelers, three-wheelers, and high-capacity public transit electric buses under solar canopies.',
    imageUrl: '/assets/aistudio/image_c7d2ea42.png',
    locationTag: 'Multi-Vehicle Bay Architecture',
  },
  {
    id: 'gal-5',
    title: 'Monitored Battery Charging Bays & BMS Diagnostic Racks',
    category: 'Battery Swapping',
    description:
      'Climate-controlled modular battery charging bays with active thermal monitoring, fire suppression, and automated state-of-health diagnostics.',
    blueprintType: 'bays',
    locationTag: 'Indoor Battery Conditioning Room',
  },
  {
    id: 'gal-6',
    title: 'Customer Solar Lounge & Café Architectural Layout',
    category: 'Lounge & SOS',
    description:
      'Glass-fronted customer lounge offering specialty coffee, Wi-Fi workstations, and live charging telemetry displays while vehicles replenish.',
    blueprintType: 'lounge',
    locationTag: 'Customer Hospitality Zone',
  },
  {
    id: 'gal-7',
    title: 'SOS Mobile Assistance Van & Roadside Dispatch Unit',
    category: 'Lounge & SOS',
    description:
      'Dedicated service vehicle equipped with mobile charging boosters, replacement swappable batteries, and roadside diagnostic tools.',
    blueprintType: 'sos',
    locationTag: 'Haripur & Khanpur Road Corridor',
  },
  {
    id: 'gal-8',
    title: 'High-Power Electric Bus Transit Charging Lane',
    category: 'Vehicle Charging',
    description:
      'Dedicated pull-through heavy-duty DC charging lane engineered for campus shuttles and intercity electric buses at PAF-IAST.',
    blueprintType: 'bus',
    locationTag: 'Transit Fleet Bay · FITP Campus',
  },
];
