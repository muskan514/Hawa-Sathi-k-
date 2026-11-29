import React, { useState } from 'react';
import { FamilyProfile, DailyRoutinePlan } from '../types';
import { FetchAirQualityResult } from '../services/aqiService';
import { generateDailyRoutinePlan } from '../services/geminiService';
import { 
  Sparkles, 
  Baby, 
  HeartPulse, 
  Car, 
  Home, 
  Wind, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ShieldCheck, 
  Leaf, 
  Coffee, 
  Award, 
  RefreshCw,
  Flame,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RoutinePlannerProps {
  aqiData: FetchAirQualityResult;
  familyProfile: FamilyProfile;
  onChangeProfile: (profile: FamilyProfile) => void;
  plan: DailyRoutinePlan | null;
  onUpdatePlan: (plan: DailyRoutinePlan) => void;
  hasApiKey: boolean;
  onOpenApiKeyModal: () => void;
}

export const RoutinePlanner: React.FC<RoutinePlannerProps> = ({
  aqiData,
  familyProfile,
  onChangeProfile,
  plan,
  onUpdatePlan,
  hasApiKey,
  onOpenApiKeyModal
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const generated = await generateDailyRoutinePlan(familyProfile, aqiData);
      onUpdatePlan(generated);
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch (e) {
        // ignore
      }
    } catch (err) {
      console.error('Failed to generate routine plan:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const totalExposureAvoided = plan?.timeline.reduce((acc, item) => acc + (item.exposureAvoidedMicrograms || 0), 0) || 0;
  const totalCO2Saved = plan?.timeline.reduce((acc, item) => acc + (item.co2SavedKg || 0), 0) || 0;
  const totalCigsAvoided = Math.round((totalExposureAvoided / 300) * 10) / 10;

  return (
    <div className="space-y-6">
      
      {/* Header Banner & Family Profile Toggle */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white/85 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              GenAI Routine Optimizer
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {hasApiKey ? '✨ Powered by Gemini 1.5' : '⚡ Powered by Built-In AI Engine'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-2">
            Personalized Low-Emission & Clean Air Daily Schedule
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Tailored to your household's vulnerability, daily commute, and current winter thermal inversion peaks. Minimizes toxic exposure while promoting sustainable, low-emission choices.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsConfigOpen(!isConfigOpen)}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>{isConfigOpen ? 'Hide Family Profile' : 'Configure Family Profile'}</span>
            <span className="text-slate-400 text-xs">⚙️</span>
          </button>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Synthesizing Plan...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Plan</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Family Vulnerability Customizer Drawer */}
      {isConfigOpen && (
        <div className="p-6 rounded-2xl bg-slate-950/90 border border-emerald-500/30 space-y-6 shadow-2xl animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Baby className="w-4 h-4 text-emerald-400" />
                <span>Household Demographics & Vulnerability Matrix</span>
              </h3>
              <p className="text-xs text-slate-400">
                AI adjusts outdoor thresholds and schedule recommendations based on vulnerable members.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Toggle: Infants & Children */}
            <div 
              onClick={() => onChangeProfile({ ...familyProfile, hasInfantsOrChildren: !familyProfile.hasInfantsOrChildren })}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                familyProfile.hasInfantsOrChildren
                  ? 'bg-emerald-950/30 border-emerald-500/60 text-white'
                  : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">👶</span>
                <div>
                  <div className="text-xs font-bold">Infants / Children</div>
                  <div className="text-[10px] text-slate-400">Higher respiratory rate</div>
                </div>
              </div>
              <input type="checkbox" checked={familyProfile.hasInfantsOrChildren} readOnly className="rounded text-emerald-500" />
            </div>

            {/* Toggle: Elderly */}
            <div 
              onClick={() => onChangeProfile({ ...familyProfile, hasElderly: !familyProfile.hasElderly })}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                familyProfile.hasElderly
                  ? 'bg-emerald-950/30 border-emerald-500/60 text-white'
                  : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">👵</span>
                <div>
                  <div className="text-xs font-bold">Elderly Family</div>
                  <div className="text-[10px] text-slate-400">Cardiovascular sensitivity</div>
                </div>
              </div>
              <input type="checkbox" checked={familyProfile.hasElderly} readOnly className="rounded text-emerald-500" />
            </div>

            {/* Toggle: Asthmatics / COPD */}
            <div 
              onClick={() => onChangeProfile({ ...familyProfile, hasAsthmaOrRespiratory: !familyProfile.hasAsthmaOrRespiratory })}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                familyProfile.hasAsthmaOrRespiratory
                  ? 'bg-rose-950/40 border-rose-500/60 text-white'
                  : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">🫁</span>
                <div>
                  <div className="text-xs font-bold text-rose-300">Asthma / Respiratory</div>
                  <div className="text-[10px] text-slate-400">Severe bronchospasm risk</div>
                </div>
              </div>
              <input type="checkbox" checked={familyProfile.hasAsthmaOrRespiratory} readOnly className="rounded text-rose-500" />
            </div>

            {/* Toggle: Commercial Purifier */}
            <div 
              onClick={() => onChangeProfile({ ...familyProfile, hasAirPurifier: !familyProfile.hasAirPurifier })}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                familyProfile.hasAirPurifier
                  ? 'bg-cyan-950/30 border-cyan-500/60 text-white'
                  : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">💨</span>
                <div>
                  <div className="text-xs font-bold">Air Purifier At Home</div>
                  <div className="text-[10px] text-slate-400">{familyProfile.hasAirPurifier ? 'HEPA active' : 'Need DIY hacks'}</div>
                </div>
              </div>
              <input type="checkbox" checked={familyProfile.hasAirPurifier} readOnly className="rounded text-cyan-500" />
            </div>

          </div>

          {/* Commute Mode & Housing Style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5">Primary Commute Mode</label>
              <select
                value={familyProfile.commuteMode}
                onChange={(e) => onChangeProfile({ ...familyProfile, commuteMode: e.target.value as any })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="two_wheeler">Two-Wheeler / Scooter (Highest outdoor exposure)</option>
                <option value="metro_public">Metro / Electric Public Transit (Low emission & lower exposure)</option>
                <option value="car_cab">Private Car / Cab (AC recirculating)</option>
                <option value="walking_cycling">Walking / Cycling</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5">Housing & Kitchen Type</label>
              <select
                value={familyProfile.housingType}
                onChange={(e) => onChangeProfile({ ...familyProfile, housingType: e.target.value as any })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="apartment">Multi-story Apartment (Moderately sealed)</option>
                <option value="standalone_house">Ground Floor Independent House (High dust infiltration)</option>
                <option value="naturally_ventilated">Older Brick / Naturally Drafty Construction</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Routine Plan Output */}
      {plan ? (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Plan Summary Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/95 dark:from-slate-900 via-emerald-50/40 dark:via-slate-900/90 to-teal-50/70 dark:to-emerald-950/30 border border-slate-200 dark:border-slate-800 shadow-xl transition-all">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Target Strategy for Today
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                  {plan.headline}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl font-medium">
                  {plan.overallStrategy}
                </p>
                
                {/* High Risk Hours Alert */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Avoid Outdoor Exposure:
                  </span>
                  {plan.highRiskHours.map((hour, idx) => (
                    <span key={idx} className="text-xs font-extrabold px-2 py-0.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-300 border border-rose-500/20">
                      {hour}
                    </span>
                  ))}
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 ml-2 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Safe Ventilation:
                  </span>
                  <span className="text-xs font-extrabold px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/20">
                    {plan.goldenVentilationWindow}
                  </span>
                </div>
              </div>

              {/* Direct Impact Ledger Tally */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 min-w-[240px] space-y-3 shrink-0 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-bold uppercase tracking-wider">Plan Impact</span>
                  <Award className="w-4 h-4 text-emerald-500" />
                </div>
                <div>
                  <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                    +{totalExposureAvoided.toLocaleString()} µg
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Inhaled PM2.5 Avoided</div>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold">
                  <div>
                    <span className="text-slate-900 dark:text-white">~{totalCigsAvoided}</span>
                    <span className="text-slate-500 dark:text-slate-400 ml-1 font-normal">Cigs Eq.</span>
                  </div>
                  <div>
                    <span className="text-teal-600 dark:text-teal-400">-{totalCO2Saved} kg</span>
                    <span className="text-slate-500 dark:text-slate-400 ml-1 font-normal">CO₂e</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hourly Timeline Grid */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Step-by-Step 24-Hour Adaptive Schedule</span>
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {plan.timeline.map((item, index) => {
                const isExtreme = item.riskLevel === 'Extreme Risk';
                const isHigh = item.riskLevel === 'High Risk';
                const isCaution = item.riskLevel === 'Caution';
                const isSafe = item.riskLevel === 'Safe';

                return (
                  <div
                    key={index}
                    className={`p-6 rounded-3xl border transition-all shadow-sm ${
                      isExtreme
                        ? 'bg-rose-50/90 dark:bg-rose-950/20 border-rose-300 dark:border-rose-500/30'
                        : isHigh
                        ? 'bg-purple-50/90 dark:bg-purple-950/20 border-purple-300 dark:border-purple-500/30'
                        : isCaution
                        ? 'bg-amber-50/90 dark:bg-amber-950/20 border-amber-300 dark:border-amber-500/30'
                        : 'bg-emerald-50/90 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-500/30'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-xl text-xs font-mono font-extrabold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white shadow-sm">
                          {item.timeWindow}
                        </span>
                        <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                          {item.activity}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 uppercase shadow-sm">
                          {item.locationType}
                        </span>
                        <span
                          className={`text-xs px-2.5 py-0.5 rounded-full font-black uppercase ${
                            isExtreme
                              ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/40'
                              : isHigh
                              ? 'bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-500/40'
                              : isCaution
                              ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40'
                              : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40'
                          }`}
                        >
                          {item.riskLevel}
                        </span>
                      </div>
                    </div>

                    {/* Schedule Recommendations */}
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed mb-4 font-medium">
                      {item.recommendation}
                    </p>

                    {/* Low Emission Alternative & Indoor Hack 2-Column Split */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-slate-200 dark:border-slate-800/60">
                      
                      {/* Sustainable Alternative */}
                      <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-teal-200 dark:border-teal-500/20 flex items-start gap-2.5 shadow-sm">
                        <Leaf className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[11px] font-bold text-teal-700 dark:text-teal-300 uppercase tracking-wider block">
                            Low-Emission Alternative
                          </span>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 font-medium">
                            {item.lowEmissionAlternative}
                          </p>
                        </div>
                      </div>

                      {/* Indoor Air Hack */}
                      <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-emerald-200 dark:border-emerald-500/20 flex items-start gap-2.5 shadow-sm">
                        <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider block">
                            Indoor IAQ Hack
                          </span>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 font-medium">
                            {item.indoorHack}
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* Micro Impact Metric Footnote */}
                    <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Direct Benefit:</span>
                      <div className="flex items-center gap-3 font-bold">
                        <span className="text-emerald-600 dark:text-emerald-400">
                          +{item.exposureAvoidedMicrograms} µg PM2.5 spared
                        </span>
                        <span className="text-teal-600 dark:text-teal-400">
                          -{item.co2SavedKg} kg CO₂ reduced
                        </span>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Wellness & Airway Hygiene Tips */}
          {plan.dietaryOrWellnessTips && plan.dietaryOrWellnessTips.length > 0 && (
            <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2 mb-2">
                <Coffee className="w-4 h-4" />
                <span>Ayurvedic & Pulmonary Airway Soothing Protocol</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {plan.dietaryOrWellnessTips.map((tip, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-200">
                    • {tip}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      ) : (
        <div className="text-center py-16 p-8 rounded-3xl bg-slate-900/50 border border-slate-800 border-dashed">
          <Sparkles className="w-10 h-10 text-emerald-400 mx-auto mb-3 animate-bounce" />
          <h3 className="text-base font-bold text-white">Generate Your Household's Smog Survival Plan</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto mt-1 mb-4">
            Click 'Generate Plan' above to synthesize a personalized schedule based on today's AQI ({aqiData.currentPollutants.us_aqi}) and temperature inversion peaks.
          </p>
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs transition-all shadow-lg"
          >
            {isGenerating ? 'Synthesizing...' : 'Generate Plan Now →'}
          </button>
        </div>
      )}

    </div>
  );
};
