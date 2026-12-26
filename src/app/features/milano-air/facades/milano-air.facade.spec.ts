import { TestBed } from '@angular/core/testing';
import { throwError } from 'rxjs';
import { MilanoAirFacade } from './milano-air.facade';
import { ArpaAirQualityAdapter } from '../services/arpa-air-quality.adapter';
import { MilanoAirCacheService } from '../services/milano-air-cache.service';
import { StationSnapshot } from '../models/milano-air.model';

const snapshot: StationSnapshot = {
  station: { id: '548', name: 'Milano - Senato', lat: 45.46, lng: 9.19 },
  readings: [{ pollutant: 'no2', sensorId: '10', value: 42, unit: 'µg/m³', timestamp: '2026-11-18T15:00:00.000' }],
  fetchedAt: '2026-11-18T15:10:00.000Z',
};

describe('MilanoAirFacade', () => {
  const now = new Date('2026-11-18T16:00:00.000Z');
  const adapterLoad = vi.fn();

  beforeEach(() => {
    localStorage.clear();
    adapterLoad.mockReset();
    TestBed.configureTestingModule({
      providers: [{ provide: ArpaAirQualityAdapter, useValue: { loadMilanoSnapshots: adapterLoad } }],
    });
  });

  it('serves a fresh cache without calling the network', () => {
    TestBed.inject(MilanoAirCacheService).write([snapshot], '2026-11-18T15:30:00.000Z');
    const facade = TestBed.inject(MilanoAirFacade);

    facade.load(now);

    expect(adapterLoad).not.toHaveBeenCalled();
    expect(facade.source()).toBe('cache');
    expect(facade.selected()?.station.id).toBe('548');
  });

  it('falls back to a dated cache when the download fails', () => {
    TestBed.inject(MilanoAirCacheService).write([snapshot], '2026-11-18T08:00:00.000Z');
    adapterLoad.mockReturnValue(throwError(() => new Error('429')));
    const facade = TestBed.inject(MilanoAirFacade);

    facade.load(now);

    expect(adapterLoad).toHaveBeenCalledOnce();
    expect(facade.status()).toBe('loaded');
    expect(facade.source()).toBe('cache');
    expect(facade.fetchedAt()).toBe('2026-11-18T08:00:00.000Z');
  });
});
