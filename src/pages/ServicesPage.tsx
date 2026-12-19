import { Link } from 'react-router-dom';
import {
  Plane,
  Building2,
  FileCheck2,
  Luggage,
  ShieldCheck,
  Car,
  Users,
  Check,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import {
  TRAVEL_SERVICES,
  AUDIENCE_CHIPS,
  BUSINESS_INFO,
} from '../data/business';
import { PageHero } from '../components/PageHero';
import {
  PageWrapper,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import './ServicesPage.css';

const serviceIcons = {
  plane: Plane,
  hotel: Building2,
  passport: FileCheck2,
  suitcase: Luggage,
  shield: ShieldCheck,
  car: Car,
  users: Users,
};

export function ServicesPage() {
  return (
    <PageWrapper>
      <PageHero
        eyebrow="Complete Travel Support"
        title="We Take Care of Every Part of Your Journey"
        subtitle="From flight tickets, hotel bookings, and UAE visa services to airport transfers and private group tours — handled under one roof in Sharjah."
        breadcrumbLabel="Services"
        backgroundImage="/static/assets/abu-dhabi.jpeg"
      />

      <section className="services-list-section">
        <div className="container">
          <StaggerGrid className="services-cards-grid">
            {TRAVEL_SERVICES.map((service) => {
              const Icon = serviceIcons[service.iconName];
              return (
                <StaggerItem key={service.id} className="service-detail-card">
                  <div className="service-detail-head">
                    <div className="service-detail-icon">
                      <Icon size={24} />
                    </div>
                    <h3>{service.title}</h3>
                  </div>

                  <p className="service-detail-desc">{service.shortDescription}</p>

                  <ul className="service-detail-points">
                    {service.details.map((detail) => (
                      <li key={detail}>
                        <Check size={14} />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/contact?service=${encodeURIComponent(service.serviceValue)}`}
                    className="btn btn-secondary service-card-btn"
                  >
                    <span>Enquire About {service.title}</span>
                    <ArrowRight size={14} />
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Group & Corporate Travel */}
      <section className="services-audience-section">
        <div className="container">
          <Reveal className="audience-banner">
            <div className="audience-banner-copy">
              <span className="eyebrow light">Tailored For Every Group</span>
              <h2 className="section-title light">
                {AUDIENCE_CHIPS.join(' • ')}
              </h2>
              <p className="section-subtitle light">
                Whether you are organizing a family holiday, a visiting tour
                group, or corporate travel in the UAE, we customize packages to
                match your schedule and preferences.
              </p>
            </div>
            <div className="audience-banner-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Request Custom Package</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <MessageCircle size={15} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
