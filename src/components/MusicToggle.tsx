import { AnimatePresence, motion } from 'framer-motion';

const BARS = [0.55, 1, 0.7, 0.9, 0.45];

export function MusicToggle({
  isPlaying,
  unavailable,
  onToggle,
}: {
  isPlaying: boolean;
  unavailable: boolean;
  onToggle: () => void;
}) {
  const label = unavailable ? 'Music unavailable' : isPlaying ? 'Mute music' : 'Play music';
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      disabled={unavailable}
      aria-label={label}
      aria-pressed={isPlaying}
      title={label}
      className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-emerald-900/85 text-gold-light shadow-[0_12px_30px_-10px_rgba(6,32,27,0.7)] backdrop-blur-md transition-colors hover:bg-emerald-800 disabled:opacity-50 sm:right-6"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.4 }}
      whileTap={{ scale: 0.92 }}
    >
      {isPlaying && (
        <motion.span
          className="absolute inset-0 rounded-full border border-gold/40"
          animate={{ scale: [1, 1.45], opacity: [0.6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          aria-hidden="true"
        />
      )}
      <AnimatePresence mode="wait" initial={false}>
        {isPlaying ? (
          <motion.span
            key="bars"
            className="flex h-5 items-end gap-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden="true"
          >
            {BARS.map((h, i) => (
              <motion.span
                key={i}
                className="w-[3px] origin-bottom rounded-full bg-gradient-to-t from-gold-dark to-gold-light"
                style={{ height: '100%' }}
                animate={{ scaleY: [0.25, h, 0.4, h * 0.8, 0.25] }}
                transition={{ duration: 1.1 + i * 0.17, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </motion.span>
        ) : (
          <motion.svg
            key="mute"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden="true"
          >
            <path d="M9 18V5l11-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="17" cy="16" r="3" />
            <path d="M3 3l18 18" strokeLinecap="round" />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
