import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { TestimonialsSection } from './components/TestimonialsSection';
import { OrderForm } from './components/OrderForm';
import { InfoSection } from './components/InfoSection';
import { StickyMobileBar } from './components/StickyMobileBar';
import { Footer } from './components/Footer';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('catalogo');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1A1A1A] font-sans selection:bg-[#F46036] selection:text-white">
      
      {/* Header */}
      <Header
        onOpenContact={() => scrollToSection('contacto')}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenCatalog={() => scrollToSection('catalogo')}
          onOpenOrderForm={() => scrollToSection('contacto')}
        />

        {/* Informative Catalog with PDF Product Lists */}
        <Catalog />

        {/* Customer Reviews & Testimonials Section */}
        <TestimonialsSection />

        {/* Direct WhatsApp Contact & Inquiry Form */}
        <OrderForm />

        {/* Location & Contact Details in Rosario */}
        <InfoSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Bottom Bar for Mobile Devices */}
      <StickyMobileBar
        onOpenCatalog={() => scrollToSection('catalogo')}
        onOpenContact={() => scrollToSection('contacto')}
      />

    </div>
  );
}

export default App;
