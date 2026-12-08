import React, { useState, useEffect } from 'react';
import {
  Sun,
  Zap,
  BatteryCharging,
  RefreshCw,
  Smartphone,
  Truck,
  CheckCircle2,
  Clock,
  Sliders,
  Trash2,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import { SWAP_PROCESS_STEPS } from '../data/projectData';

export interface StationBooking {
  id: string;
  customerName: string;
  vehicleCategory: 'Electric Car' | 'Electric Bike' | 'Electric Scooter' | 'Electric Bus';
  serviceType: 'Fast EV Charging' | 'Compatible Battery Swapping';
  connectorOrPack: string;
  timeSlot: string;
  bayCode: string;
  createdAt: string;
}

export interface SosDispatchRecord {
  id: string;
  driverName: string;
  vehicleType: string;
  locationLandmark: string;
  issueType: string;
  etaMinutes: number;
  createdAt: string;
}

const DEFAULT_BOOKINGS: StationBooking[] = [
  {
    id: 'EE-1042',
    customerName: 'PAF-IAST Campus Shuttle',
    vehicleCategory: 'Electric Bus',
    serviceType: 'Fast EV Charging',
    connectorOrPack: 'High-Output DC Transit CCS2',
    timeSlot: '10:30 AM – 11:00 AM',
    bayCode: 'Transit Bay C-01',
    createdAt: 'Pilot Schedule',
  },
  {
    id: 'EE-1045',
    customerName: 'Haripur Commuter Rider',
    vehicleCategory: 'Electric Bike',
    serviceType: 'Compatible Battery Swapping',
    connectorOrPack: '60V / 35Ah LFP Swappable Pack',
    timeSlot: '11:15 AM (2-Min Target Swap)',
    bayCode: 'Swap Kiosk D-02',
    createdAt: 'Pilot Schedule',
  },
];

export const HybridEnergySimulator: React.FC = () => {
  const [solarCondition, setSolarCondition] = useState<
    'peak-daylight' | 'balanced-50-50' | 'evening-grid-buffer'
  >('balanced-50-50');
  const [activeCars, setActiveCars] = useState<number>(3);
  const [activeTwoWheelers, setActiveTwoWheelers] = useState<number>(5);
  const [activeBuses, setActiveBuses] = useState<number>(1);
  const [activeSwapBays, setActiveSwapBays] = useState<number>(8);

  const carLoadKw = activeCars * 22;
  const twoWheelerLoadKw = activeTwoWheelers * 3.5;
  const busLoadKw = activeBuses * 60;
  const swapBayLoadKw = activeSwapBays * 2.5;
  const totalDemandKw =
    Math.round((carLoadKw + twoWheelerLoadKw + busLoadKw + swapBayLoadKw) * 10) / 10;

  const solarSharePct =
    solarCondition === 'balanced-50-50'
      ? 50
      : solarCondition === 'peak-daylight'
      ? 62
      : 35;
  const gridSharePct = 100 - solarSharePct;

  const solarOutputKw = Math.round(totalDemandKw * (solarSharePct / 100) * 10) / 10;
  const gridOutputKw = Math.round((totalDemandKw - solarOutputKw) * 10) / 10;

  return (
    <div className="liquid-card rounded-[36px] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/80">
        <div>
          <div className="text-xs font-semibold text-[#226bff]">
            Interactive Power Management System (PMS) Simulator
          </div>
          <h3 className="text-xl font-bold text-[#141d30] mt-0.5">
            50% Solar + 50% Grid Hybrid Energy Distribution Model
          </h3>
        </div>

        <div className="glass-pill flex items-center gap-1 p-1.5 rounded-full">
          <button
            type="button"
            onClick={() => setSolarCondition('balanced-50-50')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              solarCondition === 'balanced-50-50'
                ? 'active-tab-pill text-white'
                : 'text-[#526583] hover:text-[#141d30]'
            }`}
          >
            50:50 Design Target
          </button>
          <button
            type="button"
            onClick={() => setSolarCondition('peak-daylight')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              solarCondition === 'peak-daylight'
                ? 'active-tab-pill text-white'
                : 'text-[#526583] hover:text-[#141d30]'
            }`}
          >
            Peak Haripur Noon Sun
          </button>
          <button
            type="button"
            onClick={() => setSolarCondition('evening-grid-buffer')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              solarCondition === 'evening-grid-buffer'
                ? 'active-tab-pill text-white'
                : 'text-[#526583] hover:text-[#141d30]'
            }`}
          >
            Cloudy / Evening Backup
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        <div className="lg:col-span-6 space-y-4">
          <div className="text-xs font-bold text-[#141d30] flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-[#226bff]" />
            <span>Adjust Active Station Vehicle & Battery Bay Load</span>
          </div>

          <div className="space-y-3.5 glass-subcard p-5 rounded-[24px]">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#1b2740] mb-1">
                <span>Electric Cars (22 kW Fast Chargers)</span>
                <span className="font-mono font-bold text-[#226bff] tabular-nums">
                  {activeCars} Cars · {carLoadKw} kW
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={6}
                value={activeCars}
                onChange={(e) => setActiveCars(Number(e.target.value))}
                className="w-full accent-[#226bff] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#1b2740] mb-1">
                <span>Electric Bikes & Scooters (3.5 kW Docks)</span>
                <span className="font-mono font-bold text-[#226bff] tabular-nums">
                  {activeTwoWheelers} Units · {twoWheelerLoadKw} kW
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                value={activeTwoWheelers}
                onChange={(e) => setActiveTwoWheelers(Number(e.target.value))}
                className="w-full accent-[#226bff] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#1b2740] mb-1">
                <span>Electric Buses (60 kW Transit Lane)</span>
                <span className="font-mono font-bold text-[#226bff] tabular-nums">
                  {activeBuses} Bus · {busLoadKw} kW
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={2}
                value={activeBuses}
                onChange={(e) => setActiveBuses(Number(e.target.value))}
                className="w-full accent-[#226bff] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#1b2740] mb-1">
                <span>Monitored Battery Charging Bays (2.5 kW / Pack)</span>
                <span className="font-mono font-bold text-[#226bff] tabular-nums">
                  {activeSwapBays} Packs · {swapBayLoadKw} kW
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={16}
                value={activeSwapBays}
                onChange={(e) => setActiveSwapBays(Number(e.target.value))}
                className="w-full accent-[#226bff] cursor-pointer"
              />
            </div>
          </div>

          <p className="text-xs text-[#5a6a85] leading-relaxed">
            Engineering Note: The 50:50 energy contribution is a proposed design target, subject to engineering design, site conditions at FITP Haripur, and actual energy demand.
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between glass-subcard rounded-[28px] p-5">
          <div>
            <div className="flex items-center justify-between text-xs text-[#5a6a85]">
              <span className="font-semibold text-[#141d30]">
                Power Management System (PMS) Distribution
              </span>
              <span className="font-mono font-bold text-[#226bff] tabular-nums">
                Total Demand: {totalDemandKw} kW
              </span>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-[#0ec89c] font-mono tabular-nums">
                  Solar PV Canopy: {solarSharePct}% ({solarOutputKw} kW)
                </span>
                <span className="text-[#226bff] font-mono tabular-nums">
                  Grid Electricity: {gridSharePct}% ({gridOutputKw} kW)
                </span>
              </div>
              <div className="w-full h-4 bg-white/80 border border-white rounded-full overflow-hidden flex shadow-inner">
                <div
                  style={{ width: `${solarSharePct}%` }}
                  className="bg-gradient-to-r from-[#0ee6be] to-[#11c6e8] h-full transition-all duration-200"
                />
                <div
                  style={{ width: `${gridSharePct}%` }}
                  className="bg-gradient-to-r from-[#2472ff] to-[#4b55f6] h-full transition-all duration-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="p-3.5 rounded-2xl glass-pill">
                <div className="flex items-center gap-2 text-xs text-[#0ec89c] font-bold">
                  <div className="icon-badge-mint w-7 h-7 rounded-full flex items-center justify-center shrink-0">
                    <Sun className="w-3.5 h-3.5 text-[#0ec89c]" />
                  </div>
                  <span>Solar Energy (50%)</span>
                </div>
                <div className="text-lg font-extrabold text-[#141d30] font-mono tabular-nums mt-1.5">
                  {solarOutputKw} kW
                </div>
                <div className="text-[11px] text-[#5a6a85] mt-0.5">
                  Rooftop PV panels generating renewable daylight power
                </div>
              </div>

              <div className="p-3.5 rounded-2xl glass-pill">
                <div className="flex items-center gap-2 text-xs text-[#226bff] font-bold">
                  <div className="icon-badge-blue w-7 h-7 rounded-full flex items-center justify-center shrink-0">
                    <Zap className="w-3.5 h-3.5 text-[#226bff]" />
                  </div>
                  <span>Grid Power (50%)</span>
                </div>
                <div className="text-lg font-extrabold text-[#141d30] font-mono tabular-nums mt-1.5">
                  {gridOutputKw} kW
                </div>
                <div className="text-[11px] text-[#5a6a85] mt-0.5">
                  Utility grid backup ensuring 24/7 uninterrupted output
                </div>
              </div>

              <div className="p-3.5 rounded-2xl glass-pill">
                <div className="flex items-center gap-2 text-xs text-[#141d30] font-bold">
                  <div className="icon-badge-mint w-7 h-7 rounded-full flex items-center justify-center shrink-0">
                    <BatteryCharging className="w-3.5 h-3.5 text-[#0ec89c]" />
                  </div>
                  <span>Battery Storage</span>
                </div>
                <div className="text-sm font-extrabold text-[#141d30] font-mono tabular-nums mt-1.5">
                  Buffer Active · 85% SoC
                </div>
                <div className="text-[11px] text-[#5a6a85] mt-0.5">
                  Stores surplus solar energy to smooth peak vehicle loads
                </div>
              </div>

              <div className="p-3.5 rounded-2xl glass-pill">
                <div className="flex items-center gap-2 text-xs text-[#141d30] font-bold">
                  <div className="icon-badge-blue w-7 h-7 rounded-full flex items-center justify-center shrink-0">
                    <RefreshCw className="w-3.5 h-3.5 text-[#226bff]" />
                  </div>
                  <span>PMS Controller</span>
                </div>
                <div className="text-sm font-extrabold text-[#141d30] font-mono tabular-nums mt-1.5">
                  Auto-Balanced
                </div>
                <div className="text-[11px] text-[#5a6a85] mt-0.5">
                  Prioritizes solar feed before drawing supplemental grid power
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/80 flex items-center justify-between text-xs text-[#5a6a85]">
            <span>Status: Hybrid Inverter Synchronized</span>
            <span className="font-mono font-bold text-[#0ec89c]">Zero Carbon Offset Priority</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SwapProcessSimulator: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [selectedVehicle, setSelectedVehicle] = useState<
    'Electric Bike (60V LFP)' | 'Electric Scooter (48V Li-Ion)' | 'Light EV Rickshaw (72V Dual-Pack)'
  >('Electric Bike (60V LFP)');

  const activeStep = SWAP_PROCESS_STEPS[activeStepIndex];

  return (
    <div className="liquid-card rounded-[36px] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/80">
        <div>
          <div className="text-xs font-semibold text-[#226bff]">
            Interactive 4-Step Battery-Swapping Walkthrough
          </div>
          <h3 className="text-xl font-bold text-[#141d30] mt-0.5">
            A Simple Battery-Swapping Experience (2-Minute Pilot Target)
          </h3>
        </div>

        <div className="glass-pill flex flex-wrap items-center gap-1 p-1.5 rounded-full">
          {(
            [
              'Electric Bike (60V LFP)',
              'Electric Scooter (48V Li-Ion)',
              'Light EV Rickshaw (72V Dual-Pack)',
            ] as const
          ).map((veh) => (
            <button
              key={veh}
              type="button"
              onClick={() => setSelectedVehicle(veh)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                selectedVehicle === veh
                  ? 'active-tab-pill text-white'
                  : 'text-[#526583] hover:text-[#141d30]'
              }`}
            >
              {veh}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6">
        {SWAP_PROCESS_STEPS.map((step, index) => {
          const isCurrent = index === activeStepIndex;
          return (
            <button
              key={step.stepNumber}
              type="button"
              onClick={() => setActiveStepIndex(index)}
              className={`text-left p-5 rounded-[24px] transition-all cursor-pointer ${
                isCurrent
                  ? 'active-tab-pill text-white shadow-lg'
                  : 'glass-subcard text-[#141d30] hover:bg-white/80'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={isCurrent ? 'text-white font-bold' : 'text-[#226bff] font-bold'}>
                  {step.code}
                </span>
                <span className={isCurrent ? 'text-blue-100' : 'text-[#5a6a85]'}>
                  {step.durationEstimate}
                </span>
              </div>
              <div className="font-bold text-base mt-2">{step.title}</div>
              <p
                className={`text-xs mt-1.5 leading-relaxed ${
                  isCurrent ? 'text-blue-50' : 'text-[#526583]'
                }`}
              >
                {step.description}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-5 p-5 rounded-[24px] glass-subcard flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5a6a85]">
            <span className="font-mono font-bold text-[#226bff]">
              {activeStep.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>Vehicle Profile: {selectedVehicle}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              Target Window: {activeStep.durationEstimate}
            </span>
          </div>
          <h4 className="text-base font-bold text-[#141d30] mt-1">
            {activeStep.title} — Technical & Safety Verification
          </h4>
          <p className="text-xs text-[#526583] mt-1">{activeStep.technicalNote}</p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              setActiveStepIndex((prev) =>
                prev > 0 ? prev - 1 : SWAP_PROCESS_STEPS.length - 1
              )
            }
            className="glass-pill px-4 py-2 text-xs font-semibold text-[#1e2d49] rounded-full hover:bg-white/80 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Previous Step
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveStepIndex((prev) => (prev + 1) % SWAP_PROCESS_STEPS.length)
            }
            className="cta-liquid-btn px-5 py-2 text-xs font-semibold text-white rounded-full whitespace-nowrap shrink-0 cursor-pointer"
          >
            {activeStepIndex === SWAP_PROCESS_STEPS.length - 1 ? 'Restart Cycle' : 'Next Step'}
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-[#5a6a85]">
        <Clock className="w-3.5 h-3.5 text-[#0ec89c] shrink-0" />
        <span>
          Our target: A two-minute battery exchange process to be tested during the pilot phase. This is a target, not a guaranteed service time.
        </span>
      </div>
    </div>
  );
};

export const AppBookingAndSosSimulator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'booking' | 'sos'>('booking');

  const [bookings, setBookings] = useState<StationBooking[]>(() => {
    try {
      const saved = localStorage.getItem('electra_exchange_bookings');
      return saved ? JSON.parse(saved) : DEFAULT_BOOKINGS;
    } catch {
      return DEFAULT_BOOKINGS;
    }
  });
  const [customerName, setCustomerName] = useState('');
  const [vehicleCategory, setVehicleCategory] =
    useState<StationBooking['vehicleCategory']>('Electric Car');
  const [serviceType, setServiceType] =
    useState<StationBooking['serviceType']>('Fast EV Charging');
  const [timeSlot, setTimeSlot] = useState('12:00 PM – 12:30 PM');
  const [bookingMessage, setBookingMessage] = useState<string | null>(null);

  const [sosRecords, setSosRecords] = useState<SosDispatchRecord[]>([]);
  const [sosDriverName, setSosDriverName] = useState('');
  const [sosVehicle, setSosVehicle] = useState('Electric Bike / Scooter');
  const [sosLocation, setSosLocation] = useState('Khanpur Road near PAF-IAST Gate');
  const [sosIssue, setSosIssue] = useState(
    'Depleted Compatible Battery — Request Mobile Swap'
  );
  const [sosConfirmation, setSosConfirmation] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('electra_exchange_bookings', JSON.stringify(bookings));
    } catch {
      // ignore storage errors
    }
  }, [bookings]);

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = customerName.trim() || 'EV Guest Driver';
    const isSwap = serviceType === 'Compatible Battery Swapping';
    const connectorOrPack = isSwap
      ? vehicleCategory === 'Electric Scooter'
        ? '48V Swappable Lithium Pack'
        : '60V / 72V Compatible Swappable Pack'
      : vehicleCategory === 'Electric Bus'
      ? 'High-Output Transit DC CCS2'
      : vehicleCategory === 'Electric Car'
      ? 'CCS2 / Type 2 Fast Charger'
      : 'Two-Wheeler Rapid DC Dock';

    const bayCode = isSwap
      ? 'Swap Kiosk D-01'
      : vehicleCategory === 'Electric Bus'
      ? 'Transit Bay C-01'
      : vehicleCategory === 'Electric Car'
      ? 'Fast Bay B-03'
      : 'Two-Wheeler Dock B-06';

    const newBooking: StationBooking = {
      id: `EE-${Math.floor(1100 + Math.random() * 8900)}`,
      customerName: cleanName,
      vehicleCategory,
      serviceType,
      connectorOrPack,
      timeSlot,
      bayCode,
      createdAt: 'Confirmed Just Now',
    };

    setBookings((prev) => [newBooking, ...prev]);
    setCustomerName('');
    setBookingMessage(
      `Booking ${newBooking.id} confirmed for ${newBooking.vehicleCategory} (${newBooking.serviceType}) at ${newBooking.bayCode}.`
    );
  };

  const handleRemoveBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const handleRequestSos = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanDriver = sosDriverName.trim() || 'EV Commuter';
    const newSos: SosDispatchRecord = {
      id: `SOS-${Math.floor(200 + Math.random() * 799)}`,
      driverName: cleanDriver,
      vehicleType: sosVehicle,
      locationLandmark: sosLocation,
      issueType: sosIssue,
      etaMinutes: 14,
      createdAt: 'Dispatched from FITP Haripur Station',
    };
    setSosRecords((prev) => [newSos, ...prev]);
    setSosDriverName('');
    setSosConfirmation(
      `SOS Mobile Assistance Van (${newSos.id}) simulated dispatch to ${newSos.locationLandmark}. Estimated arrival: ${newSos.etaMinutes} mins.`
    );
  };

  return (
    <div className="liquid-card rounded-[36px] overflow-hidden p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/80">
        <div>
          <div className="text-xs text-[#226bff] font-semibold">
            Proposed Mobile Application & Roadside Support Demo
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-[#141d30] mt-0.5">
            Electra Exchange App — Slot Booking & SOS Mobile Van Simulator
          </h3>
        </div>

        <div className="glass-pill flex items-center gap-1 p-1.5 rounded-full">
          <button
            type="button"
            onClick={() => setActiveTab('booking')}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'booking'
                ? 'active-tab-pill text-white'
                : 'text-[#526583] hover:text-[#141d30]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>App Slot Booking</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('sos')}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'sos'
                ? 'active-tab-pill text-white'
                : 'text-[#526583] hover:text-[#141d30]'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>SOS Mobile Van Assistance</span>
          </button>
        </div>
      </div>

      {activeTab === 'booking' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          <form onSubmit={handleCreateBooking} className="lg:col-span-5 space-y-4">
            <div className="text-sm font-bold text-[#141d30]">
              Reserve Charging or Battery-Swapping Slot
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                Driver or Fleet Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g., Qamar Niaz / PAF-IAST Student"
                className="w-full px-4 py-2.5 text-sm glass-pill rounded-2xl text-[#141d30] placeholder:text-[#5a6a85]/70 focus:outline-none focus:ring-2 focus:ring-[#226bff]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                  Vehicle Category
                </label>
                <select
                  value={vehicleCategory}
                  onChange={(e) =>
                    setVehicleCategory(e.target.value as StationBooking['vehicleCategory'])
                  }
                  className="w-full px-3.5 py-2.5 text-xs font-semibold glass-pill rounded-2xl text-[#141d30] focus:outline-none focus:ring-2 focus:ring-[#226bff]"
                >
                  <option value="Electric Car">Electric Car</option>
                  <option value="Electric Bike">Electric Bike</option>
                  <option value="Electric Scooter">Electric Scooter</option>
                  <option value="Electric Bus">Electric Bus</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                  Station Service
                </label>
                <select
                  value={serviceType}
                  onChange={(e) =>
                    setServiceType(e.target.value as StationBooking['serviceType'])
                  }
                  className="w-full px-3.5 py-2.5 text-xs font-semibold glass-pill rounded-2xl text-[#141d30] focus:outline-none focus:ring-2 focus:ring-[#226bff]"
                >
                  <option value="Fast EV Charging">Fast EV Charging</option>
                  <option value="Compatible Battery Swapping">
                    Compatible Battery Swapping
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                Preferred Arrival Slot (FITP Haripur Station)
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs font-semibold glass-pill rounded-2xl text-[#141d30] focus:outline-none focus:ring-2 focus:ring-[#226bff]"
              >
                <option value="10:00 AM – 10:30 AM">10:00 AM – 10:30 AM (Peak Solar)</option>
                <option value="12:00 PM – 12:30 PM">12:00 PM – 12:30 PM (Peak Solar)</option>
                <option value="02:30 PM – 03:00 PM">02:30 PM – 03:00 PM (50:50 Hybrid)</option>
                <option value="05:00 PM – 05:30 PM">05:00 PM – 05:30 PM (Evening Commute)</option>
              </select>
            </div>

            <button
              type="submit"
              className="cta-liquid-btn w-full py-3 px-5 text-xs font-semibold text-white rounded-full whitespace-nowrap cursor-pointer"
            >
              Confirm Station Slot Booking
            </button>

            {bookingMessage && (
              <div className="p-3.5 rounded-2xl glass-pill text-xs text-[#141d30] flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0ec89c] shrink-0 mt-0.5" />
                <span>{bookingMessage}</span>
              </div>
            )}
          </form>

          <div className="lg:col-span-7 flex flex-col justify-between glass-subcard rounded-[28px] p-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-[#141d30]">
                  Live Station Bay Availability & Active Bookings
                </span>
                <span className="text-xs font-mono font-bold text-[#226bff] tabular-nums">
                  {bookings.length} Reserved Slots
                </span>
              </div>

              <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1 glass-scroll">
                {bookings.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 glass-pill rounded-2xl flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5a6a85]">
                        <span className="font-mono font-bold text-[#226bff]">
                          {item.id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#141d30]">{item.bayCode}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.timeSlot}</span>
                      </div>
                      <div className="text-sm font-bold text-[#141d30] mt-0.5">
                        {item.customerName} — {item.vehicleCategory}
                      </div>
                      <div className="text-xs text-[#526583] mt-0.5">
                        {item.serviceType} · {item.connectorOrPack}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveBooking(item.id)}
                      title="Cancel Booking"
                      className="p-2 text-[#5a6a85] hover:text-red-600 rounded-full hover:bg-white/60 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/80 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5a6a85]">
              <span>Charged Swappable Packs in Stock: 14 / 16 Ready</span>
              <span className="font-semibold text-[#0ec89c]">Solar Lounge & Café: Open</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          <form onSubmit={handleRequestSos} className="lg:col-span-5 space-y-4">
            <div className="text-sm font-bold text-[#141d30] flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-[#226bff]" />
              <span>Request SOS Roadside EV Assistance Van</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                Driver Name
              </label>
              <input
                type="text"
                value={sosDriverName}
                onChange={(e) => setSosDriverName(e.target.value)}
                placeholder="e.g., Hamza Pervaiz"
                className="w-full px-4 py-2.5 text-sm glass-pill rounded-2xl text-[#141d30] placeholder:text-[#5a6a85]/70 focus:outline-none focus:ring-2 focus:ring-[#226bff]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                Location along Haripur / Khanpur Road Corridor
              </label>
              <select
                value={sosLocation}
                onChange={(e) => setSosLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs font-semibold glass-pill rounded-2xl text-[#141d30] focus:outline-none focus:ring-2 focus:ring-[#226bff]"
              >
                <option value="Khanpur Road near PAF-IAST Gate">
                  Khanpur Road near PAF-IAST Gate (2.1 km)
                </option>
                <option value="Mang Interchange, Haripur">
                  Mang Interchange, Haripur (4.5 km)
                </option>
                <option value="Haripur Main GT Road Junction">
                  Haripur Main GT Road Junction (8.8 km)
                </option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                  Vehicle Type
                </label>
                <select
                  value={sosVehicle}
                  onChange={(e) => setSosVehicle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs font-semibold glass-pill rounded-2xl text-[#141d30] focus:outline-none focus:ring-2 focus:ring-[#226bff]"
                >
                  <option value="Electric Bike / Scooter">Electric Bike / Scooter</option>
                  <option value="Electric Passenger Car">Electric Passenger Car</option>
                  <option value="Electric Three-Wheeler">Electric Three-Wheeler</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1b2740] mb-1">
                  Support Needed
                </label>
                <select
                  value={sosIssue}
                  onChange={(e) => setSosIssue(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs font-semibold glass-pill rounded-2xl text-[#141d30] focus:outline-none focus:ring-2 focus:ring-[#226bff]"
                >
                  <option value="Depleted Compatible Battery — Request Mobile Swap">
                    Mobile Battery Swap Delivery
                  </option>
                  <option value="Zero Range — Portable Emergency DC Booster">
                    Portable Emergency DC Boost
                  </option>
                  <option value="Connector / BMS Diagnostic Check">
                    BMS & Safety Inspection
                  </option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="cta-liquid-btn w-full py-3 px-5 text-xs font-semibold text-white rounded-full whitespace-nowrap cursor-pointer"
            >
              Simulate SOS Mobile Van Dispatch
            </button>

            {sosConfirmation && (
              <div className="p-3.5 rounded-2xl glass-pill text-xs text-[#141d30] flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0ec89c] shrink-0 mt-0.5" />
                <span>{sosConfirmation}</span>
              </div>
            )}
          </form>

          <div className="lg:col-span-7 glass-subcard rounded-[28px] p-5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-[#141d30]">
                Proposed Electra Exchange SOS Mobile Van Capabilities
              </div>
              <p className="text-xs text-[#526583] mt-1 leading-relaxed">
                Our proposed SOS Mobile Van provides roadside support for customers facing EV-related range depletion or technical problems around Mang, Khanpur Road, and Haripur.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 mt-4">
                <div className="p-3 glass-pill rounded-2xl">
                  <div className="text-xs font-bold text-[#226bff]">
                    Mobile Battery Delivery
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#526583] mt-1">
                    Carries charged 48V, 60V, and 72V compatible packs for roadside swaps.
                  </div>
                </div>
                <div className="p-3 glass-pill rounded-2xl">
                  <div className="text-xs font-bold text-[#0ec89c]">
                    Emergency EV Booster
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#526583] mt-1">
                    Provides emergency range boost so passenger EVs can reach our station.
                  </div>
                </div>
                <div className="p-3 glass-pill rounded-2xl col-span-2 sm:col-span-1">
                  <div className="text-xs font-bold text-[#226bff]">
                    Trained Safety Crew
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#526583] mt-1">
                    Equipped with BMS diagnostic tools and Class-D EV fire safety gear.
                  </div>
                </div>
              </div>

              {sosRecords.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/80 space-y-2">
                  <div className="text-xs font-bold text-[#141d30]">
                    Recent Simulated SOS Dispatches
                  </div>
                  {sosRecords.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-3 glass-pill rounded-2xl flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-mono font-bold text-[#226bff]">
                          {rec.id}
                        </span>
                        <span className="mx-1.5">·</span>
                        <span className="font-semibold text-[#141d30]">
                          {rec.driverName} ({rec.vehicleType})
                        </span>
                        <div className="text-[#526583] mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#0ec89c]" />
                          <span>
                            {rec.locationLandmark} — {rec.issueType}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono font-bold text-[#0ec89c] shrink-0 tabular-nums">
                        ETA {rec.etaMinutes} min
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-white/80 flex items-center justify-between text-xs text-[#5a6a85]">
              <span>Coverage Corridor: FITP PAF-IAST · Khanpur Road · Haripur</span>
              <span className="font-mono font-semibold text-[#226bff]">Proposed Service Feature</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
