'use client';

import { useEffect, useMemo, useState } from 'react';
import DottedMap from 'dotted-map';
import {
  fetchReferralAnalytics,
  type ReferralAnalytics,
  type ReferralBreakdown,
  type ReferralVisitRow,
} from '@/lib/referrals-api';

/* ─────────────────────── timezone → approx lat/lng ─────────────────────── */

const TIMEZONE_COORDS: Record<string, [number, number]> = {
  'America/New_York': [40.71, -74.01],
  'America/Chicago': [41.88, -87.63],
  'America/Denver': [39.74, -104.98],
  'America/Los_Angeles': [34.05, -118.24],
  'America/Anchorage': [61.22, -149.89],
  'Pacific/Honolulu': [21.31, -157.86],
  'America/Toronto': [43.65, -79.38],
  'America/Vancouver': [49.28, -123.12],
  'America/Mexico_City': [19.43, -99.13],
  'America/Sao_Paulo': [-23.55, -46.63],
  'America/Argentina/Buenos_Aires': [-34.6, -58.38],
  'America/Bogota': [4.71, -74.07],
  'America/Lima': [-12.05, -77.04],
  'America/Santiago': [-33.45, -70.67],
  'Europe/London': [51.51, -0.13],
  'Europe/Paris': [48.86, 2.35],
  'Europe/Berlin': [52.52, 13.41],
  'Europe/Madrid': [40.42, -3.7],
  'Europe/Rome': [41.9, 12.5],
  'Europe/Amsterdam': [52.37, 4.9],
  'Europe/Brussels': [50.85, 4.35],
  'Europe/Zurich': [47.38, 8.54],
  'Europe/Vienna': [48.21, 16.37],
  'Europe/Stockholm': [59.33, 18.07],
  'Europe/Oslo': [59.91, 10.75],
  'Europe/Copenhagen': [55.68, 12.57],
  'Europe/Helsinki': [60.17, 24.94],
  'Europe/Warsaw': [52.23, 21.01],
  'Europe/Prague': [50.08, 14.44],
  'Europe/Bucharest': [44.43, 26.1],
  'Europe/Athens': [37.98, 23.73],
  'Europe/Istanbul': [41.01, 28.98],
  'Europe/Moscow': [55.76, 37.62],
  'Europe/Kiev': [50.45, 30.52],
  'Europe/Lisbon': [38.72, -9.14],
  'Europe/Dublin': [53.35, -6.26],
  'Asia/Kolkata': [28.61, 77.23],
  'Asia/Calcutta': [22.57, 88.36],
  'Asia/Mumbai': [19.08, 72.88],
  'Asia/Tokyo': [35.68, 139.69],
  'Asia/Shanghai': [31.23, 121.47],
  'Asia/Hong_Kong': [22.32, 114.17],
  'Asia/Singapore': [1.35, 103.82],
  'Asia/Seoul': [37.57, 126.98],
  'Asia/Bangkok': [13.76, 100.5],
  'Asia/Jakarta': [-6.21, 106.85],
  'Asia/Dubai': [25.2, 55.27],
  'Asia/Riyadh': [24.69, 46.72],
  'Asia/Tehran': [35.69, 51.42],
  'Asia/Karachi': [24.86, 67.01],
  'Asia/Dhaka': [23.81, 90.41],
  'Asia/Kuala_Lumpur': [3.14, 101.69],
  'Asia/Taipei': [25.03, 121.57],
  'Asia/Manila': [14.6, 120.98],
  'Australia/Sydney': [-33.87, 151.21],
  'Australia/Melbourne': [-37.81, 144.96],
  'Australia/Perth': [-31.95, 115.86],
  'Australia/Brisbane': [-27.47, 153.03],
  'Pacific/Auckland': [-36.85, 174.76],
  'Africa/Cairo': [30.04, 31.24],
  'Africa/Lagos': [6.52, 3.38],
  'Africa/Johannesburg': [-26.2, 28.04],
  'Africa/Nairobi': [-1.29, 36.82],
  'Africa/Casablanca': [33.59, -7.62],
  'Africa/Accra': [5.56, -0.19],
};

