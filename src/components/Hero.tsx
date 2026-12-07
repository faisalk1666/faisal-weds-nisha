import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { hijriDate } from '../lib/dates';
import { ArchFrame, GeometricPattern, Medallion, OrnamentDivider } from './ui/Ornaments';

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero({ revealed }: { revealed: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const { couple, verses, dateRangeLabel, meta, countdownTarget } = weddingConfig;
  const hijri = hijriDate(countdownTarget);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-emerald-900 px-5 pb-24 pt-16 text-ivory"
    >
      <motion.div className="absolute inset-0" style={{ y: yBg }} aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#17574B_0%,#0B2E26_55%,#06201B_100%)]" />
        <GeometricPattern opacity={0.16} size={80} />
        <Medallion className="absolute -left-24 -top-24 h-72 w-72 animate-spin-slow text-gold/15" />
        <Medallion className="absolute -bottom-28 -right-28 h-80 w-80 animate-spin-slow text-gold/15 [animation-direction:reverse]" />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-emerald-950/80" aria-hidden="true" />

      {revealed && (
        <motion.div className="relative z-10 flex w-full max-w-md flex-col items-center text-center" style={{ opacity: fade }}>
          <motion.p {...rise(0.1)} lang="ar" dir="rtl" className="font-arabic text-2xl text-gold-light sm:text-3xl">
            {verses.bismillah}
          </motion.p>
          <motion.p {...rise(0.25)} className="mt-3 text-[0.66rem] uppercase tracking-luxe text-gold-light/75">
            {weddingConfig.invitation.lead.replace(/,$/, '')}
          </motion.p>

          {/* Arch-framed names */}
          <motion.div {...rise(0.45)} className="relative mt-8 w-full max-w-[19rem] sm:max-w-[21rem]">
            <div className="relative aspect-[2/3] w-full">
              <ArchFrame className="absolute inset-0 h-full w-full text-gold/70" strokeWidth={1.2} />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 pt-10">
                <span className="rounded-full border border-gold/40 px-3 py-1 font-display text-sm tracking-[0.3em] text-gold-light">
                  {couple.monogram.left} · {couple.monogram.right}
                </span>
                <h1 className="mt-6 flex flex-col items-center leading-[0.95]">
                  <span className="font-script text-[3.6rem] text-gold-gradient animate-shimmer sm:text-7xl">
                    {couple.groom.firstName}
                  </span>
                  <span className="my-1 font-display text-lg italic text-ivory/70">weds</span>
                  <span className="font-script text-[3.6rem] text-gold-gradient animate-shimmer sm:text-7xl">
                    {couple.bride.firstName}
                  </span>
                </h1>
                <OrnamentDivider className="mt-6 text-gold/70" />
                <p className="mt-4 font-display text-xl text-ivory sm:text-2xl">{dateRangeLabel}</p>
                {hijri && <p className="mt-1 text-[0.7rem] uppercase tracking-[0.2em] text-gold-light/70">{hijri}</p>}
                <p className="mt-3 text-[0.7rem] uppercase tracking-[0.28em] text-ivory/60">{meta.city}</p>
              </div>
            </div>
          </motion.div>

          <motion.div {...rise(0.8)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href="#events" className="btn-gold">View Celebrations</a>
          </motion.div>
        </motion.div>
      )}

      {revealed && (
        <motion.a
          href="#blessing"
          aria-label="Scroll to invitation"
          className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[0.58rem] uppercase tracking-[0.3em] text-gold-light/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
        >
          Scroll
          <span className="flex h-8 w-5 justify-center rounded-full border border-gold-light/40 pt-1.5">
            <span className="h-1.5 w-1 animate-floaty rounded-full bg-gold-light" />
          </span>
        </motion.a>
      )}
    </section>
  );
}
