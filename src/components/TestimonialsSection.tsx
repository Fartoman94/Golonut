import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/testimonials';
import { Testimonial } from '../types';
import { Star, MessageSquare, CheckCircle, PlusCircle, Sparkles, X, MapPin } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<Testimonial[]>(TESTIMONIALS);
  const [modalOpen, setMobileModalOpen] = useState<boolean>(false);
  const [newName, setNewName] = useState('');
  const [newBusiness, setNewBusiness] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [successSubmitted, setSuccessSubmitted] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) return;

    const created: Testimonial = {
      id: `test-custom-${Date.now()}`,
      name: newName,
      businessName: newBusiness || 'Comercio en Rosario',
      location: 'Rosario, Santa Fe',
      comment: newComment,
      rating: newRating,
      date: 'Reciente',
      verifiedMerchant: true
    };

    setReviewsList([created, ...reviewsList]);
    setSuccessSubmitted(true);
    setTimeout(() => {
      setSuccessSubmitted(false);
      setMobileModalOpen(false);
      setNewName('');
      setNewBusiness('');
      setNewComment('');
    }, 2000);
  };

  return (
    <section id="testimonios" className="py-16 bg-[#FDFCF8] text-[#1A1A1A] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#0A2647] text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
              <Star className="w-4 h-4 text-[#F46036] fill-[#F46036]" />
              <span>Reseñas de Comercios en Rosario</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0A2647] tracking-tight uppercase">
              Lo que Dicen Nuestros <span className="text-[#F46036]">Clientes Recientes</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Kiosqueros, minimarkets y estaciones de servicio de Rosario confían a diario en la rapidez y stock garantizado de Golonut Distribuciones.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <div className="bg-white p-3 px-5 rounded-2xl border-2 border-slate-200 flex items-center gap-3 shadow-sm">
              <div className="text-3xl font-black text-[#0A2647]">5.0</div>
              <div>
                <div className="flex text-[#F46036] gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F46036] text-[#F46036]" />
                  ))}
                </div>
                <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">100% Satisfacción</span>
              </div>
            </div>

            <button
              onClick={() => setMobileModalOpen(true)}
              className="bg-[#0A2647] hover:bg-[#081e38] text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-full shadow-md transition-all flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4 text-[#F46036]" />
              <span>Dejar mi Opinión</span>
            </button>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewsList.map((item) => (
            <div
              key={item.id}
              className="bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm relative flex flex-col justify-between space-y-4 hover:border-[#F46036] transition-all"
            >
              <div className="space-y-3">
                {/* Stars + Date */}
                <div className="flex items-center justify-between">
                  <div className="flex text-[#F46036] gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F46036] text-[#F46036]" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">{item.date}</span>
                </div>

                {/* Comment with Editorial Accent Border */}
                <div className="border-l-4 border-[#F46036] pl-4 py-0.5">
                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed font-sans">
                    "{item.comment}"
                  </p>
                </div>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-black text-xs uppercase text-[#0A2647] tracking-wider flex items-center gap-1.5">
                    {item.name}
                    {item.verifiedMerchant && (
                      <CheckCircle className="w-3.5 h-3.5 text-[#F46036]" title="Comercio Verificado" />
                    )}
                  </h4>
                  <p className="text-xs text-[#F46036] font-extrabold">{item.businessName}</p>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 font-bold bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                  <MapPin className="w-3 h-3 text-[#F46036]" />
                  <span>{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* NEW REVIEW MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0A2647]/70 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white border-2 border-slate-100 rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-4 text-[#1A1A1A]">
            <button
              onClick={() => setMobileModalOpen(false)}
              className="absolute top-4 right-4 bg-slate-100 text-slate-500 hover:text-[#F46036] p-2 rounded-full font-bold text-xs"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1 text-center">
              <h3 className="text-xl font-black text-[#0A2647] uppercase tracking-tight">Dejar una Reseña</h3>
              <p className="text-xs text-slate-500">
                Comparte tu experiencia de compra mayorista para los comercios de Rosario.
              </p>
            </div>

            {successSubmitted ? (
              <div className="bg-emerald-50 border-2 border-emerald-200 p-6 rounded-2xl text-center space-y-2">
                <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="font-black text-emerald-800">¡Muchas gracias por tu reseña!</p>
                <p className="text-xs text-slate-600">Ya ha sido publicada con éxito en el sitio.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1">Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Roberto Gómez"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full bg-slate-50 text-[#1A1A1A] text-xs p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-[#0A2647] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1">Nombre de tu Kiosco / Comercio</label>
                  <input
                    type="text"
                    placeholder="Ej: Kiosco Centro - San Martín"
                    value={newBusiness}
                    onChange={(e) => setNewBusiness(e.target.value)}
                    className="w-full bg-slate-50 text-[#1A1A1A] text-xs p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-[#0A2647] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1">Puntuación</label>
                  <div className="flex gap-2 text-[#F46036] cursor-pointer">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className="p-1 focus:outline-none"
                      >
                        <Star className={`w-6 h-6 ${star <= newRating ? 'fill-[#F46036] text-[#F46036]' : 'text-slate-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1">Tu Opinión *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Escribe tu comentario sobre los productos, precios o rapidez de entrega..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full bg-slate-50 text-[#1A1A1A] text-xs p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-[#0A2647] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0A2647] hover:bg-[#081e38] text-white font-black text-xs uppercase tracking-widest py-3.5 rounded-lg shadow-md transition-all"
                >
                  Publicar Reseña
                </button>
              </form>
            )}

          </div>
        </div>
      )}
    </section>
  );
};
