import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { ArchFrame, GeometricPattern, Medallion, OrnamentDivider } from './ui/Ornaments';

const ease = [0.65, 0, 0.35, 1] as const;

function Door({ side, open }: { side: 'left' | 'right'; open: boolean }) {
  const isLeft = side === 'left';
  return (
    <motion.div
      className={`absolute inset-y-0 ${isLeft ? 'left-0' : 'right-0'} w-1/2 overflow-hidden bg-emerald-900`}
      style={{ transformOrigin: isLeft ? 'left center' : 'right center', backfaceVisibility: 'hidden' }}
      initial={false}
      animate={open ? { rotateY: isLeft ? -100 : 100, opacity: 0.4 } : { rotateY: 0, opacity: 1 }}
      transition={{ duration: 3.2, ease, delay: 0.6 }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-800 via-emerald-900 to-emerald-950" />
      <GeometricPattern opacity={0.22} size={64} />
      {/* Inner arch panel, mirrored on each door */}
      <div
        className={`absolute inset-y-[7%] ${isLeft ? 'left-[12%] right-0' : 'right-[12%] left-0'} overflow-hidden text-gold/60`}
      >
        <ArchFrame
          className={`absolute inset-y-0 h-full w-[200%] ${isLeft ? 'left-0' : 'right-0'}`}
          strokeWidth={1.4}
        />
      </div>
      {/* Seam */}
      <div className={`absolute inset-y-0 ${isLeft ? 'right-0' : 'left-0'} w-px bg-gradient-to-b from-gold/50 via-transparent to-gold/50`} />
      <div
        className={`absolute bottom-[6%] ${isLeft ? 'right-2' : 'left-2'} h-10 w-1 rounded-full bg-gradient-to-b from-gold-light via-gold to-gold-dark opacity-80`}
      />
    </motion.div>
  );
}

export function EntryCurtain({ onOpen, onDone }: { onOpen: () => void; onDone: () => void }) {
  const [open, setOpen] = useState(false);
  const { couple, verses, meta, dateRangeLabel } = weddingConfig;

  const guest = useMemo(() => {
    const to = new URLSearchParams(window.location.search).get('to');
    return to?.trim().slice(0, 60) || meta.defaultGuestGreeting;
  }, [meta.defaultGuestGreeting]);

  const handleOpen = () => {
    if (open) return;
    onOpen(); // start audio synchronously inside the click gesture
    setOpen(true);
    window.setTimeout(onDone, 4300);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden"
      style={{ perspective: 1800 }}
      initial={{ opacity: 1 }}
      animate={open ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.8, delay: open ? 3.4 : 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation welcome"
    >
      <Door side="left" open={open} />
      <Door side="right" open={open} />

      <AnimatePresence>
        {!open && (
          <motion.div
            key="content"
            className="absolute inset-0 overflow-y-auto overscroll-contain"
            exit={{ opacity: 0, scale: 0.94, filter: 'blur(8px)' }}
            transition={{ duration: 0.9, ease }}
          >
            <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,32,27,0.55),rgba(6,32,27,0.9)_75%)]" />

            <div className="relative flex min-h-full items-center justify-center px-6 py-10">
            <motion.div
              className="relative flex w-full max-w-sm flex-col items-center text-center"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              <motion.p
                lang="ar"
                dir="rtl"
                className="font-arabic text-[1.9rem] leading-relaxed text-gold-gradient animate-shimmer sm:text-4xl"
                initial={{ opacity: 0, letterSpacing: '0.2em' }}
                animate={{ opacity: 1, letterSpacing: '0em' }}
                transition={{ duration: 1.6, delay: 0.4 }}
              >
                {verses.bismillah}
              </motion.p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.28em] text-gold-light/70">
                {verses.bismillahTranslation}
              </p>

              {/* Monogram */}
              <div className="relative my-6 grid h-48 w-48 place-items-center sm:my-8 sm:h-56 sm:w-56">
                <Medallion className="absolute inset-0 h-full w-full animate-spin-slow text-gold/50" />
                <div className="absolute inset-7 rounded-full bg-emerald-950/70 ring-1 ring-gold/40 backdrop-blur-sm" />
                <div className="relative flex items-center gap-1 font-display text-4xl text-gold-light sm:text-5xl">
                  <span>{couple.monogram.left}</span>
                  <span className="font-script text-2xl text-gold sm:text-3xl">&amp;</span>
                  <span>{couple.monogram.right}</span>
                </div>
              </div>

              <p className="text-[0.66rem] uppercase tracking-luxe text-gold-light/70">The Wedding of</p>
              <h1 className="mt-2 font-script text-5xl leading-tight text-ivory sm:text-6xl">
                {couple.groom.firstName} <span className="text-gold">&amp;</span> {couple.bride.firstName}
              </h1>
              <OrnamentDivider className="mt-4 text-gold/80" />
              <p className="mt-4 font-display text-lg italic text-ivory/80">{dateRangeLabel}</p>

              <div className="mt-6 w-full rounded-2xl border border-gold/25 bg-emerald-950/40 px-5 py-3 backdrop-blur-sm">
                <p className="text-[0.6rem] uppercase tracking-[0.3em] text-gold-light/60">Dear</p>
                <p className="mt-1 break-words font-display text-xl text-ivory">{guest}</p>
              </div>

              <motion.button
                type="button"
                onClick={handleOpen}
                className="btn-gold mt-8"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                animate={{ boxShadow: ['0 0 0 0 rgba(201,164,92,0.5)', '0 0 0 14px rgba(201,164,92,0)'] }}
                transition={{ boxShadow: { duration: 2.2, repeat: Infinity } }}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M3 8l9 6 9-6M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z" />
                </svg>
                Open Invitation
              </motion.button>
              <p className="mt-4 text-[0.6rem] uppercase tracking-[0.25em] text-ivory/40">Tap to open · Sound on 🎧</p>
            </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
