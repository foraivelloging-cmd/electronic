/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  MapPin,
  Mail,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
  Send,
  Layers,
  Play,
  Pause,
} from 'lucide-react';
import {
  PROJECT_INFO,
  HOME_KEY_FEATURES,
  ABOUT_GOALS,
  PRODUCTS_FACILITIES,
  SERVICES_LIST,
  GENERAL_STATION_STEPS,
  SAFETY_FEATURES,
  TEAM_MEMBERS,
  GALLERY_ITEMS,
  GalleryItem,
} from './data/projectData';
import { StationVisualizer3D } from './components/StationVisualizer3D';
import {
  HybridEnergySimulator,
  SwapProcessSimulator,
  AppBookingAndSosSimulator,
} from './components/InteractiveSimulators';
import { LiquidGlassAnalyticsCard } from './components/LiquidGlassAnalyticsCard';

type PageFilter =
  | 'all'
  | 'home'
  | 'about'
  | 'products-services'
  | 'how-it-works'
  | 'energy'
  | 'safety'
  | 'team'
  | 'location-gallery'
  | 'contact';

const PAGE_TABS: { id: PageFilter; label: string }[] = [
  { id: 'all', label: 'All 9 Pages' },
  { id: 'home', label: '01. Home' },
  { id: 'about', label: '02. About Us' },
  { id: 'products-services', label: '03. Products & Services' },
  { id: 'how-it-works', label: '04. How It Works' },
  { id: 'energy', label: '05. Energy System' },
  { id: 'safety', label: '06. Safety & Tech' },
  { id: 'team', label: '07. Our Team' },
  { id: 'location-gallery', label: '08. Location & Gallery' },
  { id: 'contact', label: '09. Contact Us' },
];

const HERO_PROJECT_PICTURES = [
  {
    src: '/assets/aistudio/image_4be500c5.png',
    title: 'Electra Exchange Emblem & Station',
    caption: 'Solar Roof · Car · Scooter · EV Bus',
  },
  {
    src: '/assets/aistudio/image_1ddce9b8.png',
    title: '6 Core Services Overview',
    caption: 'Charging · Swapping · Solar · App · SOS · Café',
  },
  {
    src: '/assets/aistudio/image_2744fca8.png',
    title: '50% Solar Canopy Aerial View',
    caption: 'Rooftop PV Array & Fast Chargers',
  },
  {
    src: '/assets/aistudio/image_c7d2ea42.png',
    title: 'Multi-Vehicle Charging Bays',
    caption: 'Electric Scooter · Rickshaw · EV Bus',
  },
];

