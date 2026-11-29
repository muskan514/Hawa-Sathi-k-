import React, { useState } from 'react';
import { 
  Award, 
  Leaf, 
  Cigarette, 
  Heart, 
  TrendingUp, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Share2,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ImpactDashboardProps {
  currentPM25: number;
}

export const ImpactDashboard: React.FC<ImpactDashboardProps> = ({ currentPM25 }) => {
  // Simulator toggles
  const [useMetro, setUseMetro] = useState(true);
  const [wearN95, setWearN95] = useState(true);
  const [runDIYPurifier, setRunDIYPurifier] = useState(true);
  const [avoidBiomass, setAvoidBiomass] = useState(true);
  const [coveredInductionCooking, setCoveredInductionCooking] = useState(false);

  // Calculate simulated daily impact
  let simPM25Avoided = 0;
  let simCO2Saved = 0;

  if (useMetro) {
    simPM25Avoided += Math.round(currentPM25 * 0.7 * 1.5);
    simCO2Saved += 2.1;
  }
  if (wearN95) {
    simPM25Avoided += Math.round(currentPM25 * 1.2 * 2 * 0.95);
    simCO2Saved += 0;
  }
  if (runDIYPurifier) {
    simPM25Avoided += Math.round(currentPM25 * 0.55 * 4); // 8h sleep
    simCO2Saved += 0.2;
  }
  if (avoidBiomass) {
    simPM25Avoided += 1850;
    simCO2Saved += 4.5;
  }
  if (coveredInductionCooking) {
    simPM25Avoided += 320;
    simCO2Saved += 0.6;
  }

  const simCigsAvoided = Math.round((simPM25Avoided / 260) * 10) / 10;

  const handleCelebrate = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {}
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Personal & Community Climate Ledger
              </span>
              <span className="text-xs text-slate-400">Dosimetric Science • Transparent Math</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2">
              Direct Impact & Personal Health Exposure Calculator
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              Understand the concrete physical and environmental consequences of your choices. Every car trip avoided and every N95 worn keeps tangible micrograms of toxic soot out of your family's lungs.
            </p>
          </div>

          <button
            onClick={handleCelebrate}
            className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold hover:bg-emerald-500/30 transition-all flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Celebrate Clean Air</span>
          </button>
        </div>
      </div>

      {/* Main Impact Tally Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Card 1: Inhaled PM2.5 Micrograms */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold uppercase tracking-wider">Deep-Lung Soot Avoided</span>
            <Heart className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-white">
            {simPM25Avoided.toLocaleString()} <span className="text-sm font-normal text-slate-400">µg</span>
          </div>
          <p className="text-xs text-emerald-300 mt-2">
            Fine PM2.5 particles diverted from penetrating your alveolar bloodstream barrier today.
          </p>
        </div>

        {/* Card 2: Cigarettes Avoided */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-rose-950/40 via-slate-900 to-slate-900 border border-rose-500/30 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold uppercase tracking-wider">Passive Smoking Equivalent</span>
            <Cigarette className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-rose-400">
            ~{simCigsAvoided} <span className="text-sm font-normal text-slate-400">cigs</span>
          </div>
          <p className="text-xs text-rose-300 mt-2">
            Equivalent toxic combustion tar and heavy metals spared from your respiratory tract.
          </p>
        </div>

        {/* Card 3: Carbon Footprint Reduced */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-teal-950/40 via-slate-900 to-slate-900 border border-teal-500/30 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold uppercase tracking-wider">Atmospheric CO₂e Saved</span>
            <Leaf className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-teal-400">
            {Math.round(simCO2Saved * 10) / 10} <span className="text-sm font-normal text-slate-400">kg</span>
          </div>
          <p className="text-xs text-teal-300 mt-2">
            Greenhouse gas emissions eliminated by green mobility and zero-combustion heating.
          </p>
        </div>

      </div>

      {/* Community Clean Air Hero Tier */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                Community Badge Status
              </span>
              <h3 className="text-base font-bold text-white">Gold Air Guardian (Level 4)</h3>
            </div>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Top 5% Low-Emission Household
          </span>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-slate-400">
            <span>Progress to Diamond Vanguard</span>
            <span className="font-mono text-white">82% (4,200 / 5,000 pts)</span>
          </div>
          <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
            <div className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-400 w-[82%] rounded-full shadow-sm" />
          </div>
        </div>
      </div>

      {/* Interactive "What-If" Micro-Action Simulator */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Interactive Action Simulator: Toggle Daily Habits</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Toggle actions on and off below to witness how small household adjustments dramatically reshape exposure and neighborhood emissions.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {[
            {
              id: 'metro',
              label: 'Switch private car commute to Metro / Electric Public Transit (15 km)',
              checked: useMetro,
              setter: setUseMetro,
              benefit: '-2.1 kg CO₂e • Bypasses direct exhaust plumes (-280 µg PM2.5)',
              icon: '🚇'
            },
            {
              id: 'n95',
              label: 'Wear a well-fitted N95 respirator for all essential outdoor movement (2 hours)',
              checked: wearN95,
              setter: setWearN95,
              benefit: 'Filters 95% of fine particulate matter (-580 µg PM2.5)',
              icon: '😷'
            },
            {
              id: 'diy',
              label: 'Run DIY Corsi-Rosenthal Box in bedroom overnight (8 hours)',
              checked: runDIYPurifier,
              setter: setRunDIYPurifier,
              benefit: 'Maintains clean room breathing zone <25 µg/m³ (-1,200 µg PM2.5)',
              icon: '🌀'
            },
            {
              id: 'biomass',
              label: 'Zero open biomass or leaf burning for warmth; use electric oil radiator',
              checked: avoidBiomass,
              setter: setAvoidBiomass,
              benefit: '-4.5 kg CO₂e • Spares neighborhood toxic carcinogens (-1,850 µg PM2.5)',
              icon: '🔥'
            },
            {
              id: 'cooking',
              label: 'Cover simmering pots and use induction batch cooking instead of deep-frying',
              checked: coveredInductionCooking,
              setter: setCoveredInductionCooking,
              benefit: 'Eliminates acute indoor frying aerosol spikes (-320 µg PM2.5)',
              icon: '🍳'
            }
          ].map((item) => (
            <div
              key={item.id}
              onClick={() => item.setter(!item.checked)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-4 ${
                item.checked
                  ? 'bg-emerald-950/20 border-emerald-500/40 text-white'
                  : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <div className="text-xs sm:text-sm font-bold">{item.label}</div>
                  <div className="text-[11px] text-emerald-400 mt-0.5">{item.benefit}</div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={item.checked}
                readOnly
                className="w-4 h-4 rounded text-emerald-500"
              />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
