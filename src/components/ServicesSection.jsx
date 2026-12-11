import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';

export default function ServicesSection({ onBookTreatment }) {
  const [selectedId, setSelectedId] = useState(TREATMENTS[0].id);
  const active = TREATMENTS.find((item) => item.id === selectedId) || TREATMENTS[0];

  return (
    <section id="treatments" className="section-pad">
      <div className="container">
        <span className="eyebrow">
          <Sparkles size={14} />
          Comprehensive Dental Care
        </span>
        <h2 className="section-heading">Treatments Tailored Around Your Comfort</h2>
        <p className="section-lead">
          Select any treatment below to see how {`Dr. Vaishnavi`} plans and delivers gentle,
          step-by-step care for every member of your family.
        </p>

        <div className="services-layout">
          <div className="services-grid" role="tablist" aria-label="Dental treatments">
            {TREATMENTS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`service-card ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <div className="service-card__top">
                    <span className="service-card__badge">{item.badge}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </button>
              );
            })}
          </div>

          <div className="service-detail-panel" role="tabpanel">
            <div className="service-detail-panel__meta">
              <span className="eyebrow eyebrow--gold">{active.badge}</span>
              <span className="eyebrow">
                <Clock size={13} />
                {active.duration}
              </span>
            </div>

            <h3>{active.title}</h3>
            <p className="service-detail-panel__sub">{active.subtitle}</p>
            <p style={{ color: 'var(--ink-500)', margin: 0 }}>{active.summary}</p>

            <ul className="service-detail-list">
              {active.highlights.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={18} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="service-ideal-box">
              <strong>Recommended for:</strong> {active.idealFor}
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => onBookTreatment(active.title)}
            >
              Book Consultation for {active.title}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
