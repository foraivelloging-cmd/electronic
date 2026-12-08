import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Layers,
  Image as ImageIcon,
} from 'lucide-react';

export interface StationZone {
  id: string;
  label: string;
  shortCode: string;
  category: string;
  capacityMetric: string;
  energySource: string;
  description: string;
  specs: string[];
  targetSection: string;
}

const STATION_ZONES: StationZone[] = [
  {
    id: 'solar-canopy',
    label: 'Rooftop Solar PV Canopy',
    shortCode: 'Zone A · 50% Solar Array',
    category: 'Renewable Generation',
    capacityMetric: '50% Proposed Energy Share',
    energySource: 'Daylight PV Array + MPPT Inverters',
    description:
      'High-efficiency monocrystalline solar panels cover the entire station roof canopy, harvesting daylight solar irradiation to feed the Power Management System and battery charging bays.',
    specs: [
      'Direct DC-coupled feed to stationary buffer storage',
      'Weather-protective shading for charging vehicles below',
      'Real-time solar irradiance & generation telemetry',
    ],
    targetSection: 'energy',
  },
  {
    id: 'car-bike-bays',
    label: 'Car, Bike & Scooter Fast Chargers',
    shortCode: 'Zone B · Multi-EV Charging',
    category: 'Fast Charging Bays',
    capacityMetric: '4 Passenger Car Bays + 6 Two-Wheeler Docks',
    energySource: '50:50 Hybrid Solar-Grid Feed',
    description:
      'Dedicated AC Type 2 and DC CCS2 fast chargers for electric cars alongside specialized low-voltage fast-charging docks for electric bikes and urban scooters.',
    specs: [
      'Automated connector compatibility & ground-fault check',
      'App-reservable bays with live State-of-Charge (SoC) display',
      'Protected by individual RCBO circuit breakers',
    ],
    targetSection: 'products-services',
  },
  {
    id: 'bus-lane',
    label: 'Electric Bus Transit Lane',
    shortCode: 'Zone C · Heavy-Duty EV Bus Bay',
    category: 'Campus & Public Transit',
    capacityMetric: 'Pull-Through High-Output DC Bay',
    energySource: 'Hybrid Grid + Stationary Buffer Boost',
    description:
      'Wide pull-through charging lane engineered specifically for PAF-IAST campus electric shuttles and regional electric buses along Khanpur Road.',
    specs: [
      'High-output DC charging matched to heavy-duty bus batteries',
      'Zero-reversing pull-through geometric layout',
      'Dedicated thermal & BMS supervision during high-current transfer',
    ],
    targetSection: 'products-services',
  },
  {
    id: 'swap-kiosk',
    label: '2-Minute Battery Swapping & Charging Bays',
    shortCode: 'Zone D · Battery Exchange Hub',
    category: 'Zero-Wait Swapping',
    capacityMetric: '2-Minute Pilot Target Exchange',
    energySource: 'Solar-Prioritized Monitored Racks',
    description:
      'Modular battery-swapping units and climate-controlled charging bays where depleted compatible batteries are exchanged for 100% charged packs.',
    specs: [
      '4-Step workflow: Arrive, Check Compatibility, Swap, Recharge',
      'Continuous BMS cell voltage, SoH, and temperature monitoring',
      'Fire-rated ventilated compartments for charging packs',
    ],
    targetSection: 'how-it-works',
  },
  {
    id: 'solar-lounge',
    label: 'Customer Solar Lounge & Café',
    shortCode: 'Zone E · Hospitality & App Hub',
    category: 'Customer Experience',
    capacityMetric: 'Climate-Controlled Waiting Lounge',
    energySource: '100% Daylight Solar Auxiliary Power',
    description:
      'Glass-walled customer lounge and café offering specialty coffee, refreshments, Wi-Fi workstations, and a live departure board showing vehicle charging status.',
    specs: [
      'Comfortable indoor & outdoor seating overlooking the bays',
      'Live telemetry display for charging progress & swap queue',
      'On-site customer support and membership desk',
    ],
    targetSection: 'products-services',
  },
  {
    id: 'sos-dispatch',
    label: 'SOS Mobile Assistance Van Bay',
    shortCode: 'Zone F · Roadside Support Unit',
    category: 'Emergency Dispatch',
    capacityMetric: 'On-Call Mobile Response Van',
    energySource: 'Onboard Portable Pack & Booster',
    description:
      'Dedicated readiness bay for the Electra Exchange SOS Mobile Van, equipped to assist stranded EV drivers with roadside charging or compatible battery delivery.',
    specs: [
      'App-triggered SOS dispatch with GPS coordinates',
      'Carries charged swappable battery packs & mobile EV booster',
      'Covers FITP, PAF-IAST, Mang, and Haripur road network',
    ],
    targetSection: 'safety',
  },
];

