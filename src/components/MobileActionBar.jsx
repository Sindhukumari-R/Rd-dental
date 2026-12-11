import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export default function MobileActionBar({ onBookClick }) {
  return (
    <div className="mobile-action-bar" role="region" aria-label="Quick contact actions">
      <a
        href={CLINIC_INFO.phoneHref}
        style={{ background: 'var(--bg-warm)', color: 'var(--ink-900)' }}
      >
        <Phone size={15} />
        Call Now
      </a>
      <a
        href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
          'Hello RD Dental Clinic, I would like to enquire about an appointment.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{ background: '#166534', color: '#ffffff' }}
      >
        <MessageCircle size={15} />
        WhatsApp
      </a>
      <button
        type="button"
        onClick={() => onBookClick()}
        style={{ background: 'var(--teal-900)', color: '#ffffff' }}
      >
        <Calendar size={15} />
        Book Slot
      </button>
    </div>
  );
}
