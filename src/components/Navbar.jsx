import { useState } from 'react';
import { Calendar, Menu, Phone, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { getClinicLiveStatus } from '../utils/clinicHours';

export default function Navbar({ onBookClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const status = getClinicLiveStatus();

  const navItems = [
    { label: 'Treatments', href: '#treatments' },
    { label: 'Implant Guide', href: '#implants' },
    { label: 'Dr. Vaishnavi', href: '#doctor' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Visit & Hours', href: '#book' },
  ];

  const handleNavClick = (event, href) => {
    event.preventDefault();
    setMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="brand" aria-label="RD Dental Clinic Home">
          <span className="brand__mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M7.5 4.5C5.2 4.5 3.5 6.4 3.5 9.2C3.5 12.1 5 14.3 6 17.8C6.4 19.2 7.2 20 8.1 20C9 20 9.5 19 10 17C10.4 15.4 11.1 14.5 12 14.5C12.9 14.5 13.6 15.4 14 17C14.5 19 15 20 15.9 20C16.8 20 17.6 19.2 18 17.8C19 14.3 20.5 12.1 20.5 9.2C20.5 6.4 18.8 4.5 16.5 4.5C14.7 4.5 13.6 5.5 12 5.5C10.4 5.5 9.3 4.5 7.5 4.5Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span>
            <span className="brand__name">{CLINIC_INFO.name}</span>
            <span className="brand__sub" style={{ display: 'block' }}>
              Mannivakkam, Chennai
            </span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={(e) => handleNavClick(e, item.href)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="status-pill" title="Clinic Hours (IST)">
            <span
              className={`status-dot ${status.isOpen ? 'status-dot--open' : 'status-dot--closed'}`}
            />
            <span>{status.label}</span>
          </div>

          <a href={CLINIC_INFO.phoneHref} className="btn btn-outline btn-call-desktop">
            <Phone size={15} />
            {CLINIC_INFO.phoneDisplay}
          </a>

          <button type="button" className="btn btn-primary" onClick={() => onBookClick()}>
            <Calendar size={15} />
            Book Visit
          </button>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
        <div className="status-pill" style={{ alignSelf: 'flex-start' }}>
          <span
            className={`status-dot ${status.isOpen ? 'status-dot--open' : 'status-dot--closed'}`}
          />
          <span>{status.label}</span>
        </div>
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="mobile-link"
            onClick={(e) => handleNavClick(e, item.href)}
          >
            {item.label}
          </a>
        ))}
        <a href={CLINIC_INFO.phoneHref} className="btn btn-outline">
          <Phone size={15} /> Call {CLINIC_INFO.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
