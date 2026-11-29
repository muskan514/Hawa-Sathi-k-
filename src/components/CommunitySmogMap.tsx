import React, { useState } from 'react';
import { 
  Users, 
  MapPin, 
  Flame, 
  ShieldCheck, 
  Share2, 
  Copy, 
  Check, 
  Sparkles, 
  AlertCircle,
  Award,
  Send,
  Building,
  BellRing
} from 'lucide-react';
import { LocationData } from '../types';
import { FetchAirQualityResult } from '../services/aqiService';
import confetti from 'canvas-confetti';

interface CommunitySmogMapProps {
  location: LocationData;
  aqiData: FetchAirQualityResult;
  isDark: boolean;
}

interface IncidentReport {
  id: string;
  type: 'garbage_fire' | 'construction_dust' | 'clean_shelter' | 'mist_cannon';
  title: string;
  wardOrArea: string;
  reportedTime: string;
  status: 'Investigating' | 'Squad Dispatched' | 'Resolved / Active';
  upvotes: number;
}

export const CommunitySmogMap: React.FC<CommunitySmogMapProps> = ({
  location,
  aqiData,
  isDark
}) => {
  const [pledgesCount, setPledgesCount] = useState(1482);
  const [hasPledged, setHasPledged] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  // Dynamic incident reports based on city
  const isBangalore = location.name.includes('Bengaluru') || location.name.includes('Bangalore');
  
  const [incidents, setIncidents] = useState<IncidentReport[]>([
    {
      id: '1',
      type: 'garbage_fire',
      title: 'Open plastic/leaf burning near perimeter fence',
      wardOrArea: isBangalore ? 'Bellandur Lake Perimeter, Ward 150' : 'Ghazipur Border, Sector 62',
      reportedTime: '35 mins ago',
      status: 'Squad Dispatched',
      upvotes: 42
    },
    {
      id: '2',
      type: 'construction_dust',
      title: 'Uncovered aggregate demolition without water misting',
      wardOrArea: isBangalore ? 'Outer Ring Road (Near Kadubeesanahalli)' : 'Noida Sector 75 Expressway',
      reportedTime: '1 hour ago',
      status: 'Investigating',
      upvotes: 28
    },
    {
      id: '3',
      type: 'mist_cannon',
      title: 'Municipal Anti-Smog Water Cannon Sprinkling Active',
      wardOrArea: isBangalore ? 'Silk Board Junction Flyover' : 'ITO / Vikas Marg Junction',
      reportedTime: '2 hours ago',
      status: 'Resolved / Active',
      upvotes: 65
    },
    {
      id: '4',
      type: 'clean_shelter',
      title: 'Community Clean-Air Sanctuary (Filtered Hall for Seniors)',
      wardOrArea: isBangalore ? 'Indiranagar Club Community Hall' : 'Lodhi Road Community Center',
      reportedTime: 'All day',
      status: 'Resolved / Active',
      upvotes: 110
    }
  ]);

  const handlePledge = () => {
    if (!hasPledged) {
      setPledgesCount(pledgesCount + 1);
      setHasPledged(true);
      try {
        confetti({
          particleCount: 80,
          spread: 90,
          origin: { y: 0.6 }
        });
      } catch {}
    }
  };

  const handleUpvote = (id: string) => {
    setIncidents(incidents.map(inc => inc.id === id ? { ...inc, upvotes: inc.upvotes + 1 } : inc));
  };

  const generateRWANotice = () => {
    return `📢 *URGENT CLEAN AIR ADVISORY FOR RESIDENTS (${location.name.toUpperCase()})* 📢
⚠️ *Current AQI*: ${aqiData.currentPollutants.us_aqi} (${aqiData.status.category}) | PM2.5: ${aqiData.currentPollutants.pm2_5} µg/m³

Dear Neighbors & Resident Welfare Committee,
Due to winter atmospheric smog and inversion traps, please observe the following immediate measures:
1. 🚫 *Strictly Zero Leaf/Garbage Burning*: Do not allow garden waste or swept leaves to be burned anywhere on premises.
2. 🚗 *No Idle Engine Parking*: Request all cabs and delivery riders to turn off vehicle ignitions while waiting inside society gates.
3. 🪟 *Golden Window Ventilation*: Open apartment windows only between *${aqiData.goldenVentilationWindow.start} to ${aqiData.goldenVentilationWindow.end}* when solar convection dips ground soot.
4. 👶 *Children & Senior Alert*: Avoid early morning runs and open playground exposure before 9:00 AM.

Let us keep our community breathing safe air!
— *Issued via Hawa Sathi Community Clean Air Watchdog*`;
  };

  const handleCopyNotice = () => {
    navigator.clipboard.writeText(generateRWANotice());
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2500);
  };

  return (
    <div className="space-y-6">
      
      {/* Radiant Header Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl border transition-all shadow-xl ${
        isDark 
          ? 'bg-slate-900/90 border-slate-800' 
          : 'bg-white/80 border-slate-200/80 shadow-teal-500/5'
      }`}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 mb-2">
              <Users className="w-3.5 h-3.5" />
              <span>Crowdsourced Community Clean Air Watchdog</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              Community Smog Radar & Action Hub
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Clean air is a collective effort. Monitor citizen-reported emission hotspots in {location.name}, access community air shelters, and mobilize neighborhood action.
            </p>
          </div>

          {/* Clean Air Pledge Widget */}
          <div className={`p-4 rounded-2xl border text-center shrink-0 min-w-[200px] ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-teal-50 border-teal-200'
          }`}>
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 block">
              Citizen Clean Air Pledges
            </span>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {pledgesCount.toLocaleString()}
            </div>
            <button
              onClick={handlePledge}
              disabled={hasPledged}
              className={`mt-2 w-full py-1.5 px-3 rounded-xl text-xs font-bold transition-all shadow-sm ${
                hasPledged
                  ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                  : 'bg-teal-500 hover:bg-teal-600 text-white cursor-pointer'
              }`}
            >
              {hasPledged ? '✓ You Pledged Today!' : 'Take Clean Air Pledge →'}
            </button>
          </div>
        </div>
      </div>

      {/* 2-Column Layout: Active Hotspots & WhatsApp RWA Notice Drafter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Active Incident List (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-500" />
              <span>Active Neighborhood Alerts in {location.name}</span>
            </h3>
            <span className="text-xs text-slate-400">Live Community Feed</span>
          </div>

          <div className="space-y-3">
            {incidents.map((inc) => (
              <div 
                key={inc.id}
                className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                  isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2.5 rounded-xl shrink-0 ${
                    inc.type === 'garbage_fire'
                      ? 'bg-rose-500/15 text-rose-500'
                      : inc.type === 'construction_dust'
                      ? 'bg-amber-500/15 text-amber-500'
                      : 'bg-emerald-500/15 text-emerald-500'
                  }`}>
                    {inc.type === 'garbage_fire' ? <Flame className="w-4 h-4" /> : inc.type === 'construction_dust' ? <AlertCircle className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                  </div>

                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {inc.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      📍 {inc.wardOrArea} • <span className="text-[11px] text-slate-400">{inc.reportedTime}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                    inc.status === 'Squad Dispatched'
                      ? 'bg-rose-500/10 text-rose-500'
                      : inc.status === 'Investigating'
                      ? 'bg-amber-500/10 text-amber-500'
                      : 'bg-emerald-500/10 text-emerald-500'
                  }`}>
                    {inc.status}
                  </span>

                  <button
                    onClick={() => handleUpvote(inc.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border flex items-center gap-1 transition-all ${
                      isDark ? 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <span>▲</span>
                    <span>{inc.upvotes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp / RWA Society Notice Generator (5 cols) */}
        <div className={`lg:col-span-5 p-6 rounded-3xl border space-y-4 ${
          isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-[11px] font-bold text-teal-500 uppercase tracking-wider block">
                Mobilize Neighborhood
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-1.5">
                <Share2 className="w-4 h-4 text-emerald-500" />
                <span>Apartment & RWA WhatsApp Notice</span>
              </h3>
            </div>

            <button
              onClick={handleCopyNotice}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              {copiedNotice ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedNotice ? 'Copied!' : 'Copy Notice'}</span>
            </button>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Send this pre-formatted advisory to your apartment association or community group to prevent leaf burning and protect children:
          </p>

          {/* Monospace WhatsApp Preview */}
          <div className={`p-4 rounded-2xl text-[11px] font-mono whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto border ${
            isDark ? 'bg-slate-950 text-slate-300 border-slate-800' : 'bg-slate-50 text-slate-700 border-slate-200'
          }`}>
            {generateRWANotice()}
          </div>
        </div>

      </div>

    </div>
  );
};
