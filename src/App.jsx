import { StudioProvider } from './context/StudioContext';
import { useActiveSection } from './hooks/useActiveSection';
import { useReveal } from './hooks/useReveal';
import Navbar from './components/Navbar';
import ProgressRail from './components/ProgressRail';
import Hero from './components/Hero';
import Standard from './components/Standard';
import Programs from './components/Programs';
import Spotlight from './components/Spotlight';
import Blueprint from './components/Blueprint';
import Reviews from './components/Reviews';
import Visit from './components/Visit';
import Faq from './components/Faq';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import MobileBar from './components/MobileBar';
import WhatsAppFloat from './components/WhatsAppFloat';
import Offers from './components/Offers';
import Services from './components/Services';
import Trainers from './components/Trainers';

function Page() {
  useReveal();
  const activeSection = useActiveSection();

  return (
    <>
      <Navbar />
      <ProgressRail active={activeSection} />
      <main>
        <Hero />
        <Offers />
        <Services />
        {/* <Standard /> */}
        <Programs />
        <Trainers />
        {/* <Spotlight /> */}
        {/* <Blueprint /> */}
        <Reviews />
        <Visit />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
      <MobileBar />
      <WhatsAppFloat />
    </>
  );
}

export default function App() {
  return (
    <StudioProvider>
      <Page />
    </StudioProvider>
  );
}
