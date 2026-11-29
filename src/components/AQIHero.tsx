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
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-950/70 via-rose-950/60 to-slate-900 border border-purple-500/40 p-4 sm:p-5 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30 shrink-0">
                <Layers className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-purple-200 text-sm sm:text-base">Atmospheric Thermal Inversion Active</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    High Ground Exposure
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-purple-200/80 mt-1 max-w-3xl">
                  {inversionWarning.description} Ground-level vehicular soot & biomass smoke cannot rise.
                  <span className="text-amber-300 font-medium ml-1">
                    {inversionWarning.expectedDissipation}
                  </span>
                </p>
              </div>
            </div>
            <button
              onClick={onNavigateToRoutine}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-purple-500 hover:bg-purple-600 text-white transition-all shadow-md shrink-0 whitespace-nowrap"
            >
              Get Inversion Routine →
            </button>
          </div>
        </div>
      )}

      {/* Main AQI Telemetry Card */}
      <div className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 backdrop-blur-xl transition-all ${status.bgColor}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Big AQI Gauge & Classification */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/60 border border-slate-700/60 text-xs text-slate-300 mb-3">
              <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: status.color }} />
              <span>Real-Time Ambient Telemetry • {location.name}</span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-6xl sm:text-7xl font-extrabold tracking-tight text-white font-sans drop-shadow-md">
                {currentPollutants.us_aqi}
              </span>
              <div className="text-left">
                <span className="text-sm uppercase font-semibold text-slate-400 block tracking-wider">US AQI</span>
                <span className="text-xs text-slate-400">PM2.5 Dominant</span>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span 
                className="px-3 py-1 rounded-lg text-sm sm:text-base font-extrabold uppercase tracking-wide text-white shadow-sm"
                style={{ backgroundColor: status.color }}
              >
                {status.category}
              </span>
              <span className="text-xs text-slate-300 bg-slate-900/70 px-2.5 py-1 rounded-lg border border-slate-700/50">
                PM2.5: <strong className="text-white">{currentPollutants.pm2_5} µg/m³</strong>
              </span>
              <span className="text-xs text-slate-300 bg-slate-900/70 px-2.5 py-1 rounded-lg border border-slate-700/50">
                PM10: <strong className="text-white">{currentPollutants.pm10} µg/m³</strong>
              </span>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-md">
              {status.healthAdvice}
            </p>

            {/* Mask & Ventilation Direct Action Tags */}
            <div className="mt-4 pt-4 border-t border-slate-800/80 w-full flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Mask:</strong> {status.maskRecommendation}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Wind className="w-4 h-4 text-cyan-400 shrink-0" />
                <span><strong>Ventilation:</strong> {status.ventilationStatus}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Health Impact & Cigarette Equivalent + Microclimate Weather */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Cigarette Equivalence Meter (Berkeley Earth Model) */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
                    <Cigarette className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Passive Lung Inhalation Toxicity
                    </h4>
                    <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                      Equivalent to <span className="text-rose-400 text-lg sm:text-xl font-extrabold">~{status.cigaretteEquivalent} cigarettes/day</span>
                    </p>
                  </div>
                </div>
                <div className="text-right hidden sm:block">
                  <span className="text-[11px] text-slate-500">Berkeley Earth Formula</span>
                  <div className="text-xs text-emerald-400 font-semibold cursor-pointer hover:underline" onClick={onNavigateToDIY}>
                    Clean Room Hack →
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Breathing today's ambient air unfiltered for 24 hours deposits harmful fine hydrocarbons equivalent to continuous passive cigarette smoking.
              </p>
            </div>

            {/* Golden Ventilation Window Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/50 to-slate-900/90 border border-emerald-500/30 shadow-lg">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <Sun className="w-5 h-5 animate-spin-slow" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      Smart Air Exchange Window
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-white mt-1">
                      {goldenVentilationWindow.start} – {goldenVentilationWindow.end}
                    </h4>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400">Lowest Dip</span>
                  <div className="text-sm font-extrabold text-emerald-400">~{goldenVentilationWindow.lowestPM25} µg/m³</div>
                </div>
              </div>
              <p className="text-xs text-slate-300 mt-2">
                {goldenVentilationWindow.reason} Keep windows locked outside these hours.
              </p>
            </div>

            {/* Microclimate Factors: Temp, Humidity, Wind */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                <div className="flex items-center justify-center gap-1 text-slate-400 text-xs mb-1">
                  <Thermometer className="w-3.5 h-3.5 text-amber-400" />
                  <span>Temperature</span>
                </div>
                <span className="text-sm sm:text-base font-bold text-white">{currentTemp}°C</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                <div className="flex items-center justify-center gap-1 text-slate-400 text-xs mb-1">
                  <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Humidity</span>
                </div>
                <span className="text-sm sm:text-base font-bold text-white">{currentHumidity}%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                <div className="flex items-center justify-center gap-1 text-slate-400 text-xs mb-1">
                  <Wind className="w-3.5 h-3.5 text-teal-400" />
                  <span>Wind Speed</span>
                </div>
                <span className="text-sm sm:text-base font-bold text-white">{currentWindSpeed} km/h</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Pollutant Spectrum Breakdown Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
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
              <div key={item.label} className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all">
                <span className="text-[11px] font-bold text-slate-400 block">{item.label}</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className={`text-base font-extrabold ${isElevated ? 'text-amber-400' : 'text-slate-100'}`}>
                    {item.value}
                  </span>
                  <span className="text-[10px] text-slate-500">{item.unit}</span>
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
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Next 24 Hours Smog & Inversion Scrubber</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Select any hour to inspect predicted particulate peaks and safe outdoor/ventilation windows.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Safe Ventilation
            </span>
            <span className="flex items-center gap-1.5 text-purple-400">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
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
                className={`flex-shrink-0 w-20 p-2.5 rounded-xl border text-center transition-all ${
                  isSelected
                    ? 'bg-emerald-500/20 border-emerald-500 text-white shadow-lg'
                    : h.is_safe_ventilation
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300 hover:bg-emerald-900/30'
                    : h.inversion_risk === 'High'
                    ? 'bg-purple-950/30 border-purple-500/30 text-purple-300 hover:bg-purple-900/30'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <div className="text-[11px] font-semibold text-slate-400">{hourLabel}</div>
                <div className="text-sm font-bold mt-1 text-white">{h.pm2_5}</div>
                <div className="text-[10px] text-slate-500">µg/m³</div>
                <div className="mt-1.5 text-[9px] font-bold">
                  {h.is_safe_ventilation ? (
                    <span className="text-emerald-400">Open Window</span>
                  ) : h.inversion_risk === 'High' ? (
                    <span className="text-purple-400">Trapped Fog</span>
                  ) : (
                    <span className="text-slate-500">Sealed</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Hour Details Strip */}
        <div className="mt-4 p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-bold text-white">
              Selected: {new Date(activeHour.time).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true })}
            </span>
            <span className="text-slate-400">PM2.5: <strong className="text-amber-400">{activeHour.pm2_5} µg/m³</strong></span>
            <span className="text-slate-400">US AQI: <strong className="text-rose-400">{activeHour.us_aqi}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            {activeHour.is_safe_ventilation ? (
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                ✓ Optimal time for 15-min natural fresh air purge
              </span>
            ) : (
              <span className="text-rose-400 font-semibold flex items-center gap-1">
                ⚠️ High ambient toxicity; run mechanical indoor air cleaner
              </span>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};
