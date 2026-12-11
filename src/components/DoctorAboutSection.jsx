import { Award, Check, Heart, Stethoscope } from 'lucide-react';
import doctorCareImg from '../assets/doctor-care.jpg';
import { CLINIC_INFO } from '../data/clinicData';

const DOCTOR_VALUES = [
  'Calm, unhurried diagnosis',
  'Clear pre-procedure explanations',
  'Gentle touch for anxious patients',
  'Direct follow-up accessibility',
];

export default function DoctorAboutSection({ onBookClick }) {
  return (
    <section id="doctor" className="section-pad">
      <div className="container doctor-grid">
        <div className="doctor-photo-frame">
          <img
            src={doctorCareImg}
            alt="Dr. Vaishnavi explaining a dental model calmly to a patient at RD Dental Clinic"
          />
        </div>

        <div>
          <span className="eyebrow">
            <Stethoscope size={14} />
            Meet Your Dentist
          </span>
          <h2 className="section-heading">
            Gentle Precision &amp; Honest Guidance with {CLINIC_INFO.leadDoctor}
          </h2>
          <p className="section-lead">{CLINIC_INFO.aboutText}</p>

          <blockquote className="doctor-quote-box">
            “Patients deserve to understand every detail of their dental care without fear or rush.
            When we explain each step calmly and plan thoughtfully, even root canals and implants
            feel smooth and reassuring.”
          </blockquote>

          <div className="doctor-highlights">
            {DOCTOR_VALUES.map((item) => (
              <div key={item} className="doctor-highlight-item">
                <Check size={17} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <button type="button" className="btn btn-primary" onClick={() => onBookClick()}>
              <Heart size={15} />
              Consult {CLINIC_INFO.leadDoctor}
            </button>
            <a href="#reviews" className="btn btn-outline">
              <Award size={15} />
              Read 5.0★ Patient Stories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
