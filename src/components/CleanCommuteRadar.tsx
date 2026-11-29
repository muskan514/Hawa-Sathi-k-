import React, { useState } from 'react';
import { 
  Navigation, 
  MapPin, 
  Bike, 
  Car, 
  Train, 
  ShieldCheck, 
  Leaf, 
  Clock, 
  AlertTriangle, 
  Sparkles,
  ArrowRight,
  TrendingDown,
  Layers
} from 'lucide-react';
import { FetchAirQualityResult } from '../services/aqiService';
import { LocationData } from '../types';

interface CleanCommuteRadarProps {
  aqiData: FetchAirQualityResult;
  location: LocationData;
  isDark: boolean;
}

export const CleanCommuteRadar: React.FC<CleanCommuteRadarProps> = ({
  aqiData,
  location,
  isDark
}) => {
  const [commuteDistanceKm, setCommuteDistanceKm] = useState<number>(14);
  const [routeType, setRouteType] = useState<'mixed' | 'arterial' | 'ring_road'>('mixed');
  const [selectedMode, setSelectedMode] = useState<'metro' | 'car' | 'two_wheeler'>('metro');

  const pm25 = aqiData.currentPollutants.pm2_5;

  // Exposure & Carbon calculation for transit modes
  // Two wheeler: 1.5 m³/h ventilation * time * ambient PM2.5 * 1.35 (proximity to tailpipes)
  // Car: 0.6 m³/h ventilation * time * ambient PM2.5 * 0.45 (cabin recirculation)
  // Metro: 0.7 m³/h ventilation * time * ambient PM2.5 * 0.15 (station/train HVAC filtration)
  const durationHoursTwoWheeler = commuteDistanceKm / 24; // ~24 km/h
  const durationHoursCar = commuteDistanceKm / 18; // traffic ~18 km/h
  const durationHoursMetro = commuteDistanceKm / 32 + 0.15; // 32 km/h + station walks

  const exposureTwoWheelerUg = Math.round(1.5 * durationHoursTwoWheeler * pm25 * 1.35);
  const exposureCarUg = Math.round(0.6 * durationHoursCar * pm25 * 0.45);
  const exposureMetroUg = Math.round(0.7 * durationHoursMetro * pm25 * 0.18);

  const co2TwoWheelerKg = Math.round(commuteDistanceKm * 0.05 * 10) / 10;
  const co2CarKg = Math.round(commuteDistanceKm * 0.18 * 10) / 10;
  const co2MetroKg = Math.round(commuteDistanceKm * 0.015 * 10) / 10;

  const metroExposureSavingsPercent = Math.round(((exposureTwoWheelerUg - exposureMetroUg) / exposureTwoWheelerUg) * 100);
  const metroCO2SavingsKg = Math.round((co2CarKg - co2MetroKg) * 10) / 10;

  return (
    <div className="space-y-6">
      
      {/* Radiant Header Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl border transition-all shadow-xl ${
        isDark 
          ? 'bg-slate-900/90 border-slate-800' 
          : 'bg-white/80 border-slate-200/80 shadow-emerald-500/5'
      }`}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 mb-2">
              <Navigation className="w-3.5 h-3.5 animate-spin-slow" />
              <span>Clean-Air Route & Transit Radar</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              Hyperlocal Safe Commute Optimizer
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Compare direct particulate intake and carbon emissions across travel options in {location.name}. Sidestep dense diesel plumes and traffic stagnation traps.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Current Ambient PM2.5:</span>
            <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
              {pm25} µg/m³
            </span>
          </div>
        </div>
      </div>

      {/* Route & Distance Selector */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/90 border-slate-200'
      }`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          
          {/* Distance Slider */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                <span>One-Way Commute Distance</span>
              </span>
              <span className="text-sm font-extrabold text-cyan-600 dark:text-cyan-400 font-mono">
                {commuteDistanceKm} km
              </span>
            </div>
            <input
              type="range"
              min="3"
              max="40"
              step="1"
              value={commuteDistanceKm}
              onChange={(e) => setCommuteDistanceKm(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>3 km (Neighborhood)</span>
              <span>15 km (City Center)</span>
              <span>40 km (Cross-Metropolitan)</span>
            </div>
          </div>

          {/* Corridor Type */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
              Corridor Traffic Density
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'mixed', label: 'Mixed Arterial', desc: 'Signals & Stop-Go' },
                { id: 'ring_road', label: 'Ring Road / Flyovers', desc: 'Heavy Diesel Trucks' },
                { id: 'arterial', label: 'Inner Tree-lined Roads', desc: 'Microclimate buffer' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setRouteType(item.id as any)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    routeType === item.id
                      ? 'bg-cyan-500/15 border-cyan-500 text-cyan-700 dark:text-cyan-300 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold">{item.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Transit Mode Comparison Cards (3 Columns) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Mode 1: Metro / Electric Corridor (Clean Winner) */}
        <div 
          onClick={() => setSelectedMode('metro')}
          className={`p-6 rounded-3xl border cursor-pointer transition-all relative overflow-hidden flex flex-col justify-between ${
            selectedMode === 'metro'
              ? 'ring-2 ring-emerald-500 bg-gradient-to-br from-emerald-50 dark:from-emerald-950/40 via-white dark:via-slate-900 to-teal-50 dark:to-slate-900 border-emerald-500 shadow-xl'
              : isDark ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700' : 'bg-white/70 border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="absolute top-4 right-4">
            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500 text-white shadow-md">
              ★ Cleanest Choice
            </span>
          </div>

          <div>
            <div className="p-3 w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center mb-4">
              <Train className="w-6 h-6" />
            </div>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Metro & Electric Transit
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Underground / elevated corridor bypassing surface diesel tailpipes.
            </p>

            {/* Metrics */}
            <div className="mt-5 space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Inhaled PM2.5:</span>
                <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                  ~{exposureMetroUg} µg
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Soot Exposure Delta:</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
                  -{metroExposureSavingsPercent}% less soot
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Carbon Emitted:</span>
                <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400">
                  {co2MetroKg} kg CO₂
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Est. Duration:</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  ~{Math.round(durationHoursMetro * 60)} mins
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-emerald-700 dark:text-emerald-300 font-medium">
            ✓ Station air exchange filters out 80%+ coarse tire & asphalt dust.
          </div>
        </div>

        {/* Mode 2: Private Car / Cab */}
        <div 
          onClick={() => setSelectedMode('car')}
          className={`p-6 rounded-3xl border cursor-pointer transition-all relative overflow-hidden flex flex-col justify-between ${
            selectedMode === 'car'
              ? 'ring-2 ring-amber-500 bg-gradient-to-br from-amber-50 dark:from-amber-950/40 via-white dark:via-slate-900 to-yellow-50 dark:to-slate-900 border-amber-500 shadow-xl'
              : isDark ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700' : 'bg-white/70 border-slate-200 hover:border-slate-300'
          }`}
        >
          <div>
            <div className="p-3 w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center justify-center mb-4">
              <Car className="w-6 h-6" />
            </div>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Private Car / Cab
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Enclosed cabin; protection depends heavily on internal recirculation mode.
            </p>

            {/* Metrics */}
            <div className="mt-5 space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Inhaled PM2.5:</span>
                <span className="text-sm font-extrabold text-amber-600 dark:text-amber-400">
                  ~{exposureCarUg} µg
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Tailpipe Risk:</span>
                <span className="text-xs font-bold text-amber-500">
                  Moderate (Idle Traps)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Carbon Emitted:</span>
                <span className="text-xs font-extrabold text-rose-500">
                  {co2CarKg} kg CO₂
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Est. Duration:</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  ~{Math.round(durationHoursCar * 60)} mins
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-amber-700 dark:text-amber-300 font-medium">
            ⚠️ Turn on internal cabin recirculation! Fresh air intake draws exhaust directly from the vehicle ahead.
          </div>
        </div>

        {/* Mode 3: Two-Wheeler / Scooter / Walking */}
        <div 
          onClick={() => setSelectedMode('two_wheeler')}
          className={`p-6 rounded-3xl border cursor-pointer transition-all relative overflow-hidden flex flex-col justify-between ${
            selectedMode === 'two_wheeler'
              ? 'ring-2 ring-rose-500 bg-gradient-to-br from-rose-50 dark:from-rose-950/40 via-white dark:via-slate-900 to-red-50 dark:to-slate-900 border-rose-500 shadow-xl'
              : isDark ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700' : 'bg-white/70 border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="absolute top-4 right-4">
            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-500 text-white shadow-md">
              ⚠️ Extreme Exposure
            </span>
          </div>

          <div>
            <div className="p-3 w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 flex items-center justify-center mb-4">
              <Bike className="w-6 h-6" />
            </div>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Two-Wheeler / Scooter
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Direct lung exposure at tailpipe level in congested traffic corridors.
            </p>

            {/* Metrics */}
            <div className="mt-5 space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Inhaled PM2.5:</span>
                <span className="text-sm font-extrabold text-rose-600 dark:text-rose-400">
                  ~{exposureTwoWheelerUg} µg
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Inhalation Multiplier:</span>
                <span className="text-xs font-bold text-rose-500">
                  3.5x higher than Metro
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Carbon Emitted:</span>
                <span className="text-xs font-extrabold text-amber-500">
                  {co2TwoWheelerKg} kg CO₂
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Est. Duration:</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  ~{Math.round(durationHoursTwoWheeler * 60)} mins
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-rose-700 dark:text-rose-300 font-medium">
            🛑 Fitted N95 / FFP2 respirator with tight nasal pinch clip is 100% non-negotiable.
          </div>
        </div>

      </div>

      {/* Decision Impact Summary Strip */}
      <div className={`p-6 rounded-3xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
        isDark ? 'bg-gradient-to-r from-emerald-950/40 to-slate-900 border-emerald-500/30' : 'bg-emerald-50/90 border-emerald-200'
      }`}>
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20">
            <Leaf className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Green Transit Recommendation for {location.name}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Taking the Metro today eliminates <strong className="text-emerald-600 dark:text-emerald-400">{metroCO2SavingsKg} kg of CO₂</strong> and keeps <strong className="text-emerald-600 dark:text-emerald-400">{(exposureTwoWheelerUg - exposureMetroUg).toLocaleString()} µg of soot</strong> out of your lungs.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-emerald-500 text-white shadow-sm">
            Save {metroExposureSavingsPercent}% Soot
          </span>
        </div>
      </div>

    </div>
  );
};
