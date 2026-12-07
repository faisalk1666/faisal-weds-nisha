import { motion } from 'framer-motion';
import type { DressColor, EventTheme, PreWeddingEvent, WeddingEvent } from '../config/weddingConfig';
import { weddingConfig } from '../config/weddingConfig';
import { dayNum, formatDate, monthYear, weekday } from '../lib/dates';
import { EightPointStar, GeometricPattern } from './ui/Ornaments';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const themes: Record<EventTheme, { band: string; accent: string; star: string }> = {
  marigold: { band: 'from-[#B86E12] via-marigold to-[#E9B35C]', accent: 'text-[#9A5B0E]', star: 'text-marigold' },
  emerald: { band: 'from-emerald-950 via-emerald-800 to-emerald-600', accent: 'text-emerald-800', star: 'text-emerald-700' },
  rose: { band: 'from-[#6E2632] via-rosewood to-[#C27A84]', accent: 'text-rosewood', star: 'text-rosewood' },
  royal: { band: 'from-[#141E3B] via-royal to-[#3F5A96]', accent: 'text-royal', star: 'text-royal' },
};

const preThemes: Record<PreWeddingEvent['theme'], string> = {
  haldi: 'from-[#C98A06] via-[#E8B523] to-[#F6D56A]',
  mehandi: 'from-[#1F4D2B] via-[#3F7A3A] to-[#7FA650]',
};

function DressRow({ who, c }: { who: string; c: DressColor }) {
  return (
    <div>
      <p className="text-[0.55rem] uppercase tracking-[0.22em] text-ink/50">{who}</p>
      <div className="mt-1 flex items-center gap-1.5">
        <span className="flex shrink-0 -space-x-1">
          {c.swatches.map((s) => (
            <span key={s} className="h-3.5 w-3.5 rounded-full border border-ink/15 shadow-sm" style={{ backgroundColor: s }} />
          ))}
        </span>
        <span className="text-[0.78rem] leading-tight text-ink/80">{c.label}</span>
      </div>
    </div>
  );
}

function PreWeddingCard({ ev }: { ev: PreWeddingEvent }) {
  const iso = `${ev.date}T12:00:00+05:30`;
  return (
    <motion.article
      className="card-luxe h-full overflow-hidden"
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      <div className={`relative overflow-hidden bg-gradient-to-br ${preThemes[ev.theme]} px-4 py-4 text-ivory`}>
        <GeometricPattern color="#FFF8E1" opacity={0.3} size={40} />
        <div className="relative flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
          <h3 className="min-w-0 font-display text-2xl font-medium leading-tight sm:text-3xl">{ev.name}</h3>
          <span
            lang="ur"
            dir="rtl"
            className="shrink-0 font-arabic text-lg leading-[1.2] text-ivory/85 sm:text-2xl"
            aria-hidden="true"
          >
            {ev.nativeName}
          </span>
        </div>
      </div>
      <div className="px-4 pb-4 pt-3">
        <div className="flex items-baseline gap-2 border-b border-gold/20 pb-3">
          <span className="font-display text-3xl font-medium leading-none text-emerald-900">{dayNum(iso)}</span>
          <span className="min-w-0 text-[0.7rem] uppercase leading-tight tracking-[0.12em] text-ink/60">
            {formatDate(iso, { weekday: 'short' })} · {formatDate(iso, { month: 'short' })}
          </span>
        </div>
        <p className="mt-3 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-gold-dark">Dress Code</p>
        <div className="mt-2 space-y-2.5">
          <DressRow who="Men" c={ev.dressCode.men} />
          <DressRow who="Women" c={ev.dressCode.women} />
        </div>
      </div>
    </motion.article>
  );
}

function EventCard({ ev, index }: { ev: WeddingEvent; index: number }) {
  const t = themes[ev.theme];
  return (
    <motion.article
      className="card-luxe overflow-hidden"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      <div className={`relative overflow-hidden bg-gradient-to-br ${t.band} px-6 py-6 text-ivory`}>
        <GeometricPattern color="#F4EAD0" opacity={0.25} size={48} />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.3em] text-ivory/75">Event {String(index + 1).padStart(2, '0')}</p>
            <h3 className="mt-1 font-display text-4xl font-medium">{ev.name}</h3>
            <p className="mt-1 font-display text-base italic text-ivory/85">{ev.tagline}</p>
          </div>
          <p lang="ur" dir="rtl" className="font-arabic text-4xl leading-none text-gold-pale/90">
            {ev.nativeName}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-5">
        <div className="flex items-center gap-4 border-b border-gold/20 pb-5">
          <p className={`font-display text-5xl font-medium leading-none ${t.accent}`}>{dayNum(ev.start)}</p>
          <div className="min-w-0">
            <p className="font-display text-lg text-ink">{weekday(ev.start)}</p>
            <p className="text-xs uppercase tracking-[0.18em] text-ink/60">{monthYear(ev.start)}</p>
          </div>
        </div>

        <div className="mt-5 flex gap-3 text-sm text-ink/80">
          <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path
              d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>
            <span className="font-medium text-ink">{ev.venue.name}</span>
            <span className="block text-ink/60">{ev.venue.address}</span>
          </span>
        </div>

        <a
          href={ev.venue.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline mt-6 w-full border-emerald-800 bg-emerald-800 text-ivory hover:bg-emerald-900"
        >
          View on Map
        </a>
      </div>
    </motion.article>
  );
}

export function Events() {
  const { events, preWeddingEvents } = weddingConfig;
  return (
    <section id="events" className="relative overflow-hidden bg-sand px-5 py-24 sm:py-32">
      <GeometricPattern color="#9C7A3C" opacity={0.07} size={90} />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading arabic="مبارک تقریبات" eyebrow="Wedding Programme" title="The Celebrations" />

        {preWeddingEvents.length > 0 && (
          <div className="mx-auto mb-16 max-w-2xl">
            <Reveal>
              <p className="mb-5 text-center text-[0.66rem] uppercase tracking-luxe text-gold-dark">Pre-Wedding Festivities</p>
            </Reveal>
            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              {preWeddingEvents.map((ev, i) => (
                <Reveal key={ev.id} delay={i * 0.1} className="h-full">
                  <PreWeddingCard ev={ev} />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        <ol className="relative">
          <span
            className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent md:left-1/2"
            aria-hidden="true"
          />
          {events.map((ev, i) => (
            <li key={ev.id} className="relative mb-12 pl-12 last:mb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
              <span
                className={`absolute left-4 top-8 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border border-gold/50 bg-ivory shadow md:left-1/2 ${themes[ev.theme].star}`}
                aria-hidden="true"
              >
                <EightPointStar className="h-5 w-5" filled />
              </span>
              <Reveal className={i % 2 === 1 ? 'md:col-start-2' : 'md:col-start-1'} delay={0.05}>
                <EventCard ev={ev} index={i} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
