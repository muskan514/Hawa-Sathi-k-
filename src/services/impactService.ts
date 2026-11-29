import { FamilyProfile, RoutineItem } from '../types';

export interface ActionImpactCalculation {
  pm25AvoidedMicrograms: number;
  cigarettesAvoided: number;
  co2SavedKg: number;
  explanation: string;
}

export function calculateActionImpact(
  actionType: 'n95_mask' | 'diy_purifier' | 'metro_commute' | 'golden_ventilation' | 'no_biomass_heating' | 'plant_barrier',
  ambientPM25: number,
  durationHours: number = 2
): ActionImpactCalculation {
  switch (actionType) {
    case 'n95_mask': {
      // Light outdoor activity ventilation rate ~ 1.2 m³/h
      // N95 filters 95% of PM2.5 compared to no mask
      const inhaledWithout = 1.2 * durationHours * ambientPM25;
      const inhaledWith = inhaledWithout * 0.05;
      const avoidedUg = Math.round(inhaledWithout - inhaledWith);
      const cigEq = Math.round((avoidedUg / (22 * 1.2 * 24)) * 100) / 100;

      return {
        pm25AvoidedMicrograms: avoidedUg,
        cigarettesAvoided: Math.max(0.2, Math.round(cigEq * 10) / 10),
        co2SavedKg: 0,
        explanation: `Wearing a fitted N95 respirator prevented your pulmonary alveoli from absorbing ${avoidedUg.toLocaleString()} µg of toxic particulate matter over ${durationHours} hours outdoors.`
      };
    }

    case 'diy_purifier': {
      // Room size ~ 250 sq ft (indoor volume ~ 60 m³), 8 hours of sleep
      // Resting ventilation ~ 0.5 m³/h. Without purifier, indoor PM2.5 is ~70% of outdoor.
      // With Corsi-Rosenthal / DIY box, indoor PM2.5 drops to < 20 µg/m³
      const baselineIndoorPM = ambientPM25 * 0.7;
      const purifiedIndoorPM = Math.min(20, ambientPM25 * 0.15);
      const deltaPM = baselineIndoorPM - purifiedIndoorPM;
      const breathingVolume = 0.5 * 8; // 4 m³
      const avoidedUg = Math.round(deltaPM * breathingVolume);
      const cigEq = Math.round((avoidedUg / (22 * 12)) * 10) / 10;

      return {
        pm25AvoidedMicrograms: avoidedUg,
        cigarettesAvoided: Math.max(0.5, cigEq),
        co2SavedKg: 0.12, // Energy efficiency of DIY box (45W) vs multiple inefficient units
        explanation: `Running your DIY air purifier overnight scrubbed the indoor breathing zone, avoiding an estimated ${avoidedUg.toLocaleString()} µg of deep-lung deposition for your family.`
      };
    }

    case 'metro_commute': {
      // 15 km commute trip
      // Car emits ~ 2.4 kg CO2 for 15km; Metro emits ~ 0.3 kg CO2 per passenger
      // Ambient exposure inside AC metro with HVAC MERV filters is ~70% lower than open road / congested car exhaust
      const co2Saved = 2.1;
      const exposureAvoided = Math.round(ambientPM25 * 1.0 * 0.7 * 1.5); // 1.5 hour commute
      return {
        pm25AvoidedMicrograms: exposureAvoided,
        cigarettesAvoided: Math.round((exposureAvoided / 200) * 10) / 10,
        co2SavedKg: co2Saved,
        explanation: `Choosing metro over private car removed 2.1 kg of CO₂ and bypassed concentrated vehicle exhaust plumes, saving ${exposureAvoided} µg of direct soot inhalation.`
      };
    }

    case 'golden_ventilation': {
      // Ventilating during midday dip (e.g. 150 µg/m³) vs night spike (350 µg/m³)
      // Flushes indoor CO₂ (preventing fatigue & headaches) while minimizing PM2.5 entry
      const avoidedUg = Math.round(durationHours * 250);
      return {
        pm25AvoidedMicrograms: avoidedUg,
        cigarettesAvoided: 0.3,
        co2SavedKg: 0.4, // Avoided extra HVAC or fan strain
        explanation: `Timed fresh air exchange during thermal inversion break prevented severe VOC & CO₂ stagnation without flooding the living room with evening ground smog.`
      };
    }

    case 'no_biomass_heating': {
      // Avoiding burning leaves, wood, or coal for domestic winter warmth; choosing electric oil radiator/blanket
      return {
        pm25AvoidedMicrograms: 1850,
        cigarettesAvoided: 2.8,
        co2SavedKg: 4.5,
        explanation: `Zero local combustion prevented massive localized spikes in toxic polycyclic aromatic hydrocarbons (PAHs) and spared your immediate neighborhood air.`
      };
    }

    case 'plant_barrier': {
      // Scientific plant placement (Snake plant, Areca)
      return {
        pm25AvoidedMicrograms: 120,
        cigarettesAvoided: 0.1,
        co2SavedKg: 0.2,
        explanation: `Biological foliage absorbs trace indoor formaldehyde, increases daytime oxygenation, and aids micro-particulate surface settling.`
      };
    }
  }
}

export function calculateDailyPlanTotalImpact(timeline: RoutineItem[]): {
  totalPM25AvoidedUg: number;
  totalCigarettesAvoided: number;
  totalCO2SavedKg: number;
} {
  let pm25 = 0;
  let co2 = 0;

  for (const item of timeline) {
    pm25 += item.exposureAvoidedMicrograms || 0;
    co2 += item.co2SavedKg || 0;
  }

  const cigs = Math.round((pm25 / 350) * 10) / 10;
  return {
    totalPM25AvoidedUg: Math.round(pm25),
    totalCigarettesAvoided: Math.max(0.4, cigs),
    totalCO2SavedKg: Math.round(co2 * 10) / 10
  };
}
