import React from 'react';
import { MapPin, Phone, Clock, ShieldCheck, Truck, CreditCard, Building2, ExternalLink } from 'lucide-react';

export const InfoSection: React.FC = () => {
  const phone1 = "+54 9 3413 68-9102";
  const phone2 = "+54 9 3413 73-1402";
  const phone1Clean = "5493413689102";
  const phone2Clean = "5493413731402";

  return (
    <section id="ubicacion" className="py-16 bg-[#FDFCF8] text-[#1A1A1A] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#0A2647] text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
            <Building2 className="w-4 h-4 text-[#F46036]" />
            <span>Sede Comercial Rosario</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A2647] tracking-tight uppercase">
            Visítanos o Coordina tu <span className="text-[#F46036]">Retiro en Local</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Ubicados estratégicamente en el corazón de Rosario Centro para brindarte la mejor logística y atención personalizada.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            
            {/* Address Card */}
            <div className="bg-white border-2 border-slate-100 rounded-3xl p-5 space-y-2 shadow-sm hover:border-[#F46036] transition-all">
              <div className="flex items-center gap-3">
                <div className="bg-[#0A2647] text-white p-3 rounded-2xl">
                  <MapPin className="w-6 h-6 text-[#F46036]" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Dirección Física</span>
                  <h3 className="text-lg font-black text-[#0A2647]">Presidente Roca 322</h3>
                  <p className="text-xs text-[#F46036] font-extrabold uppercase">Rosario Centro, Santa Fe, Argentina</p>
                </div>
              </div>
            </div>

            {/* Phones Card */}
            <div className="bg-white border-2 border-slate-100 rounded-3xl p-5 space-y-3 shadow-sm hover:border-[#F46036] transition-all">
              <div className="flex items-center gap-3">
                <div className="bg-[#0A2647] text-white p-3 rounded-2xl">
                  <Phone className="w-6 h-6 text-[#F46036]" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Teléfonos de Contacto Directo</span>
                  <h3 className="text-sm font-black text-[#0A2647]">Comunicación Inmediata WhatsApp</h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                <a
                  href={`https://wa.me/${phone1Clean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-50 hover:bg-[#0A2647] text-[#0A2647] hover:text-white p-3 rounded-xl border border-slate-200 transition-all text-xs font-black flex items-center justify-center gap-2 shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F46036]" />
                  {phone1}
                </a>
                <a
                  href={`https://wa.me/${phone2Clean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-50 hover:bg-[#0A2647] text-[#0A2647] hover:text-white p-3 rounded-xl border border-slate-200 transition-all text-xs font-black flex items-center justify-center gap-2 shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F46036]" />
                  {phone2}
                </a>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="bg-white border-2 border-slate-100 rounded-3xl p-5 space-y-2 shadow-sm hover:border-[#F46036] transition-all">
              <div className="flex items-center gap-3">
                <div className="bg-[#0A2647] text-white p-3 rounded-2xl">
                  <Clock className="w-6 h-6 text-[#F46036]" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Horarios de Atención y Pedidos</span>
                  <h3 className="text-sm font-black text-[#0A2647]">Lunes a Sábado: 08:00 a 19:00 hs</h3>
                  <p className="text-xs text-slate-500 font-medium">Domingos y feriados guardia WhatsApp</p>
                </div>
              </div>
            </div>

            {/* Wholesale Conditions */}
            <div className="bg-slate-50 p-4 rounded-3xl border-2 border-slate-200 text-xs space-y-2">
              <div className="font-black text-[#0A2647] uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#F46036]" />
                <span>Condiciones Especiales para Comercios:</span>
              </div>
              <ul className="text-slate-600 space-y-1 list-disc list-inside font-medium">
                <li>Venta exclusiva por bulto, caja cerrada o pack exhibidor.</li>
                <li>Descuentos escalonados por volumen de compra.</li>
                <li>Atención personalizada para aperturas de kioscos y minimarkets.</li>
              </ul>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive Embed */}
          <div className="lg:col-span-7 bg-white border-2 border-slate-100 rounded-3xl p-3 shadow-sm flex flex-col justify-between overflow-hidden min-h-[350px]">
            <div className="relative w-full h-full min-h-[320px] rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 flex items-center justify-center group">
              <iframe
                title="Mapa Golonut Distribuciones"
                src="https://maps.google.com/maps?q=Presidente%20Roca%20322,%20Rosario,%20Santa%20Fe,%20Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[340px] border-0 rounded-xl transition-all duration-500"
                allowFullScreen
                loading="lazy"
              />

              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border-2 border-slate-200 shadow-lg flex items-center justify-between text-xs">
                <div>
                  <span className="font-black text-[#0A2647] block uppercase tracking-wider">Golonut Distribuciones</span>
                  <span className="text-slate-500 font-bold text-[11px]">Presidente Roca 322 • Rosario Centro</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Presidente+Roca+322,+Rosario,+Santa+Fe,+Argentina"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0A2647] hover:bg-[#081e38] text-white font-black px-4 py-2 rounded-full transition-all flex items-center gap-1 shrink-0 uppercase tracking-wider text-[11px] shadow-sm"
                >
                  <span>Cómo Llegar</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#F46036]" />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
