import { Injectable } from '@angular/core';
import { StationSnapshot } from '../models/milano-air.model';

export interface CachedSnapshots {
  savedAt: string;
  snapshots: StationSnapshot[];
}

export const MILANO_AIR_CACHE_TTL_MS = 60 * 60 * 1000;
const STORAGE_KEY = 'airmap-milano-air-snapshots';

/** Local cache for the last successful ARPA download. Storage failures never block the page. */
@Injectable({ providedIn: 'root' })
export class MilanoAirCacheService {
  read(): CachedSnapshots | null {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CachedSnapshots) : null;
    } catch {
      return null;
    }
  }

  write(snapshots: StationSnapshot[], savedAt: string): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify({ savedAt, snapshots }));
    } catch {
      // Quota or privacy mode: the page still works without the cache.
    }
  }

  isFresh(cached: CachedSnapshots, now = new Date()): boolean {
    return now.getTime() - new Date(cached.savedAt).getTime() < MILANO_AIR_CACHE_TTL_MS;
  }
}
