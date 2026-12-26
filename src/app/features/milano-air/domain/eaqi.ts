import { Pollutant, PollutantReading } from '../models/milano-air.model';

export type EaqiLevel = 'good' | 'fair' | 'moderate' | 'poor' | 'very-poor' | 'extremely-poor';

export const EAQI_LEVELS: readonly EaqiLevel[] = [
  'good',
  'fair',
  'moderate',
  'poor',
  'very-poor',
  'extremely-poor',
];

/** Upper bounds (µg/m³) of the first five EAQI bands, from the EEA air quality index methodology. */
const UPPER_BOUNDS: Record<Pollutant, readonly number[]> = {
  pm25: [5, 15, 50, 90, 140],
  pm10: [15, 45, 120, 195, 270],
  no2: [10, 25, 60, 100, 150],
  o3: [60, 100, 120, 160, 180],
  so2: [20, 40, 125, 190, 275],
};

export interface StationEaqi {
  /** Null when the index cannot be determined from the available pollutants. */
  level: EaqiLevel | null;
  /** The pollutant whose band sets the station level. */
  driver: Pollutant | null;
  bandsByPollutant: Partial<Record<Pollutant, EaqiLevel>>;
}

/**
 * Values between two integer bounds (e.g. 5.5 µg/m³ for PM2.5) fall into the higher band,
 * which is the conservative reading for a health-related index.
 */
export function classifyPollutant(pollutant: Pollutant, value: number): EaqiLevel {
  const index = UPPER_BOUNDS[pollutant].findIndex((upperBound) => value <= upperBound);

  return EAQI_LEVELS[index === -1 ? EAQI_LEVELS.length - 1 : index];
}

/**
 * EEA rule: the station index is computed only when NO2 and at least one PM fraction are available.
 * The overall level is the worst band among the available pollutants.
 */
export function classifyStation(readings: readonly PollutantReading[]): StationEaqi {
  const bandsByPollutant: Partial<Record<Pollutant, EaqiLevel>> = {};
  let driver: Pollutant | null = null;
  let worstIndex = -1;

  for (const reading of readings) {
    const level = classifyPollutant(reading.pollutant, reading.value);
    bandsByPollutant[reading.pollutant] = level;

    const index = EAQI_LEVELS.indexOf(level);
    if (index > worstIndex) {
      worstIndex = index;
      driver = reading.pollutant;
    }
  }

  const hasNo2 = 'no2' in bandsByPollutant;
  const hasPm = 'pm25' in bandsByPollutant || 'pm10' in bandsByPollutant;
  const determinable = hasNo2 && hasPm;

  return {
    level: determinable && worstIndex >= 0 ? EAQI_LEVELS[worstIndex] : null,
    driver: determinable ? driver : null,
    bandsByPollutant,
  };
}
