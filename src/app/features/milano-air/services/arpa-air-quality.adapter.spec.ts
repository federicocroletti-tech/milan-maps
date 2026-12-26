import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import {
  ArpaAirQualityAdapter,
  buildSnapshots,
  latestValidReadings,
  toSensorRecords,
} from './arpa-air-quality.adapter';

const sensorRows = [
  {
    idsensore: '10',
    nometiposensore: 'Biossido di Azoto',
    unitamisura: 'µg/m³',
    idstazione: '548',
    nomestazione: 'Milano - Senato',
    lat: '45.4645',
    lng: '9.1914',
  },
  {
    idsensore: '11',
    nometiposensore: 'PM10 (SM2005)',
    unitamisura: 'µg/m³',
    idstazione: '548',
    nomestazione: 'Milano - Senato',
    lat: '45.4645',
    lng: '9.1914',
  },
  {
    idsensore: '12',
    nometiposensore: 'Temperatura',
    unitamisura: '°C',
    idstazione: '548',
    nomestazione: 'Milano - Senato',
    lat: '45.4645',
    lng: '9.1914',
  },
];

describe('toSensorRecords', () => {
  it('keeps only the five EAQI pollutant sensor types', () => {
    const sensors = toSensorRecords(sensorRows);

    expect(sensors.map((sensor) => sensor.pollutant)).toEqual(['no2', 'pm10']);
    expect(sensors[0].station).toEqual({
      id: '548',
      name: 'Milano - Senato',
      lat: 45.4645,
      lng: 9.1914,
    });
  });
});

describe('latestValidReadings', () => {
  const sensors = toSensorRecords(sensorRows);

  it('ignores the -9999 invalid marker and keeps the newest valid value per sensor', () => {
    const rows = [
      { idsensore: '10', data: '2026-11-18T16:00:00.000', valore: '-9999' },
      { idsensore: '10', data: '2026-11-18T15:00:00.000', valore: '42.5' },
      { idsensore: '10', data: '2026-11-18T14:00:00.000', valore: '30' },
    ];

    const latest = latestValidReadings(rows, sensors);

    expect(latest.get('10')).toEqual({
      pollutant: 'no2',
      sensorId: '10',
      value: 42.5,
      unit: 'µg/m³',
      timestamp: '2026-11-18T15:00:00.000',
    });
  });

  it('drops rows whose sensor is not in the EAQI sensor list', () => {
    const rows = [{ idsensore: '12', data: '2026-11-18T16:00:00.000', valore: '18' }];

    expect(latestValidReadings(rows, sensors).size).toBe(0);
  });
});

describe('buildSnapshots', () => {
  it('uses the most recent timestamp across sensors of the same pollutant', () => {
    const sensors = toSensorRecords([
      ...sensorRows,
      {
        idsensore: '13',
        nometiposensore: 'Biossido di Azoto',
        unitamisura: 'µg/m³',
        idstazione: '548',
        nomestazione: 'Milano - Senato',
        lat: '45.4645',
        lng: '9.1914',
      },
    ]);
    const rows = [
      { idsensore: '10', data: '2026-11-18T15:00:00.000', valore: '20' },
      { idsensore: '13', data: '2026-11-18T16:00:00.000', valore: '35' },
    ];

    const [snapshot] = buildSnapshots(sensors, rows, '2026-11-18T16:30:00.000Z');
    const no2 = snapshot.readings.find((reading) => reading.pollutant === 'no2');

    expect(no2?.sensorId).toBe('13');
    expect(no2?.value).toBe(35);
  });
});

describe('ArpaAirQualityAdapter', () => {
  it('filters Milano sensors, then requests readings in the local 48h window', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const adapter = TestBed.inject(ArpaAirQualityAdapter);
    const http = TestBed.inject(HttpTestingController);
    const now = new Date(2026, 10, 18, 16, 0, 0);

    let result: unknown;
    adapter.loadMilanoSnapshots(now).subscribe((snapshots) => (result = snapshots));

    const sensorRequest = http.expectOne((request) =>
      request.url.endsWith('/ib47-atvt.json'),
    );
    expect(sensorRequest.request.params.get('$where')).toBe("comune='Milano' AND storico='N'");
    sensorRequest.flush(sensorRows);

    const readingRequest = http.expectOne((request) => request.url.endsWith('/nicp-bhqi.json'));
    expect(readingRequest.request.params.get('$where')).toBe(
      "idsensore in ('10','11') AND data > '2026-11-16T16:00:00'",
    );
    readingRequest.flush([{ idsensore: '10', data: '2026-11-18T15:00:00.000', valore: '25' }]);

    http.verify();
    expect(result).toEqual([
      expect.objectContaining({
        station: expect.objectContaining({ id: '548' }),
        readings: [expect.objectContaining({ pollutant: 'no2', value: 25 })],
      }),
    ]);
  });
});
