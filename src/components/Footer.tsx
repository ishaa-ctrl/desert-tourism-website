import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  RotateCcw,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import './Footer.css';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="footer-logo-wrap">
            <img
              src={BUSINESS_INFO.logo}
              alt={BUSINESS_INFO.name}
              className="footer-logo"
              loading="lazy"
            />
          </Link>
          <p className="footer-tagline">{BUSINESS_INFO.footerTagline}</p>
          <div className="footer-socials">
            <a
              href={BUSINESS_INFO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={16} />
            </a>
            <a
              href={BUSINESS_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href={BUSINESS_INFO.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <Youtube size={17} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/experiences">UAE Experiences</Link>
          <Link to="/services">Travel Services</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-col">
          <h4>Popular Tours</h4>
          <Link to="/experiences">Desert Safari</Link>
          <Link to="/experiences">Dune Bashing</Link>
          <Link to="/experiences">Dubai City Tour</Link>
          <Link to="/experiences">Abu Dhabi Tour</Link>
          <Link to="/experiences">UAE Excursions</Link>
        </div>

        <div className="footer-col footer-contact-col">
          <h4>Visit & Connect</h4>
          <a
            href={BUSINESS_INFO.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-item"
          >
            <MapPin size={15} />
            <span>{BUSINESS_INFO.address}</span>
          </a>
          <a href={BUSINESS_INFO.officePhoneHref} className="footer-contact-item">
            <Phone size={15} />
            <span>{BUSINESS_INFO.officePhone}</span>
          </a>
          <a href={BUSINESS_INFO.mobilePhoneHref} className="footer-contact-item">
            <Phone size={15} />
            <span>{BUSINESS_INFO.mobilePhone} (WhatsApp)</span>
          </a>
          <a href={BUSINESS_INFO.emailHref} className="footer-contact-item">
            <Mail size={15} />
            <span>{BUSINESS_INFO.email}</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>{BUSINESS_INFO.copyright}</span>
          <div className="footer-bottom-right">
            <span>{BUSINESS_INFO.footerNote}</span>
            <button
              type="button"
              className="replay-intro-btn"
              onClick={onReplayIntro}
              title="Replay brand logo intro"
            >
              <RotateCcw size={13} />
              <span>Replay Intro</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
