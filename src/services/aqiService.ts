import { LocationData, PollutantValues, HourlyForecast, AQIStatus } from '../types';

export const PRESET_LOCATIONS: LocationData[] = [
  { name: 'Delhi (NCR)', country: 'India', latitude: 28.6139, longitude: 77.2090, state: 'Delhi' },
  { name: 'Bengaluru (Bangalore)', country: 'India', latitude: 12.9716, longitude: 77.5946, state: 'Karnataka' },
  { name: 'Mysuru (Mysore)', country: 'India', latitude: 12.2958, longitude: 76.6394, state: 'Karnataka' },
  { name: 'Mumbai', country: 'India', latitude: 19.0760, longitude: 72.8777, state: 'Maharashtra' },
  { name: 'Kolkata', country: 'India', latitude: 22.5726, longitude: 88.3639, state: 'West Bengal' },
  { name: 'Lucknow', country: 'India', latitude: 26.8467, longitude: 80.9462, state: 'Uttar Pradesh' },
  { name: 'Patna', country: 'India', latitude: 25.5941, longitude: 85.1376, state: 'Bihar' },
  { name: 'Lahore', country: 'Pakistan', latitude: 31.5204, longitude: 74.3587, state: 'Punjab' },
  { name: 'Beijing', country: 'China', latitude: 39.9042, longitude: 116.4074 },
  { name: 'London', country: 'United Kingdom', latitude: 51.5074, longitude: -0.1278 },
  { name: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.0060 }
];

export function getAQIStatus(usAqi: number, pm25: number): AQIStatus {
  // Use either US AQI or direct PM2.5 mapping (whichever is more severe, standard practice for health advisories)
  const effectiveScore = Math.max(usAqi, pm25 * 1.2);
  const cigaretteEq = Math.round((pm25 / 22) * 10) / 10;

  if (effectiveScore <= 50) {
    return {
      category: 'Good',
      color: '#10B981',
      bgColor: 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 shadow-emerald-500/5',
      textColor: 'text-emerald-600 dark:text-emerald-400',
      healthAdvice: 'Air quality is satisfactory. Safe for all outdoor activities and natural home ventilation.',
      maskRecommendation: 'No mask needed for general population.',
      ventilationStatus: 'Full natural ventilation recommended.',
      cigaretteEquivalent: cigaretteEq
    };
  } else if (effectiveScore <= 100) {
    return {
      category: 'Moderate',
      color: '#F59E0B',
      bgColor: 'bg-amber-50/90 dark:bg-amber-950/40 border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-300 shadow-amber-500/5',
      textColor: 'text-amber-600 dark:text-amber-400',
      healthAdvice: 'Acceptable air quality. Unusually sensitive individuals should consider limiting prolonged outdoor exertion.',
      maskRecommendation: 'Optional; recommended for asthmatics in high traffic.',
      ventilationStatus: 'Ventilate during warm midday hours.',
      cigaretteEquivalent: cigaretteEq
    };
  } else if (effectiveScore <= 150) {
    return {
      category: 'Poor',
      color: '#F97316',
      bgColor: 'bg-orange-50/90 dark:bg-orange-950/40 border-orange-300 dark:border-orange-500/40 text-orange-800 dark:text-orange-300 shadow-orange-500/5',
      textColor: 'text-orange-600 dark:text-orange-400',
      healthAdvice: 'Members of sensitive groups may experience health effects. Children and elderly should cut back on outdoor playtime.',
      maskRecommendation: 'Surgical mask or N95 for sensitive individuals near roadways.',
      ventilationStatus: 'Keep windows mostly shut; brief midday flush only.',
      cigaretteEquivalent: cigaretteEq
    };
  } else if (effectiveScore <= 200) {
    return {
      category: 'Unhealthy',
      color: '#EF4444',
      bgColor: 'bg-rose-50/90 dark:bg-red-950/40 border-rose-300 dark:border-red-500/40 text-rose-800 dark:text-red-300 shadow-rose-500/5',
      textColor: 'text-rose-600 dark:text-red-400',
      healthAdvice: 'Everyone may begin to experience adverse health effects. Keep children indoors; shift workouts inside.',
      maskRecommendation: 'N95 or FFP2 mandatory outdoors.',
      ventilationStatus: 'Hermetically seal windows; run indoor air filtration.',
      cigaretteEquivalent: cigaretteEq
    };
  } else if (effectiveScore <= 300) {
    return {
      category: 'Severe',
      color: '#8B5CF6',
      bgColor: 'bg-purple-50/90 dark:bg-purple-950/40 border-purple-300 dark:border-purple-500/40 text-purple-800 dark:text-purple-300 shadow-purple-500/5',
      textColor: 'text-purple-600 dark:text-purple-400',
      healthAdvice: 'Health alert: serious risk of respiratory distress and cardiovascular aggravation. Restrict all non-essential outdoor trips.',
      maskRecommendation: 'Fitted N95/FFP3 with tight seal strictly required.',
      ventilationStatus: 'DO NOT open windows. Wet-seal door sweeps and run air cleaners.',
      cigaretteEquivalent: cigaretteEq
    };
  } else {
    return {
      category: 'Hazardous',
      color: '#881337',
      bgColor: 'bg-rose-100/90 dark:bg-rose-950/50 border-rose-400 dark:border-rose-600/60 text-rose-900 dark:text-rose-300 shadow-lg shadow-rose-500/10 dark:shadow-rose-950/50',
      textColor: 'text-rose-700 dark:text-rose-400',
      healthAdvice: 'EMERGENCY SMOG LEVEL: Inhaling ambient air carries severe acute toxicity. Vulnerable groups must stay in sealed rooms with active purification.',
      maskRecommendation: 'Full-seal N95/N99 respirator outdoors. Avoid outdoor activity completely.',
      ventilationStatus: 'Total lockdown of fresh air intake. Use internal air recirculation only.',
      cigaretteEquivalent: cigaretteEq
    };
  }
}

