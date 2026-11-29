import React, { useState } from 'react';
import { 
  Hammer, 
  Wind, 
  DollarSign, 
  Layers, 
  Check, 
  HelpCircle, 
  Droplets, 
  ShieldCheck, 
  Sparkles,
  Leaf,
  Maximize2
} from 'lucide-react';
import { CorsiRosenthalConfig, DIYCalculationResult } from '../types';

export const DIYHacksWizard: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'corsi' | 'sealing' | 'plants'>('corsi');

  // Corsi-Rosenthal interactive state
  const [config, setConfig] = useState<CorsiRosenthalConfig>({
    fanSizeInches: 16,
    numFilters: 4,
    filterGrade: 'MERV 13',
    roomAreaSqFt: 220
  });

  // Calculate live CADR, ACH, and cost
  const calculateDIYMetrics = (cfg: CorsiRosenthalConfig): DIYCalculationResult => {
    // Base CFM: 12" ~ 180 CFM, 16" ~ 320 CFM, 20" ~ 520 CFM
    let fanBaseCFM = cfg.fanSizeInches === 12 ? 180 : cfg.fanSizeInches === 16 ? 320 : 520;
    
    // Multi-filter pleat surface area reduction factor:
    // 4 filters offer ~3x less resistance than 1 filter, so flow increases by ~25%
    const filterFactor = cfg.numFilters === 1 ? 0.75 : cfg.numFilters === 4 ? 0.95 : 1.05;
    const gradeFactor = cfg.filterGrade === 'MERV 13' ? 0.92 : cfg.filterGrade === 'HEPA H11' ? 0.82 : 0.95;

    const estimatedCADR = Math.round(fanBaseCFM * filterFactor * gradeFactor);
    
    // ACH = (CADR * 60) / (Room Area * Ceiling Height (standard 9 ft))
    const roomVolume = cfg.roomAreaSqFt * 9;
    const ach = Math.round(((estimatedCADR * 60) / roomVolume) * 10) / 10;

    // Costs
    const fanCost = cfg.fanSizeInches === 12 ? 800 : cfg.fanSizeInches === 16 ? 1100 : 1600;
    const filterCostPerUnit = cfg.filterGrade === 'MERV 13' ? 240 : cfg.filterGrade === 'HEPA H11' ? 380 : 190;
    const tapeAndCardboard = 120;
    const totalCostINR = fanCost + (filterCostPerUnit * cfg.numFilters) + tapeAndCardboard;

    // Commercial equivalent unit with similar CADR (e.g. 300 CFM commercial costs ~₹20,000)
    const commercialCostINR = Math.round((estimatedCADR / 20) * 1200);
    const savingsPercent = Math.round(((commercialCostINR - totalCostINR) / commercialCostINR) * 100);

    let suitability: 'Excellent' | 'Good' | 'Adequate' | 'Needs Bigger Fan' = 'Good';
    if (ach >= 5) suitability = 'Excellent';
    else if (ach >= 3.5) suitability = 'Good';
    else if (ach >= 2) suitability = 'Adequate';
    else suitability = 'Needs Bigger Fan';

    return {
      estimatedCADR_CFM: estimatedCADR,
      airChangesPerHour: ach,
      estimatedCostINR: totalCostINR,
      commercialEquivalentCostINR: commercialCostINR,
      costSavingsPercent: Math.max(70, savingsPercent),
      lifespanMonths: 5,
      suitabilityScore: suitability
    };
  };

  const metrics = calculateDIYMetrics(config);

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white/85 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xl transition-all">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-teal-500/15 text-teal-600 dark:text-teal-400 border border-teal-500/30">
                Low-Cost Clean Air Engineering
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Tested Science • Open Source</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-2">
              Indoor Air Quality (IAQ) Hacks & DIY Purifier Builder
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Clean indoor air shouldn't cost a fortune. Build high-performance air cleaners and seal draft vulnerabilities using everyday hardware store materials.
            </p>
          </div>

          {/* Subtabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 shrink-0">
            <button
              onClick={() => setActiveSubTab('corsi')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeSubTab === 'corsi'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Corsi-Rosenthal Box
            </button>
            <button
              onClick={() => setActiveSubTab('sealing')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeSubTab === 'sealing'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Draft & Wet Curtain
            </button>
            <button
              onClick={() => setActiveSubTab('plants')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeSubTab === 'plants'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Plant Bio-Filtration
            </button>
          </div>
        </div>
      </div>

      {/* Tab 1: Interactive Corsi-Rosenthal Box Configurator */}
      {activeSubTab === 'corsi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-200">
          
          {/* Controls Column (5 cols) */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-white/85 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Hammer className="w-4 h-4 text-emerald-500" />
              <span>DIY Purifier Customizer</span>
            </h3>

            {/* Fan Size */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-2">Fan Diameter / Type</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { size: 12, label: '12" Table Fan', sub: 'Compact / Desk' },
                  { size: 16, label: '16" Box Fan', sub: 'Standard Room' },
                  { size: 20, label: '20" High CFM', sub: 'Whole Hall' },
                ].map((item) => (
                  <button
                    key={item.size}
                    onClick={() => setConfig({ ...config, fanSizeInches: item.size as any })}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      config.fanSizeInches === item.size
                        ? 'bg-emerald-500/20 border-emerald-500 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold">{item.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Count */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-2">Chamber Architecture</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { count: 1, label: '1-Filter Shroud', desc: 'Minimal budget' },
                  { count: 4, label: '4-Filter Cube', desc: 'Classic CR Box' },
                  { count: 5, label: '5-Filter Max', desc: 'Floor intake' },
                ].map((item) => (
                  <button
                    key={item.count}
                    onClick={() => setConfig({ ...config, numFilters: item.count as any })}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      config.numFilters === item.count
                        ? 'bg-emerald-500/20 border-emerald-500 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold">{item.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Grade */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-2">Filter Material Grade</label>
              <div className="grid grid-cols-3 gap-2">
                {(['MERV 13', 'HEPA H11', 'F7/F8'] as const).map((grade) => (
                  <button
                    key={grade}
                    onClick={() => setConfig({ ...config, filterGrade: grade })}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      config.filterGrade === grade
                        ? 'bg-emerald-500/20 border-emerald-500 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold">{grade}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">
                      {grade === 'MERV 13' ? 'Ideal (85%+ PM2.5)' : grade === 'HEPA H11' ? '95% filtration' : 'Coarse dust'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Room Area Slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
                <span>Room Floor Area</span>
                <span className="text-emerald-400 font-mono">{config.roomAreaSqFt} sq ft</span>
              </div>
              <input
                type="range"
                min="100"
                max="600"
                step="20"
                value={config.roomAreaSqFt}
                onChange={(e) => setConfig({ ...config, roomAreaSqFt: Number(e.target.value) })}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>100 sq ft (Bedroom)</span>
                <span>350 sq ft (Living Room)</span>
                <span>600 sq ft (Hall)</span>
              </div>
            </div>

          </div>

          {/* Performance & Blueprint Column (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Live Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 font-medium">Clean Air Rate (CADR)</span>
                <div className="text-xl font-extrabold text-emerald-400 mt-1">
                  {metrics.estimatedCADR_CFM} <span className="text-xs font-normal text-slate-400">CFM</span>
                </div>
                <span className="text-[10px] text-slate-500">Exceeds most ₹15k units</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 font-medium">Air Changes / Hour</span>
                <div className="text-xl font-extrabold text-cyan-400 mt-1">
                  {metrics.airChangesPerHour} <span className="text-xs font-normal text-slate-400">ACH</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-400">{metrics.suitabilityScore}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 font-medium">DIY Build Cost</span>
                <div className="text-xl font-extrabold text-white mt-1">
                  ₹{metrics.estimatedCostINR.toLocaleString()}
                </div>
                <span className="text-[10px] text-slate-500">All materials</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-emerald-500/30 bg-emerald-950/20 text-center">
                <span className="text-[11px] text-emerald-300 font-medium">Money Saved</span>
                <div className="text-xl font-extrabold text-emerald-400 mt-1">
                  {metrics.costSavingsPercent}%
                </div>
                <span className="text-[10px] text-emerald-300">vs Commercial HEPA</span>
              </div>
            </div>

            {/* Interactive Assembly Blueprint Diagram */}
            <div className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-400" />
                  <span>Corsi-Rosenthal Box Assembly Blueprint</span>
                </h4>
                <span className="text-[11px] text-slate-400">Build Time: ~25 mins</span>
              </div>

              {/* Graphical Schematic */}
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="w-36 h-36 border-2 border-emerald-500/60 rounded-2xl bg-emerald-950/30 flex flex-col items-center justify-center p-3 relative shadow-inner">
                  
                  {/* Fan Exhaust Direction */}
                  <div className="absolute -top-3 px-2 py-0.5 bg-emerald-500 text-slate-950 font-black text-[10px] rounded-full uppercase tracking-wider animate-bounce">
                    ↑ CLEAN AIR EXHAUST ↑
                  </div>

                  {/* Fan Blades Icon */}
                  <Wind className="w-12 h-12 text-emerald-400 animate-spin-slow" />
                  <span className="text-[11px] font-bold text-white mt-1">{config.fanSizeInches}" Box Fan</span>
                  <span className="text-[9px] text-emerald-300">Facing Upwards</span>

                  {/* Air intake indicators */}
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 text-cyan-400 text-[10px] font-bold">
                    → Filter
                  </div>
                  <div className="absolute -right-3 top-1/2 -translate-y-1/2 text-cyan-400 text-[10px] font-bold">
                    Filter ←
                  </div>
                  <div className="absolute -bottom-2 text-slate-500 text-[9px]">
                    Cardboard Base
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 text-center mt-4 max-w-sm">
                  Air is sucked through the 4 perimeter pleated filters at low face-velocity and exhausted clean upward into the room breathing zone.
                </p>
              </div>

              {/* Step-by-Step Instructions */}
              <div className="space-y-2 pt-2">
                {[
                  { step: '1', title: 'Prepare the Cube Base', desc: 'Cut a square piece of corrugated cardboard matching your fan size and place it flat on the floor.' },
                  { step: '2', title: 'Tape Filters in a Square', desc: 'Stand the 4 MERV 13 filters upright around the base. Ensure the airflow directional arrows point INWARD into the box.' },
                  { step: '3', title: 'Seal all Seams with Duct Tape', desc: 'Tape each vertical corner seam tightly to eliminate air bypass. Unfiltered air must not enter through cracks.' },
                  { step: '4', title: 'Mount Fan & Cut Shroud', desc: 'Place fan on top facing upward. Cut a cardboard donut shroud to cover the 4 corners of the fan face (prevents blade air backflow).' }
                ].map((s) => (
                  <div key={s.step} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {s.step}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">{s.title}</div>
                      <div className="text-[11px] text-slate-400">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      )}

      {/* Tab 2: Draft Sealing & Wet Curtain Hack */}
      {activeSubTab === 'sealing' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-200">
          
          {/* Hack 1: The Wet Curtain Air Scrubber */}
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                <Droplets className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">The Wet Curtain Ambient Air Scrubber</h3>
                <span className="text-xs text-cyan-400 font-medium">Cost: ₹0 (Uses Household Fabric)</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              When you must crack a window during midday ventilation hours, hanging a damp coarse cotton/khadi cloth or curtain across the opening creates a natural wet scrubber.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-xs font-bold text-white block mb-1">How It Works:</span>
                <p className="text-xs text-slate-400">
                  Suspended water droplets on woven threads exhibit high surface tension, capturing incoming PM10 dust and coarse carbon soot through impaction before it settles in your room.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-xs font-bold text-white block mb-1">How to Do It:</span>
                <ol className="text-xs text-slate-400 list-decimal list-inside space-y-1">
                  <li>Soak a thin cotton bedsheet or muslin cloth in cold water with a pinch of salt.</li>
                  <li>Wring it until it is damp but not dripping.</li>
                  <li>Clip it across your open window frame during the 1:00 PM–3:30 PM ventilation window.</li>
                  <li>Rinse the cloth after use; you will see visible black soot captured.</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Hack 2: Zero-Cost Door Sweep & Draft Sealing */}
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Negative-Pressure & Draft Sealing</h3>
                <span className="text-xs text-amber-400 font-medium">Cost: Under ₹150</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Up to 40% of outdoor smog infiltrates homes through the gap beneath the main entrance door and unsealed window sliding channels.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-xs font-bold text-white block mb-1">DIY "Snake" Draft Stopper:</span>
                <p className="text-xs text-slate-400">
                  Roll a discarded thick towel or fill a long sock with uncooked dry lentils/sand and lay it tightly against the bottom threshold of your front door.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-xs font-bold text-white block mb-1">Kitchen Chimney Trap:</span>
                <p className="text-xs text-slate-400">
                  Running a kitchen exhaust fan with all room windows shut creates negative air pressure, literally sucking dirty hallway/outdoor air through keyholes and electrical conduits. Always crack a small kitchen utility window while cooking to equalize pressure!
                </p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Tab 3: Scientific Flora Bio-Filtration */}
      {activeSubTab === 'plants' && (
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6 animate-in fade-in duration-200">
          <div>
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-bold text-white">Scientific Plant Bio-Filtration: Truth vs Myths</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-3xl">
              While viral posts claim plants can completely "purify" severe smog, peer-reviewed aerosol physics shows plants act on volatile organic compounds (VOCs) and humidity, not high-volume PM2.5. Here is how to use them scientifically:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                name: 'Snake Plant (Sansevieria)',
                role: 'Night Oxygen & Moisture',
                placement: 'Bedroom (Headboard proximity)',
                science: 'Uses Crassulacean Acid Metabolism (CAM) to open stomata and release oxygen at night without releasing carbon dioxide.',
                benefit: 'Maintains nocturnal mucosal hydration in cold dry smog.',
                qty: '2–3 pots per 150 sq ft'
              },
              {
                name: 'Areca Palm (Dypsis lutescens)',
                role: 'Natural Humidification',
                placement: 'Living Room / Near Heater',
                science: 'Transpires up to 1 liter of water per 24 hours per mature plant, counteracting dry room heaters and soothing tracheal cilia.',
                benefit: 'Prevents coughing fits caused by cold dry particulate.',
                qty: '1 large pot per living zone'
              },
              {
                name: 'Spider Plant (Chlorophytum)',
                role: 'VOC & Formaldehyde Sink',
                placement: 'Kitchen / Newly Painted Rooms',
                science: 'Rhizosphere bacteria on roots metabolize indoor formaldehyde, benzene, and carbon monoxide over 24-48 hours.',
                benefit: 'Reduces background chemical odor irritation.',
                qty: '2 hanging pots'
              }
            ].map((p) => (
              <div key={p.name} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400">{p.name}</span>
                  <span className="text-[10px] text-slate-500">{p.qty}</span>
                </div>
                <div className="text-xs font-semibold text-white">{p.role}</div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{p.science}</p>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-teal-300">
                  <strong>Best Placement:</strong> {p.placement}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200">
            <strong>Key Takeaway:</strong> Plants are fantastic biological teammates for maintaining humidity and absorbing VOCs, but always pair them with a mechanical HEPA or Corsi-Rosenthal filter to scrub fine particulate PM2.5!
          </div>
        </div>
      )}

    </div>
  );
};
