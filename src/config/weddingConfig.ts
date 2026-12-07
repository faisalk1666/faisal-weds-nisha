/**
 * ─────────────────────────────────────────────────────────────
 *  WEDDING CONFIGURATION — the single source of truth.
 *  Edit names, dates, venues, contacts, verses and audio here.
 *  No UI component needs to change when swapping this data.
 * ─────────────────────────────────────────────────────────────
 */

export type EventTheme = 'marigold' | 'emerald' | 'rose' | 'royal';

export interface Venue {
  name: string;
  address: string;
  mapUrl: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  /** Name in Urdu / Arabic script, shown as a calligraphic accent. */
  nativeName: string;
  tagline: string;
  /** ISO 8601 with offset, e.g. 2027-01-18T16:00:00+05:30 */
  start: string;
  venue: Venue;
  theme: EventTheme;
}

export interface DressColor {
  label: string;
  /** Swatch colours shown next to the label. */
  swatches: string[];
}

/** Smaller pre-wedding festivities (shown as compact side-by-side cards). */
export interface PreWeddingEvent {
  id: string;
  name: string;
  nativeName: string;
  /** Calendar date, e.g. 2027-01-17 */
  date: string;
  dressCode: { men: DressColor; women: DressColor };
  theme: 'haldi' | 'mehandi';
}

export interface Contact {
  name: string;
  relation: string;
  /** International format without "+" or spaces, used for tel: and wa.me links. */
  phone: string;
  displayPhone: string;
  /** Instagram username without "@". */
  instagram?: string;
}

const ALIF_BUNGALOWS_MAP = 'https://maps.app.goo.gl/eDJrbJxAUJjxCV5f9';
const NISAR_RESIDENCY_MAP = 'https://maps.app.goo.gl/7Km2KydQc5zjbbBJ8';
const WALIMAH_MAP = 'https://maps.app.goo.gl/BmXvHEDDY8ZHe5cV7';

export const weddingConfig = {
  meta: {
    hashtag: '#FaisalWedsNisha',
    timeZone: 'Asia/Kolkata',
    timeZoneLabel: 'Indian Standard Time (IST)',
    city: 'Gorwa, Vadodara',
    /** Shown on the entry curtain when no ?to=Guest param is present. */
    defaultGuestGreeting: 'Our Beloved Family & Friends',
  },

  couple: {
    groom: {
      firstName: 'Faisal',
      fullName: 'Faisal',
      parentsLine: 'Son of Mr. Iftkhar Hussain & Mrs. Mobida Khan',
      grandparentsLine: 'Grandson of Late Mustafa Ali Khan',
    },
    bride: {
      firstName: 'Nisha',
      fullName: 'Nisha',
      parentsLine: 'Daughter of Mr. Shahid Ali & Mrs. Shahin Khan',
      grandparentsLine: 'Granddaughter of Late Abdul Hameed Khan',
    },
    monogram: { left: 'F', right: 'N' },
  },

  invitation: {
    hosts: 'The Families of Faisal & Nisha',
    lead: 'With the blessings of Allah ﷻ and the duas of our elders,',
    body: 'we joyfully request the honour of your presence and prayers as our children unite in the sacred bond of Nikah.',
  },

  verses: {
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    bismillahTranslation: 'In the name of Allah, the Most Gracious, the Most Merciful',
  },

  /** The countdown ticks toward this moment (the Baraat). */
  countdownTarget: '2027-01-18T16:00:00+05:30',
  dateRangeLabel: '18, 19 & 20 January 2027',

  preWeddingEvents: [
    {
      id: 'haldi',
      name: 'Haldi',
      nativeName: 'ہلدی',
      date: '2027-01-17',
      dressCode: {
        men: { label: 'White / Off-white', swatches: ['#FFFFFF', '#F3EBDD'] },
        women: { label: 'Purple / Lavender', swatches: ['#6B3FA0', '#B9A2E0'] },
      },
      theme: 'haldi',
    },
    {
      id: 'mehandi',
      name: 'Mehandi',
      nativeName: 'مہندی',
      date: '2027-01-18',
      dressCode: {
        men: { label: 'Dark Green', swatches: ['#14532D'] },
        women: { label: 'Orange', swatches: ['#EA7A1E'] },
      },
      theme: 'mehandi',
    },
  ] satisfies PreWeddingEvent[] as PreWeddingEvent[],

  events: [
    {
      id: 'baraat',
      name: 'Baraat',
      nativeName: 'بارات',
      tagline: "The Groom's Royal Procession",
      start: '2027-01-18T16:00:00+05:30',
      venue: { name: 'Alif Bungalows', address: 'Gorwa, Vadodara', mapUrl: ALIF_BUNGALOWS_MAP },
      theme: 'marigold',
    },
    {
      id: 'nikah',
      name: 'Nikah',
      nativeName: 'نکاح',
      tagline: 'Immediately following the Baraat',
      start: '2027-01-18T18:45:00+05:30',
      venue: { name: 'Nisar Residency', address: 'Gorwa, Vadodara', mapUrl: NISAR_RESIDENCY_MAP },
      theme: 'emerald',
    },
    {
      id: 'rukhsati',
      name: 'Rukhsati',
      nativeName: 'رخصتی',
      tagline: 'A Tender Farewell',
      start: '2027-01-19T12:00:00+05:30',
      venue: { name: 'Nisar Residency', address: 'Gorwa, Vadodara', mapUrl: NISAR_RESIDENCY_MAP },
      theme: 'rose',
    },
    {
      id: 'walimah',
      name: 'Walimah',
      nativeName: 'ولیمہ',
      tagline: 'Dinner',
      start: '2027-01-20T20:00:00+05:30',
      venue: { name: 'Behind Al-Makkah Heights', address: 'Gorwa, Vadodara', mapUrl: WALIMAH_MAP },
      theme: 'royal',
    },
  ] satisfies WeddingEvent[] as WeddingEvent[],

  audio: {
    /** Drop your soulful instrumental / Sufi track at public/audio/ambient.mp3 */
    src: '/audio/ambient.mp3',
    title: 'Ambient Nasheed',
    volume: 0.45,
    /** If the file is missing or fails, play a gentle synthesized Hijaz ambience instead. */
    synthFallback: true,
  },

  share: {
    /** Public URL of the invitation, used for share links and the QR code. */
    siteUrl: 'https://faisal-weds-nisha.vercel.app/',
    message:
      'Assalamu Alaikum! With the blessings of Allah, you are warmly invited to the wedding of Faisal & Nisha — 18, 19 & 20 January 2027. View the invitation:',
  },

  contacts: [
    {
      name: 'Faisal',
      relation: 'The Groom',
      phone: '916355634325',
      displayPhone: '+91 63556 34325',
      instagram: 'faisalk1666',
    },
  ] satisfies Contact[] as Contact[],

  closing: {
    heading: 'With Love & Gratitude',
    message:
      'Your presence is the greatest gift, and your duas the most cherished blessing. We look forward to celebrating this blessed occasion with you, In shā’ Allāh.',
    signOff: 'The Families of Faisal & Nisha',
  },
};

export type WeddingConfig = typeof weddingConfig;
