import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';

import { PROFILE, PROJECTS, CAPABILITIES } from './data/portfolio';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Approach from './components/Approach';
import Footer from './components/Footer';

function getInitialMode() {
  try {
    const saved = localStorage.getItem('gg-theme-mode');
    if (saved === 'day' || saved === 'night') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'night';
}

export default function App() {
  const [mode, setMode] = useState(getInitialMode);
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', mode === 'day' ? '#f7efdf' : '#071217');
    }
    try {
      localStorage.setItem('gg-theme-mode', mode);
    } catch {
      // Ignore storage access errors
    }
  }, [mode]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const handleToggleMode = () => {
    setMode((prev) => (prev === 'night' ? 'day' : 'night'));
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.socials.email).catch(() => {});
    }
    setToastVisible(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2200);
  };

  return (
    <MotionConfig reducedMotion='user'>
      <Navbar
        owner={PROFILE.owner}
        mode={mode}
        onToggleMode={handleToggleMode}
        onCopyEmail={handleCopyEmail}
      />
      <main>
        <Hero profile={PROFILE} mode={mode} onCopyEmail={handleCopyEmail} />
        <Projects projects={PROJECTS} />
        <Approach capabilities={CAPABILITIES} />
        <Footer profile={PROFILE} onCopyEmail={handleCopyEmail} />
      </main>

      <AnimatePresence>
        {toastVisible && (
          <motion.div
            className='toast'
            role='status'
            aria-live='polite'
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            EMAIL COPIED
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