export interface FetchAirQualityResult {
  currentPollutants: PollutantValues;
  status: AQIStatus;
  currentTemp: number;
  currentHumidity: number;
  currentWindSpeed: number;
  hourlyForecast: HourlyForecast[];
  goldenVentilationWindow: {
    start: string;
    end: string;
    reason: string;
    lowestPM25: number;
  };
  inversionWarning: {
    active: boolean;
    description: string;
    expectedDissipation: string;
  };
}

export async function fetchLiveAirQuality(lat: number, lon: number): Promise<FetchAirQualityResult> {
  try {
    const airQualityUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=european_aqi,us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,dust&hourly=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,dust,uv_index,european_aqi,us_aqi&forecast_days=2&timezone=auto`;
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m&forecast_days=2&timezone=auto`;

    const [aqiRes, weatherRes] = await Promise.all([
      fetch(airQualityUrl),
      fetch(weatherUrl)
    ]);

    if (!aqiRes.ok) {
      throw new Error(`Air Quality API error: ${aqiRes.statusText}`);
    }

    const aqiData = await aqiRes.json();
    const weatherData = weatherRes.ok ? await weatherRes.json() : null;

    const currentAQ = aqiData.current || {};
    const hourlyAQ = aqiData.hourly || {};
    const currentWeather = weatherData?.current || {};
    const hourlyWeather = weatherData?.hourly || {};

    const pollutants: PollutantValues = {
      pm2_5: Math.round(currentAQ.pm2_5 ?? 185),
      pm10: Math.round(currentAQ.pm10 ?? 310),
      carbon_monoxide: Math.round(currentAQ.carbon_monoxide ?? 1200),
      nitrogen_dioxide: Math.round(currentAQ.nitrogen_dioxide ?? 65),
      sulphur_dioxide: Math.round(currentAQ.sulphur_dioxide ?? 22),
      ozone: Math.round(currentAQ.ozone ?? 35),
      dust: Math.round(currentAQ.dust ?? 140),
      us_aqi: Math.round(currentAQ.us_aqi ?? 235),
      european_aqi: Math.round(currentAQ.european_aqi ?? 90)
    };

    const status = getAQIStatus(pollutants.us_aqi, pollutants.pm2_5);
    const currentTemp = Math.round(currentWeather.temperature_2m ?? 18);
    const currentHumidity = Math.round(currentWeather.relative_humidity_2m ?? 78);
    const currentWindSpeed = Math.round(currentWeather.wind_speed_10m ?? 4);

    // Process hourly forecast (next 24 hours)
    const times: string[] = hourlyAQ.time || [];
    const hourlyList: HourlyForecast[] = [];
    const nowISO = new Date().toISOString();

    let lowestMiddayPM = 9999;
    let goldenHourCandidate = '1:00 PM - 3:00 PM';

    for (let i = 0; i < Math.min(times.length, 36); i++) {
      const timeStr = times[i];
      const dateObj = new Date(timeStr);
      const hour = dateObj.getHours();

      const pm25Val = Math.round(hourlyAQ.pm2_5?.[i] ?? pollutants.pm2_5);
      const pm10Val = Math.round(hourlyAQ.pm10?.[i] ?? pollutants.pm10);
      const aqiVal = Math.round(hourlyAQ.us_aqi?.[i] ?? pollutants.us_aqi);
      const tempVal = Math.round(hourlyWeather.temperature_2m?.[i] ?? currentTemp);
      const humVal = Math.round(hourlyWeather.relative_humidity_2m?.[i] ?? currentHumidity);
      const windVal = Math.round(hourlyWeather.wind_speed_10m?.[i] ?? currentWindSpeed);

      // Inversion risk is highest in night/early morning when wind is dead and humidity is high
      const isNightOrMorning = hour < 9 || hour > 19;
      let inversion: 'High' | 'Moderate' | 'Low' = 'Low';
      if (isNightOrMorning && windVal < 5) {
        inversion = humVal > 70 ? 'High' : 'Moderate';
      }

      // Safe ventilation is best when sunlight breaks inversion (12:00 - 15:30) and PM2.5 dips
      const isMidday = hour >= 12 && hour <= 15;
      const isSafe = isMidday && inversion === 'Low';

      if (isMidday && pm25Val < lowestMiddayPM) {
        lowestMiddayPM = pm25Val;
        goldenHourCandidate = `${hour % 12 || 12}:00 ${hour >= 12 ? 'PM' : 'AM'} - ${(hour + 2) % 12 || 12}:00 PM`;
      }

      hourlyList.push({
        time: timeStr,
        pm2_5: pm25Val,
        pm10: pm10Val,
        us_aqi: aqiVal,
        temperature: tempVal,
        humidity: humVal,
        wind_speed: windVal,
        inversion_risk: inversion,
        is_safe_ventilation: isSafe
      });
    }

    const hasActiveInversion = currentWindSpeed < 6 && (currentHumidity > 70 || currentTemp < 16);

    return {
      currentPollutants: pollutants,
      status,
      currentTemp,
      currentHumidity,
      currentWindSpeed,
      hourlyForecast: hourlyList,
      goldenVentilationWindow: {
        start: goldenHourCandidate.split(' - ')[0] || '1:00 PM',
        end: goldenHourCandidate.split(' - ')[1] || '3:30 PM',
        reason: 'Solar thermal mixing temporarily breaks surface smog inversion layer; lowest particulate concentration of the day.',
        lowestPM25: lowestMiddayPM === 9999 ? Math.round(pollutants.pm2_5 * 0.7) : lowestMiddayPM
      },
      inversionWarning: {
        active: hasActiveInversion,
        description: hasActiveInversion
          ? 'Thermal Inversion Trap Active: Cold ground air + near-zero surface wind are trapping vehicle exhaust & smoke within the lowest 100 meters.'
          : 'Normal atmospheric mixing; surface pollutants are dispersing at moderate rates.',
        expectedDissipation: hasActiveInversion ? 'Expected to lift partially around 12:30 PM under direct solar warming.' : 'No severe boundary trap detected.'
      }
    };
  } catch (error) {
    console.warn('Failed to fetch real-time air quality, falling back to winter smog simulation baseline:', error);
    return getFallbackWinterSmogData(lat, lon);
  }
}

