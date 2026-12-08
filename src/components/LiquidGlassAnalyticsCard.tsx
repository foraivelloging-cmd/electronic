import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type MetricKey = 'users' | 'swaps' | 'solar';
type RangeKey = '7d' | '12d' | '30d';

interface ChannelBreakdown {
  name: string;
  pct: number;
  grad: string;
}

interface RangeData {
  hero: number;
  delta: number;
  sub1: string;
  sub2: string;
  axis: [string, string, string];
  dates: string[];
  points: number[];
  avgSessionLabel: string;
  avgSessionVal: string;
  retentionLabel: string;
  retentionVal: string;
  channelsTitle: string;
  channels: ChannelBreakdown[];
  insight: string;
}

interface MetricConfig {
  title: string;
  pillLabel: string;
  subLabel1: string;
  subLabel2: string;
  formatHero: (v: number) => string;
  formatTooltip: (v: number) => string;
  ranges: Record<RangeKey, RangeData>;
}

const ELECTRA_ANALYTICS_DATA: Record<MetricKey, MetricConfig> = {
  users: {
    title: 'EV USERS',
    pillLabel: 'Analytics',
    subLabel1: 'New EV drivers',
    subLabel2: 'App booking rate',
    formatHero: (v) => Math.round(v).toLocaleString('en-US'),
    formatTooltip: (v) => `${Math.round(v).toLocaleString('en-US')} EV users`,
    ranges: {
      '7d': {
        hero: 748,
        delta: 8.4,
        sub1: '590',
        sub2: '84.2%',
        axis: ['AUG 6', 'AUG 9', 'AUG 12'],
        dates: [
          'Aug 6', 'Aug 6', 'Aug 7', 'Aug 7', 'Aug 7',
          'Aug 8', 'Aug 8', 'Aug 8', 'Aug 9', 'Aug 9',
          'Aug 9', 'Aug 10', 'Aug 10', 'Aug 10', 'Aug 11',
          'Aug 11', 'Aug 11', 'Aug 12', 'Aug 12', 'Aug 12', 'Aug 12',
        ],
        points: [
          0.24, 0.36, 0.30, 0.52, 0.45,
          0.58, 0.50, 0.41, 0.62, 0.54,
          0.44, 0.68, 0.60, 0.72, 0.55,
          0.66, 0.78, 0.69, 0.80, 0.86, 0.91,
        ],
        avgSessionLabel: 'Avg. Swap / Charge',
        avgSessionVal: '2m 15s',
        retentionLabel: 'Solar Share',
        retentionVal: '50.0%',
        channelsTitle: 'EV Fleet Breakdown',
        channels: [
          { name: 'Electric Bikes & Scooters', pct: 46, grad: 'from-[#3b6bff] to-[#13b7f4]' },
          { name: 'Electric Passenger Cars', pct: 32, grad: 'from-[#169aff] to-[#0fd8b5]' },
          { name: 'PAF-IAST Electric Buses', pct: 14, grad: 'from-[#565eff] to-[#2789ff]' },
          { name: 'SOS Roadside Assists', pct: 8, grad: 'from-[#14c9d6] to-[#12e4b8]' },
        ],
        insight:
          'Steady 7-day climb at FITP Haripur station with peak EV arrivals on Aug 12 morning and 84.2% advance mobile app reservations.',
      },
      '12d': {
        hero: 1240,
        delta: 12.5,
        sub1: '980',
        sub2: '88.5%',
        axis: ['AUG 1', 'AUG 6', 'AUG 12'],
        dates: [
          'Aug 1', 'Aug 1', 'Aug 2', 'Aug 2', 'Aug 3',
          'Aug 3', 'Aug 4', 'Aug 4', 'Aug 5', 'Aug 5',
          'Aug 6', 'Aug 7', 'Aug 7', 'Aug 8', 'Aug 9',
          'Aug 9', 'Aug 10', 'Aug 10', 'Aug 11', 'Aug 11', 'Aug 12',
        ],
        points: [
          0.15, 0.24, 0.56, 0.46, 0.72,
          0.56, 0.71, 0.49, 0.52, 0.65,
          0.18, 0.23, 0.14, 0.42, 0.56,
          0.48, 0.74, 0.60, 0.84, 0.61, 0.94,
        ],
        avgSessionLabel: 'Target Swap Time',
        avgSessionVal: '2m 00s',
        retentionLabel: 'Repeat Drivers',
        retentionVal: '78.2%',
        channelsTitle: 'EV Fleet Breakdown',
        channels: [
          { name: 'Electric Bikes & Scooters', pct: 48, grad: 'from-[#3b6bff] to-[#13b7f4]' },
          { name: 'Electric Passenger Cars', pct: 28, grad: 'from-[#169aff] to-[#0fd8b5]' },
          { name: 'PAF-IAST Electric Buses', pct: 16, grad: 'from-[#565eff] to-[#2789ff]' },
          { name: 'SOS Roadside Assists', pct: 8, grad: 'from-[#14c9d6] to-[#12e4b8]' },
        ],
        insight:
          'Station traffic rebounded sharply after Aug 6 and peaked on Aug 12, serving 1,240 EV drivers with zero queue wait times.',
      },
      '30d': {
        hero: 3860,
        delta: 24.8,
        sub1: '2,940',
        sub2: '91.4%',
        axis: ['JUL 14', 'JUL 29', 'AUG 12'],
        dates: [
          'Jul 14', 'Jul 16', 'Jul 17', 'Jul 19', 'Jul 20',
          'Jul 22', 'Jul 23', 'Jul 25', 'Jul 26', 'Jul 28',
          'Jul 29', 'Jul 31', 'Aug 1', 'Aug 3', 'Aug 4',
          'Aug 6', 'Aug 7', 'Aug 9', 'Aug 10', 'Aug 11', 'Aug 12',
        ],
        points: [
          0.18, 0.28, 0.25, 0.39, 0.48,
          0.42, 0.56, 0.63, 0.51, 0.45,
          0.60, 0.68, 0.58, 0.74, 0.69,
          0.81, 0.72, 0.86, 0.79, 0.89, 0.96,
        ],
        avgSessionLabel: 'Target Swap Time',
        avgSessionVal: '1m 58s',
        retentionLabel: 'Repeat Drivers',
        retentionVal: '82.6%',
        channelsTitle: 'EV Fleet Breakdown',
        channels: [
          { name: 'Electric Bikes & Scooters', pct: 51, grad: 'from-[#3b6bff] to-[#13b7f4]' },
          { name: 'Electric Passenger Cars', pct: 26, grad: 'from-[#169aff] to-[#0fd8b5]' },
          { name: 'PAF-IAST Electric Buses', pct: 15, grad: 'from-[#565eff] to-[#2789ff]' },
          { name: 'SOS Roadside Assists', pct: 8, grad: 'from-[#14c9d6] to-[#12e4b8]' },
        ],
        insight:
          '30-day pilot projection reaches 3,860 active EV users across Khanpur Road and Haripur with 91.4% app booking utilization.',
      },
    },
  },
  swaps: {
    title: 'SWAPS',
    pillLabel: '2-Min Swaps',
    subLabel1: 'Charged packs ready',
    subLabel2: 'BMS health pass',
    formatHero: (v) => Math.round(v).toLocaleString('en-US'),
    formatTooltip: (v) => `${Math.round(v).toLocaleString('en-US')} swaps`,
    ranges: {
      '7d': {
        hero: 512,
        delta: 14.2,
        sub1: '16 / 16',
        sub2: '99.8%',
        axis: ['AUG 6', 'AUG 9', 'AUG 12'],
        dates: [
          'Aug 6', 'Aug 6', 'Aug 7', 'Aug 7', 'Aug 7',
          'Aug 8', 'Aug 8', 'Aug 8', 'Aug 9', 'Aug 9',
          'Aug 9', 'Aug 10', 'Aug 10', 'Aug 10', 'Aug 11',
          'Aug 11', 'Aug 11', 'Aug 12', 'Aug 12', 'Aug 12', 'Aug 12',
        ],
        points: [
          0.28, 0.42, 0.50, 0.44, 0.60,
          0.55, 0.68, 0.58, 0.49, 0.65,
          0.71, 0.62, 0.77, 0.70, 0.64,
          0.80, 0.75, 0.84, 0.78, 0.88, 0.92,
        ],
        avgSessionLabel: 'Pilot Target',
        avgSessionVal: '2m 00s',
        retentionLabel: 'BMS Thermal OK',
        retentionVal: '100%',
        channelsTitle: 'Compatible Battery Packs',
        channels: [
          { name: '60V LFP Commuter Bike Packs', pct: 52, grad: 'from-[#3b6bff] to-[#13b7f4]' },
          { name: '48V Urban Scooter Packs', pct: 31, grad: 'from-[#169aff] to-[#0fd8b5]' },
          { name: '72V Dual-Pack Light EVs', pct: 17, grad: 'from-[#565eff] to-[#2789ff]' },
        ],
        insight:
          'Compatible battery exchanges averaged inside the 2-minute pilot target window with 100% BMS cell voltage and thermal checks.',
      },
      '12d': {
        hero: 890,
        delta: 18.6,
        sub1: '16 / 16',
        sub2: '99.9%',
        axis: ['AUG 1', 'AUG 6', 'AUG 12'],
        dates: [
          'Aug 1', 'Aug 1', 'Aug 2', 'Aug 2', 'Aug 3',
          'Aug 3', 'Aug 4', 'Aug 4', 'Aug 5', 'Aug 5',
          'Aug 6', 'Aug 7', 'Aug 7', 'Aug 8', 'Aug 9',
          'Aug 9', 'Aug 10', 'Aug 10', 'Aug 11', 'Aug 11', 'Aug 12',
        ],
        points: [
          0.22, 0.35, 0.48, 0.39, 0.62,
          0.53, 0.66, 0.44, 0.36, 0.52,
          0.31, 0.45, 0.59, 0.51, 0.70,
          0.63, 0.79, 0.71, 0.86, 0.76, 0.95,
        ],
        avgSessionLabel: 'Pilot Target',
        avgSessionVal: '2m 00s',
        retentionLabel: 'BMS Thermal OK',
        retentionVal: '100%',
        channelsTitle: 'Compatible Battery Packs',
        channels: [
          { name: '60V LFP Commuter Bike Packs', pct: 54, grad: 'from-[#3b6bff] to-[#13b7f4]' },
          { name: '48V Urban Scooter Packs', pct: 29, grad: 'from-[#169aff] to-[#0fd8b5]' },
          { name: '72V Dual-Pack Light EVs', pct: 17, grad: 'from-[#565eff] to-[#2789ff]' },
        ],
        insight:
          '890 depleted compatible batteries exchanged for conditioned 100% packs via the 4-step Arrive, Check, Swap, Recharge workflow.',
      },
      '30d': {
        hero: 2420,
        delta: 29.4,
        sub1: '16 / 16',
        sub2: '99.9%',
        axis: ['JUL 14', 'JUL 29', 'AUG 12'],
        dates: [
          'Jul 14', 'Jul 16', 'Jul 17', 'Jul 19', 'Jul 20',
          'Jul 22', 'Jul 23', 'Jul 25', 'Jul 26', 'Jul 28',
          'Jul 29', 'Jul 31', 'Aug 1', 'Aug 3', 'Aug 4',
          'Aug 6', 'Aug 7', 'Aug 9', 'Aug 10', 'Aug 11', 'Aug 12',
        ],
        points: [
          0.20, 0.32, 0.38, 0.34, 0.49,
          0.56, 0.50, 0.64, 0.58, 0.67,
          0.61, 0.73, 0.68, 0.78, 0.72,
          0.83, 0.79, 0.88, 0.84, 0.91, 0.96,
        ],
        avgSessionLabel: 'Pilot Target',
        avgSessionVal: '2m 00s',
        retentionLabel: 'BMS Thermal OK',
        retentionVal: '100%',
        channelsTitle: 'Compatible Battery Packs',
        channels: [
          { name: '60V LFP Commuter Bike Packs', pct: 55, grad: 'from-[#3b6bff] to-[#13b7f4]' },
          { name: '48V Urban Scooter Packs', pct: 28, grad: 'from-[#169aff] to-[#0fd8b5]' },
          { name: '72V Dual-Pack Light EVs', pct: 17, grad: 'from-[#565eff] to-[#2789ff]' },
        ],
        insight:
          'Monthly compatible battery swaps projected at 2,420 exchanges, eliminating multi-hour charging waits for two-wheeler riders.',
      },
    },
  },
  solar: {
    title: '50:50 ENERGY',
    pillLabel: 'Solar kWh',
    subLabel1: 'Solar canopy share',
    subLabel2: 'Grid backup share',
    formatHero: (v) => `${Math.round(v).toLocaleString('en-US')} kWh`,
    formatTooltip: (v) => `${Math.round(v).toLocaleString('en-US')} kWh`,
    ranges: {
      '7d': {
        hero: 4280,
        delta: 16.4,
        sub1: '50.0%',
        sub2: '50.0%',
        axis: ['AUG 6', 'AUG 9', 'AUG 12'],
        dates: [
          'Aug 6', 'Aug 6', 'Aug 7', 'Aug 7', 'Aug 7',
          'Aug 8', 'Aug 8', 'Aug 8', 'Aug 9', 'Aug 9',
          'Aug 9', 'Aug 10', 'Aug 10', 'Aug 10', 'Aug 11',
          'Aug 11', 'Aug 11', 'Aug 12', 'Aug 12', 'Aug 12', 'Aug 12',
        ],
        points: [
          0.30, 0.38, 0.44, 0.40, 0.54,
          0.61, 0.52, 0.66, 0.62, 0.70,
          0.64, 0.74, 0.78, 0.71, 0.80,
          0.84, 0.76, 0.88, 0.85, 0.90, 0.94,
        ],
        avgSessionLabel: 'Solar PV Share',
        avgSessionVal: '50% Target',
        retentionLabel: 'Grid Backup',
        retentionVal: '50% Target',
        channelsTitle: 'Hybrid Energy Allocation',
        channels: [
          { name: 'Rooftop Solar PV Canopy', pct: 50, grad: 'from-[#169aff] to-[#0fd8b5]' },
          { name: 'Utility Grid Electricity', pct: 50, grad: 'from-[#3b6bff] to-[#13b7f4]' },
        ],
        insight:
          'Power Management System balanced 50% solar generation with 50% grid electricity across all car, bike, and bus bays.',
      },
      '12d': {
        hero: 7640,
        delta: 19.8,
        sub1: '50.0%',
        sub2: '50.0%',
        axis: ['AUG 1', 'AUG 6', 'AUG 12'],
        dates: [
          'Aug 1', 'Aug 1', 'Aug 2', 'Aug 2', 'Aug 3',
          'Aug 3', 'Aug 4', 'Aug 4', 'Aug 5', 'Aug 5',
          'Aug 6', 'Aug 7', 'Aug 7', 'Aug 8', 'Aug 9',
          'Aug 9', 'Aug 10', 'Aug 10', 'Aug 11', 'Aug 11', 'Aug 12',
        ],
        points: [
          0.20, 0.34, 0.52, 0.45, 0.60,
          0.50, 0.64, 0.58, 0.42, 0.55,
          0.38, 0.50, 0.62, 0.58, 0.72,
          0.68, 0.81, 0.75, 0.87, 0.80, 0.96,
        ],
        avgSessionLabel: 'Solar PV Share',
        avgSessionVal: '50% Target',
        retentionLabel: 'Grid Backup',
        retentionVal: '50% Target',
        channelsTitle: 'Hybrid Energy Allocation',
        channels: [
          { name: 'Rooftop Solar PV Canopy', pct: 50, grad: 'from-[#169aff] to-[#0fd8b5]' },
          { name: 'Utility Grid Electricity', pct: 50, grad: 'from-[#3b6bff] to-[#13b7f4]' },
        ],
        insight:
          'Daylight solar panels supplied 50% of station demand while stationary battery storage buffered afternoon electric bus fast charging.',
      },
      '30d': {
        hero: 19450,
        delta: 31.2,
        sub1: '50.0%',
        sub2: '50.0%',
        axis: ['JUL 14', 'JUL 29', 'AUG 12'],
        dates: [
          'Jul 14', 'Jul 16', 'Jul 17', 'Jul 19', 'Jul 20',
          'Jul 22', 'Jul 23', 'Jul 25', 'Jul 26', 'Jul 28',
          'Jul 29', 'Jul 31', 'Aug 1', 'Aug 3', 'Aug 4',
          'Aug 6', 'Aug 7', 'Aug 9', 'Aug 10', 'Aug 11', 'Aug 12',
        ],
        points: [
          0.16, 0.25, 0.31, 0.36, 0.42,
          0.48, 0.44, 0.56, 0.61, 0.58,
          0.66, 0.70, 0.65, 0.76, 0.79,
          0.82, 0.77, 0.86, 0.89, 0.92, 0.97,
        ],
        avgSessionLabel: 'Solar PV Share',
        avgSessionVal: '50% Target',
        retentionLabel: 'Grid Backup',
        retentionVal: '50% Target',
        channelsTitle: 'Hybrid Energy Allocation',
        channels: [
          { name: 'Rooftop Solar PV Canopy', pct: 50, grad: 'from-[#169aff] to-[#0fd8b5]' },
          { name: 'Utility Grid Electricity', pct: 50, grad: 'from-[#3b6bff] to-[#13b7f4]' },
        ],
        insight:
          'The 50:50 solar-grid hybrid architecture significantly reduces conventional grid dependence at FITP, PAF-IAST Haripur.',
      },
    },
  },
};

