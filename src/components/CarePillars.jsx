import { HeartHandshake, MessageSquareCheck, PhoneCall, Wallet } from 'lucide-react';
import { CARE_PILLARS } from '../data/clinicData';

const PILLAR_ICONS = [MessageSquareCheck, HeartHandshake, Wallet, PhoneCall];

export default function CarePillars() {
  return (
    <section className="pillars-strip" aria-label="Why patients choose RD Dental Clinic">
      <div className="container pillars-grid">
        {CARE_PILLARS.map((pillar, idx) => {
          const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
          return (
            <article key={pillar.id} className="pillar-card">
              <div className="pillar-card__icon">
                <Icon size={19} />
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
