import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { WorkProcess } from './components/WorkProcess';
import { Gallery } from './components/Gallery';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { QuoteModal } from './components/QuoteModal';

function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleOpenQuote = () => {
    setSelectedService('');
    setIsQuoteOpen(true);
  };

  const handleOpenQuoteWithService = (serviceName: string) => {
    setSelectedService(serviceName);
    setIsQuoteOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-lightBg font-sans select-none">
      {/* Navigation */}
      <Navbar onOpenQuote={handleOpenQuote} />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero onOpenQuote={handleOpenQuote} />

        {/* About Section */}
        <About />

        {/* Services Section */}
        <Services onOpenQuoteWithService={handleOpenQuoteWithService} />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Work Process (Timeline) */}
        <WorkProcess />

        {/* Project Gallery (Masonry + Lightbox) */}
        <Gallery />

        {/* FAQ Accordion */}
        <FAQ />

        {/* Contact Form & Map */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Buttons */}
      <FloatingActions />

      {/* Quote Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        selectedService={selectedService}
      />
    </div>
  );
}

export default App;
