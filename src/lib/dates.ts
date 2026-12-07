import { weddingConfig } from '../config/weddingConfig';

const tz = weddingConfig.meta.timeZone;

export const formatDate = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...opts }).format(new Date(iso));

export const weekday = (iso: string) => formatDate(iso, { weekday: 'long' });
export const dayNum = (iso: string) => formatDate(iso, { day: '2-digit' });
export const monthYear = (iso: string) => formatDate(iso, { month: 'long', year: 'numeric' });
export const fullDate = (iso: string) =>
  formatDate(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
