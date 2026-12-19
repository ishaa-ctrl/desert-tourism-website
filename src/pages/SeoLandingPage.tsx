import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ArrowRight,
  MessageCircle,
  Phone,
  ChevronDown,
  MapPin,
} from 'lucide-react';
import type { SeoLandingConfig } from '../data/seoPages';
import { BUSINESS_INFO } from '../data/business';
import { PageHero } from '../components/PageHero';
import {
  PageWrapper,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import './SeoLandingPage.css';

interface SeoLandingPageProps {
  config: SeoLandingConfig;
}

export function SeoLandingPage({ config }: SeoLandingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <PageWrapper>
      <PageHero
        eyebrow={config.eyebrow}
        title={config.h1}
        subtitle={config.intro}
        breadcrumbLabel={config.breadcrumb}
        backgroundImage={config.heroImage}
      />

      {/* Main Content + Visuals */}
      <section className="seo-content-section">
        <div className="container seo-content-grid">
          <div className="seo-articles-col">
            {config.sections.map((sec, idx) => (
              <Reveal key={sec.heading} delay={idx * 0.06} className="seo-block">
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
                {sec.points && (
                  <ul className="seo-points-list">
                    {sec.points.map((pt) => (
                      <li key={pt}>
                        <span className="seo-check-badge">
                          <Check size={14} />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}

            <Reveal className="seo-cta-inline">
              <Link
                to={`/contact?service=${encodeURIComponent(config.ctaServiceValue)}`}
                className="btn btn-primary"
              >
                <span>Enquire About {config.serviceName}</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <MessageCircle size={15} />
                <span>Chat on WhatsApp</span>
              </a>
            </Reveal>
          </div>

          <aside className="seo-media-col">
            <Reveal direction="right" className="seo-image-stack">
              <figure className="seo-figure">
                <img
                  src={config.heroImage}
                  alt={config.heroImageAlt}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <figure className="seo-figure">
                <img
                  src={config.secondaryImage}
                  alt={config.secondaryImageAlt}
                  loading="lazy"
                  decoding="async"
                />
              </figure>

              <div className="seo-local-box">
                <h3>Speak with Desert Tourism LLC</h3>
                <p>
                  <MapPin size={15} />
                  <span>{BUSINESS_INFO.shortAddress}</span>
                </p>
                <p>
                  <Phone size={15} />
                  <a href={BUSINESS_INFO.officePhoneHref}>
                    {BUSINESS_INFO.officePhone}
                  </a>
                  {' / '}
                  <a href={BUSINESS_INFO.mobilePhoneHref}>
                    {BUSINESS_INFO.mobilePhone}
                  </a>
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* FAQs */}
      <section className="seo-faq-section">
        <div className="container seo-faq-container">
          <Reveal className="section-header-center">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="section-title">Common Questions</h2>
          </Reveal>

          <div className="seo-faq-list">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="seo-faq-item">
                  <button
                    type="button"
                    className="seo-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <h3>{faq.question}</h3>
                    <ChevronDown
                      size={18}
                      className={`seo-faq-chevron ${isOpen ? 'is-open' : ''}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="seo-faq-panel"
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Internal Links */}
      <section className="seo-related-section">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="eyebrow">Explore Further</span>
            <h2 className="section-title">Related UAE Travel Services</h2>
          </Reveal>

          <StaggerGrid className="seo-related-grid">
            {config.relatedLinks.map((item) => (
              <StaggerItem key={item.to}>
                <Link to={item.to} className="seo-related-card">
                  <h3>{item.label}</h3>
                  <p>{item.description}</p>
                  <span className="seo-related-arrow">
                    Explore <ArrowRight size={14} />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </PageWrapper>
  );
}
