import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './PageHero.css';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  backgroundImage?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
  backgroundImage,
}: PageHeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="page-hero">
      {backgroundImage && (
        <div
          className="page-hero-bg"
          style={{ backgroundImage: `url(${backgroundImage})` }}
          aria-hidden="true"
        />
      )}
      <div className="page-hero-overlay" aria-hidden="true" />

      <div className="container page-hero-inner">
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span>{breadcrumbLabel}</span>
        </nav>

        <motion.span
          className="eyebrow light"
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {eyebrow}
        </motion.span>

        <motion.h1
          className="page-hero-title"
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          {title}
        </motion.h1>

        <motion.p
          className="page-hero-subtitle"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