function getFallbackWinterSmogData(lat: number, lon: number): FetchAirQualityResult {
  const pm25 = 265;
  const pm10 = 420;
  const usAqi = 315;
  const status = getAQIStatus(usAqi, pm25);

  const mockHourly: HourlyForecast[] = [];
  const now = new Date();

  for (let i = 0; i < 24; i++) {
    const d = new Date(now.getTime() + i * 3600000);
    const hour = d.getHours();
    const isMidday = hour >= 12 && hour <= 15;
    const factor = isMidday ? 0.65 : (hour < 8 || hour > 20) ? 1.25 : 1.0;

    mockHourly.push({
      time: d.toISOString(),
      pm2_5: Math.round(pm25 * factor),
      pm10: Math.round(pm10 * factor),
      us_aqi: Math.round(usAqi * factor),
      temperature: isMidday ? 22 : 13,
      humidity: isMidday ? 45 : 85,
      wind_speed: isMidday ? 7 : 3,
      inversion_risk: isMidday ? 'Low' : 'High',
      is_safe_ventilation: isMidday
    });
  }

  return {
    currentPollutants: {
      pm2_5: pm25,
      pm10: pm10,
      carbon_monoxide: 1450,
      nitrogen_dioxide: 78,
      sulphur_dioxide: 28,
      ozone: 42,
      dust: 180,
      us_aqi: usAqi,
      european_aqi: 95
    },
    status,
    currentTemp: 14,
    currentHumidity: 82,
    currentWindSpeed: 3,
    hourlyForecast: mockHourly,
    goldenVentilationWindow: {
      start: '1:00 PM',
      end: '3:30 PM',
      reason: 'Solar heating temporarily elevates the planetary boundary layer, providing a 2-hour window for controlled air exchange.',
      lowestPM25: 172
    },
    inversionWarning: {
      active: true,
      description: 'Severe Winter Inversion Active: Dense cold fog and calm winds are accumulating vehicular and stubble smoke at breathing level.',
      expectedDissipation: 'Expected to lift partially around 12:30 PM with afternoon thermal convection.'
    }
  };
}
