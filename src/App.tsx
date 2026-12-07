import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Blessing } from './components/Blessing';
import { Countdown } from './components/Countdown';
import { EntryCurtain } from './components/EntryCurtain';
import { Events } from './components/Events';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MusicToggle } from './components/MusicToggle';
import { Share } from './components/Share';
import { useAmbientAudio } from './hooks/useAmbientAudio';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [curtainGone, setCurtainGone] = useState(false);
  const audio = useAmbientAudio();

  useEffect(() => {
    const lock = curtainGone ? '' : 'hidden';
    document.body.style.overflow = lock;
    document.documentElement.style.overflow = lock;
    if (!curtainGone) window.scrollTo(0, 0);
  }, [curtainGone]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!curtainGone && (
          <EntryCurtain
            onOpen={() => {
              audio.start();
              setOpened(true);
            }}
            onDone={() => setCurtainGone(true)}
          />
        )}
      </AnimatePresence>

      <main className="relative w-full overflow-x-clip">
        <Hero revealed={opened} />
        <Blessing />
        <Events />
        <Countdown />
        <Share />
        <Footer />
      </main>

      {opened && <MusicToggle isPlaying={audio.isPlaying} unavailable={audio.unavailable} onToggle={audio.toggle} />}
    </MotionConfig>
  );
}
