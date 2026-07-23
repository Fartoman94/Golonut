import React from 'react';
import { MapPin, Phone, Clock, ArrowUp, ShieldCheck, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  const phone1 = "+54 9 3413 68-9102";
  const phone2 = "+54 9 3413 73-1402";
  const phone1Clean = "5493413689102";
  const phone2Clean = "5493413731402";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A2647] text-slate-300 border-t border-slate-800 text-xs pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-black border-2 border-[#F46036] shrink-0 shadow-md flex items-center justify-center">
                <img 
                  src="/logo.jpg" 
                  alt="Golonut Logo Footer" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight leading-none text-white">
                  GOLONUT
                </span>
                <span className="text-[9px] font-black tracking-[0.25em] text-[#F46036] uppercase leading-tight mt-0.5">
                  DISTRIBUCIONES
                </span>
              </div>
            </div>

            <p className="text-slate-300 leading-relaxed max-w-sm">
              Distribuidora mayorista líder en Rosario Centro. Proveedores directos de alfajores, golosinas, chocolates, yerbas, bebidas e importados para kioscos y comercios.
            </p>

            <div className="flex items-center gap-2 text-white font-bold">
              <ShieldCheck className="w-4 h-4 text-[#F46036]" />
              <span>Despacho y Envíos Coordinados en 48 a 72 hs</span>
            </div>
          </div>

          {/* Sede & Direct Phones */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-black text-sm text-white uppercase tracking-wider">Contacto & Ubicación</h4>
            
            <div className="space-y-2">
              <div className="flex items-start gap-2 text-slate-200">
                <MapPin className="w-4 h-4 text-[#F46036] shrink-0 mt-0.5" />
                <span>
                  <strong>Sede Central:</strong> Presidente Roca 322, Rosario Centro, Santa Fe.
                </span>
              </div>

              <div className="flex items-center gap-2 text-slate-200">
                <Clock className="w-4 h-4 text-[#F46036] shrink-0" />
                <span>Atención: Lunes a Sábado 8:00 a 19:00 hs</span>
              </div>

              <div className="pt-2 space-y-1.5">
                <span className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider">Líneas Directas de Pedidos:</span>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`https://wa.me/${phone1Clean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-full transition-all font-black flex items-center gap-1.5 border border-white/10"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    {phone1}
                  </a>
                  <a
                    href={`https://wa.me/${phone2Clean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-full transition-all font-black flex items-center gap-1.5 border border-white/10"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    {phone2}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-black text-sm text-white uppercase tracking-wider">Navegación Rápida</h4>
            <ul className="space-y-1.5 font-bold">
              <li>
                <a href="#catalogo" className="hover:text-[#F46036] transition-colors">Catálogo Mayorista</a>
              </li>
              <li>
                <a href="#testimonios" className="hover:text-[#F46036] transition-colors">Comercios Adheridos</a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-[#F46036] transition-colors">Contacto Directo</a>
              </li>
              <li>
                <a href="#ubicacion" className="hover:text-[#F46036] transition-colors">Sede Rosario Centro</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-slate-300 text-[11px] font-medium">
              © {new Date().getFullYear()} Golonut Distribuciones. Todos los derechos reservados. Rosario, Santa Fe.
            </p>
            <p className="text-slate-400 text-[10px] mt-0.5">
              Ubicación: Presidente Roca 322, Rosario Centro • Teléfonos: +54 9 3413 68-9102 / +54 9 3413 73-1402
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="bg-white/10 hover:bg-[#F46036] text-white p-2.5 px-4 rounded-full border border-white/20 transition-all shadow-sm flex items-center gap-1 font-black text-xs uppercase tracking-wider"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Volver Arriba</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
