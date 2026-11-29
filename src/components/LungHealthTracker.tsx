import React, { useState } from 'react';
import { 
  HeartPulse, 
  Activity, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  Coffee, 
  Droplet, 
  Sparkles,
  Info,
  Calendar,
  Stethoscope
} from 'lucide-react';
import { FetchAirQualityResult } from '../services/aqiService';

interface LungHealthTrackerProps {
  aqiData: FetchAirQualityResult;
  isDark: boolean;
}

export const LungHealthTracker: React.FC<LungHealthTrackerProps> = ({
  aqiData,
  isDark
}) => {
  // Symptom ratings 0 (none) to 3 (severe)
  const [symptoms, setSymptoms] = useState<{
    throat: number;
    cough: number;
    eyes: number;
    chest: number;
    nasal: number;
  }>({
    throat: 1,
    cough: 1,
    eyes: 2,
    chest: 0,
    nasal: 1
  });

  const [hasInhaler, setHasInhaler] = useState(false);

  // Calculate Airway Vulnerability Index (AVI)
  const symptomScore = (symptoms.throat + symptoms.cough + symptoms.eyes + symptoms.chest * 1.5 + symptoms.nasal) / 16;
  const pmFactor = Math.min(1.0, aqiData.currentPollutants.pm2_5 / 300);
  const avi = Math.round((symptomScore * 0.6 + pmFactor * 0.4) * 100);

  let statusTier: 'Low / Guarded' | 'Moderate Stress' | 'High Pulmonary Strain' = 'Low / Guarded';
  let tierColor = 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';

  if (avi > 65) {
    statusTier = 'High Pulmonary Strain';
    tierColor = 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20';
  } else if (avi > 35) {
    statusTier = 'Moderate Stress';
    tierColor = 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20';
  }

  return (
    <div className="space-y-6">
      
      {/* Radiant Header Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl border transition-all shadow-xl ${
        isDark 
          ? 'bg-slate-900/90 border-slate-800' 
          : 'bg-white/80 border-slate-200/80 shadow-rose-500/5'
      }`}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 mb-2">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Pulmonary Health & Symptom Radar</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              Daily Airway Vulnerability Index (AVI)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Track how ambient winter particulates (PM2.5) and acidic vehicle gases (NO₂, SO₂) impact your throat, lungs, and bronchial linings.
            </p>
          </div>

          {/* AVI Score Dial */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Airway Index</div>
              <div className="text-3xl font-black font-sans text-slate-900 dark:text-white">
                {avi}<span className="text-xs font-normal text-slate-400">/100</span>
              </div>
            </div>
            <div className={`px-3.5 py-2 rounded-2xl border text-xs font-extrabold uppercase tracking-wide ${tierColor}`}>
              {statusTier}
            </div>
          </div>
        </div>
      </div>

      {/* Symptom Checker Matrix */}
      <div className={`p-6 sm:p-8 rounded-3xl border transition-all ${
        isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/90 border-slate-200'
      }`}>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-rose-500" />
          <span>Quick 1-Minute Daily Airway Check (Select Severity)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { id: 'throat', label: 'Throat Scratchiness', desc: 'Sensation of raw tickle or sandpaper', icon: '🫁' },
            { id: 'cough', label: 'Dry Hacking Cough', desc: 'Frequent throat-clearing spasms', icon: '🗣️' },
            { id: 'eyes', label: 'Burning / Watery Eyes', desc: 'Photochemical smog lacrimation', icon: '👁️' },
            { id: 'chest', label: 'Chest Tightness', desc: 'Heaviness or mild bronchial wheezing', icon: '🩺' },
            { id: 'nasal', label: 'Black Soot Discharge', desc: 'Grey particulate on morning blow', icon: '👃' }
          ].map((item) => {
            const currentVal = (symptoms as any)[item.id];
            return (
              <div 
                key={item.id}
                className={`p-4 rounded-2xl border transition-all ${
                  isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{item.label}</span>
                </div>
                <p className="text-[10px] text-slate-400 mb-3 h-6 leading-tight">{item.desc}</p>

                {/* Rating options 0 - 3 */}
                <div className="grid grid-cols-4 gap-1">
                  {[
                    { val: 0, label: 'None' },
                    { val: 1, label: 'Mild' },
                    { val: 2, label: 'Moderate' },
                    { val: 3, label: 'High' }
                  ].map((lvl) => (
                    <button
                      key={lvl.val}
                      onClick={() => setSymptoms({ ...symptoms, [item.id]: lvl.val })}
                      className={`py-1 text-[10px] font-bold rounded-lg transition-all ${
                        currentVal === lvl.val
                          ? lvl.val === 3 
                            ? 'bg-rose-500 text-white shadow-sm'
                            : lvl.val === 2
                            ? 'bg-amber-500 text-white shadow-sm'
                            : lvl.val === 1
                            ? 'bg-cyan-500 text-white shadow-sm'
                            : 'bg-emerald-500 text-white shadow-sm'
                          : 'bg-white dark:bg-slate-900 text-slate-400 hover:text-slate-600 border border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clinical & Natural Airway Soothing Guidance (3 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Protocol 1: Mucosal Hydration & Saline Flush */}
        <div className={`p-6 rounded-3xl border transition-all ${
          isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-200'
        }`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-2xl bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30">
              <Droplet className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Mucosal Barrier Flush</h4>
              <span className="text-[10px] text-cyan-500 font-semibold">Immediate Relief</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Inhaled fine soot dissolves in nasal mucus, forming acidic compounds. Flush morning and evening with <strong>isotonic sterile saline</strong> to eliminate trapped particulates before they reach lower bronchioles.
          </p>
        </div>

        {/* Protocol 2: Antioxidant Pulmonary Defense */}
        <div className={`p-6 rounded-3xl border transition-all ${
          isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-200'
        }`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Antioxidant Shield</h4>
              <span className="text-[10px] text-amber-500 font-semibold">Dietary Support</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Consume <strong>warm jaggery (gur) with crushed black pepper & tulsi</strong>. Traditional Ayurveda and modern pulmonary studies show jaggery stimulates respiratory cilia motility to expel soot mucus.
          </p>
        </div>

        {/* Protocol 3: Bronchodilator & Red Flag Warnings */}
        <div className={`p-6 rounded-3xl border transition-all ${
          isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-200'
        }`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-2xl bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">When to Seek Care</h4>
              <span className="text-[10px] text-rose-500 font-semibold">Clinical Warning</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            If chest tightness persists indoors with air purifiers running, or if SpO₂ drops below <strong>94%</strong>, contact a physician immediately. Keep doctor-prescribed rescue inhalers (Salbutamol) on hand.
          </p>
        </div>

      </div>

    </div>
  );
};
