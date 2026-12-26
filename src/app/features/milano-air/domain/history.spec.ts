import { PollutantReading } from '../models/milano-air.model';
import { summarizeLast24h } from './history';

const r = (timestamp: string, value: number, pollutant: PollutantReading['pollutant'] = 'no2'): PollutantReading => ({
  pollutant,
  sensorId: 's',
  value,
  unit: 'µg/m³',
  timestamp,
});

describe('summarizeLast24h', () => {
  it('summarizes only the 24 hours before the latest value', () => {
    const [summary] = summarizeLast24h([
      r('2026-11-18T10:00:00.000', 40),
      r('2026-11-18T09:00:00.000', 20),
      r('2026-11-17T10:00:00.000', 30),
      r('2026-11-17T09:00:00.000', 999),
    ]);

    expect(summary).toEqual({ pollutant: 'no2', min: 20, max: 40, count: 3 });
  });

  it('summarizes each pollutant on its own latest value', () => {
    const result = summarizeLast24h([r('2026-11-18T10:00:00.000', 40), r('2026-11-17T00:00:00.000', 30, 'pm10')]);

    expect(result.map((s) => [s.pollutant, s.count])).toEqual([
      ['no2', 1],
      ['pm10', 1],
    ]);
  });

  it('returns nothing for an empty history', () => {
    expect(summarizeLast24h([])).toEqual([]);
  });
});
