import './styles/base.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/treatments.css';
import './styles/clinic.css';
import './styles/booking.css';
import './styles/footer.css';

import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Treatments from './components/Treatments';
import Clinic from './components/Clinic';
import Footer from './components/Footer';
import BookingDialog from './components/BookingDialog';
import ClinicTour from './components/ClinicTour';
import { useReveal } from './hooks/useReveal';

export default function App() {
  const [booking, setBooking] = useState({ open: false, treatment: '' });
  const [tourOpen, setTourOpen] = useState(false);

  useReveal();

  const openBooking = (treatment = '') => setBooking({ open: true, treatment });

  return (
    <>
      <Header onBook={() => openBooking()} />
      <main className="page">
        <Hero onBook={() => openBooking()} onTour={() => setTourOpen(true)} />
        <Treatments onBook={openBooking} />
        <Clinic onBook={() => openBooking()} onTour={() => setTourOpen(true)} />
        <Footer onBook={() => openBooking()} />
      </main>

      <BookingDialog
        open={booking.open}
        initialTreatment={booking.treatment}
        onClose={() => setBooking((b) => ({ ...b, open: false }))}
      />
      <ClinicTour open={tourOpen} onClose={() => setTourOpen(false)} />
    </>
  );
}