/** ISO-3166 country code → approx lat/lng (capitals / centroids). */
const COUNTRY_COORDS: Record<string, [number, number]> = {
  US: [38.9, -77.04], GB: [51.51, -0.13], DE: [52.52, 13.41], FR: [48.86, 2.35],
  IN: [28.61, 77.23], JP: [35.68, 139.69], CN: [39.91, 116.39], BR: [-15.79, -47.88],
  AU: [-33.87, 151.21], CA: [45.42, -75.7], KR: [37.57, 126.98], SG: [1.35, 103.82],
  NL: [52.37, 4.9], ES: [40.42, -3.7], IT: [41.9, 12.5], SE: [59.33, 18.07],
  CH: [47.38, 8.54], AT: [48.21, 16.37], NO: [59.91, 10.75], DK: [55.68, 12.57],
  FI: [60.17, 24.94], PL: [52.23, 21.01], CZ: [50.08, 14.44], RO: [44.43, 26.1],
  GR: [37.98, 23.73], TR: [41.01, 28.98], RU: [55.76, 37.62], UA: [50.45, 30.52],
  PT: [38.72, -9.14], IE: [53.35, -6.26], BE: [50.85, 4.35], MX: [19.43, -99.13],
  AR: [-34.6, -58.38], CO: [4.71, -74.07], CL: [-33.45, -70.67], PE: [-12.05, -77.04],
  ZA: [-26.2, 28.04], NG: [6.52, 3.38], EG: [30.04, 31.24], KE: [-1.29, 36.82],
  AE: [25.2, 55.27], SA: [24.69, 46.72], PK: [24.86, 67.01], BD: [23.81, 90.41],
  TH: [13.76, 100.5], VN: [21.03, 105.85], PH: [14.6, 120.98], MY: [3.14, 101.69],
  ID: [-6.21, 106.85], TW: [25.03, 121.57], HK: [22.32, 114.17], IL: [31.77, 35.22],
  NZ: [-41.29, 174.78], HU: [47.5, 19.04], HR: [45.81, 15.98], BG: [42.7, 23.32],
  RS: [44.79, 20.47], SK: [48.15, 17.11], LT: [54.69, 25.28], LV: [56.95, 24.11],
  EE: [59.44, 24.75], SI: [46.06, 14.51],
};

/* ─────────────────────────── Dotted map data ──────────────────────────── */

const dottedMap = new DottedMap({ height: 55, grid: 'diagonal' });
const basePoints = dottedMap.getPoints();

/* ─────────────────────────── Sub-components ──────────────────────────── */

interface ReferralAnalyticsViewProps {
  slug: string;
}

