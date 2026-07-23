import React, { useState } from 'react';
import { Phone, MapPin, Menu, X, Clock, MessageSquare, Sparkles } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const phone1 = "+54 9 3413 68-9102";
  const phone2 = "+54 9 3413 73-1402";
  const phone1Clean = "5493413689102";
  const phone2Clean = "5493413731402";

  const navItems = [
    { id: 'catalogo', label: 'Catálogo Mayorista' },
    { id: 'informacion', label: 'Sobre Golonut' },
    { id: 'testimonios', label: 'Comercios Adheridos' },
    { id: 'contacto', label: 'Contacto Directo' },
    { id: 'ubicacion', label: 'Sede Rosario' }
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0A2647] text-white border-b border-white/10 shadow-lg">
      {/* Top Banner with Direct Phone & Address */}
      <div className="bg-[#05162a] text-white text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-center md:text-left">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="flex items-center gap-1.5 font-medium tracking-wide text-white/90">
              <MapPin className="w-3.5 h-3.5 text-[#F46036]" />
              Sede Central: <span className="underline font-bold text-white">Presidente Roca 322, Rosario Centro</span>
            </span>
            <span className="hidden lg:inline text-white/40">•</span>
            <span className="hidden lg:flex items-center gap-1.5 text-white/80">
              <Clock className="w-3.5 h-3.5 text-[#F46036]" />
              Atención Comercial: Lunes a Sábado 8:00 a 19:00 hs
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold">
            <a 
              href={`https://wa.me/${phone1Clean}?text=Hola%20Golonut,%20quisiera%20consultar%20lista%20de%20precios%20y%20stock%20mayorista`}
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors bg-white/5 px-2.5 py-1 rounded-full border border-white/10"
            >
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span>{phone1}</span>
            </a>
            <a 
              href={`https://wa.me/${phone2Clean}?text=Hola%20Golonut,%20quisiera%20consultar%20lista%20de%20precios%20y%20stock%20mayorista`}
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors bg-white/5 px-2.5 py-1 rounded-full border border-white/10"
            >
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span>{phone2}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Logo Section using Official Logo Image */}
        <div 
          onClick={() => handleNavClick('inicio')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="h-12 w-12 rounded-xl overflow-hidden bg-black border-2 border-[#F46036] shrink-0 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center">
            <img 
              src="/logo.jpg" 
              alt="Golonut Distribuciones Logo" 
              className="h-full w-full object-cover" 
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex flex-col">
            <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-none uppercase text-white flex items-center gap-1">
              GOLONUT <span className="text-[#F46036]">DISTRIBUCIONES</span>
            </h1>
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/70 mt-1">
              Rosario • Santa Fe
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-white/10 p-1 rounded-full border border-white/15">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all duration-200 ${
                activeSection === item.id
                  ? 'bg-white text-[#0A2647] shadow-md'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Direct Contact Button */}
        <div className="flex items-center gap-2.5">
          <a
            href={`https://wa.me/${phone1Clean}?text=Hola%20Golonut,%20quisiera%20contactar%20con%20un%20asesor%20comercial`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-full transition-all shadow-lg flex items-center gap-2 active:scale-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden xs:inline">WhatsApp Directo</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 focus:outline-none"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#071b33] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-4 py-2.5 rounded-lg text-sm font-bold transition-all ${
                  activeSection === item.id
                    ? 'bg-[#F46036] text-white font-black'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