const STATION_PHOTOS = [
  {
    id: 'master-emblem',
    label: 'Station Concept & Emblem',
    src: '/assets/aistudio/image_4be500c5.png',
    kicker: 'ELECTRA EXCHANGE — Zero Wait, Infinite Drive.',
    title: 'Solar Canopy, Electric Car, Scooter & EV Bus Master Concept',
    desc: 'Our complete hybrid station concept featuring solar power, fast charging, compatible battery swapping, customer lounge & café, and safe engineering.',
  },
  {
    id: 'six-features',
    label: '6-Service Ecosystem Poster',
    src: '/assets/aistudio/image_1ddce9b8.png',
    kicker: 'Complete Service Suite · FITP Haripur',
    title: 'EV Charging, Battery Swapping, Solar Energy, App Booking, SOS & Café',
    desc: 'All six core services of Electra Exchange designed for convenient, zero-wait electric mobility.',
  },
  {
    id: 'aerial-canopy',
    label: '50% Solar Roof Canopy',
    src: '/assets/aistudio/image_2744fca8.png',
    kicker: '50% Solar Energy + 50% Grid Electricity',
    title: 'High-Density Rooftop Solar PV Array Powering EV Fast-Charging Bays',
    desc: 'Rooftop solar panels generate renewable daylight electricity directly for passenger EV charging bays below.',
  },
  {
    id: 'multimodal-bays',
    label: 'Scooter, Rickshaw & Bus Bays',
    src: '/assets/aistudio/image_c7d2ea42.png',
    kicker: 'Inclusive Multi-Vehicle Charging',
    title: 'Electric Scooters, Three-Wheelers & Electric Buses Under One Canopy',
    desc: 'Dedicated charging facilities tailored to electric bikes, scooters, cars, and public transit electric buses.',
  },
];

interface StationVisualizer3DProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenBooking: () => void;
}

