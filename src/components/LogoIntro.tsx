import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BUSINESS_INFO } from '../data/business';
import './LogoIntro.css';

interface LogoIntroProps {
  visible: boolean;
  onComplete: () => void;
}

export function LogoIntro({ visible, onComplete }: LogoIntroProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const duration = prefersReduced ? 400 : 2100;
    const timer = window.setTimeout(onComplete, duration);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="logo-intro-overlay"
          role="dialog"
          aria-label="Desert Tourism LLC Welcome Intro"
          initial={{ opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  clipPath: 'inset(0 0 100% 0)',
                  opacity: 0.9,
                  transition: { duration: 0.72, ease: [0.77, 0, 0.175, 1] },
                }
          }
        >
          <div className="intro-ambient-glow" aria-hidden="true" />
          <div className="intro-grid-pattern" aria-hidden="true" />

          <div className="intro-center">
            <motion.div
              className="intro-crest"
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.86, y: 18 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="intro-ring"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.08, opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              />
              <img
                src={BUSINESS_INFO.logo}
                alt={BUSINESS_INFO.name}
                className="intro-logo-img"
              />
            </motion.div>

            <motion.div
              className="intro-horizon-line"
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.85,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-hidden="true"
            />

            <motion.p
              className="intro-tagline"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {BUSINESS_INFO.tagline}
            </motion.p>

            <motion.span
              className="intro-sub"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Sharjah • Dubai • Abu Dhabi • UAE
            </motion.span>
          </div>

          <button
            type="button"
            className="intro-skip-btn"
            onClick={onComplete}
            aria-label="Skip intro animation"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
