export interface LocationData {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  state?: string;
}

export interface PollutantValues {
  pm2_5: number; // µg/m³
  pm10: number; // µg/m³
  carbon_monoxide: number; // µg/m³
  nitrogen_dioxide: number; // µg/m³
  sulphur_dioxide: number; // µg/m³
  ozone: number; // µg/m³
  dust: number; // µg/m³
  us_aqi: number;
  european_aqi: number;
}

export interface HourlyForecast {
  time: string;
  pm2_5: number;
  pm10: number;
  us_aqi: number;
  temperature: number;
  humidity: number;
  wind_speed: number;
  inversion_risk: 'High' | 'Moderate' | 'Low';
  is_safe_ventilation: boolean;
}

export interface AQIStatus {
  category: 'Good' | 'Moderate' | 'Poor' | 'Unhealthy' | 'Severe' | 'Hazardous';
  color: string;
  bgColor: string;
  textColor: string;
  healthAdvice: string;
  maskRecommendation: string;
  ventilationStatus: string;
  cigaretteEquivalent: number; // Berkeley Earth model equivalent per 24h
}

export interface FamilyProfile {
  hasInfantsOrChildren: boolean;
  hasElderly: boolean;
  hasAsthmaOrRespiratory: boolean;
  hasPets: boolean;
  housingType: 'apartment' | 'standalone_house' | 'naturally_ventilated';
  commuteMode: 'metro_public' | 'two_wheeler' | 'car_cab' | 'walking_cycling';
  hasAirPurifier: boolean;
  hasCookingVentilation: boolean;
}

export interface RoutineItem {
  timeWindow: string; // e.g. "06:00 - 08:00 AM"
  activity: string; // e.g. "Morning Commute / School Drop"
  locationType: 'indoor' | 'outdoor' | 'transit';
  riskLevel: 'Safe' | 'Caution' | 'High Risk' | 'Extreme Risk';
  recommendation: string; // e.g. "Shift school drop 30 mins later or keep vehicle windows hermetically sealed"
  lowEmissionAlternative: string; // e.g. "Carpool or Metro instead of single-occupancy ICE vehicle"
  indoorHack: string; // e.g. "Turn off exhaust fan after cooking to prevent outdoor smog vacuum"
  exposureAvoidedMicrograms: number;
  co2SavedKg: number;
}

export interface DailyRoutinePlan {
  headline: string;
  overallStrategy: string;
  goldenVentilationWindow: string;
  timeline: RoutineItem[];
  highRiskHours: string[];
  dietaryOrWellnessTips: string[];
}

export interface CorsiRosenthalConfig {
  fanSizeInches: 12 | 16 | 20;
  numFilters: 1 | 4 | 5;
  filterGrade: 'MERV 13' | 'HEPA H11' | 'F7/F8';
  roomAreaSqFt: number;
}

export interface DIYCalculationResult {
  estimatedCADR_CFM: number;
  airChangesPerHour: number;
  estimatedCostINR: number;
  commercialEquivalentCostINR: number;
  costSavingsPercent: number;
  lifespanMonths: number;
  suitabilityScore: 'Excellent' | 'Good' | 'Adequate' | 'Needs Bigger Fan';
}

export interface ImpactRecord {
  date: string;
  pm25AvoidedUg: number;
  cigarettesAvoided: number;
  co2SavedKg: number;
  actionsTaken: string[];
}

export interface MultimodalAnalysisResult {
  type: 'room_seal' | 'filter_health' | 'smoke_reporting';
  title: string;
  status: 'Critical Attention' | 'Moderate Concern' | 'Optimal / Clear';
  findings: string[];
  recommendations: string[];
  estimatedFilterLifespanRemaining?: string;
  draftRiskLevel?: string;
  civicReportDraft?: {
    subject: string;
    body: string;
    authorities: string;
  };
}
