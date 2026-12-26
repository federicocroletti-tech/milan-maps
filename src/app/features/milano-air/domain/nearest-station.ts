import { StationSnapshot } from '../models/milano-air.model';

const EARTH_RADIUS_KM = 6371;

const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;

/** Great-circle distance in km between two WGS84 points. */
export function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}

export interface NearestStation {
  stationId: string;
  distanceKm: number;
}

/** Nearest station among those with known coordinates; null when none has them (positions are never guessed). */
export function nearestStation(snapshots: readonly StationSnapshot[], lat: number, lng: number): NearestStation | null {
  let best: NearestStation | null = null;
  for (const { station } of snapshots) {
    if (!Number.isFinite(station.lat) || !Number.isFinite(station.lng)) {
      continue;
    }
    const distance = distanceKm(lat, lng, station.lat, station.lng);
    if (!best || distance < best.distanceKm) {
      best = { stationId: station.id, distanceKm: distance };
    }
  }
  return best;
}
