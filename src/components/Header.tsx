import React from 'react';
import { 
  Wind, 
  MapPin, 
  Key, 
  Sparkles, 
  ShieldAlert, 
  Award, 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon,
  Navigation,
  Stethoscope,
  Users
} from 'lucide-react';
import { LocationData, AQIStatus } from '../types';
import { PRESET_LOCATIONS } from '../services/aqiService';

interface HeaderProps {
  currentLocation: LocationData;
  onSelectLocation: (loc: LocationData) => void;
  aqiStatus: AQIStatus;
  usAqi: number;
  onOpenApiKeyModal: () => void;
  hasApiKey: boolean;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  activeTab: string;
  onChangeTab: (tab: string) => void;
  todayCO2Saved: number;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLocation,
  onSelectLocation,
  aqiStatus,
  usAqi,
  onOpenApiKeyModal,
  hasApiKey,
  voiceEnabled,
  onToggleVoice,
  activeTab,
  onChangeTab,
  todayCO2Saved,
  isDark,
  onToggleTheme
}) => {
  return (
    <header className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${
      isDark ? 'bg-slate-950/85 border-slate-800/80' : 'bg-white/85 border-slate-200/90 shadow-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => onChangeTab('overview')}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-500/25 ring-2 ring-emerald-400/40 transform hover:scale-105 transition-transform">
              <Wind className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
                  Hawa Sathi
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                  हवा साथी
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 hidden sm:block font-medium">
                AI Smog Shield & Clean-Air Community Companion
              </p>
            </div>
          </div>

          {/* Location Selector & Real-Time AQI Pill */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative group">
              <div className={`flex items-center gap-1.5 border rounded-xl px-3 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isDark 
                  ? 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-200' 
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700'
              }`}>
                <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                <span className="max-w-[110px] sm:max-w-none truncate">{currentLocation.name}</span>
                <span className="text-slate-400 text-xs">▼</span>
              </div>
              <div className={`absolute right-0 mt-1 w-64 border rounded-2xl shadow-2xl p-1.5 hidden group-hover:block z-50 max-h-80 overflow-y-auto ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <div className="text-[11px] font-bold text-slate-400 px-2 py-1.5 uppercase tracking-wider flex items-center justify-between border-b border-slate-200 dark:border-slate-800 mb-1">
                  <span>Select Region</span>
                  <span className="text-[10px] text-emerald-500 font-extrabold">Live AQI</span>
                </div>
                {PRESET_LOCATIONS.map((loc) => (
                  <button
                    key={loc.name}
                    onClick={() => onSelectLocation(loc)}
                    className={`w-full text-left px-2.5 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                      loc.name === currentLocation.name
                        ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 font-bold'
                        : isDark
                        ? 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <div>
                      <div className="font-semibold">{loc.name}</div>
                      {loc.state && <div className="text-[10px] text-slate-400">{loc.state}</div>}
                    </div>
                    <span className="text-[10px] text-slate-400 shrink-0 ml-2">{loc.country}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live AQI Badge */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all shadow-sm ${aqiStatus.bgColor}`}>
              <ShieldAlert className="w-4 h-4" style={{ color: aqiStatus.color }} />
              <span className="text-slate-700 dark:text-slate-300 hidden md:inline">AQI</span>
              <span className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base">{usAqi}</span>
              <span className={`text-[10px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shadow-sm ${aqiStatus.textColor} bg-white/80 dark:bg-slate-900/80`}>
                {aqiStatus.category}
              </span>
            </div>
          </div>

          {/* Action Buttons: Theme Toggle, Voice Toggle, API Key */}
          <div className="flex items-center gap-2">
            
            {/* Impact Pill */}
            {todayCO2Saved > 0 && (
              <div className="hidden xl:flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 px-2.5 py-1 rounded-xl text-xs font-bold">
                <Award className="w-3.5 h-3.5 text-emerald-500" />
                <span>-{todayCO2Saved}kg CO₂</span>
              </div>
            )}

            {/* Theme Toggle Button (Light/Dark Mode) */}
            <button
              onClick={onToggleTheme}
              title={isDark ? 'Switch to Radiant Daylight Mode' : 'Switch to Cosmic Smog Mode'}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800'
                  : 'bg-amber-50 border-amber-200 text-amber-600 hover:bg-amber-100 shadow-sm'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4 animate-spin-slow" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Voice Audio Readout Toggle */}
            <button
              onClick={onToggleVoice}
              title={voiceEnabled ? 'Mute AI Voice Guidance' : 'Enable AI Voice Guidance'}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                voiceEnabled
                  ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-600 dark:text-cyan-300'
                  : isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-700'
              }`}
            >
              {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* GenAI Settings Modal Toggle */}
            <button
              onClick={onOpenApiKeyModal}
              title="Configure Google Gemini API"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                hasApiKey
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25'
                  : isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Key className="w-3.5 h-3.5 text-emerald-500" />
              <span className="hidden sm:inline">{hasApiKey ? 'Gemini Active' : 'Gemini Key'}</span>
              <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />
            </button>
          </div>

        </div>

        {/* Enhanced Navigation Tabs Strip */}
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5 scrollbar-none border-t border-slate-200/80 dark:border-slate-800/60 text-xs sm:text-sm">
          {[
            { id: 'overview', label: 'Smog Telemetry & Forecast' },
            { id: 'routine', label: 'AI Daily Routine' },
            { id: 'commute', label: 'Clean-Air Route Radar' },
            { id: 'health', label: 'Lung Health & Symptoms' },
            { id: 'community', label: 'Community Smog Hub' },
            { id: 'diy', label: 'IAQ Hacks & DIY Purifier' },
            { id: 'multimodal', label: 'Vision Room Audit' },
            { id: 'impact', label: 'Impact Simulator' },
            { id: 'chat', label: 'Ask Hawa Sathi' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onChangeTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/20'
                    : isDark
                    ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};
