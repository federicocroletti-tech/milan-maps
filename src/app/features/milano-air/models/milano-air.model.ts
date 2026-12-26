export type Pollutant = 'pm25' | 'pm10' | 'no2' | 'o3' | 'so2';

export interface ArpaStation {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

export interface PollutantReading {
  pollutant: Pollutant;
  sensorId: string;
  value: number;
  unit: string;
  /** Local Milan time as published by ARPA Lombardia, e.g. "2026-11-18T16:00:00.000". */
  timestamp: string;
}

export interface StationSnapshot {
  station: ArpaStation;
  readings: PollutantReading[];
  /** Valid hourly values of the last 48 hours; absent in snapshots cached by older versions. */
  history?: PollutantReading[];
  fetchedAt: string;
}
