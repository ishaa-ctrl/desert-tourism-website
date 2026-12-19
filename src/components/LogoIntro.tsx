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
    const duration = prefersReduced ? 350 : 1550;
    const timer = window.setTimeout(onComplete, duration);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="logo-intro-overlay"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  clipPath: 'inset(0 0 100% 0)',
                  opacity: 0.92,
                  transition: { duration: 0.6, ease: [0.77, 0, 0.175, 1] },
                }
          }
        >
          <div className="intro-ambient-glow" />
          <div className="intro-grid-pattern" />

          <div className="intro-center">
            <motion.div
              className="intro-crest"
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.88, y: 16 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="intro-ring"
                initial={{ scale: 0.82, opacity: 0 }}
                animate={{ scale: 1.07, opacity: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              />
              <img
                src={BUSINESS_INFO.logo}
                alt={BUSINESS_INFO.name}
                className="intro-logo-img"
                decoding="async"
              />
            </motion.div>

            <motion.div
              className="intro-horizon-line"
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            <motion.p
              className="intro-tagline"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {BUSINESS_INFO.tagline}
            </motion.p>

            <motion.span
              className="intro-sub"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 0.78 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              Sharjah • Dubai • Abu Dhabi • UAE
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