function Breakdown({ title, rows }: { title: string; rows: ReferralBreakdown[] }): JSX.Element {
  const maxCount = rows.length > 0 ? rows[0].count : 1;
  return (
    <section className="rounded-xl border border-[var(--border-panel)] bg-[var(--bg-surface)] p-4">
      <p className="text-sm font-medium text-[var(--text-primary)]">{title}</p>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-[var(--text-muted)]">No data yet.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {rows.map((row) => (
            <li key={row.key} className="space-y-1">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="truncate text-[var(--text-primary)]">{row.key}</span>
                <span className="text-[var(--text-muted)] tabular-nums">{row.count}</span>
              </div>
              <div className="h-1 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--signal-blue)] transition-all duration-500"
                  style={{ width: `${(row.count / maxCount) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function utmLabel(visit: ReferralVisitRow): string {
  const parts = [visit.utmSource, visit.utmMedium, visit.utmCampaign].filter(Boolean);
  return parts.length > 0 ? parts.join(' / ') : '—';
}

/* ─────────────────── World map (SVG dotted map) ─────────────────────── */

interface MapMarker {
  lat: number;
  lng: number;
  count: number;
  label: string;
}

function latLngToXY(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng + 180) / 360) * 120;
  const y = ((90 - lat) / 180) * 60;
  return { x, y };
}

function WorldMap({ markers }: { markers: MapMarker[] }): JSX.Element {
  const maxCount = useMemo(() => Math.max(1, ...markers.map((m) => m.count)), [markers]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="rounded-xl border border-[var(--border-panel)] bg-[var(--bg-surface)] p-4">
      <p className="text-sm font-medium text-[var(--text-primary)] mb-3">Visitor Map</p>
      <div className="relative w-full overflow-hidden">
        <svg viewBox="0 0 120 60" className="w-full h-auto">
          {/* base dots */}
          {basePoints.map((point, index) => (
            <circle key={index} cx={point.x} cy={point.y} r={0.15} fill="var(--text-muted)" opacity={0.18} />
          ))}
          {/* glow filter */}
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="0.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* location markers */}
          {markers.map((marker, i) => {
            const { x, y } = latLngToXY(marker.lat, marker.lng);
            const r = 0.4 + (marker.count / maxCount) * 1.2;
            const isHovered = hoveredIdx === i;
            return (
              <g key={`${marker.label}-${i}`}>
                {/* pulse ring */}
                <circle
                  cx={x}
                  cy={y}
                  r={r * 2.5}
                  fill="var(--signal-blue)"
                  opacity={0.08}
                >
                  <animate
                    attributeName="r"
                    from={String(r * 1.5)}
                    to={String(r * 3)}
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    from="0.12"
                    to="0"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
                {/* main dot */}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? r * 1.4 : r}
                  fill="var(--signal-blue)"
                  opacity={0.85}
                  filter="url(#glow)"
                  className="cursor-pointer"
                  style={{ transition: 'r 0.2s ease' }}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
                {/* tooltip on hover */}
                {isHovered && (
                  <g>
                    <rect
                      x={x + r + 0.8}
                      y={y - 2.5}
                      width={Math.max(marker.label.length * 0.65 + 4, 10)}
                      height={4}
                      rx={0.5}
                      fill="var(--slate-ink)"
                      opacity={0.9}
                    />
                    <text
                      x={x + r + 1.5}
                      y={y - 0.3}
                      fontSize="2"
                      fill="#fff"
                      fontFamily="system-ui, sans-serif"
                    >
                      {marker.label}: {marker.count}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
        {markers.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-sm text-[var(--text-muted)]">No location data yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────── Derive map markers from country or timezone data ──────── */

function deriveMarkers(data: ReferralAnalytics): MapMarker[] {
  const markers: MapMarker[] = [];

  // Prefer country data
  if (data.byCountry.length > 0) {
    for (const row of data.byCountry) {
      const coords = COUNTRY_COORDS[row.key.toUpperCase()];
      if (coords) {
        markers.push({ lat: coords[0], lng: coords[1], count: row.count, label: row.key });
      }
    }
  }

  // Supplement / fallback with timezone data
  if (data.byTimezone && data.byTimezone.length > 0) {
    const existingLabels = new Set(markers.map((m) => m.label));
    for (const row of data.byTimezone) {
      const coords = TIMEZONE_COORDS[row.key];
      if (coords && !existingLabels.has(row.key)) {
        const shortLabel = row.key.split('/').pop()?.replace(/_/g, ' ') ?? row.key;
        markers.push({ lat: coords[0], lng: coords[1], count: row.count, label: shortLabel });
      }
    }
  }

  return markers;
}

/* ──────────────────────── Main analytics view ─────────────────────────── */

export default function ReferralAnalyticsView({ slug }: ReferralAnalyticsViewProps): JSX.Element {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<ReferralAnalytics | null>(null);
  const [missing, setMissing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uniqueOnly, setUniqueOnly] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async (): Promise<void> => {
      setLoading(true);
      const next = await fetchReferralAnalytics(slug, page, uniqueOnly);
      if (cancelled) return;
      setData(next);
      setMissing(!next);
      setLoading(false);
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [slug, page, uniqueOnly]);

  const markers = useMemo(() => (data ? deriveMarkers(data) : []), [data]);
  const hasCountryData = (data?.byCountry ?? []).length > 0;

  if (missing) {
    return (
      <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center px-6">
        <p className="text-sm text-[var(--text-muted)]">This referral link is not available.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header + unique toggle */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wide text-[var(--text-muted)]">Referral</p>
            <p className="text-2xl font-semibold">{data?.slug ?? slug}</p>
            <p className="text-sm text-[var(--text-muted)] break-all">
              {data?.destinationUrl ?? (loading ? 'Loading…' : '')}
            </p>
            {data && !data.active && (
              <p className="text-sm text-[var(--status-warning)]">This link is paused. New visits are not recorded.</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => { setUniqueOnly((v) => !v); setPage(1); }}
            className={`
              self-start shrink-0 flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition-all duration-200
              ${uniqueOnly
                ? 'border-[var(--signal-blue)] bg-[var(--signal-blue)]/10 text-[var(--signal-blue)]'
                : 'border-[var(--border-panel)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--signal-blue)] hover:text-[var(--text-primary)]'
              }
            `}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            {uniqueOnly ? 'Unique users' : 'All visits'}
          </button>
        </header>

        {/* Stat cards */}
        <section className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[var(--border-panel)] bg-[var(--bg-surface)] p-4">
            <p className="text-xs text-[var(--text-muted)]">{uniqueOnly ? 'Unique visitors' : 'Visits'}</p>
            <p className="mt-1 text-2xl font-semibold">{data?.totalVisits ?? '—'}</p>
          </article>
          <article className="rounded-xl border border-[var(--border-panel)] bg-[var(--bg-surface)] p-4">
            <p className="text-xs text-[var(--text-muted)]">Unique visitors</p>
            <p className="mt-1 text-2xl font-semibold">{data?.uniqueVisitors ?? '—'}</p>
          </article>
          <article className="rounded-xl border border-[var(--border-panel)] bg-[var(--bg-surface)] p-4">
            <p className="text-xs text-[var(--text-muted)]">Last 30 days</p>
            <ul className="mt-2 max-h-28 space-y-1 overflow-auto text-sm">
              {(data?.byDay ?? []).length === 0 && (
                <li className="text-[var(--text-muted)]">No visits in this window.</li>
              )}
              {(data?.byDay ?? []).map((day) => (
                <li key={day.date} className="flex justify-between gap-3">
                  <span>{day.date}</span>
                  <span className="text-[var(--text-muted)]">{day.count}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        {/* World Map */}
        <WorldMap markers={markers} />

        {/* Breakdowns */}
        <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <Breakdown title="Referrer" rows={data?.byReferrer ?? []} />
          <Breakdown title={hasCountryData ? 'Country' : 'Country (from timezone)'} rows={
            hasCountryData
              ? data?.byCountry ?? []
              : (data?.byTimezone ?? []).map((row) => ({
                  key: row.key.split('/').pop()?.replace(/_/g, ' ') ?? row.key,
                  count: row.count,
                }))
          } />
          <Breakdown title="Timezone" rows={data?.byTimezone ?? []} />
          <Breakdown title="Device" rows={data?.byDevice ?? []} />
          <Breakdown title="Browser" rows={data?.byBrowser ?? []} />
          <Breakdown title="UTM source" rows={data?.byUtmSource ?? []} />
        </section>

        {/* Visit log table */}
        <section className="rounded-xl border border-[var(--border-panel)] bg-[var(--bg-surface)] overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-panel)] text-left text-[var(--text-muted)]">
                <th className="px-4 py-3 font-medium">Time</th>
                <th className="px-4 py-3 font-medium">Referrer</th>
                <th className="px-4 py-3 font-medium">Country</th>
                <th className="px-4 py-3 font-medium">Device</th>
                <th className="px-4 py-3 font-medium">Browser</th>
                <th className="px-4 py-3 font-medium">OS</th>
                <th className="px-4 py-3 font-medium">Language</th>
                <th className="px-4 py-3 font-medium">Timezone</th>
                <th className="px-4 py-3 font-medium">Screen</th>
                <th className="px-4 py-3 font-medium">UTM</th>
              </tr>
            </thead>
            <tbody>
              {(data?.visits.items ?? []).length === 0 && (
                <tr>
                  <td colSpan={10} className="px-4 py-8 text-[var(--text-muted)]">
                    {loading ? 'Loading visits…' : 'No visits yet.'}
                  </td>
                </tr>
              )}
              {(data?.visits.items ?? []).map((visit) => (
                <tr key={visit.id} className="border-b border-[var(--border-subtle)] align-top">
                  <td className="px-4 py-3 whitespace-nowrap">
                    {new Date(visit.visitedAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 max-w-[220px] truncate">{visit.referrer || '—'}</td>
                  <td className="px-4 py-3">{visit.country || visit.timezone || '—'}</td>
                  <td className="px-4 py-3">{visit.device || '—'}</td>
                  <td className="px-4 py-3">{visit.browser || '—'}</td>
                  <td className="px-4 py-3">{visit.os || '—'}</td>
                  <td className="px-4 py-3">{visit.language || '—'}</td>
                  <td className="px-4 py-3">{visit.timezone || '—'}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{visit.screen || '—'}</td>
                  <td className="px-4 py-3">{utmLabel(visit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {data && data.visits.totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3">
              <button
                type="button"
                className="text-sm text-[var(--signal-blue)] disabled:opacity-40"
                disabled={page <= 1 || loading}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                Newer
              </button>
              <span className="text-sm text-[var(--text-muted)]">
                Page {data.visits.page} of {data.visits.totalPages}
              </span>
              <button
                type="button"
                className="text-sm text-[var(--signal-blue)] disabled:opacity-40"
                disabled={page >= data.visits.totalPages || loading}
                onClick={() => setPage((current) => current + 1)}
              >
                Older
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