export const StationVisualizer3D: React.FC<StationVisualizer3DProps> = ({
  onNavigateSection,
  onOpenBooking,
}) => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>('solar-canopy');
  const [viewMode, setViewMode] = useState<'station-photos' | '3d-blueprint'>('station-photos');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);

  const activeZone =
    STATION_ZONES.find((z) => z.id === selectedZoneId) || STATION_ZONES[0];
  const activePhoto = STATION_PHOTOS[activePhotoIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="liquid-card rounded-2xl sm:rounded-[32px] overflow-hidden p-4 sm:p-6"
    >
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/80">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#226bff] font-semibold">
            <span>Station Visuals & 3D Architecture</span>
            <span aria-hidden="true">·</span>
            <span>FITP, PAF-IAST Haripur</span>
          </div>
          <h3 className="text-base sm:text-xl font-bold tracking-tight text-[#141d30] mt-0.5">
            ELECTRA EXCHANGE — Station Showcase & Zone Explorer
          </h3>
        </div>

        {/* Mobile-Friendly Segmented Switcher */}
        <div className="glass-pill grid grid-cols-2 sm:flex items-center gap-1 p-1 rounded-full self-start sm:self-auto w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setViewMode('station-photos')}
            className={`flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-full transition-all whitespace-nowrap cursor-pointer ${
              viewMode === 'station-photos'
                ? 'active-tab-pill text-white'
                : 'text-[#526583] hover:text-[#141d30]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 shrink-0" />
            <span>Project Pictures (4)</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('3d-blueprint')}
            className={`flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-full transition-all whitespace-nowrap cursor-pointer ${
              viewMode === '3d-blueprint'
                ? 'active-tab-pill text-white'
                : 'text-[#526583] hover:text-[#141d30]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>Interactive 3D Map</span>
          </button>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5 items-stretch">
        {/* Left 7 Columns: Prominent Project Pictures OR 3D Isometric Interactive Canvas */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {viewMode === 'station-photos' ? (
              <motion.div
                key="photos-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col h-full justify-between space-y-3"
              >
                {/* Main Featured High-Resolution Picture with Smooth Crossfade */}
                <div className="relative rounded-2xl overflow-hidden border-2 border-white shadow-md bg-slate-900">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activePhoto.src}
                      src={activePhoto.src}
                      alt={activePhoto.title}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0.35, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.35, scale: 0.98 }}
                      transition={{ duration: 0.32, ease: 'easeOut' }}
                      className="w-full h-60 sm:h-80 lg:h-[360px] object-cover"
                    />
                  </AnimatePresence>
                  <div className="bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 sm:p-5 text-white">
                    <div className="text-xs text-[#0ee6be] font-semibold">
                      {activePhoto.kicker}
                    </div>
                    <h4 className="text-sm sm:text-base font-bold mt-0.5">
                      {activePhoto.title}
                    </h4>
                    <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                      {activePhoto.desc}
                    </p>
                  </div>
                </div>

                {/* 4 Touch-Friendly Image Thumbnail Switchers (2-Grid on Mobile) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {STATION_PHOTOS.map((photo, index) => {
                    const isActive = index === activePhotoIndex;
                    return (
                      <motion.button
                        key={photo.id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setActivePhotoIndex(index)}
                        className={`group text-left rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          isActive
                            ? 'border-[#226bff] shadow-md bg-white'
                            : 'border-white/90 bg-white/70 opacity-85 hover:opacity-100'
                        }`}
                      >
                        <div className="h-16 sm:h-20 w-full overflow-hidden bg-slate-900">
                          <img
                            src={photo.src}
                            alt={photo.label}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-2">
                          <div
                            className={`text-[11px] font-bold truncate ${
                              isActive ? 'text-[#226bff]' : 'text-[#141d30]'
                            }`}
                          >
                            0{index + 1}. {photo.label}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="3d-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="bg-slate-950 rounded-2xl p-4 sm:p-5 border border-white/70 flex flex-col h-full justify-between"
              >
                <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                  <span>Tap any station zone to inspect specs</span>
                  <span className="font-mono text-[#0ee6be] font-semibold">50% SOLAR : 50% GRID</span>
                </div>

                <div className="relative w-full my-auto py-1">
                  <svg
                    viewBox="0 0 800 500"
                    className="w-full h-auto max-h-[340px] select-none"
                    role="img"
                    aria-label="Interactive 3D view of the Electra Exchange Hybrid EV Charging and Battery Swapping Station"
                  >
                    <defs>
                      <linearGradient id="groundGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="100%" stopColor="#1e293b" />
                      </linearGradient>
                      <linearGradient id="solarPanelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2472ff" />
                        <stop offset="50%" stopColor="#0284c7" />
                        <stop offset="100%" stopColor="#1e3a8a" />
                      </linearGradient>
                      <linearGradient id="activeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0ee6be" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#2472ff" stopOpacity="0.2" />
                      </linearGradient>
                    </defs>

                    <polygon
                      points="400,70 760,245 400,445 40,245"
                      fill="url(#groundGrad)"
                      stroke="#334155"
                      strokeWidth="2"
                    />
                    <polygon
                      points="40,245 400,445 400,462 40,262"
                      fill="#0f172a"
                      stroke="#334155"
                      strokeWidth="1"
                    />
                    <polygon
                      points="760,245 400,445 400,462 760,262"
                      fill="#020617"
                      stroke="#334155"
                      strokeWidth="1"
                    />

                    {/* Animated Live Energy Flow Lines across the Station Deck */}
                    <line
                      x1="130"
                      y1="290"
                      x2="490"
                      y2="115"
                      stroke="#0ee6be"
                      strokeWidth="2"
                      strokeDasharray="8 6"
                      className="energy-flow-line"
                    />
                    <line
                      x1="240"
                      y1="350"
                      x2="600"
                      y2="175"
                      stroke="#38bdf8"
                      strokeWidth="2"
                      strokeDasharray="8 6"
                      className="energy-flow-line"
                    />

                    {/* ZONE C: Electric Bus Transit Lane */}
                    <g onClick={() => setSelectedZoneId('bus-lane')} className="cursor-pointer">
                      <polygon
                        points="460,115 695,230 615,275 380,155"
                        fill={selectedZoneId === 'bus-lane' ? 'url(#activeGlow)' : '#0f172a'}
                        stroke={selectedZoneId === 'bus-lane' ? '#0ee6be' : '#38bdf8'}
                        strokeWidth={selectedZoneId === 'bus-lane' ? '3' : '1.5'}
                      />
                      <polygon points="485,135 645,213 610,235 450,157" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.5" />
                      <polygon points="450,157 610,235 610,258 450,180" fill="#0369a1" stroke="#7dd3fc" strokeWidth="1" />
                      <polygon points="645,213 610,235 610,258 645,236" fill="#075985" stroke="#7dd3fc" strokeWidth="1" />
                      <text x="545" y="192" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
                        EV TRANSIT BUS
                      </text>
                    </g>

                    {/* ZONE D: Battery Swapping & Monitored Charging Bays */}
                    <g onClick={() => setSelectedZoneId('swap-kiosk')} className="cursor-pointer">
                      <polygon
                        points="160,185 330,105 415,150 245,230"
                        fill={selectedZoneId === 'swap-kiosk' ? 'url(#activeGlow)' : '#111827'}
                        stroke={selectedZoneId === 'swap-kiosk' ? '#0ee6be' : '#22c55e'}
                        strokeWidth={selectedZoneId === 'swap-kiosk' ? '3' : '1.5'}
                      />
                      <polygon points="210,165 315,115 315,65 210,115" fill="#064e3b" stroke="#0ee6be" strokeWidth="2" />
                      <rect x="235" y="108" width="14" height="18" rx="2" fill="#0ee6be" />
                      <rect x="255" y="98" width="14" height="18" rx="2" fill="#0ee6be" />
                      <rect x="275" y="88" width="14" height="18" rx="2" fill="#38bdf8" />
                      <text x="265" y="155" fill="#a7f3d0" fontSize="11" fontWeight="700" textAnchor="middle">
                        2-MIN BATTERY SWAP
                      </text>
                    </g>

                    {/* ZONE E: Customer Solar Lounge & Café */}
                    <g onClick={() => setSelectedZoneId('solar-lounge')} className="cursor-pointer">
                      <polygon
                        points="75,240 205,178 275,215 145,278"
                        fill={selectedZoneId === 'solar-lounge' ? 'url(#activeGlow)' : '#1e293b'}
                        stroke={selectedZoneId === 'solar-lounge' ? '#0ee6be' : '#f59e0b'}
                        strokeWidth={selectedZoneId === 'solar-lounge' ? '3' : '1.5'}
                      />
                      <polygon points="95,210 195,162 245,190 145,238" fill="#334155" stroke="#fbbf24" strokeWidth="1.5" />
                      <polygon points="95,210 145,238 145,268 95,240" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
                      <polygon points="245,190 145,238 145,268 245,220" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
                      <text x="170" y="206" fill="#fde68a" fontSize="10.5" fontWeight="700" textAnchor="middle">
                        SOLAR LOUNGE & CAFÉ
                      </text>
                    </g>

                    {/* ZONE B: Car, Bike & Scooter Fast Charging Bays */}
                    <g onClick={() => setSelectedZoneId('car-bike-bays')} className="cursor-pointer">
                      <polygon
                        points="235,285 455,175 565,235 345,345"
                        fill={selectedZoneId === 'car-bike-bays' ? 'url(#activeGlow)' : '#0f172a'}
                        stroke={selectedZoneId === 'car-bike-bays' ? '#0ee6be' : '#38bdf8'}
                        strokeWidth={selectedZoneId === 'car-bike-bays' ? '3' : '1.5'}
                      />
                      <polygon points="285,275 345,245 370,260 310,290" fill="#f8fafc" stroke="#38bdf8" strokeWidth="1.5" />
                      <polygon points="355,310 415,280 440,295 380,325" fill="#e2e8f0" stroke="#0ee6be" strokeWidth="1.5" />
                      <polygon points="435,230 475,210 490,218 450,238" fill="#0ee6be" stroke="#a7f3d0" strokeWidth="1.2" />
                      <polygon points="465,248 505,228 520,236 480,256" fill="#0ee6be" stroke="#a7f3d0" strokeWidth="1.2" />
                      <text x="395" y="265" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
                        CARS · BIKES · SCOOTERS
                      </text>
                    </g>

                    {/* ZONE F: SOS Mobile Assistance Van Bay */}
                    <g onClick={() => setSelectedZoneId('sos-dispatch')} className="cursor-pointer">
                      <polygon
                        points="375,360 555,270 635,312 455,402"
                        fill={selectedZoneId === 'sos-dispatch' ? 'url(#activeGlow)' : '#1e293b'}
                        stroke={selectedZoneId === 'sos-dispatch' ? '#0ee6be' : '#34d399'}
                        strokeWidth={selectedZoneId === 'sos-dispatch' ? '3' : '1.5'}
                      />
                      <polygon points="435,345 525,300 555,316 465,361" fill="#ffffff" stroke="#0ee6be" strokeWidth="1.5" />
                      <polygon points="465,361 555,316 555,336 465,381" fill="#0ee6be" />
                      <text x="495" y="335" fill="#064e3b" fontSize="10.5" fontWeight="700" textAnchor="middle">
                        SOS MOBILE VAN
                      </text>
                    </g>

                    <line x1="270" y1="220" x2="270" y2="120" stroke="#94a3b8" strokeWidth="5" />
                    <line x1="400" y1="285" x2="400" y2="185" stroke="#94a3b8" strokeWidth="5" />
                    <line x1="530" y1="220" x2="530" y2="120" stroke="#94a3b8" strokeWidth="5" />
                    <line x1="400" y1="150" x2="400" y2="60" stroke="#94a3b8" strokeWidth="5" />

                    {/* ZONE A: Elevated Rooftop Solar PV Canopy */}
                    <g onClick={() => setSelectedZoneId('solar-canopy')} className="cursor-pointer">
                      <polygon
                        points="400,25 615,125 400,225 185,125"
                        fill="url(#solarPanelGrad)"
                        stroke={selectedZoneId === 'solar-canopy' ? '#0ee6be' : '#38bdf8'}
                        strokeWidth={selectedZoneId === 'solar-canopy' ? '4' : '2'}
                        fillOpacity="0.92"
                      />
                      <line x1="292" y1="75" x2="507" y2="175" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.6" />
                      <line x1="240" y1="100" x2="455" y2="200" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.6" />
                      <line x1="345" y1="50" x2="560" y2="150" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.6" />
                      <line x1="292" y1="175" x2="507" y2="75" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.6" />
                      <line x1="240" y1="150" x2="455" y2="50" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.6" />
                      <line x1="345" y1="200" x2="560" y2="100" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.6" />

                      <rect x="305" y="106" width="190" height="34" rx="6" fill="#020617" stroke="#0ee6be" strokeWidth="1.5" />
                      <text x="400" y="122" fill="#ffffff" fontSize="11.5" fontWeight="700" textAnchor="middle">
                        ELECTRA EXCHANGE
                      </text>
                      <text x="400" y="135" fill="#0ee6be" fontSize="9" fontWeight="600" textAnchor="middle">
                        50% SOLAR · 50% GRID CANOPY
                      </text>
                    </g>
                  </svg>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right 5 Columns: Selected Zone Frosted Liquid Glass Inspector + 6 Zone Buttons */}
        <div className="lg:col-span-5 glass-subcard rounded-2xl sm:rounded-[28px] p-5 flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-[#141d30] mb-2">
              Tap a Station Zone to Inspect Engineering Specs:
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-1.5 mb-4">
              {STATION_ZONES.map((zone) => {
                const isSelected = zone.id === selectedZoneId;
                return (
                  <motion.button
                    key={zone.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedZoneId(zone.id)}
                    className={`text-left px-2.5 py-2 min-h-[44px] rounded-xl border text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'active-tab-pill text-white border-transparent'
                        : 'glass-pill text-[#141d30] hover:bg-white'
                    }`}
                  >
                    <div
                      className={`font-mono text-[10px] truncate ${
                        isSelected ? 'text-blue-100 font-semibold' : 'text-[#226bff] font-bold'
                      }`}
                    >
                      {zone.shortCode}
                    </div>
                    <div className="font-bold truncate mt-0.5">{zone.label}</div>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeZone.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="pt-3 border-t border-white/80"
              >
                <div className="flex items-center justify-between text-xs text-[#5a6a85]">
                  <span className="font-mono text-[#226bff] font-bold">
                    {activeZone.shortCode}
                  </span>
                  <span>{activeZone.category}</span>
                </div>

                <h4 className="text-lg font-bold text-[#141d30] mt-1">
                  {activeZone.label}
                </h4>

                <p className="text-xs sm:text-sm text-[#526583] leading-relaxed mt-2">
                  {activeZone.description}
                </p>

                <div className="grid grid-cols-2 gap-2.5 mt-4">
                  <div className="glass-pill rounded-xl p-2.5">
                    <div className="text-[11px] font-medium text-[#5a6a85]">
                      Planned Capacity
                    </div>
                    <div className="text-xs font-bold text-[#141d30] mt-0.5 font-mono tabular-nums">
                      {activeZone.capacityMetric}
                    </div>
                  </div>
                  <div className="glass-pill rounded-xl p-2.5">
                    <div className="text-[11px] font-medium text-[#5a6a85]">
                      Power Source
                    </div>
                    <div className="text-xs font-bold text-[#0ec89c] mt-0.5">
                      {activeZone.energySource}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 pt-4 border-t border-white/80 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigateSection(activeZone.targetSection)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#226bff] hover:underline min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Section</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="cta-liquid-btn inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-white rounded-full whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book Station Slot</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
