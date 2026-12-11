import { ArrowRight, Clock, MapPin, Phone, ShieldCheck, Star } from 'lucide-react';
import heroClinicImg from '../assets/hero-clinic.jpg';
import { CLINIC_INFO } from '../data/clinicData';

export default function Hero({ onBookClick }) {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <div className="hero-badge-row">
            <a href="#reviews" className="rating-chip">
              <span className="rating-chip__stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={14} fill="currentColor" strokeWidth={1.5} />
                ))}
              </span>
              <span>
                {CLINIC_INFO.rating} ★ ({CLINIC_INFO.reviewCount} Google Reviews)
              </span>
            </a>

            <span className="women-chip">
              <ShieldCheck size={14} />
              Women-Owned Clinic
            </span>
          </div>

          <h1 className="hero__title">
            Your Smile. <span>Our Passion.</span>
          </h1>

          <p className="hero__lead">
            Calm, transparent, and gentle dental care in Mannivakkam, Chennai. Led by{' '}
            <strong>{CLINIC_INFO.leadDoctor}</strong>, we take time to explain every step clearly
            and design comfortable, personalized treatment plans for patients of all ages.
          </p>

          <div className="hero__cta-row">
            <button type="button" className="btn btn-primary" onClick={() => onBookClick()}>
              Book Your Appointment
              <ArrowRight size={16} />
            </button>

            <a href={CLINIC_INFO.phoneHref} className="btn btn-outline">
              <Phone size={16} />
              Call {CLINIC_INFO.phoneDisplay}
            </a>
          </div>

          <div className="hero__meta-grid">
            <div className="hero__meta-item">
              <div className="hero__meta-icon">
                <MapPin size={17} />
              </div>
              <div>
                <div className="hero__meta-label">Location</div>
                <div className="hero__meta-value">
                  Plot No. 33, Opp. Murugan Temple, Mannivakkam
                </div>
              </div>
            </div>

            <div className="hero__meta-item">
              <div className="hero__meta-icon">
                <Clock size={17} />
              </div>
              <div>
                <div className="hero__meta-label">Mon – Sat Hours</div>
                <div className="hero__meta-value">10:00 AM–12:30 PM · 5:00–8:30 PM</div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__image-card">
            <img
              src={heroClinicImg}
              alt="Serene treatment suite at RD Dental Clinic in Mannivakkam, Chennai"
            />
          </div>

          <div className="hero__floating-card">
            <p className="hero__floating-title">58 Five-Star Patient Visits</p>
            <p className="hero__floating-copy">
              Praised across Chennai for calm procedure explanations, painless root canals, and
              natural dental implants.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
