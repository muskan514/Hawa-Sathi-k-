import React, { useState, useEffect } from 'react';
import { LocationData, FamilyProfile, DailyRoutinePlan } from './types';
import { PRESET_LOCATIONS, fetchLiveAirQuality, FetchAirQualityResult } from './services/aqiService';
import { generateExpertFallbackRoutine, getStoredGeminiKey } from './services/geminiService';
import { Header } from './components/Header';
import { AQIHero } from './components/AQIHero';
import { RoutinePlanner } from './components/RoutinePlanner';
import { DIYHacksWizard } from './components/DIYHacksWizard';
import { MultimodalAuditor } from './components/MultimodalAuditor';
import { ImpactDashboard } from './components/ImpactDashboard';
import { AIAssistantChat } from './components/AIAssistantChat';
import { ApiKeyModal } from './components/ApiKeyModal';
import { RefreshCw, AlertCircle, HeartHandshake, Shield } from 'lucide-react';

const STORAGE_PROFILE_KEY = 'HAWA_SATHI_PROFILE';

export const App: React.FC = () => {
  const [currentLocation, setCurrentLocation] = useState<LocationData>(PRESET_LOCATIONS[0]); // Delhi (NCR)
  const [aqiData, setAqiData] = useState<FetchAirQualityResult | null>(null);
  const [isLoadingAQI, setIsLoadingAQI] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [hasApiKey, setHasApiKey] = useState<boolean>(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState<boolean>(false);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);

  // Household Demographics
  const [familyProfile, setFamilyProfile] = useState<FamilyProfile>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_PROFILE_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return {
      hasInfantsOrChildren: true,
      hasElderly: true,
      hasAsthmaOrRespiratory: false,
      hasPets: false,
      housingType: 'apartment',
      commuteMode: 'metro_public',
      hasAirPurifier: true,
      hasCookingVentilation: true
    };
  });

  // Daily Routine Plan
  const [plan, setPlan] = useState<DailyRoutinePlan | null>(null);

  // Check for Gemini API key on load
  useEffect(() => {
    setHasApiKey(Boolean(getStoredGeminiKey()));
  }, []);

  // Save profile changes
  const handleProfileChange = (newProfile: FamilyProfile) => {
    setFamilyProfile(newProfile);
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(newProfile));
    } catch {}
  };

  // Fetch AQI whenever location changes
  useEffect(() => {
    let isMounted = true;
    const loadAQI = async () => {
      setIsLoadingAQI(true);
      try {
        const result = await fetchLiveAirQuality(currentLocation.latitude, currentLocation.longitude);
        if (isMounted) {
          setAqiData(result);
          // Auto-generate initial plan
          const initialPlan = generateExpertFallbackRoutine(familyProfile, result);
          setPlan(initialPlan);
        }
      } catch (err) {
        console.error('Error fetching live AQI:', err);
      } finally {
        if (isMounted) setIsLoadingAQI(false);
      }
    };

    loadAQI();
    return () => { isMounted = false; };
  }, [currentLocation]);

  const todayCO2Saved = plan?.timeline.reduce((acc, item) => acc + (item.co2SavedKg || 0), 0) || 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* Top Header */}
      {aqiData && (
        <Header
          currentLocation={currentLocation}
          onSelectLocation={setCurrentLocation}
          aqiStatus={aqiData.status}
          usAqi={aqiData.currentPollutants.us_aqi}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
          hasApiKey={hasApiKey}
          voiceEnabled={voiceEnabled}
          onToggleVoice={() => setVoiceEnabled(!voiceEnabled)}
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          todayCO2Saved={Math.round(todayCO2Saved * 10) / 10}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {isLoadingAQI ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <RefreshCw className="w-10 h-10 text-emerald-400 animate-spin" />
            <div className="text-center">
              <h3 className="text-base font-bold text-white">Connecting to Atmospheric Telemetry...</h3>
              <p className="text-xs text-slate-400 mt-1">Retrieving hourly PM2.5 and boundary inversion layers for {currentLocation.name}</p>
            </div>
          </div>
        ) : aqiData ? (
          <>
            {activeTab === 'overview' && (
              <AQIHero
                data={aqiData}
                location={currentLocation}
                onNavigateToRoutine={() => setActiveTab('routine')}
                onNavigateToDIY={() => setActiveTab('diy')}
              />
            )}

            {activeTab === 'routine' && (
              <RoutinePlanner
                aqiData={aqiData}
                familyProfile={familyProfile}
                onChangeProfile={handleProfileChange}
                plan={plan}
                onUpdatePlan={setPlan}
                hasApiKey={hasApiKey}
                onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
              />
            )}

            {activeTab === 'diy' && (
              <DIYHacksWizard />
            )}

            {activeTab === 'multimodal' && (
              <MultimodalAuditor />
            )}

            {activeTab === 'impact' && (
              <ImpactDashboard
                currentPM25={aqiData.currentPollutants.pm2_5}
              />
            )}

            {activeTab === 'chat' && (
              <AIAssistantChat
                aqiData={aqiData}
                familyProfile={familyProfile}
                voiceEnabled={voiceEnabled}
                onToggleVoice={() => setVoiceEnabled(!voiceEnabled)}
                hasApiKey={hasApiKey}
              />
            )}
          </>
        ) : (
          <div className="text-center py-20 p-8 rounded-3xl bg-slate-900 border border-slate-800">
            <AlertCircle className="w-10 h-10 text-rose-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white">Atmospheric Data Unavailable</h3>
            <p className="text-xs text-slate-400 mt-1 mb-4">Could not retrieve air quality data. Please check connection and try again.</p>
            <button
              onClick={() => setCurrentLocation({ ...currentLocation })}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-bold"
            >
              Retry
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/80 backdrop-blur py-6 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span className="font-semibold text-slate-400">Hawa Sathi (हवा साथी)</span>
            <span>— Open Clean-Air Intelligence</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Grounded on WHO 2021 & CPCB Standards</span>
            <span>•</span>
            <span>Open-Meteo Air Quality Telemetry</span>
            <span>•</span>
            <span>Gemini AI Multimodal</span>
          </div>
        </div>
      </footer>

      {/* Gemini API Key Modal */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        onKeyUpdated={() => setHasApiKey(Boolean(getStoredGeminiKey()))}
      />

    </div>
  );
};

export default App;
