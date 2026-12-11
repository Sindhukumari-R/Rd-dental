import { useState } from 'react';
import { Layers } from 'lucide-react';
import implantVisualImg from '../assets/implant-visual.jpg';
import { IMPLANT_STEPS } from '../data/clinicData';

export default function ImplantJourney({ onBookTreatment }) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="implants" className="section-pad implant-section">
      <div className="container">
        <span className="eyebrow eyebrow--gold">
          <Layers size={14} />
          Dental Implant Guide
        </span>
        <h2 className="section-heading">Stronger Roots. Natural Smiles.</h2>
        <p className="section-lead">
          Patients travel across Mannivakkam for carefully planned, smooth dental implants. Explore
          our transparent step-by-step protocol from initial assessment to your final natural crown.
        </p>

        <div className="implant-grid">
          <div className="implant-visual-card">
            <img
              src={implantVisualImg}
              alt="Precision titanium dental implant and natural ceramic crown model"
            />
            <div className="implant-visual-caption">
              <h4>
                Step {IMPLANT_STEPS[activeStep].step}: {IMPLANT_STEPS[activeStep].title}
              </h4>
              <p>{IMPLANT_STEPS[activeStep].detail}</p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: '1rem' }}
                onClick={() => onBookTreatment('Dental Implants')}
              >
                Schedule Implant Assessment
              </button>
            </div>
          </div>

          <div className="implant-steps-grid">
            {IMPLANT_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                className={`implant-step-btn ${activeStep === idx ? 'is-selected' : ''}`}
                onClick={() => setActiveStep(idx)}
              >
                <div className="implant-step-num">STEP {item.step}</div>
                <div className="implant-step-title">{item.title}</div>
                <p className="implant-step-desc">{item.detail}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
