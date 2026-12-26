import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { EaqiLevel } from '../domain/eaqi';
import { MilanoAirFacade } from '../facades/milano-air.facade';
import { nearestStation } from '../domain/nearest-station';
import { summarizeLast24h } from '../domain/history';
import { Pollutant } from '../models/milano-air.model';

const POLLUTANT_LABEL: Record<Pollutant, string> = {
  pm25: 'PM2.5',
  pm10: 'PM10',
  no2: 'NO₂',
  o3: 'O₃',
  so2: 'SO₂',
};

const EEA_AQI_URL = 'https://airindex.eea.europa.eu/AQI/index.html';
const STALE_AFTER_MS = 6 * 60 * 60 * 1000;

/** Official EEA health messages, quoted verbatim in English from the EEA air quality index. */
const EEA_HEALTH_MESSAGES: Record<EaqiLevel, { general: string; sensitive: string }> = {
  good: {
    general: 'The air quality is good. Enjoy your usual outdoor activities.',
    sensitive: 'The air quality is good. Enjoy your usual outdoor activities.',
  },
  fair: {
    general: 'Enjoy your usual outdoor activities',
    sensitive: 'Enjoy your usual outdoor activities',
  },
  moderate: {
    general: 'Enjoy your usual outdoor activities',
    sensitive: 'Consider reducing intense outdoor activities, if you experience symptoms.',
  },
  poor: {
    general:
      'Consider reducing intense activities outdoors, if you experience symptoms such as sore eyes, a cough or sore throat',
    sensitive:
      'Consider reducing physical activities, particularly outdoors, especially if you experience symptoms.',
  },
  'very-poor': {
    general:
      'Consider reducing intense activities outdoors, if you experience symptoms such as sore eyes, a cough or sore throat',
    sensitive:
      'Reduce physical activities, particularly outdoors, especially if you experience symptoms.',
  },
  'extremely-poor': {
    general: 'Reduce physical activities outdoors.',
    sensitive: 'Avoid physical activities outdoors.',
  },
};

