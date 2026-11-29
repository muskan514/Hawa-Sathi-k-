import React from 'react';
import { Wind, MapPin, Key, Sparkles, ShieldAlert, Award, Volume2, VolumeX } from 'lucide-react';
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
  todayCO2Saved
}) => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/85 border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onChangeTab('overview')}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-700 flex items-center justify-center shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400/30">
              <Wind className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  Hawa Sathi
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  हवा साथी
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                AI Smog Shield & Clean-Air Community Companion
              </p>
            </div>
          </div>

          {/* Location Selector & Real-Time AQI Pill */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative group">
              <div className="flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-xl px-3 py-1.5 text-xs sm:text-sm text-slate-200 transition-all cursor-pointer">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-medium max-w-[100px] sm:max-w-none truncate">{currentLocation.name}</span>
                <span className="text-slate-500 text-xs">▼</span>
              </div>
              <div className="absolute right-0 mt-1 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 hidden group-hover:block z-50 max-h-80 overflow-y-auto">
                <div className="text-[11px] font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider flex items-center justify-between">
                  <span>Select Location</span>
                  <span className="text-[10px] text-emerald-400">Live AQI</span>
                </div>
                {PRESET_LOCATIONS.map((loc) => (
                  <button
                    key={loc.name}
                    onClick={() => onSelectLocation(loc)}
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                      loc.name === currentLocation.name
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    <div>
                      <div className="font-semibold">{loc.name}</div>
                      {loc.state && <div className="text-[10px] text-slate-400">{loc.state}</div>}
                    </div>
                    <span className="text-[10px] text-slate-500 shrink-0 ml-2">{loc.country}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live AQI Badge */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${aqiStatus.bgColor}`}>
              <ShieldAlert className="w-4 h-4" style={{ color: aqiStatus.color }} />
              <span className="text-slate-300 hidden md:inline">AQI</span>
              <span className="font-bold text-white text-sm sm:text-base">{usAqi}</span>
              <span className={`text-[11px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${aqiStatus.textColor} bg-slate-900/60`}>
                {aqiStatus.category}
              </span>
            </div>
          </div>

          {/* Action Buttons: Voice Toggle & API Key */}
          <div className="flex items-center gap-2">
            {/* Impact Chip */}
            {todayCO2Saved > 0 && (
              <div className="hidden lg:flex items-center gap-1.5 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 px-2.5 py-1 rounded-lg text-xs font-medium">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>-{todayCO2Saved}kg CO₂</span>
              </div>
            )}

            {/* Voice Audio Readout Toggle */}
            <button
              onClick={onToggleVoice}
              title={voiceEnabled ? 'Mute AI Voice Readout' : 'Enable AI Voice Guidance'}
              className={`p-2 rounded-xl border transition-all ${
                voiceEnabled
                  ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* GenAI Settings Modal Toggle */}
            <button
              onClick={onOpenApiKeyModal}
              title="Configure Google Gemini API"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                hasApiKey
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <Key className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">{hasApiKey ? 'Gemini 1.5 Active' : 'Gemini Key'}</span>
              <Sparkles className="w-3 h-3 text-amber-400" />
            </button>
          </div>

        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5 scrollbar-none border-t border-slate-800/40 text-xs sm:text-sm">
          {[
            { id: 'overview', label: 'Smog Telemetry & Forecast' },
            { id: 'routine', label: 'AI Daily Routine Optimizer' },
            { id: 'diy', label: 'Low-Cost IAQ Hacks & DIY Purifier' },
            { id: 'multimodal', label: 'Vision Room & Filter Audit' },
            { id: 'impact', label: 'Personal Impact & Simulator' },
            { id: 'chat', label: 'Ask Hawa Sathi (AI Chat)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => onChangeTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

      </div>
    </header>
  );
};
