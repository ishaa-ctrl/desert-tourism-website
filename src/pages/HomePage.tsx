import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  ShieldCheck,
  Star,
  Award,
  Car,
  Users,
  Headphones,
  SlidersHorizontal,
  Plane,
  Building2,
  FileCheck2,
  Luggage,
  Phone,
  Mail,
  MessageCircle,
  Check,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  HERO_IMAGE,
  TRUST_PILLARS,
  ABOUT_POINTS,
  EXPERIENCES,
  TRAVEL_SERVICES,
  SPECIAL_EXPERIENCES,
  AUDIENCE_CHIPS,
} from '../data/business';
import { PageWrapper, Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import './HomePage.css';

const trustIcons = {
  medal: Award,
  car: Car,
  users: Users,
  headset: Headphones,
  sliders: SlidersHorizontal,
};

const serviceIcons = {
  plane: Plane,
  hotel: Building2,
  passport: FileCheck2,
  suitcase: Luggage,
  shield: ShieldCheck,
  car: Car,
  users: Users,
};

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="home-hero" ref={heroRef}>
        <motion.div
          className="home-hero-bg"
          style={
            prefersReduced
              ? { backgroundImage: `url(${HERO_IMAGE})` }
              : { backgroundImage: `url(${HERO_IMAGE})`, y: bgY }
          }
          aria-hidden="true"
        />
        <div className="home-hero-overlay" aria-hidden="true" />

        <div className="container home-hero-inner">
          <div className="home-hero-copy">
            <motion.p
              className="hero-script"
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              {BUSINESS_INFO.tagline}
            </motion.p>

            <motion.span
              className="eyebrow"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              {BUSINESS_INFO.heroKicker}
            </motion.span>

            <motion.h1
              className="hero-heading"
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
            >
              {BUSINESS_INFO.heroHeadlinePrefix}{' '}
              <span>{BUSINESS_INFO.heroHeadlineAccent}</span>
            </motion.h1>

            <motion.p
              className="hero-lead"
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
            >
              {BUSINESS_INFO.heroDescription}
            </motion.p>

            <motion.div
              className="hero-cta-row"
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link to="/contact" className="btn btn-primary">
                <span>Plan Your Trip</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/experiences" className="btn btn-secondary">
                <Compass size={16} />
                <span>Explore Experiences</span>
              </Link>
            </motion.div>

            <motion.div
              className="hero-badges"
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
            >
              <span>
                <ShieldCheck size={16} /> Safe &amp; Comfortable
              </span>
              <span>
                <Star size={16} /> Memorable Experiences
              </span>
            </motion.div>
          </div>

          <motion.div
            className="hero-quick-dock"
            initial={prefersReduced ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
          >
            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="dock-card dock-whatsapp"
            >
              <div className="dock-icon">
                <MessageCircle size={20} />
              </div>
              <div>
                <strong>WhatsApp</strong>
                <small>Quick, Easy &amp; Secure</small>
              </div>
            </a>

            <a href={BUSINESS_INFO.mobilePhoneHref} className="dock-card">
              <div className="dock-icon">
                <Phone size={19} />
              </div>
              <div>
                <strong>Mobile</strong>
                <small>{BUSINESS_INFO.mobilePhone}</small>
              </div>
            </a>

            <a href={BUSINESS_INFO.emailHref} className="dock-card">
              <div className="dock-icon">
                <Mail size={19} />
              </div>
              <div>
                <strong>Email Us</strong>
                <small>{BUSINESS_INFO.email}</small>
              </div>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="trust-band" aria-label="Why travel with Desert Tourism LLC">
        <div className="container">
          <StaggerGrid className="trust-grid">
            {TRUST_PILLARS.map((item) => {
              const Icon = trustIcons[item.icon];
              return (
                <StaggerItem key={item.title} className="trust-item">
                  <div className="trust-icon-box">
                    <Icon size={22} />
                  </div>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Business Intro / About Preview */}
      <section className="home-about-section">
        <div className="container home-about-grid">
          <Reveal direction="left" className="home-about-media">
            <div className="about-photo-frame">
              <img
                src="/static/assets/desert-safari.jpeg"
                alt="Golden dunes in the UAE desert at sunset"
                loading="lazy"
              />
              <div className="about-photo-badge">
                <strong>17+ Years</strong>
                <span>Serving UAE Travellers</span>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" className="home-about-copy">
            <span className="eyebrow">About Desert Tourism LLC</span>
            <h2 className="section-title">Your UAE adventure starts here.</h2>
            <p className="home-about-text">
              Desert Tourism LLC is a Sharjah-based tourism company offering
              desert and UAE travel experiences for visitors and residents.
            </p>
            <p className="home-about-text">
              We focus on convenient service, memorable experiences and
              straightforward support from enquiry to booking.
            </p>

            <div className="about-check-grid">
              {ABOUT_POINTS.map((point) => (
                <div key={point} className="about-check-item">
                  <span className="check-pill">
                    <Check size={14} />
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="home-about-actions">
              <Link to="/about" className="btn btn-navy">
                <span>Discover Our Story</span>
                <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                <span>Contact Us</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured UAE Experiences */}
      <section className="home-experiences-section">
        <div className="container">
          <Reveal className="section-header-row">
            <div>
              <span className="eyebrow">Explore More</span>
              <h2 className="section-title">Featured UAE Experiences</h2>
            </div>
            <Link to="/experiences" className="btn btn-secondary">
              <span>View All Experiences</span>
              <ArrowRight size={15} />
            </Link>
          </Reveal>

          <StaggerGrid className="home-exp-grid">
            {EXPERIENCES.map((exp, idx) => (
              <StaggerItem
                key={exp.id}
                className={`home-exp-card ${idx === 0 ? 'is-featured' : ''}`}
              >
                <div className="exp-card-media">
                  <img src={exp.image} alt={exp.title} loading="lazy" />
                  <div className="exp-card-scrim" />
                  <span className="exp-cat-pill">{exp.categoryLabel}</span>
                </div>
                <div className="exp-card-body">
                  <h3>{exp.title}</h3>
                  <p>{exp.shortDescription}</p>
                  <Link
                    to={`/contact?service=${encodeURIComponent(exp.serviceValue)}`}
                    className="exp-card-link"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Featured Travel Services */}
      <section className="home-services-section">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="eyebrow light">We Take Care Of</span>
            <h2 className="section-title light">Every Part of Your Journey</h2>
            <p className="section-subtitle light">
              From flight tickets and UAE visas to hotel stays and private
              transfers, our Sharjah team coordinates every detail.
            </p>
          </Reveal>

          <StaggerGrid className="home-services-grid">
            {TRAVEL_SERVICES.map((service) => {
              const Icon = serviceIcons[service.iconName];
              return (
                <StaggerItem key={service.id}>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.serviceValue)}`}
                    className="home-service-tile"
                  >
                    <div className="service-tile-icon">
                      <Icon size={22} />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.shortDescription}</p>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <Reveal delay={0.15} className="home-services-cta">
            <Link to="/services" className="btn btn-outline-light">
              <span>Explore All Services</span>
              <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Special Experiences & Group Travel */}
      <section className="home-special-section">
        <div className="container home-special-grid">
          <Reveal direction="left" className="special-copy">
            <span className="eyebrow">Our Special Experiences</span>
            <h2 className="section-title">Make every trip memorable.</h2>
            <p className="section-subtitle">
              From desert adventures to cruises and cultural experiences, choose
              the journey that fits your people and your plans.
            </p>
            <div className="audience-chips">
              {AUDIENCE_CHIPS.map((chip) => (
                <span key={chip} className="audience-chip">
                  {chip}
                </span>
              ))}
            </div>
            <div className="special-cta-wrap">
              <Link to="/experiences" className="btn btn-primary">
                <span>See All Experiences</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="special-mosaic">
            {SPECIAL_EXPERIENCES.map((item) => (
              <StaggerItem key={item.id} className="special-mosaic-card">
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="special-mosaic-overlay" />
                <div className="special-mosaic-label">
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Final Contact CTA Band */}
      <section className="home-cta-band">
        <div className="container">
          <Reveal className="cta-band-card">
            <div className="cta-band-copy">
              <span className="eyebrow light">Plan Your UAE Experience</span>
              <h2 className="section-title light">
                Ready to plan your next UAE journey?
              </h2>
              <p className="section-subtitle light">
                Tell us what you are looking for — our team in Rolla, Sharjah is
                ready to help via WhatsApp, phone, or email.
              </p>
            </div>
            <div className="cta-band-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Send Trip Enquiry</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Now</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
