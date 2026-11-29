import React, { useState } from 'react';
import { FetchAirQualityResult } from '../services/aqiService';
import { LocationData } from '../types';
import { 
  AlertTriangle, 
  Clock, 
  Wind, 
  Droplets, 
  Thermometer, 
  Flame, 
  ShieldCheck, 
  Cigarette, 
  Info, 
  Sun,
  Activity,
  Layers
} from 'lucide-react';

interface AQIHeroProps {
  data: FetchAirQualityResult;
  location: LocationData;
  onNavigateToRoutine: () => void;
  onNavigateToDIY: () => void;
}

export const AQIHero: React.FC<AQIHeroProps> = ({
  data,
  location,
  onNavigateToRoutine,
  onNavigateToDIY
}) => {
  const { currentPollutants, status, currentTemp, currentHumidity, currentWindSpeed, goldenVentilationWindow, inversionWarning, hourlyForecast } = data;
  const [selectedHourIndex, setSelectedHourIndex] = useState<number>(0);

  const activeHour = hourlyForecast[selectedHourIndex] || hourlyForecast[0];

  return (
    <div className="space-y-6">
      
      {/* Thermal Inversion Warning Banner (if active) */}
      {inversionWarning.active && (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-950/80 via-rose-950/70 to-slate-900 border border-purple-500/40 p-4 sm:p-5 shadow-xl text-white">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30 shrink-0">
                <Layers className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-purple-200 text-sm sm:text-base">Atmospheric Thermal Inversion Active</span>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-rose-500/25 text-rose-300 border border-rose-500/40">
                    High Ground Exposure
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-purple-200/80 mt-1 max-w-3xl leading-relaxed">
                  {inversionWarning.description} Ground-level vehicular soot & smoke are trapped below the cold boundary layer.
                  <span className="text-amber-300 font-bold ml-1">
                    {inversionWarning.expectedDissipation}
                  </span>
                </p>
              </div>
            </div>
            <button
              onClick={onNavigateToRoutine}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-purple-500 hover:bg-purple-600 text-white transition-all shadow-md shrink-0 whitespace-nowrap cursor-pointer"
            >
              Get Inversion Routine →
            </button>
          </div>
        </div>
      )}

      {/* Main AQI Telemetry Card */}
      <div className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 backdrop-blur-xl transition-all shadow-xl ${status.bgColor}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Big AQI Gauge & Classification */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 dark:bg-slate-900/60 border border-slate-300/80 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 mb-3 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full animate-ping" style={{ backgroundColor: status.color }} />
              <span className="font-semibold">Live Telemetry • {location.name}</span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-6xl sm:text-7xl font-black tracking-tight text-slate-900 dark:text-white font-sans drop-shadow-sm">
                {currentPollutants.us_aqi}
              </span>
              <div className="text-left">
                <span className="text-sm uppercase font-extrabold text-slate-500 dark:text-slate-400 block tracking-wider">US AQI</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">PM2.5 Dominant</span>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span 
                className="px-3.5 py-1 rounded-xl text-sm sm:text-base font-black uppercase tracking-wide text-white shadow-md"
                style={{ backgroundColor: status.color }}
              >
                {status.category}
              </span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/70 px-2.5 py-1 rounded-xl border border-slate-300/60 dark:border-slate-700/50 shadow-sm">
                PM2.5: <strong className="text-slate-900 dark:text-white font-black">{currentPollutants.pm2_5} µg/m³</strong>
              </span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/70 px-2.5 py-1 rounded-xl border border-slate-300/60 dark:border-slate-700/50 shadow-sm">
                PM10: <strong className="text-slate-900 dark:text-white font-black">{currentPollutants.pm10} µg/m³</strong>
              </span>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed max-w-md font-medium">
              {status.healthAdvice}
            </p>

            {/* Mask & Ventilation Direct Action Tags */}
            <div className="mt-4 pt-4 border-t border-slate-300/60 dark:border-slate-800/80 w-full flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span><strong>Mask Protocol:</strong> {status.maskRecommendation}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                <Wind className="w-4 h-4 text-cyan-500 shrink-0" />
                <span><strong>Ventilation:</strong> {status.ventilationStatus}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Health Impact & Cigarette Equivalent + Microclimate Weather */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Cigarette Equivalence Meter (Berkeley Earth Model) */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/85 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-md">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-2xl bg-rose-500/20 text-rose-500 border border-rose-500/30">
                    <Cigarette className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Passive Lung Inhalation Toxicity
                    </h4>
                    <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      Equivalent to <span className="text-rose-500 text-lg sm:text-xl font-black">~{status.cigaretteEquivalent} cigarettes/day</span>
                    </p>
                  </div>
                </div>
                <div className="text-right hidden sm:block">
                  <span className="text-[10px] text-slate-400">Berkeley Earth Formula</span>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 font-bold cursor-pointer hover:underline" onClick={onNavigateToDIY}>
                    Clean Room Hack →
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Breathing today's ambient air unfiltered for 24 hours deposits harmful fine hydrocarbons equivalent to continuous passive cigarette smoking.
              </p>
            </div>

            {/* Golden Ventilation Window Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 dark:from-emerald-950/50 via-white/80 dark:via-slate-900/90 to-teal-500/10 dark:to-slate-900/90 border border-emerald-500/30 shadow-md">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-500 border border-emerald-500/30">
                    <Sun className="w-5 h-5 animate-spin-slow" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-500/25">
                      Smart Air Exchange Window
                    </span>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-1">
                      {goldenVentilationWindow.start} – {goldenVentilationWindow.end}
                    </h4>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Lowest Dip</span>
                  <div className="text-sm font-black text-emerald-600 dark:text-emerald-400">~{goldenVentilationWindow.lowestPM25} µg/m³</div>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed font-medium">
                {goldenVentilationWindow.reason} Keep windows locked outside these hours.
              </p>
            </div>

            {/* Microclimate Factors: Temp, Humidity, Wind */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-center shadow-sm">
                <div className="flex items-center justify-center gap-1 text-slate-500 dark:text-slate-400 text-xs mb-1 font-semibold">
                  <Thermometer className="w-3.5 h-3.5 text-amber-500" />
                  <span>Temperature</span>
                </div>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white">{currentTemp}°C</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-center shadow-sm">
                <div className="flex items-center justify-center gap-1 text-slate-500 dark:text-slate-400 text-xs mb-1 font-semibold">
                  <Droplets className="w-3.5 h-3.5 text-cyan-500" />
                  <span>Humidity</span>
                </div>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white">{currentHumidity}%</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-center shadow-sm">
                <div className="flex items-center justify-center gap-1 text-slate-500 dark:text-slate-400 text-xs mb-1 font-semibold">
                  <Wind className="w-3.5 h-3.5 text-teal-500" />
                  <span>Wind Speed</span>
                </div>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white">{currentWindSpeed} km/h</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Pollutant Spectrum Breakdown Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-500" />
            <span>Harmful Pollutant Spectrum</span>
          </h3>
          <span className="text-xs text-slate-500">WHO 24h Guidelines Thresholds</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { label: 'PM2.5', value: currentPollutants.pm2_5, unit: 'µg/m³', limit: '15 µg/m³', desc: 'Fine combustion soot' },
            { label: 'PM10', value: currentPollutants.pm10, unit: 'µg/m³', limit: '45 µg/m³', desc: 'Coarse dust & pollen' },
            { label: 'NO₂', value: currentPollutants.nitrogen_dioxide, unit: 'µg/m³', limit: '25 µg/m³', desc: 'Vehicle exhaust fumes' },
            { label: 'CO', value: Math.round(currentPollutants.carbon_monoxide / 100) / 10, unit: 'mg/m³', limit: '4 mg/m³', desc: 'Incomplete combustion' },
            { label: 'SO₂', value: currentPollutants.sulphur_dioxide, unit: 'µg/m³', limit: '40 µg/m³', desc: 'Industrial emissions' },
            { label: 'O₃', value: currentPollutants.ozone, unit: 'µg/m³', limit: '100 µg/m³', desc: 'Secondary smog oxidizer' },
            { label: 'Dust', value: currentPollutants.dust, unit: 'µg/m³', limit: '50 µg/m³', desc: 'Road & construction' },
          ].map((item) => {
            const isElevated = item.value > 50;
            return (
              <div key={item.label} className="p-3 rounded-2xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all shadow-sm">
                <span className="text-[11px] font-black text-slate-500 dark:text-slate-400 block">{item.label}</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className={`text-base font-black ${isElevated ? 'text-amber-500' : 'text-slate-900 dark:text-slate-100'}`}>
                    {item.value}
                  </span>
                  <span className="text-[10px] text-slate-400">{item.unit}</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-1 truncate" title={item.desc}>
                  {item.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 24-Hour Hourly Smog Forecast Scrubber */}
      <div className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-500" />
              <span>Next 24 Hours Smog & Inversion Scrubber</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select any hour to inspect predicted particulate peaks and safe outdoor/ventilation windows.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Safe Ventilation
            </span>
            <span className="flex items-center gap-1.5 text-purple-600 dark:text-purple-400">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
              Cold Inversion Trap
            </span>
          </div>
        </div>

        {/* Hourly Scroller */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
          {hourlyForecast.slice(0, 24).map((h, idx) => {
            const date = new Date(h.time);
            const hourLabel = date.toLocaleTimeString([], { hour: 'numeric', hour12: true });
            const isSelected = idx === selectedHourIndex;

            return (
              <button
                key={h.time}
                onClick={() => setSelectedHourIndex(idx)}
                className={`flex-shrink-0 w-20 p-2.5 rounded-2xl border text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-500 text-white border-emerald-600 shadow-lg'
                    : h.is_safe_ventilation
                    ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100'
                    : h.inversion_risk === 'High'
                    ? 'bg-purple-50 dark:bg-purple-950/30 border-purple-300 dark:border-purple-500/30 text-purple-700 dark:text-purple-300 hover:bg-purple-100'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                }`}
              >
                <div className={`text-[11px] font-bold ${isSelected ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                  {hourLabel}
                </div>
                <div className={`text-sm font-black mt-1 ${isSelected ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                  {h.pm2_5}
                </div>
                <div className={`text-[10px] ${isSelected ? 'text-emerald-100' : 'text-slate-400'}`}>
                  µg/m³
                </div>
                <div className="mt-1.5 text-[9px] font-black">
                  {h.is_safe_ventilation ? (
                    <span className={isSelected ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}>Open Window</span>
                  ) : h.inversion_risk === 'High' ? (
                    <span className={isSelected ? 'text-white' : 'text-purple-600 dark:text-purple-400'}>Trapped Fog</span>
                  ) : (
                    <span className={isSelected ? 'text-emerald-100' : 'text-slate-400'}>Sealed</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Hour Details Strip */}
        <div className="mt-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-extrabold text-slate-900 dark:text-white">
              Selected: {new Date(activeHour.time).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true })}
            </span>
            <span className="text-slate-500 dark:text-slate-400">PM2.5: <strong className="text-amber-600 dark:text-amber-400 font-extrabold">{activeHour.pm2_5} µg/m³</strong></span>
            <span className="text-slate-500 dark:text-slate-400">US AQI: <strong className="text-rose-600 dark:text-rose-400 font-extrabold">{activeHour.us_aqi}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            {activeHour.is_safe_ventilation ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                ✓ Optimal time for 15-min natural fresh air purge
              </span>
            ) : (
              <span className="text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1">
                ⚠️ High ambient toxicity; run mechanical indoor air cleaner
              </span>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};
