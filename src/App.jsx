import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CarePillars from './components/CarePillars';
import ServicesSection from './components/ServicesSection';
import ImplantJourney from './components/ImplantJourney';
import DoctorAboutSection from './components/DoctorAboutSection';
import ReviewsSection from './components/ReviewsSection';
import AppointmentSection from './components/AppointmentSection';
import Footer from './components/Footer';
import MobileActionBar from './components/MobileActionBar';

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState('General Consultation');

  const scrollToBooking = (treatmentName) => {
    if (treatmentName) {
      setSelectedTreatment(treatmentName);
    }
    const target = document.getElementById('book');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar onBookClick={scrollToBooking} />
      <main>
        <Hero onBookClick={scrollToBooking} />
        <CarePillars />
        <ServicesSection onBookTreatment={scrollToBooking} />
        <ImplantJourney onBookTreatment={scrollToBooking} />
        <DoctorAboutSection onBookClick={scrollToBooking} />
        <ReviewsSection />
        <AppointmentSection
          selectedTreatment={selectedTreatment}
          onTreatmentChange={setSelectedTreatment}
        />
      </main>
      <Footer />
      <MobileActionBar onBookClick={scrollToBooking} />
    </>
  );
}
