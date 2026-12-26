import { PollutantReading } from '../models/milano-air.model';
import { classifyPollutant, classifyStation } from './eaqi';

const reading = (
  pollutant: PollutantReading['pollutant'],
  value: number,
): PollutantReading => ({
  pollutant,
  sensorId: 'test',
  value,
  unit: 'µg/m³',
  timestamp: '2026-11-18T16:00:00.000',
});

describe('EAQI classification', () => {
  it('uses the EEA upper bounds for PM2.5', () => {
    expect(classifyPollutant('pm25', 5)).toBe('good');
    expect(classifyPollutant('pm25', 5.5)).toBe('fair');
    expect(classifyPollutant('pm25', 50)).toBe('moderate');
    expect(classifyPollutant('pm25', 140)).toBe('very-poor');
    expect(classifyPollutant('pm25', 141)).toBe('extremely-poor');
  });

  it('uses pollutant-specific bounds for NO2 and O3', () => {
    expect(classifyPollutant('no2', 26)).toBe('moderate');
    expect(classifyPollutant('o3', 100)).toBe('fair');
  });

  it('sets the station level to the worst available band and names its driver', () => {
    const result = classifyStation([reading('no2', 20), reading('pm25', 30), reading('o3', 10)]);

    expect(result.level).toBe('moderate');
    expect(result.driver).toBe('pm25');
    expect(result.bandsByPollutant.o3).toBe('good');
  });

  it('does not determine the station index without NO2 or PM', () => {
    expect(classifyStation([reading('o3', 10), reading('pm25', 3)]).level).toBeNull();
    expect(classifyStation([reading('no2', 10), reading('o3', 10)]).level).toBeNull();
  });
});
