import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>
              {CLINIC_INFO.name}
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--gold-500)', fontWeight: 600, margin: '0.25rem 0 0.9rem' }}>
              {CLINIC_INFO.tagline}
            </p>
            <p style={{ fontSize: '0.88rem', maxWidth: '40ch', margin: 0 }}>
              {CLINIC_INFO.aboutText}
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <div className="footer-links">
              <a href="#treatments">Dental Treatments</a>
              <a href="#implants">Dental Implant Guide</a>
              <a href="#doctor">Dr. Vaishnavi</a>
              <a href="#reviews">Patient Reviews (5.0 ★)</a>
              <a href="#book">Book Appointment</a>
            </div>
          </div>

          <div>
            <h4>Contact &amp; Clinic</h4>
            <div className="footer-links">
              <a href={CLINIC_INFO.phoneHref} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Phone size={14} />
                {CLINIC_INFO.phoneDisplay}
              </a>
              <span style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.45rem', lineHeight: 1.5 }}>
                <MapPin size={14} style={{ flexShrink: 0, marginTop: '4px' }} />
                {CLINIC_INFO.addressFull}
              </span>
              <a
                href={CLINIC_INFO.googleShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold-500)' }}
              >
                Open Google Maps Listing
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {CURRENT_YEAR} {CLINIC_INFO.name}, Mannivakkam, Chennai. All rights reserved.
          </span>
          <span>Mon – Sat: 10:00 AM – 12:30 PM &amp; 5:00 PM – 8:30 PM · Sun Closed</span>
        </div>
      </div>
    </footer>
  );
}
