import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Treatments from './components/Treatments'
import Clinic from './components/Clinic'
import Team from './components/Team'
import Contact from './components/Contact'
import BookingModal from './components/BookingModal'
import ClinicLightbox from './components/ClinicLightbox'

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [treatment, setTreatment] = useState('')
  const [clinicOpen, setClinicOpen] = useState(false)

  const openBooking = (value) => {
    setTreatment(typeof value === 'string' ? value : '')
    setBookingOpen(true)
  }

  return (
    <div className="min-h-screen bg-[#EDEAE4] px-2 pb-2 sm:px-3 sm:pb-3">
      <Header onBook={openBooking} />

      <main className="-mt-[76px]">
        <Hero onBook={openBooking} />
        <Treatments onBook={openBooking} />
        <Clinic onBook={openBooking} onViewClinic={() => setClinicOpen(true)} />
        <Team onBook={openBooking} />
        <Contact onBook={openBooking} />
      </main>

      <BookingModal
        open={bookingOpen}
        initialTreatment={treatment}
        onClose={() => setBookingOpen(false)}
      />
      <ClinicLightbox open={clinicOpen} onClose={() => setClinicOpen(false)} />
    </div>
  )
}