const GalleryBlueprintVisual: React.FC<{ item: GalleryItem }> = ({ item }) => {
  if (item.imageUrl) {
    return (
      <div className="relative w-full h-32 sm:h-52 bg-slate-900 overflow-hidden rounded-t-xl sm:rounded-t-2xl">
        <img
          src={item.imageUrl}
          alt={item.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-[10px] sm:text-xs text-[#0ee6be] font-semibold truncate">
          {item.locationTag}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-32 sm:h-52 bg-slate-900 overflow-hidden rounded-t-xl sm:rounded-t-2xl flex flex-col justify-between p-2.5 sm:p-4 text-white border-b border-slate-800">
      <div className="flex items-center justify-between text-[9px] sm:text-xs text-slate-400">
        <span className="font-mono text-[#0ee6be] truncate">STATION SCHEMATIC</span>
      </div>

      <div className="my-auto py-1">
        {item.blueprintType === 'bays' && (
          <svg viewBox="0 0 320 100" className="w-full h-14 sm:h-24">
            <rect x="10" y="10" width="300" height="80" rx="6" fill="#0f172a" stroke="#0ee6be" strokeWidth="1.5" />
            {[0, 1, 2, 3, 4, 5].map((col) => (
              <g key={col} transform={`translate(${24 + col * 46}, 20)`}>
                <rect x="0" y="0" width="36" height="26" rx="3" fill="#064e3b" stroke="#0ee6be" strokeWidth="1.2" />
                <text x="18" y="16" fill="#a7f3d0" fontSize="9" fontWeight="700" textAnchor="middle">
                  100%
                </text>
                <rect x="0" y="34" width="36" height="26" rx="3" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
                <text x="18" y="50" fill="#7dd3fc" fontSize="8.5" fontWeight="600" textAnchor="middle">
                  BMS OK
                </text>
              </g>
            ))}
          </svg>
        )}
        {item.blueprintType === 'lounge' && (
          <svg viewBox="0 0 320 100" className="w-full h-14 sm:h-24">
            <rect x="15" y="15" width="290" height="70" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
            <line
              x1="15"
              y1="35"
              x2="305"
              y2="35"
              stroke="#fbbf24"
              strokeWidth="1"
              strokeDasharray="4 4"
              className="energy-flow-line"
            />
            <rect x="35" y="45" width="75" height="28" rx="4" fill="#0f172a" stroke="#fbbf24" strokeWidth="1" />
            <text x="72" y="63" fill="#fde68a" fontSize="9" fontWeight="700" textAnchor="middle">
              CAFÉ BAR
            </text>
            <rect x="125" y="45" width="80" height="28" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
            <text x="165" y="63" fill="#bae6fd" fontSize="9" fontWeight="700" textAnchor="middle">
              SOLAR LOUNGE
            </text>
            <rect x="220" y="45" width="65" height="28" rx="4" fill="#064e3b" stroke="#0ee6be" strokeWidth="1" />
            <text x="252" y="63" fill="#a7f3d0" fontSize="8.5" fontWeight="700" textAnchor="middle">
              BAY DISPLAY
            </text>
          </svg>
        )}
        {item.blueprintType === 'sos' && (
          <svg viewBox="0 0 320 100" className="w-full h-14 sm:h-24">
            <rect x="45" y="22" width="175" height="52" rx="6" fill="#f8fafc" stroke="#0ee6be" strokeWidth="2" />
            <polygon points="220,34 265,48 265,74 220,74" fill="#e2e8f0" stroke="#0ee6be" strokeWidth="2" />
            <circle cx="85" cy="76" r="12" fill="#0f172a" stroke="#94a3b8" strokeWidth="3" />
            <circle cx="235" cy="76" r="12" fill="#0f172a" stroke="#94a3b8" strokeWidth="3" />
            <text x="132" y="46" fill="#064e3b" fontSize="11" fontWeight="700" textAnchor="middle">
              ELECTRA EXCHANGE
            </text>
            <text x="132" y="61" fill="#059669" fontSize="9.5" fontWeight="700" textAnchor="middle">
              SOS ROADSIDE MOBILE VAN
            </text>
          </svg>
        )}
        {item.blueprintType === 'bus' && (
          <svg viewBox="0 0 320 100" className="w-full h-14 sm:h-24">
            <rect x="25" y="20" width="220" height="54" rx="8" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.5" />
            <rect x="260" y="14" width="36" height="62" rx="4" fill="#064e3b" stroke="#0ee6be" strokeWidth="1.5" />
            <path d="M 245 48 L 260 48" stroke="#0ee6be" strokeWidth="3" />
            <circle cx="70" cy="76" r="11" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.5" />
            <circle cx="195" cy="76" r="11" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.5" />
            <text x="135" y="50" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
              ELECTRIC TRANSIT BUS BAY
            </text>
          </svg>
        )}
      </div>

      <div className="text-[10px] sm:text-xs text-[#0ee6be] font-semibold truncate">
        {item.locationTag}
      </div>
    </div>
  );
};

export default function App() {
  const [pageFilter, setPageFilter] = useState<PageFilter>('all');
  const [heroImageIdx, setHeroImageIdx] = useState<number>(0);
  const [autoPlayHero, setAutoPlayHero] = useState<boolean>(true);
  const [galleryCategory, setGalleryCategory] = useState<
    'All' | 'Station & Solar' | 'Vehicle Charging' | 'Battery Swapping' | 'Lounge & SOS'
  >('All');

  // Contact Us Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('EV Charging & Battery Swapping Inquiry');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState<
    { name: string; email: string; topic: string; message: string; time: string }[]
  >([]);

  // Smooth auto-play rotation for the 4 Hero project pictures
  useEffect(() => {
    if (!autoPlayHero) return;
    const timer = setInterval(() => {
      setHeroImageIdx((prev) => (prev + 1) % HERO_PROJECT_PICTURES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [autoPlayHero]);

  const handleNavigateSection = (sectionId: string) => {
    if (pageFilter !== 'all') {
      setPageFilter('all');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim()) {
      setContactError('Please enter your full name.');
      return;
    }
    if (!contactEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (!contactMessage.trim()) {
      setContactError('Please enter your question or suggestion.');
      return;
    }

    setContactError(null);
    setContactSubmitted((prev) => [
      {
        name: contactName.trim(),
        email: contactEmail.trim(),
        topic: contactTopic,
        message: contactMessage.trim(),
        time: 'Recorded for Electra Exchange Team',
      },
      ...prev,
    ]);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  const showSection = (key: PageFilter) => pageFilter === 'all' || pageFilter === key;

  const filteredGallery =
    galleryCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryCategory);

  const currentHeroPic = HERO_PROJECT_PICTURES[heroImageIdx];

  return (
    <div className="min-h-screen flex flex-col relative text-[#141d30]">
      {/* HARDWARE-ACCELERATED 60FPS FLOATING LIQUID GLASS ORBS */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        <div className="glass-orb-tl absolute -top-24 -left-24 w-64 h-64 sm:w-80 sm:h-80 rounded-full opacity-75" />
        <div className="glass-orb-br-lg absolute -bottom-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full opacity-75" />
      </div>

      {/* STRICT 3-ZONE TOP BAR CONTRACT */}
      <header className="sticky top-0 z-40 glass-pill border-b border-white/90">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 sm:gap-8 px-3.5 sm:px-6 py-2.5 sm:py-3">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavigateSection('home');
            }}
            className="text-sm sm:text-lg font-extrabold tracking-tight text-[#141d30] whitespace-nowrap shrink-0"
          >
            ELECTRA EXCHANGE
          </a>

          {/* Zone 2: 5 clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#526583]">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSection('about');
              }}
              className="hover:text-[#226bff] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About Us
            </a>
            <a
              href="#products-services"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSection('products-services');
              }}
              className="hover:text-[#226bff] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Products & Services
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSection('how-it-works');
              }}
              className="hover:text-[#226bff] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#energy"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSection('energy');
              }}
              className="hover:text-[#226bff] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Energy & Safety
            </a>
            <a
              href="#team"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSection('team');
              }}
              className="hover:text-[#226bff] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Team & Location
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigateSection('app-simulator')}
              className="cta-liquid-btn px-3.5 sm:px-5 py-2 min-h-[38px] sm:min-h-[40px] text-xs font-semibold text-white rounded-full whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Station Slot
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        {/* MOBILE-FRIENDLY TOUCH-SCROLLABLE PAGE NAVIGATOR */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-3">
          <div className="glass-pill rounded-2xl sm:rounded-full px-2.5 py-1.5 flex items-center gap-1.5 overflow-x-auto glass-scroll">
            <div className="flex items-center gap-1 text-xs font-bold text-[#141d30] shrink-0 pl-1">
              <Layers className="w-3.5 h-3.5 text-[#226bff]" />
              <span className="hidden sm:inline">Pages:</span>
            </div>
            <div className="flex items-center gap-1">
              {PAGE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPageFilter(tab.id)}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    pageFilter === tab.id
                      ? 'active-tab-pill text-white'
                      : 'text-[#526583] hover:text-[#141d30] hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* PAGE 1: HOME PAGE & LIQUID GLASS HERO SHOWCASE */}
        {showSection('home') && (
          <section id="home" className="max-w-7xl mx-auto px-3 sm:px-6 pt-4 pb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left 7 Columns: Main Hero Liquid Glass Card with Animated 2x2 Mobile Picture Grid */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 liquid-card rounded-2xl sm:rounded-[36px] p-4 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] sm:text-xs text-[#226bff] font-bold">
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0ec89c] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0ec89c]" />
                      </span>
                      <span>Hybrid EV Charging & Battery-Swapping</span>
                      <span aria-hidden="true">·</span>
                      <span>FITP, PAF-IAST</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setAutoPlayHero((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-[#526583] hover:text-[#226bff] cursor-pointer"
                    >
                      {autoPlayHero ? (
                        <>
                          <Pause className="w-3 h-3 text-[#0ec89c]" />
                          <span>Auto-Play On</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 text-[#226bff]" />
                          <span>Paused</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h1
                    className="font-extrabold tracking-tight animated-gradient-text mt-1.5"
                    style={{
                      fontSize: 'clamp(1.65rem, 4vw, 3.15rem)',
                      lineHeight: 1.1,
                      textWrap: 'balance',
                    }}
                  >
                    ZERO WAIT, INFINITE DRIVE.
                  </h1>

                  <p className="text-xs sm:text-base font-bold text-[#0ec89c] mt-1.5">
                    {PROJECT_INFO.headline}
                  </p>

                  <p className="text-xs sm:text-sm text-[#526583] leading-relaxed mt-1.5">
                    {PROJECT_INFO.intro}
                  </p>

                  {/* PROMINENT ANIMATED FEATURED PICTURE + 2-GRID MOBILE PICTURE CARDS */}
                  <div className="mt-3.5">
                    <div className="rounded-xl sm:rounded-2xl overflow-hidden border-2 border-white shadow-md relative bg-slate-900">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentHeroPic.src}
                          src={currentHeroPic.src}
                          alt={currentHeroPic.title}
                          referrerPolicy="no-referrer"
                          initial={{ opacity: 0.35, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.35, scale: 0.98 }}
                          transition={{ duration: 0.38, ease: 'easeOut' }}
                          className="w-full h-48 sm:h-68 object-cover"
                        />
                      </AnimatePresence>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 py-2.5 flex items-end justify-between gap-2">
                        <div>
                          <div className="text-[10px] sm:text-[11px] text-[#0ee6be] font-semibold">
                            {currentHeroPic.caption}
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-white">
                            {currentHeroPic.title}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 pb-0.5">
                          {HERO_PROJECT_PICTURES.map((_, idx) => (
                            <span
                              key={idx}
                              className={`h-1.5 rounded-full transition-all duration-300 ${
                                heroImageIdx === idx
                                  ? 'w-5 bg-[#0ee6be]'
                                  : 'w-1.5 bg-white/50'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* 2-Column Grid on Mobile (4 on Desktop) for All 4 Pictures */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2.5">
                      {HERO_PROJECT_PICTURES.map((pic, idx) => (
                        <motion.button
                          key={pic.src}
                          type="button"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => {
                            setHeroImageIdx(idx);
                            setAutoPlayHero(false);
                          }}
                          className={`group text-left rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-white/85 ${
                            heroImageIdx === idx
                              ? 'border-[#226bff] shadow-sm'
                              : 'border-white opacity-85 hover:opacity-100'
                          }`}
                        >
                          <div className="h-20 sm:h-16 w-full overflow-hidden bg-slate-900">
                            <img
                              src={pic.src}
                              alt={pic.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="px-2 py-1">
                            <div className="text-[10px] font-bold text-[#141d30] truncate">
                              0{idx + 1}. {pic.title}
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-white/80 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('products-services')}
                    className="cta-liquid-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] w-full sm:w-auto text-xs sm:text-sm font-semibold text-white rounded-full whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigateSection('station-3d')}
                    className="text-xs sm:text-sm font-semibold text-[#226bff] hover:underline underline-offset-4 min-h-[38px] mx-auto sm:mx-0 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Station Pictures & 3D Map
                  </button>
                </div>
              </motion.div>

              {/* Right 5 Columns: Interactive Liquid Glass Analytics Card */}
              <div className="lg:col-span-5 flex items-stretch">
                <LiquidGlassAnalyticsCard />
              </div>
            </div>

            {/* 2-Column Mobile Grid (4-Column Desktop) for Key Engineering Targets */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mt-5">
              {[
                {
                  label: 'Hybrid Energy Split',
                  val: '50% : 50%',
                  sub: 'Solar Canopy + Grid',
                  accent: 'text-[#0ec89c]',
                },
                {
                  label: 'Pilot Swap Target',
                  val: '~2 Minutes',
                  sub: 'Zero-Wait Battery Swap',
                  accent: 'text-[#226bff]',
                },
                {
                  label: 'EV Vehicle Classes',
                  val: '4 Classes',
                  sub: 'Cars, Bikes, Scooters, Buses',
                  accent: 'text-[#0ec89c]',
                },
                {
                  label: 'Project Location',
                  val: 'FITP · PAF-IAST',
                  sub: 'Mang, Haripur, Pakistan',
                  accent: 'text-[#226bff]',
                },
              ].map((kpi, idx) => (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="glass-subcard rounded-2xl p-3.5 sm:p-4"
                >
                  <div className="text-[11px] font-semibold text-[#5a6a85]">
                    {kpi.label}
                  </div>
                  <div className="text-lg sm:text-2xl font-extrabold text-[#141d30] font-mono tabular-nums mt-0.5">
                    {kpi.val}
                  </div>
                  <div className={`text-[10px] sm:text-[11px] font-semibold ${kpi.accent} mt-0.5`}>
                    {kpi.sub}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* HOME PAGE CONTINUATION: STATION PICTURES, 3D MAP & 7 MAIN FEATURES (MOBILE 2-GRID) */}
        {showSection('home') && (
          <section id="station-3d" className="max-w-7xl mx-auto px-3 sm:px-6 pb-10">
            <div className="mb-4">
              <div className="text-xs font-bold text-[#226bff]">
                01. Home Page — Station Pictures & 3D Architecture
              </div>
              <h2 className="text-lg sm:text-3xl font-extrabold text-[#141d30] mt-0.5">
                Explore ELECTRA EXCHANGE Pictures & 3D Station Layout
              </h2>
            </div>

            <StationVisualizer3D
              onNavigateSection={handleNavigateSection}
              onOpenBooking={() => handleNavigateSection('app-simulator')}
            />

            {/* 7 Main Features — Compact 2-Column Grid on Mobile with Staggered Motion */}
            <div className="mt-8">
              <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
                <div>
                  <div className="text-xs font-bold text-[#226bff]">
                    Core Project Highlights
                  </div>
                  <h3 className="text-lg sm:text-2xl font-extrabold text-[#141d30] mt-0.5">
                    Our Main Features at Electra Exchange
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                {HOME_KEY_FEATURES.map((feat, index) => (
                  <motion.div
                    key={feat.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    whileHover={{ y: -3 }}
                    className={`liquid-card rounded-2xl p-3.5 sm:p-5 flex flex-col justify-between ${
                      index === 0 ? 'col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-1 text-[10px] sm:text-xs text-[#5a6a85]">
                        <span className="font-mono font-bold text-[#226bff]">
                          {feat.number}.
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#0ec89c] truncate">
                          {feat.category}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-lg font-bold text-[#141d30] mt-1">
                        {feat.title}
                      </h4>
                      <p className="text-[11px] sm:text-sm text-[#526583] leading-snug sm:leading-relaxed mt-1">
                        {feat.summary}
                      </p>
                    </div>

                    <ul className="mt-2.5 pt-2.5 border-t border-white/80 space-y-1 text-[10px] sm:text-xs text-[#1b2740]">
                      {feat.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-1.5">
                          <span className="font-mono text-[#226bff] font-bold">·</span>
                          <span className="line-clamp-2 sm:line-clamp-none">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PAGE 2: ABOUT US (MOBILE 2-GRID FOR VISION/MISSION & GOALS) */}
        {showSection('about') && (
          <section id="about" className="max-w-7xl mx-auto px-3 sm:px-6 py-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45 }}
              className="liquid-card rounded-2xl sm:rounded-[36px] p-4 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#226bff]">
                      02. About Us — Who We Are
                    </div>
                    <h2 className="text-lg sm:text-3xl font-extrabold text-[#141d30] mt-1">
                      Making Electric Mobility Cleaner, Smarter, and More Convenient
                    </h2>
                    <p className="text-xs sm:text-sm text-[#526583] leading-relaxed mt-2.5">
                      ELECTRA EXCHANGE is an innovative entrepreneurship startup project focused on sustainable transportation, renewable energy, and electric vehicle infrastructure at FITP, PAF-IAST Haripur.
                    </p>

                    {/* 2-Column Grid on Mobile for Vision & Mission */}
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 mt-4">
                      <motion.div
                        whileHover={{ y: -3 }}
                        className="p-3 sm:p-4 rounded-2xl glass-subcard"
                      >
                        <div className="text-[11px] sm:text-xs font-bold text-[#226bff]">
                          Our Vision
                        </div>
                        <h3 className="text-xs sm:text-base font-bold text-[#141d30] mt-1">
                          A Cleaner & Greener Future
                        </h3>
                        <p className="text-[11px] sm:text-xs text-[#526583] leading-snug sm:leading-relaxed mt-1">
                          Promoting electric transportation and sustainable energy solutions across Pakistan.
                        </p>
                      </motion.div>

                      <motion.div
                        whileHover={{ y: -3 }}
                        className="p-3 sm:p-4 rounded-2xl glass-subcard"
                      >
                        <div className="text-[11px] sm:text-xs font-bold text-[#0ec89c]">
                          Our Mission
                        </div>
                        <h3 className="text-xs sm:text-base font-bold text-[#141d30] mt-1">
                          50:50 Hybrid Charging & Swap
                        </h3>
                        <p className="text-[11px] sm:text-xs text-[#526583] leading-snug sm:leading-relaxed mt-1">
                          Convenient EV charging and compatible battery swapping powered by solar and grid energy.
                        </p>
                      </motion.div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/80 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5a6a85]">
                    <span>Location: FITP, PAF-IAST, Haripur</span>
                    <span className="font-semibold text-[#141d30]">
                      Zero Wait, Infinite Drive.
                    </span>
                  </div>
                </div>

                {/* Right 6 Columns: Official 6-Panel Feature Poster + 2-Grid Goals */}
                <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
                  <div className="group rounded-2xl overflow-hidden border-2 border-white shadow-md bg-slate-900">
                    <img
                      src="/assets/aistudio/image_1ddce9b8.png"
                      alt="Electra Exchange six core features overview poster"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-48 sm:h-60 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="glass-subcard rounded-2xl p-3.5 sm:p-5">
                    <h3 className="text-xs sm:text-base font-bold text-[#141d30] mb-2.5">
                      Our Five Core Project Goals
                    </h3>
                    <div className="grid grid-cols-2 gap-2.5">
                      {ABOUT_GOALS.map((goal, idx) => (
                        <motion.div
                          key={goal.number}
                          whileHover={{ y: -2 }}
                          className={`p-2.5 rounded-xl glass-pill text-xs ${
                            idx === 4 ? 'col-span-2' : ''
                          }`}
                        >
                          <div className="font-mono font-bold text-[#226bff] text-[11px]">
                            {goal.number}. {goal.title}
                          </div>
                          <p className="text-[11px] text-[#526583] mt-0.5 leading-snug">
                            {goal.description}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        )}

        {/* PAGE 3: PRODUCTS & SERVICES (MOBILE 2-GRID) */}
        {showSection('products-services') && (
          <section id="products-services" className="max-w-7xl mx-auto px-3 sm:px-6 py-8">
            <div className="mb-5">
              <div className="text-xs font-bold text-[#226bff]">
                03. Products & Services — Complete Station Ecosystem
              </div>
              <h2 className="text-lg sm:text-3xl font-extrabold text-[#141d30] mt-0.5">
                Our Station Products, Facilities & EV User Services
              </h2>
            </div>

            {/* 2-Column Mobile Picture Grid for Solar Canopy & Multi-Vehicle Charging */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 mb-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -3 }}
                className="group liquid-card rounded-2xl overflow-hidden p-2 sm:p-3"
              >
                <div className="relative rounded-xl overflow-hidden h-36 sm:h-60 bg-slate-900">
                  <img
                    src="/assets/aistudio/image_2744fca8.png"
                    alt="50% Solar Canopy Aerial View"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5 sm:p-4 text-white">
                    <div className="text-[10px] sm:text-[11px] font-semibold text-[#0ee6be]">
                      50% Solar PV Canopy
                    </div>
                    <div className="text-xs sm:text-sm font-bold leading-tight">
                      Solar Roof & Fast Chargers
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 }}
                whileHover={{ y: -3 }}
                className="group liquid-card rounded-2xl overflow-hidden p-2 sm:p-3"
              >
                <div className="relative rounded-xl overflow-hidden h-36 sm:h-60 bg-slate-900">
                  <img
                    src="/assets/aistudio/image_c7d2ea42.png"
                    alt="Multi-Vehicle EV Charging for Scooters, Rickshaws, and Buses"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5 sm:p-4 text-white">
                    <div className="text-[10px] sm:text-[11px] font-semibold text-[#0ee6be]">
                      Bikes · Scooters · Buses
                    </div>
                    <div className="text-xs sm:text-sm font-bold leading-tight">
                      Multi-Vehicle Charging Bays
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Part A: 6 Products & Station Facilities — 2-Column Mobile Grid */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-sm sm:text-lg font-bold text-[#141d30]">
                  Our Products & Station Facilities (6 Core Systems)
                </h3>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                {PRODUCTS_FACILITIES.map((prod, idx) => (
                  <motion.div
                    key={prod.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    whileHover={{ y: -3 }}
                    className="liquid-card rounded-2xl p-3 sm:p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 text-[10px] sm:text-xs text-[#5a6a85]">
                        <span className="font-mono font-bold text-[#226bff]">
                          {prod.number}.
                        </span>
                        <span className="font-semibold text-[#0ec89c] truncate">
                          {prod.role}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-base font-bold text-[#141d30] mt-1">
                        {prod.name}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-[#526583] leading-snug sm:leading-relaxed mt-1.5">
                        {prod.description}
                      </p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-white/80 text-[10px] sm:text-[11px] font-mono text-[#5a6a85] truncate">
                      {prod.specs}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Part B: 6 Services Designed Around EV Users — 2-Column Mobile Grid */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-sm sm:text-lg font-bold text-[#141d30]">
                  Services Designed Around EV Users (6 Core Offerings)
                </h3>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                {SERVICES_LIST.map((srv, idx) => (
                  <motion.div
                    key={srv.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    whileHover={{ y: -3 }}
                    className="liquid-card rounded-2xl p-3 sm:p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-1 text-[10px] sm:text-xs text-[#5a6a85]">
                        <span className="font-mono font-bold text-[#226bff]">
                          {srv.number}.
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#0ec89c] truncate">
                          {srv.subtitle}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-lg font-bold text-[#141d30] mt-1">
                        {srv.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-[#526583] leading-snug sm:leading-relaxed mt-1">
                        {srv.description}
                      </p>

                      <ul className="mt-2.5 space-y-1 text-[10px] sm:text-xs text-[#1b2740]">
                        {srv.highlights.map((hl, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0ec89c] shrink-0 mt-0.5" />
                            <span className="line-clamp-2 sm:line-clamp-none">{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Interactive Mobile App Booking & SOS Assistance Simulator */}
            <div id="app-simulator" className="mt-8">
              <AppBookingAndSosSimulator />
            </div>
          </section>
        )}

        {/* PAGE 4: HOW IT WORKS (MOBILE 2-GRID) */}
        {showSection('how-it-works') && (
          <section id="how-it-works" className="max-w-7xl mx-auto px-3 sm:px-6 py-8">
            <div className="mb-5">
              <div className="text-xs font-bold text-[#226bff]">
                04. How It Works — Organized Charging & 2-Minute Battery Swapping
              </div>
              <h2 className="text-lg sm:text-3xl font-extrabold text-[#141d30] mt-0.5">
                Simple, Safe, and Organized EV Replenishment Process
              </h2>
            </div>

            <SwapProcessSimulator />

            <div className="mt-6">
              <h3 className="text-sm sm:text-base font-bold text-[#141d30] mb-3">
                Complete 5-Step Station & Mobile App Journey
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
                {GENERAL_STATION_STEPS.map((st, idx) => (
                  <motion.div
                    key={st.step}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.32, delay: idx * 0.05 }}
                    whileHover={{ y: -3 }}
                    className={`glass-subcard rounded-2xl p-3 sm:p-4 flex flex-col justify-between ${
                      idx === 4 ? 'col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    <div>
                      <div className="text-[11px] sm:text-xs font-mono font-bold text-[#226bff]">
                        0{idx + 1}. {st.step}
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#141d30] mt-1">
                        {st.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-[#526583] leading-snug sm:leading-relaxed mt-1">
                        {st.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PAGE 5: ENERGY SYSTEM (MOBILE 2-GRID) */}
        {showSection('energy') && (
          <section id="energy" className="max-w-7xl mx-auto px-3 sm:px-6 py-8">
            <div className="mb-5">
              <div className="text-xs font-bold text-[#226bff]">
                05. Energy System — Proposed 50:50 Hybrid Power Model
              </div>
              <h2 className="text-lg sm:text-3xl font-extrabold text-[#141d30] mt-0.5">
                50% Solar Energy + 50% Grid Electricity Architecture
              </h2>
            </div>

            <HybridEnergySimulator />

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3.5 mt-5">
              {[
                {
                  num: '01',
                  title: 'Promotes Renewable Energy',
                  desc: 'Harnesses Haripur daylight irradiance via canopy solar panels.',
                },
                {
                  num: '02',
                  title: 'Reduces Grid Dependence',
                  desc: 'Cuts conventional utility draw during peak daytime charging hours.',
                },
                {
                  num: '03',
                  title: 'Supports Sustainable Mobility',
                  desc: 'Delivers cleaner electricity directly to bikes, scooters, cars, and buses.',
                },
                {
                  num: '04',
                  title: 'Efficient Energy Management',
                  desc: 'Power Management System dynamically coordinates solar, storage, and grid.',
                },
                {
                  num: '05',
                  title: 'Cleaner Environment',
                  desc: 'Lowers overall carbon footprint per kilometer driven.',
                },
              ].map((ben, idx) => (
                <motion.div
                  key={ben.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.32, delay: idx * 0.05 }}
                  whileHover={{ y: -3 }}
                  className={`glass-subcard rounded-2xl p-3 sm:p-4 ${
                    idx === 4 ? 'col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className="text-[11px] sm:text-xs font-mono font-bold text-[#0ec89c]">
                    {ben.num}. Benefit
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#141d30] mt-1">
                    {ben.title}
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#526583] mt-1 leading-snug">
                    {ben.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* PAGE 6: SAFETY & TECHNOLOGY (MOBILE 2-GRID) */}
        {showSection('safety') && (
          <section id="safety" className="max-w-7xl mx-auto px-3 sm:px-6 py-8">
            <div className="mb-5">
              <div className="text-xs font-bold text-[#226bff]">
                06. Safety & Technology — A Reliable Station Starts With Safe Engineering
              </div>
              <h2 className="text-lg sm:text-3xl font-extrabold text-[#141d30] mt-0.5">
                Six Main Safety & Smart Monitoring Systems
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
              {SAFETY_FEATURES.map((saf, idx) => (
                <motion.div
                  key={saf.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="liquid-card rounded-2xl p-3 sm:p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 text-[10px] sm:text-xs text-[#5a6a85]">
                      <span className="font-mono font-bold text-[#226bff]">
                        {saf.number}.
                      </span>
                      <span className="font-semibold text-[#0ec89c] truncate">
                        {saf.category}
                      </span>
                    </div>
                    <h3 className="text-xs sm:text-base font-bold text-[#141d30] mt-1">
                      {saf.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#526583] leading-snug sm:leading-relaxed mt-1.5">
                      {saf.description}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-white/80 text-[10px] sm:text-[11px] font-mono text-[#1b2740] flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0ec89c] shrink-0" />
                    <span className="truncate">{saf.protocol}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* PAGE 7: OUR TEAM (MOBILE 2x2 GRID) */}
        {showSection('team') && (
          <section id="team" className="max-w-7xl mx-auto px-3 sm:px-6 py-8">
            <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
              <div>
                <div className="text-xs font-bold text-[#226bff]">
                  07. Our Team — Management & Project Founders
                </div>
                <h2 className="text-lg sm:text-3xl font-extrabold text-[#141d30] mt-0.5">
                  The Team Behind ELECTRA EXCHANGE
                </h2>
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#226bff]">
                {PROJECT_INFO.teamMotto}
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
              {TEAM_MEMBERS.map((member, idx) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="liquid-card rounded-2xl p-3.5 sm:p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`${
                          idx % 2 === 0 ? 'icon-badge-blue text-[#226bff]' : 'icon-badge-mint text-[#0ec89c]'
                        } w-9 h-9 sm:w-11 sm:h-11 rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center font-mono`}
                      >
                        {member.initials}
                      </div>
                      <span className="text-[10px] sm:text-xs font-mono text-[#5a6a85]">
                        #{member.order}
                      </span>
                    </div>

                    <div className="mt-2.5 sm:mt-3.5">
                      <div className="text-[10px] sm:text-xs font-bold text-[#226bff]">
                        {member.role}
                      </div>
                      <h3 className="text-xs sm:text-lg font-bold text-[#141d30] mt-0.5">
                        {member.name}
                      </h3>
                      <div className="text-[10px] sm:text-xs text-[#5a6a85] mt-0.5 line-clamp-1">
                        {member.department}
                      </div>
                    </div>

                    <p className="text-[11px] sm:text-xs text-[#526583] leading-snug sm:leading-relaxed mt-2">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-white/80">
                    <ul className="space-y-0.5 text-[10px] sm:text-[11px] text-[#526583]">
                      {member.focusAreas.map((area, aIdx) => (
                        <li key={aIdx} className="flex items-center gap-1 truncate">
                          <span className="text-[#0ec89c] font-bold">·</span>
                          <span className="truncate">{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* PAGE 8: LOCATION & GALLERY (MOBILE 2-GRID FOR GALLERY) */}
        {showSection('location-gallery') && (
          <section id="location-gallery" className="max-w-7xl mx-auto px-3 sm:px-6 py-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.42 }}
              className="liquid-card rounded-2xl sm:rounded-[36px] p-4 sm:p-8 mb-8"
            >
              <div className="text-xs font-bold text-[#226bff]">
                08. Project Location — FITP, PAF-IAST Haripur
              </div>
              <h2 className="text-lg sm:text-3xl font-extrabold text-[#141d30] mt-0.5">
                Fachhochschule Innovation and Technology Park (FITP), PAF-IAST
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-4 items-stretch">
                <div className="lg:col-span-5 glass-subcard rounded-2xl p-4 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs sm:text-base font-bold text-[#141d30]">
                      Official Project Location Details
                    </h3>
                    <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                      <div className="p-2.5 rounded-xl glass-pill">
                        <div className="text-[10px] text-[#5a6a85]">Facility</div>
                        <div className="font-bold text-[#141d30] text-[11px] sm:text-xs mt-0.5">
                          FITP Park
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl glass-pill">
                        <div className="text-[10px] text-[#5a6a85]">Institution</div>
                        <div className="font-bold text-[#141d30] text-[11px] sm:text-xs mt-0.5">
                          PAF-IAST
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl glass-pill">
                        <div className="text-[10px] text-[#5a6a85]">Road & Area</div>
                        <div className="font-bold text-[#141d30] text-[11px] sm:text-xs mt-0.5">
                          Khanpur Rd, Mang
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl glass-pill">
                        <div className="text-[10px] text-[#5a6a85]">City & Country</div>
                        <div className="font-bold text-[#141d30] text-[11px] sm:text-xs mt-0.5">
                          Haripur, Pakistan
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-white/80 text-[11px] text-[#5a6a85]">
                    {PROJECT_INFO.location.fullAddress}
                  </div>
                </div>

                <div className="lg:col-span-7 bg-slate-900 text-white rounded-2xl p-4 border border-white/80 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="flex items-center gap-1.5 text-[#0ee6be] font-semibold">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>FITP, PAF-IAST & Khanpur Road Map</span>
                    </span>
                    <span className="font-mono text-[11px]">HARIPUR</span>
                  </div>

                  <svg
                    viewBox="0 0 600 220"
                    className="w-full h-auto rounded-xl bg-slate-950 border border-slate-800"
                  >
                    <line x1="0" y1="55" x2="600" y2="55" stroke="#1e293b" strokeWidth="1" />
                    <line x1="0" y1="110" x2="600" y2="110" stroke="#1e293b" strokeWidth="1" />
                    <line x1="0" y1="165" x2="600" y2="165" stroke="#1e293b" strokeWidth="1" />
                    <path
                      d="M 20 190 Q 220 135 320 115 T 580 45"
                      fill="none"
                      stroke="#334155"
                      strokeWidth="14"
                    />
                    <path
                      d="M 20 190 Q 220 135 320 115 T 580 45"
                      fill="none"
                      stroke="#0ee6be"
                      strokeWidth="2.2"
                      strokeDasharray="8 6"
                      className="energy-flow-line"
                    />
                    <circle cx="95" cy="175" r="5" fill="#38bdf8" />
                    <text x="95" y="198" fill="#e2e8f0" fontSize="10" fontWeight="600" textAnchor="middle">
                      Haripur
                    </text>
                    <circle cx="230" cy="140" r="5" fill="#38bdf8" />
                    <text x="230" y="162" fill="#e2e8f0" fontSize="10" fontWeight="600" textAnchor="middle">
                      Mang
                    </text>
                    <circle
                      cx="370"
                      cy="102"
                      r="20"
                      fill="#0ee6be"
                      fillOpacity="0.32"
                      className="radar-pulse-ring"
                    />
                    <circle cx="370" cy="102" r="14" fill="#0ee6be" fillOpacity="0.22" />
                    <circle cx="370" cy="102" r="8" fill="#0ee6be" stroke="#ffffff" strokeWidth="2" />
                    <rect
                      x="265"
                      y="32"
                      width="210"
                      height="44"
                      rx="6"
                      fill="#064e3b"
                      stroke="#0ee6be"
                      strokeWidth="1.5"
                    />
                    <text x="370" y="51" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">
                      ELECTRA EXCHANGE
                    </text>
                    <text x="370" y="66" fill="#a7f3d0" fontSize="9.5" fontWeight="600" textAnchor="middle">
                      FITP · PAF-IAST Campus
                    </text>
                  </svg>
                </div>
              </div>
            </motion.div>

            {/* Gallery Block — 2-Column Mobile Grid */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
                <div>
                  <div className="text-xs font-bold text-[#226bff]">
                    Project Visual Showcase
                  </div>
                  <h3 className="text-lg sm:text-2xl font-extrabold text-[#141d30] mt-0.5">
                    Explore Electra Exchange Gallery
                  </h3>
                </div>

                <div className="glass-pill flex items-center gap-1 p-1 rounded-full overflow-x-auto glass-scroll">
                  {(
                    [
                      'All',
                      'Station & Solar',
                      'Vehicle Charging',
                      'Battery Swapping',
                      'Lounge & SOS',
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setGalleryCategory(cat)}
                      className={`px-3 py-1.5 min-h-[34px] text-xs font-semibold rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        galleryCategory === cat
                          ? 'active-tab-pill text-white'
                          : 'text-[#526583] hover:text-[#141d30]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
                {filteredGallery.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.28, delay: idx * 0.04 }}
                    whileHover={{ y: -4 }}
                    className="group liquid-card rounded-xl sm:rounded-2xl overflow-hidden flex flex-col justify-between"
                  >
                    <GalleryBlueprintVisual item={item} />
                    <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] sm:text-xs font-semibold text-[#226bff]">
                          {item.category}
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-[#141d30] mt-0.5 line-clamp-2">
                          {item.title}
                        </h4>
                        <p className="text-[11px] sm:text-xs text-[#526583] mt-1 leading-snug line-clamp-3 sm:line-clamp-none">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PAGE 9: CONTACT US */}
        {showSection('contact') && (
          <section id="contact" className="max-w-7xl mx-auto px-3 sm:px-6 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-5 liquid-card rounded-2xl sm:rounded-[32px] p-4 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-bold text-[#226bff]">
                    09. Contact Us — Get in Touch
                  </div>
                  <h2 className="text-lg sm:text-3xl font-extrabold text-[#141d30] mt-0.5">
                    Collaborate on Sustainable Electric Mobility
                  </h2>

                  <div className="grid grid-cols-2 gap-2.5 mt-4">
                    <div className="p-3 glass-subcard rounded-2xl col-span-2">
                      <div className="text-[11px] text-[#5a6a85]">Official Project Email</div>
                      <a
                        href={`mailto:${PROJECT_INFO.contact.email}`}
                        className="text-xs sm:text-sm font-bold text-[#226bff] hover:underline mt-0.5 inline-flex items-center gap-1.5 break-all"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span>{PROJECT_INFO.contact.email}</span>
                      </a>
                    </div>

                    <motion.a
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      href={PROJECT_INFO.contact.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 glass-subcard rounded-2xl flex items-center justify-between text-xs font-bold text-[#141d30] hover:bg-white"
                    >
                      <span className="truncate">YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#226bff] shrink-0" />
                    </motion.a>

                    <motion.a
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      href={PROJECT_INFO.contact.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 glass-subcard rounded-2xl flex items-center justify-between text-xs font-bold text-[#141d30] hover:bg-white"
                    >
                      <span className="truncate">Facebook</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#226bff] shrink-0" />
                    </motion.a>

                    <motion.a
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      href={PROJECT_INFO.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 glass-subcard rounded-2xl col-span-2 flex items-center justify-between text-xs font-bold text-[#141d30] hover:bg-white"
                    >
                      <span>Instagram · {PROJECT_INFO.contact.instagramHandle}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#226bff] shrink-0" />
                    </motion.a>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/80 text-xs font-bold text-[#141d30]">
                  ELECTRA EXCHANGE — ZERO WAIT, INFINITE DRIVE.
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 }}
                className="lg:col-span-7 liquid-card rounded-2xl sm:rounded-[32px] p-4 sm:p-8"
              >
                <h3 className="text-base sm:text-xl font-bold text-[#141d30]">
                  Send a Question, Suggestion, or Pilot Inquiry
                </h3>

                <form onSubmit={handleContactSubmit} className="mt-3.5 space-y-3">
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2 min-h-[42px] text-xs sm:text-sm glass-pill rounded-xl text-[#141d30] focus:outline-none focus:ring-2 focus:ring-[#226bff]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@email.com"
                        className="w-full px-3.5 py-2 min-h-[42px] text-xs sm:text-sm glass-pill rounded-xl text-[#141d30] focus:outline-none focus:ring-2 focus:ring-[#226bff]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                      Discussion Topic
                    </label>
                    <select
                      value={contactTopic}
                      onChange={(e) => setContactTopic(e.target.value)}
                      className="w-full px-3.5 py-2 min-h-[42px] text-xs sm:text-sm glass-pill rounded-xl text-[#141d30] focus:outline-none focus:ring-2 focus:ring-[#226bff]"
                    >
                      <option value="EV Charging & Battery Swapping Inquiry">
                        EV Charging & Battery Swapping Inquiry
                      </option>
                      <option value="50:50 Hybrid Solar-Grid Engineering Discussion">
                        50:50 Hybrid Solar-Grid Engineering Discussion
                      </option>
                      <option value="FITP / PAF-IAST Academic & Pilot Collaboration">
                        FITP / PAF-IAST Academic & Pilot Collaboration
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                      Message *
                    </label>
                    <textarea
                      rows={3}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Write your question or feedback..."
                      className="w-full px-3.5 py-2 text-xs sm:text-sm glass-pill rounded-xl text-[#141d30] focus:outline-none focus:ring-2 focus:ring-[#226bff]"
                    />
                  </div>

                  {contactError && (
                    <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                      {contactError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="cta-liquid-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] w-full sm:w-auto text-xs font-semibold text-white rounded-full whitespace-nowrap cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message to Electra Exchange</span>
                  </button>
                </form>

                {contactSubmitted.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-white/80 space-y-2">
                    <div className="text-xs font-bold text-[#0ec89c] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0ec89c]" />
                      <span>Message Received!</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </section>
        )}
      </main>

      {/* QUIET LIQUID GLASS FOOTER */}
      <footer className="relative z-10 glass-pill border-t border-white/90 py-5 mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>
            <div className="text-sm font-extrabold text-[#141d30] tracking-tight">
              ELECTRA EXCHANGE
            </div>
            <div className="text-xs font-semibold text-[#226bff]">
              Zero Wait, Infinite Drive. · FITP, PAF-IAST, Haripur, Pakistan
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#526583]">
            <a href={`mailto:${PROJECT_INFO.contact.email}`} className="hover:text-[#226bff]">
              {PROJECT_INFO.contact.email}
            </a>
            <a href={PROJECT_INFO.contact.youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#226bff]">
              YouTube
            </a>
            <a href={PROJECT_INFO.contact.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#226bff]">
              Facebook
            </a>
            <a href={PROJECT_INFO.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#226bff]">
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