@Component({
  selector: 'app-milano-air-page',
  imports: [TranslatePipe, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="milano-air" id="main">
      <header>
        <h1>{{ 'MILANO_AIR.TITLE' | translate }}</h1>
        <p>{{ 'MILANO_AIR.INTRO' | translate }}</p>
        <p class="source">
          {{ 'MILANO_AIR.SOURCE' | translate }}
          <a class="underline" [href]="eeaUrl" target="_blank" rel="noopener">{{ 'MILANO_AIR.EEA_LINK' | translate }}</a>
        </p>
      </header>

      @switch (facade.status()) {
        @case ('loading') {
          <p role="status">{{ 'MILANO_AIR.LOADING' | translate }}</p>
        }
        @case ('error') {
          <div role="alert" class="notice">
            <p>{{ 'MILANO_AIR.ERROR' | translate }}</p>
            <button type="button" (click)="retry()">{{ 'MILANO_AIR.RETRY' | translate }}</button>
          </div>
        }
        @case ('loaded') {
          @if (facade.source() === 'cache' && facade.fetchedAt()) {
            <p role="note" class="notice">
              {{ 'MILANO_AIR.CACHE_NOTICE' | translate }} {{ facade.fetchedAt() | date: 'dd/MM/yyyy HH:mm' }}
            </p>
          }

          @if (facade.selected(); as selected) {
            <div class="station-picker">
              <label for="station">{{ 'MILANO_AIR.STATION' | translate }}</label>
              <select id="station" (change)="onStationChange($event)">
                @for (snapshot of facade.snapshots(); track snapshot.station.id) {
                  <option [value]="snapshot.station.id" [selected]="snapshot.station.id === selected.station.id">
                    {{ snapshot.station.name }}
                  </option>
                }
              </select>
              <button type="button" (click)="useMyLocation()">{{ 'MILANO_AIR.USE_LOCATION' | translate }}</button>
              <p class="hint">{{ 'MILANO_AIR.LOCATION_PRIVACY' | translate }}</p>
              <p role="status" class="hint">
                @switch (locationState().kind) {
                  @case ('found') {
                    {{ 'MILANO_AIR.NEAREST_FOUND' | translate }} {{ locationState().km }} km
                  }
                  @case ('denied') {
                    {{ 'MILANO_AIR.LOCATION_DENIED' | translate }}
                  }
                  @case ('unavailable') {
                    {{ 'MILANO_AIR.LOCATION_UNAVAILABLE' | translate }}
                  }
                }
              </p>
            </div>

            @if (facade.selectedEaqi(); as eaqi) {
              <section aria-labelledby="level-title">
                <h2 id="level-title">{{ 'MILANO_AIR.LEVEL_TITLE' | translate }}</h2>
                @if (levelKey(); as key) {
                  <p class="level">{{ key | translate }}</p>
                  @if (advice(); as text) {
                    <p>
                      <strong>{{ 'MILANO_AIR.ADVICE_GENERAL' | translate }}:</strong> {{ text.general }}<br />
                      <strong>{{ 'MILANO_AIR.ADVICE_SENSITIVE' | translate }}:</strong> {{ text.sensitive }}
                    </p>
                  }
                  <p class="hint">{{ 'MILANO_AIR.ADVICE_SOURCE' | translate }}</p>
                } @else {
                  <p>{{ 'MILANO_AIR.NOT_COMPUTABLE' | translate }}</p>
                }
              </section>
            }

            <section aria-labelledby="readings-title">
              <h2 id="readings-title">{{ 'MILANO_AIR.READINGS_TITLE' | translate }}</h2>
              @if (rows().length) {
                <table>
                  <thead>
                    <tr>
                      <th scope="col">{{ 'MILANO_AIR.COL_POLLUTANT' | translate }}</th>
                      <th scope="col">{{ 'MILANO_AIR.COL_VALUE' | translate }}</th>
                      <th scope="col">{{ 'MILANO_AIR.COL_TIME' | translate }}</th>
                      <th scope="col">{{ 'MILANO_AIR.COL_BAND' | translate }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (row of rows(); track row.label) {
                      <tr>
                        <th scope="row">{{ row.label }}</th>
                        <td>{{ row.value }} {{ row.unit }}</td>
                        <td>
                          {{ row.time }}
                          @if (row.stale) {
                            <span class="stale">{{ 'MILANO_AIR.STALE' | translate }}</span>
                          }
                        </td>
                        <td>{{ row.bandKey ? (row.bandKey | translate) : '—' }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              } @else {
                <p>{{ 'MILANO_AIR.NO_READINGS' | translate }}</p>
              }
              <p class="hint">{{ 'MILANO_AIR.TIME_NOTE' | translate }}</p>
            </section>

            <section aria-labelledby="history-title">
              <h2 id="history-title">{{ 'MILANO_AIR.HISTORY_TITLE' | translate }}</h2>
              @if (history().length) {
                <table>
                  <thead>
                    <tr>
                      <th scope="col">{{ 'MILANO_AIR.COL_POLLUTANT' | translate }}</th>
                      <th scope="col">{{ 'MILANO_AIR.HISTORY_MIN' | translate }}</th>
                      <th scope="col">{{ 'MILANO_AIR.HISTORY_MAX' | translate }}</th>
                      <th scope="col">{{ 'MILANO_AIR.HISTORY_COUNT' | translate }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (item of history(); track item.label) {
                      <tr>
                        <th scope="row">{{ item.label }}</th>
                        <td>{{ item.min }}</td>
                        <td>{{ item.max }}</td>
                        <td>{{ item.count }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              } @else {
                <p>{{ 'MILANO_AIR.HISTORY_NONE' | translate }}</p>
              }
              <p class="hint">{{ 'MILANO_AIR.HISTORY_NOTE' | translate }}</p>
            </section>

            <section aria-labelledby="limits-title">
              <h2 id="limits-title">{{ 'MILANO_AIR.LIMITS_TITLE' | translate }}</h2>
              <ul>
                <li>{{ 'MILANO_AIR.LIMIT_NOT_REALTIME' | translate }}</li>
                <li>{{ 'MILANO_AIR.LIMIT_NOT_COMPLIANCE' | translate }}</li>
                <li>{{ 'MILANO_AIR.LIMIT_PROVISIONAL' | translate }}</li>
              </ul>
            </section>

            <section aria-labelledby="actions-title">
              <h2 id="actions-title">{{ 'MILANO_AIR.ACTIONS_TITLE' | translate }}</h2>
              <button type="button" (click)="copyLink()">
                {{ (copied() ? 'MILANO_AIR.LINK_COPIED' : 'MILANO_AIR.COPY_LINK') | translate }}
              </button>
              <button type="button" (click)="downloadJson()">{{ 'MILANO_AIR.DOWNLOAD_JSON' | translate }}</button>
            </section>
          } @else {
            <p>{{ 'MILANO_AIR.NO_STATIONS' | translate }}</p>
          }
        }
      }
    </main>
  `,
  styles: `
    .milano-air {
      display: grid;
      gap: 1.5rem;
      max-width: 52rem;
      margin: 0 auto;
      padding: 1.5rem;
    }
    .source,
    .hint {
      color: var(--airmap-muted);
      font-size: 0.9rem;
    }
    .notice {
      border: 1px solid var(--airmap-border);
      border-radius: 0.5rem;
      padding: 0.75rem 1rem;
    }
    .level {
      font-size: 1.25rem;
      font-weight: 600;
    }
    .stale {
      color: var(--airmap-muted);
      font-style: italic;
      margin-left: 0.5rem;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th,
    td {
      text-align: left;
      padding: 0.4rem 0.5rem;
      border-bottom: 1px solid var(--airmap-border);
    }
    button {
      margin-right: 0.5rem;
    }
  `,
})
export class MilanoAirPageComponent {
  protected readonly facade = inject(MilanoAirFacade);
  private readonly route = inject(ActivatedRoute);

  protected readonly eeaUrl = EEA_AQI_URL;
  protected readonly copied = signal(false);
  protected readonly locationState = signal<{ kind: 'idle' | 'found' | 'denied' | 'unavailable'; km?: string }>({
    kind: 'idle',
  });

  protected readonly levelKey = computed(() => {
    const level = this.facade.selectedEaqi()?.level;
    return level ? `MILANO_AIR.LEVELS.${level}` : null;
  });

  protected readonly advice = computed(() => {
    const level = this.facade.selectedEaqi()?.level;
    return level ? EEA_HEALTH_MESSAGES[level] : null;
  });

  protected readonly history = computed(() =>
    summarizeLast24h(this.facade.selected()?.history ?? []).map((item) => ({
      ...item,
      label: POLLUTANT_LABEL[item.pollutant],
    })),
  );

  protected readonly rows = computed(() => {
    const selected = this.facade.selected();
    const eaqi = this.facade.selectedEaqi();
    if (!selected || !eaqi) {
      return [];
    }

    const now = Date.now();
    return selected.readings.map((reading) => {
      const band = eaqi.bandsByPollutant[reading.pollutant];
      return {
        label: POLLUTANT_LABEL[reading.pollutant],
        value: reading.value,
        unit: reading.unit,
        // ARPA publishes Milan local time without offset; parsing it as local time is correct for Italian browsers.
        time: reading.timestamp.slice(0, 16).replace('T', ' '),
        stale: now - new Date(reading.timestamp).getTime() > STALE_AFTER_MS,
        bandKey: band ? `MILANO_AIR.LEVELS.${band}` : '',
      };
    });
  });

  constructor() {
    const requested = this.route.snapshot.queryParamMap.get('stazione');
    if (requested) {
      this.facade.selectStation(requested);
    }
    this.facade.load();
  }

  protected onStationChange(event: Event): void {
    this.facade.selectStation((event.target as HTMLSelectElement).value);
  }

  protected retry(): void {
    this.facade.load();
  }

  protected useMyLocation(): void {
    const geolocation = globalThis.navigator.geolocation;
    if (!geolocation) {
      this.locationState.set({ kind: 'unavailable' });
      return;
    }

    geolocation.getCurrentPosition(
      (position) => this.applyPosition(position.coords.latitude, position.coords.longitude),
      (error) => this.locationState.set({ kind: error.code === error.PERMISSION_DENIED ? 'denied' : 'unavailable' }),
      { maximumAge: 300_000, timeout: 10_000 },
    );
  }

  /** The position is used once to pick a station and is neither stored nor sent anywhere. */
  protected applyPosition(lat: number, lng: number): void {
    const nearest = nearestStation(this.facade.snapshots(), lat, lng);
    if (!nearest) {
      this.locationState.set({ kind: 'unavailable' });
      return;
    }
    this.facade.selectStation(nearest.stationId);
    this.locationState.set({ kind: 'found', km: nearest.distanceKm.toFixed(1) });
  }

  protected copyLink(): void {
    const stationId = this.facade.selected()?.station.id;
    if (!stationId) {
      return;
    }

    const url = new URL(globalThis.location.href);
    url.searchParams.set('stazione', stationId);
    globalThis.navigator.clipboard
      ?.writeText(url.toString())
      .then(() => this.copied.set(true))
      .catch(() => this.copied.set(false));
  }

  protected downloadJson(): void {
    const selected = this.facade.selected();
    if (!selected) {
      return;
    }

    const payload = {
      source: 'ARPA Lombardia open data (CC0 1.0)',
      fetchedAt: this.facade.fetchedAt(),
      dataOrigin: this.facade.source(),
      station: selected.station,
      eaqi: this.facade.selectedEaqi(),
      readings: selected.readings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `milano-aria-${selected.station.id}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  }
}
