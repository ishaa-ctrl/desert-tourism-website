import { useState, useEffect, useRef, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, Send } from 'lucide-react';
import { BUSINESS_INFO, ENQUIRY_SERVICE_OPTIONS } from '../data/business';
import './EnquiryForm.css';

interface EnquiryFormProps {
  initialService?: string;
}

export function EnquiryForm({ initialService = '' }: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState(
    initialService || 'Select a service'
  );
  const [message, setMessage] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const serviceLabel =
      selectedService === 'Select a service' ? 'General Enquiry' : selectedService;

    const text = `Hello ${BUSINESS_INFO.name},

I would like to enquire about: ${serviceLabel}

Name: ${name.trim()}
Phone: ${phone.trim()}
Email: ${email.trim() || 'Not provided'}

Requirements: ${message.trim() || 'Not specified'}`;

    const url = `https://api.whatsapp.com/send?phone=${BUSINESS_INFO.whatsappNumber}&text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="enquiry-form-card" onSubmit={handleSubmit}>
      <div className="enquiry-form-head">
        <span className="form-badge">TRIP ENQUIRY</span>
        <span className="form-sub">Quick response via WhatsApp</span>
      </div>

      <div className="enquiry-fields-grid">
        <label className="field-label">
          <span>Full Name *</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </label>

        <label className="field-label">
          <span>Phone / WhatsApp *</span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+971 50 ..."
          />
        </label>

        <label className="field-label">
          <span>Email Address</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Optional"
          />
        </label>

        <div className="field-label" ref={dropdownRef}>
          <span>Service</span>
          <div className="custom-dropdown">
            <button
              type="button"
              className={`dropdown-trigger ${dropdownOpen ? 'is-open' : ''}`}
              onClick={() => setDropdownOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
            >
              <span
                className={
                  selectedService === 'Select a service' ? 'is-placeholder' : ''
                }
              >
                {selectedService}
              </span>
              <ChevronDown
                size={16}
                className={`dropdown-chevron ${dropdownOpen ? 'rotated' : ''}`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  className="dropdown-menu"
                  role="listbox"
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                >
                  {ENQUIRY_SERVICE_OPTIONS.map((option) => {
                    const isSelected = selectedService === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`dropdown-option ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => {
                          setSelectedService(option);
                          setDropdownOpen(false);
                        }}
                      >
                        <span>{option}</span>
                        {isSelected && <Check size={14} />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <label className="field-label field-full">
          <span>Your Requirements</span>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what you need — preferred dates, number of guests, pick-up location, or special requests."
          />
        </label>
      </div>

      <button type="submit" className="btn btn-primary enquiry-submit-btn">
        <span>Send Enquiry on WhatsApp</span>
        <Send size={16} />
      </button>

      <p className="enquiry-form-note">
        For further assistance, please submit your enquiry or call{' '}
        <a href={BUSINESS_INFO.officePhoneHref}>{BUSINESS_INFO.officePhone}</a>.
      </p>
    </form>
  );
}
