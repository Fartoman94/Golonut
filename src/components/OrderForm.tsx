import React, { useState } from 'react';
import { InquiryFormData } from '../types';
import { Send, Phone, MapPin, CheckCircle2, MessageSquare, Building, Clock, FileText } from 'lucide-react';

export const OrderForm: React.FC = () => {
  const [formData, setFormData] = useState<InquiryFormData>({
    businessName: '',
    contactName: '',
    address: '',
    zone: 'Rosario Centro',
    phone: '',
    inquiryDetails: '',
    preferredPhone: '+54 9 3413 68-9102'
  });

  const [inquirySent, setInquirySent] = useState(false);

  const phoneMap = {
    '+54 9 3413 68-9102': '5493413689102',
    '+54 9 3413 73-1402': '5493413731402'
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateWhatsAppMessage = () => {
    let msg = `*CONSULTA MAYORISTA - GOLONUT DISTRIBUCIONES*\n`;
    msg += `-------------------------------------------\n`;
    msg += `🏢 *Comercio / Negocio:* ${formData.businessName || 'Consulta Comercial'}\n`;
    msg += `👤 *Contacto:* ${formData.contactName || 'No especificado'}\n`;
    msg += `📍 *Ubicación / Zona:* ${formData.address ? `${formData.address} (${formData.zone})` : formData.zone}\n`;
    msg += `📞 *Teléfono:* ${formData.phone || 'No especificado'}\n`;
    msg += `-------------------------------------------\n`;
    msg += `💬 *DETALLE DE LA CONSULTA / PRODUCTOS DE INTERÉS:*\n`;
    msg += `${formData.inquiryDetails || 'Hola! Quisiera recibir información general de venta mayorista y lista de productos actualizada.'}\n`;
    msg += `-------------------------------------------\n`;
    msg += `_Mensaje enviado desde la web oficial de Golonut Distribuciones (Rosario Centro)_`;
    return encodeURIComponent(msg);
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phoneMap[formData.preferredPhone];
    const message = generateWhatsAppMessage();
    const waUrl = `https://wa.me/${cleanPhone}?text=${message}`;

    setInquirySent(true);
    window.open(waUrl, '_blank');
  };

  return (
    <section id="contacto" className="py-16 bg-[#FDFCF8] text-[#1A1A1A] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#0A2647] text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
            <Send className="w-4 h-4 text-[#F46036]" />
            <span>Contacto Directo Distribuidora</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A2647] tracking-tight uppercase">
            Hablá con los <span className="text-[#F46036]">Contactos de Golonut</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Sin intermediarios. Envía tu consulta de precios, disponibilidad de marcas o pedidos directos por WhatsApp. Te respondemos de manera inmediata.
          </p>
        </div>

        {inquirySent ? (
          <div className="bg-white border-2 border-emerald-500 rounded-3xl p-8 max-w-2xl mx-auto text-center space-y-6 shadow-xl animate-fadeIn">
            <div className="w-20 h-20 bg-emerald-50 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-black text-emerald-600 uppercase tracking-widest">
                ¡Consulta Enviada por WhatsApp!
              </span>
              <h3 className="text-2xl font-black text-[#0A2647]">Te responderemos al instante</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Tu solicitud fue dirigida a la línea comercial ({formData.preferredPhone}).
              </p>
            </div>

            <button
              onClick={() => setInquirySent(false)}
              className="bg-[#0A2647] hover:bg-[#081e38] text-white font-black text-xs uppercase tracking-widest px-8 py-3.5 rounded-full shadow-md transition-all"
            >
              Enviar Otra Consulta
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Direct Phone Cards */}
            <div className="lg:col-span-5 bg-[#0A2647] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 border-2 border-[#0A2647]">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] font-black uppercase text-[#F46036] tracking-widest block mb-1">Atención Inmediata</span>
                <h3 className="font-black text-xl uppercase tracking-tight text-white">Líneas Directas de Ventas</h3>
                <p className="text-xs text-white/80 mt-1">
                  Ponte en contacto con nuestro equipo comercial para cotizaciones y pedidos en Rosario.
                </p>
              </div>

              {/* Phone 1 Card */}
              <a
                href={`https://wa.me/5493413689102?text=Hola%20Nacho,%20quisiera%20consultar%20por%20ventas%20mayoristas`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-emerald-600 p-4 rounded-2xl border border-white/15 transition-all flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-500 text-white p-3 rounded-xl">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-white/80 uppercase block">Contacto 1 (Nacho / Golonut)</span>
                    <span className="text-sm font-black text-white">+54 9 3413 68-9102</span>
                  </div>
                </div>
                <span className="bg-white text-[#0A2647] font-black text-[10px] uppercase px-3 py-1 rounded-full group-hover:scale-105 transition-transform">
                  WhatsApp
                </span>
              </a>

              {/* Phone 2 Card */}
              <a
                href={`https://wa.me/5493413731402?text=Hola%20Golonut,%20quisiera%20consultar%20por%20ventas%20mayoristas`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-emerald-600 p-4 rounded-2xl border border-white/15 transition-all flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-500 text-white p-3 rounded-xl">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-white/80 uppercase block">Contacto 2 (Atención Comercial)</span>
                    <span className="text-sm font-black text-white">+54 9 3413 73-1402</span>
                  </div>
                </div>
                <span className="bg-white text-[#0A2647] font-black text-[10px] uppercase px-3 py-1 rounded-full group-hover:scale-105 transition-transform">
                  WhatsApp
                </span>
              </a>

              <div className="bg-[#05162a] p-4 rounded-2xl border border-white/10 text-xs text-white/80 space-y-1.5 font-medium">
                <div className="font-extrabold text-white flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#F46036]" />
                  <span>Horarios de Atención:</span>
                </div>
                <p>Lunes a Sábado de 08:00 a 19:00 hs en Rosario Centro.</p>
                <p className="text-[11px] text-emerald-400">Despachos y entregas programadas entre 48 y 72 hs.</p>
              </div>
            </div>

            {/* Right Column: Inquiry Form */}
            <div className="lg:col-span-7 bg-white border-2 border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-black text-xl text-[#0A2647] uppercase tracking-tight flex items-center gap-2">
                  <Building className="w-5 h-5 text-[#F46036]" />
                  Formulario de Mensaje Directo
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Escribe tu consulta y se abrirá directamente en WhatsApp con todos tus datos pre-cargados.
                </p>
              </div>

              <form onSubmit={handleSendWhatsApp} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                      Nombre de tu Comercio / Kiosco *
                    </label>
                    <input
                      type="text"
                      name="businessName"
                      required
                      placeholder="Ej: Kiosco La Peatonal"
                      value={formData.businessName}
                      onChange={handleChange}
                      className="w-full bg-slate-50 text-[#1A1A1A] text-xs p-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F46036] focus:bg-white font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                      Tu Nombre de Contacto *
                    </label>
                    <input
                      type="text"
                      name="contactName"
                      required
                      placeholder="Ej: Juan Pérez"
                      value={formData.contactName}
                      onChange={handleChange}
                      className="w-full bg-slate-50 text-[#1A1A1A] text-xs p-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F46036] focus:bg-white font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                      Dirección en Rosario / Localidad
                    </label>
                    <input
                      type="text"
                      name="address"
                      placeholder="Ej: Pte. Roca 450"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full bg-slate-50 text-[#1A1A1A] text-xs p-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F46036] focus:bg-white font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                      Zona de Rosario *
                    </label>
                    <select
                      name="zone"
                      value={formData.zone}
                      onChange={handleChange}
                      className="w-full bg-slate-50 text-[#1A1A1A] text-xs p-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F46036] focus:bg-white font-medium"
                    >
                      <option value="Rosario Centro">Rosario Centro (Pte. Roca y alrededores)</option>
                      <option value="Macrocentro">Macrocentro Rosario</option>
                      <option value="Pichincha">Pichincha / Martin</option>
                      <option value="Echesortu">Echesortu / Belgrano</option>
                      <option value="Zona Norte">Zona Norte Rosario</option>
                      <option value="Zona Sur">Zona Sur Rosario</option>
                      <option value="Gran Rosario">Gran Rosario (Funes / Roldán / VGG)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                      Teléfono de Contacto
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Ej: +54 9 341 555-1234"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-slate-50 text-[#1A1A1A] text-xs p-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F46036] focus:bg-white font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                      Contactar a través de
                    </label>
                    <select
                      name="preferredPhone"
                      value={formData.preferredPhone}
                      onChange={handleChange}
                      className="w-full bg-slate-50 text-[#0A2647] text-xs p-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F46036] focus:bg-white font-extrabold"
                    >
                      <option value="+54 9 3413 68-9102">📱 +54 9 3413 68-9102 (Contacto 1)</option>
                      <option value="+54 9 3413 73-1402">📱 +54 9 3413 73-1402 (Contacto 2)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                    ¿Qué productos te interesan consultar? *
                  </label>
                  <textarea
                    name="inquiryDetails"
                    rows={3}
                    required
                    placeholder="Ej: Hola! Quisiera saber precio y bultos de Monster Rio Punch, Alfajores Rasta y Vauquita..."
                    value={formData.inquiryDetails}
                    onChange={handleChange}
                    className="w-full bg-slate-50 text-[#1A1A1A] text-xs p-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F46036] focus:bg-white font-medium"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm py-4 px-6 rounded-full shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-wider active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Enviar Consulta Directa a WhatsApp</span>
                </button>

              </form>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
