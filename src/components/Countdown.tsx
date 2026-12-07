import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { fullDate } from '../lib/dates';
import { GeometricPattern } from './ui/Ornaments';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const target = new Date(weddingConfig.countdownTarget).getTime();

function remaining() {
  const diff = Math.max(0, target - Date.now());
  return {
    done: diff === 0,
    parts: [
      { label: 'Days', value: Math.floor(diff / 86_400_000) },
      { label: 'Hours', value: Math.floor((diff / 3_600_000) % 24) },
      { label: 'Minutes', value: Math.floor((diff / 60_000) % 60) },
      { label: 'Seconds', value: Math.floor((diff / 1000) % 60) },
    ],
  };
}

function Digit({ value, label }: { value: number; label: string }) {
  const text = String(value).padStart(2, '0');
  return (
    <div className="relative flex flex-col items-center rounded-2xl border border-gold/30 bg-emerald-950/50 px-1 py-4 backdrop-blur-sm sm:py-6">
      <div className="relative h-11 overflow-hidden sm:h-14">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            className="block font-display text-[2.6rem] font-medium leading-none tabular-nums text-gold-light sm:text-6xl"
            initial={{ y: '-100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-[0.58rem] uppercase tracking-[0.25em] text-ivory/60 sm:text-[0.65rem]">{label}</span>
    </div>
  );
}

export function Countdown() {
  const [state, setState] = useState(remaining);

  useEffect(() => {
    const id = window.setInterval(() => setState(remaining()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const { events, meta, countdownTarget } = weddingConfig;

  return (
    <section id="countdown" className="relative overflow-hidden bg-emerald-900 px-5 py-24 text-ivory sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#17574B_0%,#0B2E26_60%,#06201B_100%)]" aria-hidden="true" />
      <GeometricPattern opacity={0.14} size={70} />
      <div className="relative mx-auto max-w-3xl">
        <SectionHeading
          tone="dark"
          arabic="إِنْ شَاءَ ٱللَّٰهُ"
          eyebrow="Counting the blessed moments"
          title={state.done ? 'The celebrations have begun' : 'Until We Say Qubool'}
          subtitle={`${events[0].name} begins on ${fullDate(countdownTarget)}`}
        />
        {state.done ? (
          <Reveal className="text-center font-display text-2xl italic text-gold-light">
            Alhamdulillah — thank you for celebrating with us.
          </Reveal>
        ) : (
          <Reveal className="grid grid-cols-4 gap-2 sm:gap-4">
            {state.parts.map((p) => (
              <Digit key={p.label} {...p} />
            ))}
          </Reveal>
        )}
        <p className="mt-5 text-center text-[0.62rem] uppercase tracking-[0.25em] text-ivory/45">{meta.timeZoneLabel}</p>
      </div>
    </section>
  );
}
