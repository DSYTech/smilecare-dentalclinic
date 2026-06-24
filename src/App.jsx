import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import MobileStickyCTA from './components/layout/MobileStickyCTA'
import WhatsAppButton from './components/layout/WhatsAppButton'
import Hero from './components/sections/Hero'
import Stats from './components/sections/Stats'
import Services from './components/sections/Services'
import EmergencyDentalCTA from './components/sections/EmergencyDentalCTA'
import WhyChooseUs from './components/sections/WhyChooseUs'
import InsurancePartners from './components/sections/InsurancePartners'
import TreatmentProcess from './components/sections/TreatmentProcess'
import Doctors from './components/sections/Doctors'
import BeforeAfter from './components/sections/BeforeAfter'
import Testimonials from './components/sections/Testimonials'
import AppointmentCTA from './components/sections/AppointmentCTA'
import GoogleReviews from './components/sections/GoogleReviews'
import FAQ from './components/sections/FAQ'
import Contact from './components/sections/Contact'

function App() {
  return (
    <>
      <Navbar />
      <main className="pb-20 lg:pb-0">
        <Hero />
        <Stats />
        <Services />
        <EmergencyDentalCTA />
        <WhyChooseUs />
        <InsurancePartners />
        <TreatmentProcess />
        <Doctors />
        <BeforeAfter />
        <Testimonials />
        <AppointmentCTA />
        <GoogleReviews />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <MobileStickyCTA />
      <WhatsAppButton />
    </>
  )
}

export default App
