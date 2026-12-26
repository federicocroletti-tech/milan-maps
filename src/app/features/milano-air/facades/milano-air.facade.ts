import { Injectable, computed, inject, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { classifyStation } from '../domain/eaqi';
import { StationSnapshot } from '../models/milano-air.model';
import { ArpaAirQualityAdapter } from '../services/arpa-air-quality.adapter';
import { MilanoAirCacheService } from '../services/milano-air-cache.service';

export type MilanoAirStatus = 'idle' | 'loading' | 'loaded' | 'error';
export type MilanoAirSource = 'live' | 'cache';

@Injectable({ providedIn: 'root' })
export class MilanoAirFacade {
  private readonly adapter = inject(ArpaAirQualityAdapter);
  private readonly cache = inject(MilanoAirCacheService);
  private subscription: Subscription | null = null;

  readonly status = signal<MilanoAirStatus>('idle');
  readonly snapshots = signal<StationSnapshot[]>([]);
  readonly source = signal<MilanoAirSource | null>(null);
  /** ISO time of the snapshot currently shown: download time for live data, saved time for cache. */
  readonly fetchedAt = signal<string | null>(null);
  readonly selectedStationId = signal<string | null>(null);

  readonly selected = computed<StationSnapshot | null>(() => {
    const snapshots = this.snapshots();
    const id = this.selectedStationId();
    return snapshots.find((snapshot) => snapshot.station.id === id) ?? snapshots[0] ?? null;
  });

  readonly selectedEaqi = computed(() => {
    const selected = this.selected();
    return selected ? classifyStation(selected.readings) : null;
  });

  /**
   * Uses a fresh cache without a network call. Otherwise downloads the data and, if the download
   * fails, falls back to the last cached snapshot, which the UI labels with its date.
   */
  load(now = new Date()): void {
    this.subscription?.unsubscribe();

    const cached = this.cache.read();
    if (cached && this.cache.isFresh(cached, now)) {
      this.showSnapshots(cached.snapshots, 'cache', cached.savedAt);
      return;
    }

    this.status.set('loading');
    this.subscription = this.adapter.loadMilanoSnapshots(now).subscribe({
      next: (snapshots) => {
        const fetchedAt = now.toISOString();
        this.cache.write(snapshots, fetchedAt);
        this.showSnapshots(snapshots, 'live', fetchedAt);
      },
      error: () => {
        if (cached) {
          this.showSnapshots(cached.snapshots, 'cache', cached.savedAt);
        } else {
          this.status.set('error');
        }
      },
    });
  }

  selectStation(stationId: string): void {
    this.selectedStationId.set(stationId);
  }

  private showSnapshots(snapshots: StationSnapshot[], source: MilanoAirSource, fetchedAt: string): void {
    this.snapshots.set(snapshots);
    this.source.set(source);
    this.fetchedAt.set(fetchedAt);
    this.status.set('loaded');
  }
}
