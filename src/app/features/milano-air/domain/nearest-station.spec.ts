import { StationSnapshot } from '../models/milano-air.model';
import { distanceKm, nearestStation } from './nearest-station';

const snap = (id: string, lat: number, lng: number): StationSnapshot => ({
  station: { id, name: id, lat, lng },
  readings: [],
  fetchedAt: '2026-11-18T10:00:00.000Z',
});

describe('nearestStation', () => {
  it('computes a plausible distance between Duomo and Città Studi', () => {
    expect(distanceKm(45.4642, 9.19, 45.4783, 9.2268)).toBeGreaterThan(2.5);
    expect(distanceKm(45.4642, 9.19, 45.4783, 9.2268)).toBeLessThan(3.5);
  });

  it('picks the closest station and skips those without coordinates', () => {
    const result = nearestStation(
      [snap('far', 45.5, 9.3), snap('near', 45.465, 9.191), snap('nan', Number.NaN, Number.NaN)],
      45.4642,
      9.19,
    );

    expect(result?.stationId).toBe('near');
  });

  it('returns null when no station has coordinates', () => {
    expect(nearestStation([snap('nan', Number.NaN, Number.NaN)], 45.4, 9.1)).toBeNull();
  });
});
