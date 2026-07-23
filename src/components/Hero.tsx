import React from 'react';
import { Phone, MapPin, Sparkles, BookOpen, MessageSquare, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';

interface HeroProps {
  onOpenCatalog: () => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCatalog, onOpenContact }) => {
  const phone1Clean = "5493413689102";
  const phone2Clean = "5493413731402";

  return (
    <section id="inicio" className="relative overflow-hidden bg-[#FDFCF8] text-[#1A1A1A] py-8 sm:py-12 border-b border-slate-200">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Column Text / Main Feature Card */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#F46036] p-6 sm:p-10 rounded-3xl text-white relative overflow-hidden shadow-xl min-h-[440px]">
            {/* Background Decorative Element */}
            <div className="absolute top-4 right-4 opacity-10 pointer-events-none">
              <img src="/logo.jpg" alt="Watermark" className="w-64 h-64 object-cover rounded-full" />
            </div>

            {/* Top Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest text-white self-start border border-white/20">
              <Sparkles className="w-4 h-4 text-white" />
              <span>Distribuidora Mayorista • Rosario Centro</span>
            </div>

            {/* Main Headline & Description */}
            <div className="my-6 space-y-4">
              <div className="flex items-center gap-4 mb-3">
                <img 
                  src="/logo.jpg" 
                  alt="Golonut Logo" 
                  className="w-16 h-16 rounded-2xl border-2 border-white shadow-md bg-black object-cover shrink-0" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <span className="text-xs font-black tracking-widest uppercase text-white/80">Sede Central Rosario</span>
                  <h2 className="text-xl font-extrabold text-white">GOLONUT DISTRIBUCIONES</h2>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black italic tracking-tight leading-tight text-white">
                DISTRIBUCIÓN MAYORISTA <br />
                <span className="text-yellow-200">DE ALFAJORES, FUN Y BEBIDAS</span>
              </h1>

              <p className="text-base sm:text-lg font-medium opacity-95 text-white leading-relaxed max-w-xl">
                Abastecemos a comercios, kioscos y minimarkets de Rosario y región con las marcas líderes de alfajores, gomitas, chocolates importados, yerbas y bebidas exclusivas.
              </p>
            </div>

            {/* Direct Contact Actions */}
            <div className="space-y-4 pt-4 border-t border-white/20">
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium">
                <span className="flex items-center gap-1.5 font-bold text-white">
                  <MapPin className="w-4 h-4 text-white shrink-0" />
                  Presidente Roca 322, Rosario Centro
                </span>
                <span className="opacity-60">•</span>
                <a
                  href={`https://wa.me/${phone1Clean}?text=Hola%20Golonut,%20quisiera%20consultar%20por%20ventas%20mayoristas`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white hover:text-[#F46036] px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 text-white"
                >
                  <Phone className="w-3.5 h-3.5" />
                  +54 9 3413 68-9102
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${phone1Clean}?text=Hola%20Golonut,%20quiero%20hacer%20una%20consulta%20directa%20por%20stock%20y%20precios`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 text-white px-7 py-3.5 rounded-full font-black uppercase text-xs tracking-wider hover:bg-emerald-500 transition-colors shadow-lg active:scale-95 flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Consultar por WhatsApp</span>
                </a>

                <button
                  onClick={onOpenCatalog}
                  className="bg-[#0A2647] text-white px-7 py-3.5 rounded-full font-black uppercase text-xs tracking-wider hover:bg-[#081e38] transition-colors shadow-md flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Ver Oferta de Productos</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Key Commercial Benefits & Categories */}
          <div className="lg:col-span-5 flex flex-col bg-[#0A2647] rounded-3xl p-6 text-white shadow-xl border-2 border-[#0A2647] justify-between space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-xs font-black uppercase tracking-widest text-white">
                Condiciones de Venta Mayorista
              </h3>
              <span className="bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                Atención Inmediata
              </span>
            </div>

            {/* List of key wholesale features WITHOUT product images */}
            <div className="space-y-3.5">
              <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#F46036] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-white">Venta Exclusiva a Comercios y Revendedores</h4>
                  <p className="text-xs text-white/80 mt-0.5">Venta por bulto, caja cerrada o pack exhibidor listo para góndola.</p>
                </div>
              </div>

              <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 flex items-start gap-3">
                <Truck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-white">Envíos Coordinados 48 a 72 hs</h4>
                  <p className="text-xs text-white/80 mt-0.5">Despacho eficiente en Rosario y envíos programados según zona.</p>
                </div>
              </div>

              <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-yellow-300 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-white">Sin Precios Fijos en Web</h4>
                  <p className="text-xs text-white/80 mt-0.5">Te enviamos la cotización actualizada al instante por WhatsApp para garantizar el mejor valor del día.</p>
                </div>
              </div>
            </div>

            {/* Quick Contact Buttons for Nacho & Golonut */}
            <div className="bg-[#071b33] p-4 rounded-2xl border border-white/10 text-center space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-white/90">
                Contactos Directos de Asesoría:
              </p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <a 
                  href={`https://wa.me/${phone1Clean}?text=Hola%20Nacho,%20quisiera%20consultar%20precios%20mayoristas`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-emerald-600 text-white px-3 py-2 rounded-xl text-xs font-bold transition-all border border-white/15 flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Contacto 1: {phone1Clean}</span>
                </a>
                <a 
                  href={`https://wa.me/${phone2Clean}?text=Hola%20Golonut,%20quisiera%20consultar%20precios%20mayoristas`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-emerald-600 text-white px-3 py-2 rounded-xl text-xs font-bold transition-all border border-white/15 flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Contacto 2: {phone2Clean}</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
