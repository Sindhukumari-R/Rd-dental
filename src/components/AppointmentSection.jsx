import { useState } from 'react';
import {
  CalendarCheck,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';
import { getClinicLiveStatus } from '../utils/clinicHours';

export default function AppointmentSection({ selectedTreatment, onTreatmentChange }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [session, setSession] = useState('Morning (10:00 AM – 12:30 PM)');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const treatment = selectedTreatment || 'General Consultation';
  const liveStatus = getClinicLiveStatus();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello RD Dental Clinic, I would like to request an appointment.\n` +
      `Name: ${name || 'Patient'}\n` +
      `Phone: ${phone || 'Not provided'}\n` +
      `Treatment: ${treatment}\n` +
      `Preferred Date: ${date}\n` +
      `Preferred Session: ${session}` +
      (notes ? `\nNotes: ${notes}` : '')
  );

  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section id="book" className="section-pad">
      <div className="container">
        <span className="eyebrow">
          <CalendarCheck size={14} />
          Visit &amp; Appointments
        </span>
        <h2 className="section-heading">Book Your Visit in Mannivakkam</h2>
        <p className="section-lead">
          Choose a morning or evening clinic session Monday through Saturday, or call{' '}
          <a href={CLINIC_INFO.phoneHref} style={{ fontWeight: 700, color: 'var(--teal-900)' }}>
            {CLINIC_INFO.phoneDisplay}
          </a>{' '}
          directly for immediate guidance.
        </p>

        <div className="booking-grid">
          <div className="booking-card">
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', margin: '0 0 0.4rem' }}>
              Request an Appointment
            </h3>
            <p style={{ color: 'var(--ink-500)', fontSize: '0.92rem', margin: '0 0 1.5rem' }}>
              Quick callback confirmation or instant WhatsApp booking with {CLINIC_INFO.name}.
            </p>

            {submitted ? (
              <div className="confirmation-box">
                <h4 style={{ margin: '0 0 0.5rem', color: 'var(--teal-900)', fontSize: '1.15rem' }}>
                  Appointment Request Ready!
                </h4>
                <p style={{ margin: '0 0 1rem', fontSize: '0.92rem', color: 'var(--ink-700)' }}>
                  Thank you, <strong>{name}</strong>. Your request for <strong>{treatment}</strong>{' '}
                  on <strong>{date}</strong> ({session}) is ready to send directly to the clinic.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle size={16} />
                    Confirm via WhatsApp
                  </a>
                  <a href={CLINIC_INFO.phoneHref} className="btn btn-outline">
                    <Phone size={15} />
                    Call {CLINIC_INFO.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit}>
                <div className="form-row-2">
                  <div className="field-group">
                    <label htmlFor="patient-name">Patient Name *</label>
                    <input
                      id="patient-name"
                      type="text"
                      required
                      className="field-control"
                      placeholder="e.g. Karthik S"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="patient-phone">Mobile Number *</label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      className="field-control"
                      placeholder="10-digit mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="field-group">
                    <label htmlFor="treatment-select">Treatment / Concern</label>
                    <select
                      id="treatment-select"
                      className="field-control"
                      value={treatment}
                      onChange={(e) => {
                        onTreatmentChange(e.target.value);
                        setSubmitted(false);
                      }}
                    >
                      <option value="General Consultation">General Consultation &amp; Check-Up</option>
                      {TREATMENTS.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field-group">
                    <label htmlFor="visit-date">Preferred Date</label>
                    <input
                      id="visit-date"
                      type="date"
                      className="field-control"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label>Preferred Clinic Session</label>
                  <div className="session-selector">
                    <button
                      type="button"
                      className={`session-btn ${
                        session.startsWith('Morning') ? 'is-active' : ''
                      }`}
                      onClick={() => setSession('Morning (10:00 AM – 12:30 PM)')}
                    >
                      <strong>Morning Session</strong>
                      <span>10:00 AM – 12:30 PM</span>
                    </button>
                    <button
                      type="button"
                      className={`session-btn ${
                        session.startsWith('Evening') ? 'is-active' : ''
                      }`}
                      onClick={() => setSession('Evening (5:00 PM – 8:30 PM)')}
                    >
                      <strong>Evening Session</strong>
                      <span>5:00 PM – 8:30 PM</span>
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="visit-notes">Concern or Questions (Optional)</label>
                  <textarea
                    id="visit-notes"
                    rows={2}
                    className="field-control"
                    placeholder="e.g. Tooth sensitivity, implant enquiry, routine scaling..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Prepare Appointment Request
                </button>
              </form>
            )}
          </div>

          <div className="location-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', margin: 0 }}>
                Clinic Hours &amp; Location
              </h3>
              <span className="status-pill">
                <span
                  className={`status-dot ${
                    liveStatus.isOpen ? 'status-dot--open' : 'status-dot--closed'
                  }`}
                />
                {liveStatus.label}
              </span>
            </div>

            <div className="hours-list">
              {CLINIC_INFO.hours.map((row) => {
                const isToday = row.day.slice(0, 3) === liveStatus.todayName;
                return (
                  <div key={row.day} className={`hours-row ${isToday ? 'is-today' : ''}`}>
                    <span>
                      {row.day} {isToday ? '(Today)' : ''}
                    </span>
                    <span style={{ textAlign: 'right' }}>
                      {row.open ? `${row.morning} · ${row.evening}` : 'Closed'}
                    </span>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--ink-700)' }}>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <MapPin size={18} style={{ color: 'var(--teal-800)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>{CLINIC_INFO.name}</strong>
                  <br />
                  {CLINIC_INFO.addressFull}
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-500)', marginTop: '0.2rem' }}>
                    Plus Code: {CLINIC_INFO.plusCode}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <Clock size={17} style={{ color: 'var(--teal-800)', flexShrink: 0 }} />
                <span>Landmark: {CLINIC_INFO.landmark}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.2rem' }}>
              <a
                href={CLINIC_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Navigation size={15} />
                Get Directions
              </a>
              <a
                href={CLINIC_INFO.googleShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Google Listing
                <ExternalLink size={14} />
              </a>
            </div>

            <iframe
              title="RD Dental Clinic Mannivakkam Map"
              className="map-frame"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={CLINIC_INFO.mapEmbedUrl}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
