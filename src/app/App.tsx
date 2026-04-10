import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { OurProcess } from './components/OurProcess';
import { Pricing } from './components/Pricing';
import { About } from './components/About';
import { Testimonials } from './components/Testimonials';
import { CallToAction } from './components/CallToAction';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { SlideNavigation } from './components/SlideNavigation';

const sections = ['home', 'services', 'process', 'pricing', 'about', 'testimonials', 'cta', 'contact'];

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <SlideNavigation sections={sections} />
      <main>
        <Hero />
        <Services />
        <OurProcess />
        <Pricing />
        <About />
        <Testimonials />
        <section id="cta">
          <CallToAction />
        </section>
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}