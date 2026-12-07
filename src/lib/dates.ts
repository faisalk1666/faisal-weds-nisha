import { weddingConfig } from '../config/weddingConfig';

const tz = weddingConfig.meta.timeZone;

export const formatDate = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...opts }).format(new Date(iso));

export const weekday = (iso: string) => formatDate(iso, { weekday: 'long' });
export const dayNum = (iso: string) => formatDate(iso, { day: '2-digit' });
export const monthYear = (iso: string) => formatDate(iso, { month: 'long', year: 'numeric' });
export const fullDate = (iso: string) =>
  formatDate(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** Hijri date via the Umm al-Qura calendar (browser-computed, may vary ±1 day by moon sighting). */
export function hijriDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      timeZone: tz,
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}
