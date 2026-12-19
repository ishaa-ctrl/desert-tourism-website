import { Link } from 'react-router-dom';
import {
  Award,
  Car,
  Users,
  Headphones,
  SlidersHorizontal,
  MapPin,
  Check,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO, ABOUT_POINTS, TRUST_PILLARS } from '../data/business';
import { PageHero } from '../components/PageHero';
import {
  PageWrapper,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import './AboutPage.css';

const trustIcons = {
  medal: Award,
  car: Car,
  users: Users,
  headset: Headphones,
  sliders: SlidersHorizontal,
};

export function AboutPage() {
  return (
    <PageWrapper>
      <PageHero
        eyebrow="About Desert Tourism LLC"
        title="Sharjah roots, UAE-wide hospitality."
        subtitle="For over 17 years, we have helped visitors and residents experience the deserts, cities, and coastlines of the UAE with comfort and care."
        breadcrumbLabel="About Us"
        backgroundImage="/static/assets/desert-camp.jpeg"
      />

      {/* Story Section */}
      <section className="about-story-section">
        <div className="container about-story-grid">
          <Reveal direction="left" className="about-story-copy">
            <span className="eyebrow">Who We Are</span>
            <h2 className="section-title">Your UAE adventure starts here.</h2>
            <p className="about-p">
              Desert Tourism LLC is a Sharjah-based tourism company offering
              desert and UAE travel experiences for visitors and residents.
            </p>
            <p className="about-p">
              We focus on convenient service, memorable experiences and
              straightforward support from enquiry to booking. Whether you are
              planning a thrilling desert safari, a family city tour, or
              end-to-end flight, hotel, and visa arrangements, our team handles
              the details with personal attention.
            </p>

            <div className="about-checklist">
              {ABOUT_POINTS.map((point) => (
                <div key={point} className="about-check-row">
                  <span className="about-check-icon">
                    <Check size={14} />
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="about-story-actions">
              <Link to="/experiences" className="btn btn-primary">
                <span>Explore Experiences</span>
                <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                <span>Get in Touch</span>
              </Link>
            </div>
          </Reveal>

          <Reveal direction="right" className="about-collage">
            <div className="collage-main">
              <img
                src="/static/assets/camel-ride.jpeg"
                alt="Desert camel ride at sunset in the UAE"
                loading="lazy"
              />
            </div>
            <div className="collage-card">
              <ShieldCheck size={28} />
              <strong>17+ Years of Experience</strong>
              <span>
                Trusted by families, tour groups, and corporate travellers
                across Sharjah and the UAE.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Us Pillars */}
      <section className="about-pillars-section">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="eyebrow">Why Travel With Us</span>
            <h2 className="section-title">Built on reliability &amp; care</h2>
            <p className="section-subtitle">
              Every journey is backed by experienced staff, well-maintained 4x4
              vehicles, and flexible packages tailored to your plans.
            </p>
          </Reveal>

          <StaggerGrid className="about-pillars-grid">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = trustIcons[pillar.icon];
              return (
                <StaggerItem key={pillar.title} className="pillar-card">
                  <div className="pillar-icon">
                    <Icon size={24} />
                  </div>
                  <h3>
                    {pillar.title} {pillar.subtitle}
                  </h3>
                  <p>
                    Dedicated coordination from first enquiry to final drop-off,
                    ensuring a safe and memorable UAE experience.
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Sharjah Office Band */}
      <section className="about-office-section">
        <div className="container">
          <Reveal className="office-card">
            <div className="office-card-copy">
              <span className="eyebrow light">Visit Our Office</span>
              <h2 className="section-title light">Located in Rolla, Sharjah</h2>
              <p className="office-address">
                <MapPin size={18} />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <div className="office-actions">
                <a
                  href={BUSINESS_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Open in Google Maps</span>
                  <ArrowRight size={15} />
                </a>
                <Link to="/contact" className="btn btn-outline-light">
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
