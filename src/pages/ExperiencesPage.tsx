import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import {
  EXPERIENCES,
  SPECIAL_EXPERIENCES,
  AUDIENCE_CHIPS,
} from '../data/business';
import { PageHero } from '../components/PageHero';
import {
  PageWrapper,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import './ExperiencesPage.css';

type FilterType = 'all' | 'desert' | 'city';

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All Experiences', value: 'all' },
  { label: 'Desert Adventures', value: 'desert' },
  { label: 'City & Regional Tours', value: 'city' },
];

export function ExperiencesPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filtered =
    activeFilter === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((e) => e.category === activeFilter);

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Explore The UAE"
        title="Unforgettable UAE Experiences"
        subtitle="From thrilling 4x4 desert safaris and dune bashing to guided Dubai and Abu Dhabi city tours, discover journeys crafted for lasting memories."
        breadcrumbLabel="Experiences"
        backgroundImage="/static/assets/dune-bashing.jpeg"
      />

      {/* Filter & Main Experiences */}
      <section className="exp-catalog-section">
        <div className="container">
          <div className="exp-filter-bar">
            <div>
              <span className="eyebrow">Curated Tours</span>
              <h2 className="section-title">Signature Tours &amp; Safaris</h2>
            </div>

            <div className="filter-pills" role="tablist" aria-label="Filter experiences">
              {FILTERS.map((filter) => {
                const active = activeFilter === filter.value;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`filter-pill ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveFilter(filter.value)}
                  >
                    {active && (
                      <motion.span
                        layoutId="exp-filter-bg"
                        className="filter-pill-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="filter-pill-label">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="exp-detailed-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((exp) => (
                <motion.article
                  key={exp.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="exp-detailed-card"
                >
                  <div className="exp-detailed-media">
                    <img src={exp.image} alt={exp.title} loading="lazy" />
                    <span className="exp-detailed-badge">{exp.categoryLabel}</span>
                  </div>

                  <div className="exp-detailed-body">
                    <h3>{exp.title}</h3>
                    <p>{exp.longDescription}</p>

                    <ul className="exp-highlights">
                      {exp.highlights.map((h) => (
                        <li key={h}>
                          <Check size={14} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/contact?service=${encodeURIComponent(exp.serviceValue)}`}
                      className="btn btn-primary exp-enquire-btn"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Special Experiences */}
      <section className="exp-special-section">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="eyebrow">Special Experiences</span>
            <h2 className="section-title">Evenings, Cruises &amp; Culture</h2>
            <p className="section-subtitle">
              Make every trip memorable with experiences suited for{' '}
              {AUDIENCE_CHIPS.join(', ')}.
            </p>
          </Reveal>

          <StaggerGrid className="exp-special-grid">
            {SPECIAL_EXPERIENCES.map((item) => (
              <StaggerItem key={item.id} className="exp-special-card">
                <div className="exp-special-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="exp-special-body">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                  <Link
                    to={`/contact?service=${encodeURIComponent(item.serviceValue)}`}
                    className="exp-card-link"
                  >
                    <span>Plan This Experience</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </PageWrapper>
  );
}