const CHART_W = 380;
const CHART_H = 155;
const PAD_LEFT = 8;
const PAD_RIGHT = 16;
const PAD_TOP = 54;
const PAD_BOTTOM = 10;

function mapPointsToCoords(points: number[]) {
  const usableW = CHART_W - PAD_LEFT - PAD_RIGHT;
  const usableH = CHART_H - PAD_TOP - PAD_BOTTOM;
  const step = usableW / (points.length - 1);

  return points.map((val, idx) => ({
    x: PAD_LEFT + idx * step,
    y: PAD_TOP + (1 - val) * usableH,
  }));
}

function buildSmoothSplinePath(coords: { x: number; y: number }[], tension = 0.22) {
  if (!coords.length) return '';
  let d = `M ${coords[0].x.toFixed(2)} ${coords[0].y.toFixed(2)}`;

  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[Math.max(0, i - 1)];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[Math.min(coords.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = p1.y + (p2.y - p0.y) * tension;
    const cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = p2.y - (p3.y - p1.y) * tension;

    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

export const LiquidGlassAnalyticsCard: React.FC = () => {
  const [metric, setMetric] = useState<MetricKey>('users');
  const [range, setRange] = useState<RangeKey>('12d');
  const [menuOpen, setMenuOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [scrubIndex, setScrubIndex] = useState<number | null>(null);
  const [copiedToast, setCopiedToast] = useState(false);

  const chartStageRef = useRef<HTMLDivElement | null>(null);

  const metricObj = ELECTRA_ANALYTICS_DATA[metric];
  const rangeObj = metricObj.ranges[range];
  const points = rangeObj.points;
  const coords = mapPointsToCoords(points);
  const lineD = buildSmoothSplinePath(coords, 0.22);
  const firstPt = coords[0];
  const lastPt = coords[coords.length - 1];
  const areaD = `${lineD} L ${lastPt.x.toFixed(2)} ${CHART_H} L ${firstPt.x.toFixed(2)} ${CHART_H} Z`;

  const activeIdx = scrubIndex !== null ? scrubIndex : points.length - 1;
  const activePt = coords[activeIdx];
  const pctX = (activePt.x / CHART_W) * 100;
  const pctY = (activePt.y / CHART_H) * 100;
  const safeX = Math.max(16, Math.min(82, pctX));
  const safeTopPct = Math.max(2, pctY - 30);

  const dateLabel = rangeObj.dates[activeIdx] || rangeObj.axis[2];
  const peakRatio = points[points.length - 1] || 0.94;
  const approxScrubVal = (points[activeIdx] / peakRatio) * rangeObj.hero;

  const rangeIndex = range === '7d' ? 0 : range === '12d' ? 1 : 2;

  const handleScrubPointer = (clientX: number) => {
    if (!chartStageRef.current) return;
    const rect = chartStageRef.current.getBoundingClientRect();
    if (!rect.width) return;
    const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const idx = Math.round(relX * (points.length - 1));
    setScrubIndex(idx);
  };

  const handleCopySnapshot = () => {
    const summaryText = `${metricObj.title} (${range}) — ${metricObj.formatHero(
      rangeObj.hero
    )} (+${rangeObj.delta}%) | ${metricObj.subLabel1}: ${rangeObj.sub1} | ${
      metricObj.subLabel2
    }: ${rangeObj.sub2}`;
    try {
      navigator.clipboard?.writeText(summaryText);
    } catch {
      // fallback ignored
    }
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2200);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="liquid-card rounded-[32px] sm:rounded-[40px] p-5 sm:p-6 overflow-hidden w-full select-none"
      aria-label="Electra Exchange Liquid Glass Analytics Dashboard"
    >
      {/* PRIMARY OVERVIEW VIEW */}
      <div className="relative z-10">
        {/* 1. HEADER ROW */}
        <header className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <motion.div
              whileTap={{ scale: 0.92 }}
              className="icon-badge-blue w-11 h-11 rounded-full flex items-center justify-center shrink-0"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient
                    id="usersIconGrad"
                    x1="0"
                    y1="0"
                    x2="24"
                    y2="24"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#3b5bff" />
                    <stop offset="100%" stopColor="#1985ff" />
                  </linearGradient>
                </defs>
                <circle cx="9.2" cy="8.2" r="3.4" fill="url(#usersIconGrad)" />
                <path
                  d="M2.8 18.4C2.8 15.1 5.6 13.1 9.2 13.1C12.8 13.1 15.6 15.1 15.6 18.4C15.6 19.0 15.1 19.5 14.5 19.5H3.9C3.3 19.5 2.8 19.0 2.8 18.4Z"
                  fill="url(#usersIconGrad)"
                />
                <circle cx="16.5" cy="9.4" r="2.4" fill="url(#usersIconGrad)" opacity="0.82" />
                <path
                  d="M16.2 13.4C18.9 13.6 21.2 15.2 21.2 17.9C21.2 18.5 20.8 18.9 20.2 18.9H16.8"
                  stroke="url(#usersIconGrad)"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  opacity="0.82"
                />
              </svg>
            </motion.div>
            <div className="flex flex-col">
              <h3 className="text-[14px] sm:text-[15px] font-bold tracking-[0.12em] text-[#141d30] uppercase leading-tight">
                {metricObj.title}
              </h3>
              <span className="text-[11px] font-medium text-[#5a6a85]">
                FITP Haripur Pilot
              </span>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="glass-pill group flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-full text-[13px] font-semibold text-[#526583] hover:text-[#1b2944] transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            >
              <svg
                className="w-4 h-4 text-[#5d87b8] group-hover:text-blue-600 transition-colors"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <rect x="3" y="10.5" width="3" height="6.5" rx="1.2" fill="currentColor" opacity="0.65" />
                <rect x="8.5" y="6.5" width="3" height="10.5" rx="1.2" fill="currentColor" opacity="0.85" />
                <rect x="14" y="3" width="3" height="14" rx="1.2" fill="currentColor" />
              </svg>
              <span>{metricObj.pillLabel}</span>
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 mt-2 w-48 rounded-2xl p-1.5 z-30 glass-pill shadow-xl"
                  role="menu"
                >
                  {(
                    [
                      { id: 'users', label: 'EV Users Charged' },
                      { id: 'swaps', label: '2-Min Battery Swaps' },
                      { id: 'solar', label: '50:50 Solar kWh' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setMetric(opt.id);
                        setMenuOpen(false);
                        setScrubIndex(null);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-xl text-[13px] transition-colors cursor-pointer ${
                        metric === opt.id
                          ? 'font-semibold text-[#141d30] bg-white'
                          : 'font-medium text-[#526583] hover:bg-white/60'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          metric === opt.id ? 'bg-blue-500' : 'bg-transparent'
                        }`}
                      />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        {/* 2. SEGMENTED TIMEFRAME SELECTOR (7d | 12d | 30d) */}
        <div
          className="glass-pill relative grid grid-cols-3 p-1.5 rounded-full mb-5 select-none"
          role="tablist"
          aria-label="Select time range"
        >
          <div
            className="active-tab-pill absolute top-1.5 bottom-1.5 left-1.5 w-[calc((100%-12px)/3)] rounded-full pointer-events-none"
            style={{ transform: `translateX(${rangeIndex * 100}%)` }}
          />
          {(['7d', '12d', '30d'] as const).map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={range === r}
              onClick={() => {
                setRange(r);
                setScrubIndex(null);
              }}
              className={`relative z-10 py-2 min-h-[42px] text-[14px] sm:text-[15px] font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                range === r ? 'text-white' : 'text-[#536480] hover:text-[#1c2a44]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* 3. HERO METRIC & GROWTH DELTA */}
        <div className="flex items-start justify-between mb-1 px-1">
          <motion.div
            key={`${metric}-${range}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="text-[36px] sm:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.04] text-[#11192a] font-mono tabular-nums">
              {metricObj.formatHero(rangeObj.hero)}
            </div>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center gap-1 text-[15px] font-bold text-[#0ec89c] font-mono tabular-nums">
                <svg
                  className="w-4 h-4 stroke-[2.8]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 19V5" />
                  <path d="M5 12l7-7 7 7" />
                </svg>
                <span>{rangeObj.delta.toFixed(1)}%</span>
              </span>
              <span className="text-[11px] font-medium text-[#5a6a85] ml-1">
                Tap chart to inspect
              </span>
            </div>
          </motion.div>
        </div>

        {/* 4. INTERACTIVE LIQUID SPLINE AREA CHART */}
        <div className="relative mt-2 mb-4">
          <div
            ref={chartStageRef}
            onPointerMove={(e) => handleScrubPointer(e.clientX)}
            onPointerDown={(e) => handleScrubPointer(e.clientX)}
            onPointerLeave={() => setScrubIndex(null)}
            className="relative w-full h-[155px] sm:h-[168px] cursor-crosshair select-none"
          >
            <div
              className="glass-tooltip absolute z-20 px-3 py-1 rounded-xl pointer-events-none whitespace-nowrap"
              style={{
                left: `${safeX}%`,
                top: `${safeTopPct}%`,
                transform: 'translateX(-50%)',
              }}
            >
              <div className="flex items-center gap-1.5">
                <span className="text-[12.5px] font-semibold text-[#233252]">{dateLabel}</span>
                {scrubIndex !== null && (
                  <span className="text-[11.5px] font-bold text-[#1488e8] pl-1 border-l border-slate-300/70 font-mono tabular-nums">
                    {metricObj.formatTooltip(approxScrubVal)}
                  </span>
                )}
              </div>
            </div>

            <svg
              className="w-full h-full overflow-visible"
              viewBox={`0 0 ${CHART_W} ${CHART_H}`}
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#13dab5" />
                  <stop offset="32%" stopColor="#17d0d6" />
                  <stop offset="66%" stopColor="#2970ff" />
                  <stop offset="86%" stopColor="#15a8f2" />
                  <stop offset="100%" stopColor="#0ed8b0" />
                </linearGradient>

                <linearGradient id="areaHorizGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#14e0bd" stopOpacity="0.35" />
                  <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10dfb8" stopOpacity="0.35" />
                </linearGradient>
              </defs>

              {scrubIndex !== null && (
                <line
                  x1={activePt.x}
                  y1={activePt.y}
                  x2={activePt.x}
                  y2={CHART_H - 6}
                  stroke="rgba(34, 114, 255, 0.28)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              )}

              <motion.path
                key={`area-${metric}-${range}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35 }}
                d={areaD}
                fill="url(#areaHorizGrad)"
              />
              <motion.path
                key={`line-${metric}-${range}`}
                initial={{ pathLength: 0.25, opacity: 0.5 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                d={lineD}
                fill="none"
                stroke="url(#lineGrad)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <g transform={`translate(${activePt.x.toFixed(2)}, ${activePt.y.toFixed(2)})`}>
                <circle className="radar-pulse-ring" r="11" fill="#13dab5" />
                <circle r="8.5" fill="#13dab5" fillOpacity="0.32" />
                <circle r="6.5" fill="#ffffff" />
                <circle r="4" fill="#0fd2ad" />
              </g>
            </svg>
          </div>

          <div className="flex items-center justify-between px-1 mt-1 text-[11px] font-semibold tracking-[0.06em] text-[#5f7290] uppercase">
            <span>{rangeObj.axis[0]}</span>
            <span>{rangeObj.axis[1]}</span>
            <span>{rangeObj.axis[2]}</span>
          </div>
        </div>

        {/* 5. SUB-METRICS FROSTED GLASS PANEL */}
        <div className="glass-subcard rounded-[22px] p-3.5 mb-4 space-y-2">
          <div className="flex items-center justify-between gap-3 px-1 py-1">
            <div className="flex items-center gap-3">
              <div className="icon-badge-blue w-9 h-9 rounded-full flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8.2" r="3.8" fill="#226bff" />
                  <path
                    d="M5 19C5 15.6 8.1 13.5 12 13.5C15.9 13.5 19 15.6 19 19C19 19.6 18.5 20 17.9 20H6.1C5.5 20 5 19.6 5 19Z"
                    fill="#226bff"
                  />
                </svg>
              </div>
              <span className="text-[14px] font-medium text-[#1b2740]">
                {metricObj.subLabel1}
              </span>
            </div>
            <span className="text-[16px] font-bold text-[#141d30] font-mono tabular-nums">
              {rangeObj.sub1}
            </span>
          </div>

          <div className="h-px bg-slate-200/70 mx-2" />

          <div className="flex items-center justify-between gap-3 px-1 py-1">
            <div className="flex items-center gap-3">
              <div className="icon-badge-mint w-9 h-9 rounded-full flex items-center justify-center shrink-0">
                <svg
                  className="w-4 h-4 text-[#0dc49d]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                  <polyline points="16 7 22 7 22 13" />
                </svg>
              </div>
              <span className="text-[14px] font-medium text-[#1b2740]">
                {metricObj.subLabel2}
              </span>
            </div>
            <span className="text-[16px] font-bold text-[#141d30] font-mono tabular-nums">
              {rangeObj.sub2}
            </span>
          </div>
        </div>

        {/* 6. PRIMARY LIQUID GRADIENT CTA BUTTON */}
        <button
          type="button"
          onClick={() => setDetailsOpen(true)}
          className="cta-liquid-btn w-full min-h-[50px] rounded-full px-5 py-3 flex items-center justify-center gap-3 text-white font-semibold text-[15px] cursor-pointer group whitespace-nowrap"
        >
          <span className="w-6 h-6 rounded-full bg-white/90 flex items-center justify-center shadow-sm transition-transform group-hover:translate-x-0.5">
            <svg
              className="w-3.5 h-3.5 text-[#246eff]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="M13 6l6 6-6 6" />
            </svg>
          </span>
          <span>View station details</span>
        </button>
      </div>

      {/* EXPANDED LIQUID GLASS DETAILS DRAWER */}
      <AnimatePresence>
        {detailsOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-20 p-5 flex flex-col bg-white/95"
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                className="glass-pill inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-full text-[13px] font-semibold text-[#1e2d49] cursor-pointer"
              >
                <svg
                  className="w-4 h-4 text-[#236dff]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5" />
                  <path d="M11 18l-6-6 6-6" />
                </svg>
                <span>Back</span>
              </button>

              <span className="glass-pill px-3 py-1.5 rounded-full text-[12px] font-semibold text-[#236dff]">
                {metricObj.title} · {range}
              </span>
            </div>

            <div className="glass-scroll flex-1 overflow-y-auto space-y-3.5 pr-0.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="glass-subcard rounded-2xl p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#627696]">
                    {rangeObj.avgSessionLabel}
                  </div>
                  <div className="text-[18px] font-extrabold text-[#141d30] mt-1 font-mono tabular-nums">
                    {rangeObj.avgSessionVal}
                  </div>
                  <div className="text-[11px] font-semibold text-[#0ec89c] mt-0.5">
                    Zero Wait Target
                  </div>
                </div>
                <div className="glass-subcard rounded-2xl p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#627696]">
                    {rangeObj.retentionLabel}
                  </div>
                  <div className="text-[18px] font-extrabold text-[#141d30] mt-1 font-mono tabular-nums">
                    {rangeObj.retentionVal}
                  </div>
                  <div className="text-[11px] font-semibold text-[#236dff] mt-0.5">
                    FITP Haripur
                  </div>
                </div>
              </div>

              <div className="glass-subcard rounded-2xl p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-[12px] font-bold tracking-wide text-[#1a2742] uppercase">
                    {rangeObj.channelsTitle}
                  </h4>
                  <span className="text-[11px] font-medium text-[#5f7290]">Share</span>
                </div>

                <div className="space-y-2.5">
                  {rangeObj.channels.map((ch) => (
                    <div key={ch.name} className="space-y-1">
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-medium text-[#1b2740]">{ch.name}</span>
                        <span className="font-bold text-[#141d30] font-mono tabular-nums">
                          {ch.pct}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${ch.pct}%` }}
                          transition={{ duration: 0.45, ease: 'easeOut' }}
                          className={`h-full rounded-full bg-gradient-to-r ${ch.grad}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-subcard rounded-2xl p-3.5">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-[12px] font-bold tracking-wide text-[#1a2742] uppercase">
                    Station Telemetry Insight
                  </h4>
                  <span className="text-[11px] font-semibold text-[#0ec89c]">
                    50:50 Hybrid Active
                  </span>
                </div>
                <p className="text-[12px] leading-relaxed text-[#4f6280]">
                  {rangeObj.insight}
                </p>
              </div>
            </div>

            <div className="pt-3 mt-2">
              <button
                type="button"
                onClick={handleCopySnapshot}
                className="cta-liquid-btn w-full min-h-[46px] rounded-full px-5 py-2.5 flex items-center justify-center gap-2 text-white font-semibold text-[13.5px] cursor-pointer whitespace-nowrap"
              >
                <span>
                  {copiedToast ? 'Snapshot copied!' : 'Copy station analytics snapshot'}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
