import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Mail,
  Phone,
  Menu,
  X,
  ArrowRight,
  Facebook,
  Instagram,
  Youtube,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import './Header.css';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Experiences', path: '/experiences' },
  { label: 'Services', path: '/services' },
  { label: 'Contact Us', path: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const normalizePath = (p: string) =>
    p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p;
  const currentPath = normalizePath(location.pathname);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      {/* Top Info Bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-info">
            <a
              href={BUSINESS_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="topbar-link"
            >
              <MapPin size={13} />
              <span>{BUSINESS_INFO.shortAddress}</span>
            </a>
            <a href={BUSINESS_INFO.emailHref} className="topbar-link">
              <Mail size={13} />
              <span>{BUSINESS_INFO.email}</span>
            </a>
            <a href={BUSINESS_INFO.officePhoneHref} className="topbar-link">
              <Phone size={13} />
              <span>{BUSINESS_INFO.officePhone}</span>
            </a>
          </div>

          <div className="topbar-socials">
            <span className="topbar-follow">Follow us</span>
            <a
              href={BUSINESS_INFO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={14} />
            </a>
            <a
              href={BUSINESS_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={14} />
            </a>
            <a
              href={BUSINESS_INFO.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <Youtube size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <div className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" aria-label="Desert Tourism LLC Home">
            <img
              src={BUSINESS_INFO.logo}
              alt={BUSINESS_INFO.name}
              width={210}
              height={64}
            />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="nav-active-line"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="navbar-actions">
            <Link to="/contact" className="btn btn-primary nav-cta-btn">
              <span>Enquire Now</span>
              <ArrowRight size={15} />
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <div className="mobile-drawer-head">
                <img
                  src={BUSINESS_INFO.logo}
                  alt={BUSINESS_INFO.name}
                  className="mobile-drawer-logo"
                />
                <button
                  type="button"
                  className="mobile-close-btn"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="mobile-nav-list">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = currentPath === item.path;
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04 }}
                    >
                      <Link
                        to={item.path}
                        className={`mobile-nav-link ${isActive ? 'is-active' : ''}`}
                      >
                        <span>{item.label}</span>
                        <ArrowRight size={16} />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mobile-drawer-footer">
                <Link to="/contact" className="btn btn-primary mobile-cta">
                  <span>Plan Your Trip</span>
                  <ArrowRight size={16} />
                </Link>

                <div className="mobile-contact-quick">
                  <a href={BUSINESS_INFO.mobilePhoneHref}>
                    <Phone size={15} /> {BUSINESS_INFO.mobilePhone}
                  </a>
                  <a href={BUSINESS_INFO.emailHref}>
                    <Mail size={15} /> {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
