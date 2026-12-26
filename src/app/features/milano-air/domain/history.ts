import { Pollutant, PollutantReading } from '../models/milano-air.model';

const DAY_MS = 24 * 60 * 60 * 1000;

export interface HistorySummary {
  pollutant: Pollutant;
  min: number;
  max: number;
  count: number;
}

/** Min, max and count over the 24 hours ending at each pollutant's own latest value; values are never interpolated. */
export function summarizeLast24h(history: readonly PollutantReading[]): HistorySummary[] {
  const byPollutant = new Map<Pollutant, PollutantReading[]>();
  for (const reading of history) {
    byPollutant.set(reading.pollutant, [...(byPollutant.get(reading.pollutant) ?? []), reading]);
  }

  const summaries: HistorySummary[] = [];
  for (const [pollutant, readings] of byPollutant) {
    const times = readings.map((reading) => new Date(reading.timestamp).getTime());
    const latest = Math.max(...times);
    const values = readings.filter((_, index) => latest - times[index] <= DAY_MS).map((reading) => reading.value);
    summaries.push({ pollutant, min: Math.min(...values), max: Math.max(...values), count: values.length });
  }

  return summaries;
}
