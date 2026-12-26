import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, retry, switchMap, timer, of } from 'rxjs';
import {
  ArpaStation,
  Pollutant,
  PollutantReading,
  StationSnapshot,
} from '../models/milano-air.model';

const SENSORS_URL = 'https://www.dati.lombardia.it/resource/ib47-atvt.json';
const READINGS_URL = 'https://www.dati.lombardia.it/resource/nicp-bhqi.json';
const READINGS_WINDOW_HOURS = 48;
const READINGS_LIMIT = 5000;
const INVALID_VALUE = -9999;
const MAX_RETRIES = 2;

const POLLUTANT_BY_SENSOR_TYPE: Readonly<Record<string, Pollutant>> = {
  'Particelle sospese PM2.5': 'pm25',
  'PM10 (SM2005)': 'pm10',
  'Biossido di Azoto': 'no2',
  Ozono: 'o3',
  'Biossido di Zolfo': 'so2',
};

interface SensorRow {
  idsensore: string;
  nometiposensore: string;
  unitamisura: string;
  idstazione: string;
  nomestazione: string;
  lat: string;
  lng: string;
}

interface ReadingRow {
  idsensore: string;
  data: string;
  valore: string;
}

export interface SensorRecord {
  sensorId: string;
  pollutant: Pollutant;
  unit: string;
  station: ArpaStation;
}

export function toSensorRecords(rows: readonly SensorRow[]): SensorRecord[] {
  return rows.flatMap((row) => {
    const pollutant = POLLUTANT_BY_SENSOR_TYPE[row.nometiposensore];
    if (!pollutant) {
      return [];
    }

    return [
      {
        sensorId: row.idsensore,
        pollutant,
        unit: row.unitamisura,
        station: {
          id: row.idstazione,
          name: row.nomestazione,
          lat: Number(row.lat),
          lng: Number(row.lng),
        },
      },
    ];
  });
}

/** Keeps the most recent valid value per sensor. Rows must be ordered by timestamp, newest first. */
export function latestValidReadings(
  rows: readonly ReadingRow[],
  sensors: readonly SensorRecord[],
): Map<string, PollutantReading> {
  const bySensor = new Map<string, PollutantReading>();
  const sensorInfo = new Map(
    sensors.map((sensor) => [sensor.sensorId, { pollutant: sensor.pollutant, unit: sensor.unit }]),
  );

  for (const row of rows) {
    if (bySensor.has(row.idsensore)) {
      continue;
    }

    const value = Number(row.valore);
    if (!Number.isFinite(value) || value === INVALID_VALUE) {
      continue;
    }

    const info = sensorInfo.get(row.idsensore);
    if (!info) {
      continue;
    }

    bySensor.set(row.idsensore, {
      pollutant: info.pollutant,
      sensorId: row.idsensore,
      value,
      unit: info.unit,
      timestamp: row.data,
    });
  }

  return bySensor;
}

export function buildSnapshots(
  sensors: readonly SensorRecord[],
  rows: readonly ReadingRow[],
  fetchedAt: string,
): StationSnapshot[] {
  const latestBySensor = latestValidReadings(rows, sensors);
  const sensorById = new Map(sensors.map((sensor) => [sensor.sensorId, sensor]));
  const historyByStation = new Map<string, PollutantReading[]>();
  for (const row of rows) {
    const sensor = sensorById.get(row.idsensore);
    const value = Number(row.valore);
    if (!sensor || !Number.isFinite(value) || value === INVALID_VALUE) {
      continue;
    }
    const list = historyByStation.get(sensor.station.id) ?? [];
    list.push({ pollutant: sensor.pollutant, sensorId: sensor.sensorId, value, unit: sensor.unit, timestamp: row.data });
    historyByStation.set(sensor.station.id, list);
  }
  const stations = new Map<string, { station: ArpaStation; readings: Map<Pollutant, PollutantReading> }>();

  for (const sensor of sensors) {
    const entry = stations.get(sensor.station.id) ?? {
      station: sensor.station,
      readings: new Map<Pollutant, PollutantReading>(),
    };
    stations.set(sensor.station.id, entry);

    const reading = latestBySensor.get(sensor.sensorId);
    const current = entry.readings.get(sensor.pollutant);
    if (reading && (!current || reading.timestamp > current.timestamp)) {
      entry.readings.set(sensor.pollutant, reading);
    }
  }

  return [...stations.values()]
    .map(({ station, readings }) => ({
      station,
      readings: [...readings.values()],
      history: historyByStation.get(station.id) ?? [],
      fetchedAt,
    }))
    .sort((a, b) => a.station.name.localeCompare(b.station.name, 'it'));
}

/** Socrata compares `data` as local time without offset, so the window is formatted the same way. */
function toLocalSocrataTimestamp(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');

  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  );
}

const retryWithBackoff = <T>() =>
  retry<T>({
    count: MAX_RETRIES,
    delay: (_error, retryCount) => timer(500 * 2 ** (retryCount - 1)),
  });

@Injectable({ providedIn: 'root' })
export class ArpaAirQualityAdapter {
  private readonly http = inject(HttpClient);

  /** Public open data with CORS enabled, so no token or backend is needed for this slice. */
  loadMilanoSnapshots(now = new Date()): Observable<StationSnapshot[]> {
    const sensorParams = new HttpParams()
      .set('$where', "comune='Milano' AND storico='N'")
      .set('$limit', '500');

    return this.http.get<SensorRow[]>(SENSORS_URL, { params: sensorParams }).pipe(
      retryWithBackoff(),
      map((rows) => toSensorRecords(rows)),
      switchMap((sensors) => {
        if (sensors.length === 0) {
          return of([]);
        }

        const since = new Date(now.getTime() - READINGS_WINDOW_HOURS * 60 * 60 * 1000);
        const readingParams = new HttpParams()
          .set('$select', 'idsensore,data,valore')
          .set(
            '$where',
            `idsensore in (${sensors.map((sensor) => `'${sensor.sensorId}'`).join(',')}) ` +
              `AND data > '${toLocalSocrataTimestamp(since)}'`,
          )
          .set('$order', 'data DESC')
          .set('$limit', String(READINGS_LIMIT));

        return this.http.get<ReadingRow[]>(READINGS_URL, { params: readingParams }).pipe(
          retryWithBackoff(),
          map((rows) => buildSnapshots(sensors, rows, now.toISOString())),
        );
      }),
    );
  }
}
