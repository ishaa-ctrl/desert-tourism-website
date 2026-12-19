import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { PageHero } from '../components/PageHero';
import { EnquiryForm } from '../components/EnquiryForm';
import { PageWrapper, Reveal } from '../components/MotionPrimitives';
import './ContactPage.css';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') ?? '';

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Plan Your UAE Experience"
        title="Tell Us What You're Looking For"
        subtitle="Send your travel details via our quick WhatsApp enquiry form, or reach our Rolla, Sharjah office directly by phone or email."
        breadcrumbLabel="Contact Us"
        backgroundImage="/static/assets/uae-excursion.jpeg"
      />

      <section className="contact-main-section">
        <div className="container contact-main-grid">
          <Reveal direction="left" className="contact-info-col">
            <span className="eyebrow">Direct Channels</span>
            <h2 className="section-title">We’re ready to help plan your trip.</h2>
            <p className="contact-lead">
              Whether you need a desert safari, a multi-day UAE holiday
              package, or visa and flight assistance, our friendly team responds
              promptly.
            </p>

            <div className="contact-methods">
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-method-card is-whatsapp"
              >
                <div className="method-icon">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <strong>WhatsApp Us</strong>
                  <span>{BUSINESS_INFO.mobilePhone}</span>
                  <small>Quick, easy &amp; secure chat</small>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.officePhoneHref}
                className="contact-method-card"
              >
                <div className="method-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <strong>Call Office</strong>
                  <span>{BUSINESS_INFO.officePhone}</span>
                  <small>Mobile: {BUSINESS_INFO.mobilePhone}</small>
                </div>
              </a>

              <a href={BUSINESS_INFO.emailHref} className="contact-method-card">
                <div className="method-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <strong>Email Us</strong>
                  <span>{BUSINESS_INFO.email}</span>
                  <small>For itineraries &amp; group enquiries</small>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-method-card"
              >
                <div className="method-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <strong>Visit Our Office</strong>
                  <span>{BUSINESS_INFO.address}</span>
                  <small className="maps-link-inline">
                    View on Google Maps <ExternalLink size={12} />
                  </small>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" className="contact-form-col">
            <EnquiryForm initialService={initialService} />
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
