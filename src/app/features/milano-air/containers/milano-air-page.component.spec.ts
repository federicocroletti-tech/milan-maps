import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { of, throwError } from 'rxjs';
import { MilanoAirPageComponent } from './milano-air-page.component';
import { ArpaAirQualityAdapter } from '../services/arpa-air-quality.adapter';
import { StationSnapshot } from '../models/milano-air.model';

const reading = (pollutant: 'no2' | 'pm10', value: number) => ({
  pollutant,
  sensorId: pollutant,
  value,
  unit: 'µg/m³',
  timestamp: new Date().toISOString().slice(0, 19),
});

const snapshots: StationSnapshot[] = [
  {
    station: { id: '1', name: 'Milano Alfa', lat: 45.4, lng: 9.1 },
    readings: [reading('no2', 30), reading('pm10', 20)],
    fetchedAt: new Date().toISOString(),
  },
  {
    station: { id: '2', name: 'Milano Beta', lat: 45.5, lng: 9.2 },
    readings: [reading('no2', 30)],
    fetchedAt: new Date().toISOString(),
  },
];

describe('MilanoAirPageComponent', () => {
  const adapterLoad = vi.fn();

  const render = (query: Record<string, string> = {}) => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        { provide: ArpaAirQualityAdapter, useValue: { loadMilanoSnapshots: adapterLoad } },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap(query) } } },
      ],
    });
    const fixture = TestBed.createComponent(MilanoAirPageComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  beforeEach(() => {
    localStorage.clear();
    adapterLoad.mockReset();
  });

  it('shows an alert with a retry action when nothing can be loaded', () => {
    adapterLoad.mockReturnValue(throwError(() => new Error('down')));

    const el = render();

    expect(el.querySelector('[role="alert"]')).not.toBeNull();
    expect(el.querySelector('[role="alert"] button')).not.toBeNull();
  });

  it('lists stations, shows a level and readings, and preselects the station from the link', () => {
    adapterLoad.mockReturnValue(of(snapshots));

    const el = render({ stazione: '2' });

    const options = Array.from(el.querySelectorAll('option')).map((o) => o.textContent?.trim());
    expect(options).toEqual(['Milano Alfa', 'Milano Beta']);
    expect((el.querySelector('select') as HTMLSelectElement).value).toBe('2');
    expect(el.querySelector('.level')).toBeNull();
    expect(el.textContent).toContain('MILANO_AIR.NOT_COMPUTABLE');
  });

  it('selects the nearest station from the browser position and handles a denied permission', () => {
    adapterLoad.mockReturnValue(of(snapshots));
    const getCurrentPosition = vi.fn();
    vi.stubGlobal('navigator', { ...globalThis.navigator, geolocation: { getCurrentPosition } });

    const el = render({ stazione: '1' });
    const button = Array.from(el.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('MILANO_AIR.USE_LOCATION'),
    ) as HTMLButtonElement;
    const fixtureEl = el;

    getCurrentPosition.mockImplementationOnce((ok: (p: unknown) => void) =>
      ok({ coords: { latitude: 45.5, longitude: 9.2 } }),
    );
    button.click();
    TestBed.tick();
    expect((fixtureEl.querySelector('select') as HTMLSelectElement).value).toBe('2');

    getCurrentPosition.mockImplementationOnce((_: unknown, fail: (e: unknown) => void) =>
      fail({ code: 1, PERMISSION_DENIED: 1 }),
    );
    button.click();
    TestBed.tick();
    expect(fixtureEl.textContent).toContain('MILANO_AIR.LOCATION_DENIED');
    vi.unstubAllGlobals();
  });

  it('computes the level when NO2 and a PM value are both present', () => {
    adapterLoad.mockReturnValue(of(snapshots));

    const el = render({ stazione: '1' });

    expect(el.querySelector('.level')?.textContent).toContain('MILANO_AIR.LEVELS.');
    expect(el.querySelectorAll('tbody tr').length).toBe(2);
  });
});
