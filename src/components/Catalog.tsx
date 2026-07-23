import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { Search, BookOpen, AlertCircle, MessageSquare, Package, ChevronRight, Sparkles } from 'lucide-react';

export const Catalog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const phone1Clean = "5493413689102";
  const phone2Clean = "5493413731402";

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'todos' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.tag && product.tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const getWhatsAppProductLink = (product: Product, phone: string = phone1Clean) => {
    const text = encodeURIComponent(
      `Hola Golonut Distribuciones! Quisiera consultar precio mayorista y disponibilidad de stock para: "${product.name}" (${product.presentation}). Muchas gracias!`
    );
    return `https://wa.me/${phone}?text=${text}`;
  };

  return (
    <section id="catalogo" className="py-12 bg-[#FDFCF8] text-[#1A1A1A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#0A2647] text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
            <BookOpen className="w-4 h-4 text-[#F46036]" />
            <span>Catálogo Mayorista de Productos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A2647] tracking-tight uppercase">
            Surtido Completo <span className="text-[#F46036]">Golonut Distribuciones</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Consulta directamente con nuestros representantes de venta el stock y precios mayoristas actualizados al día. Venta exclusiva por caja, bulto o pack exhibidor.
          </p>
        </div>

        {/* Search Bar & Categories Horizontal Scroll */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-4 sm:p-6 mb-8 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar por producto, marca o categoría (ej: Rasta, Monster, Milka, Alfajores)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 text-[#1A1A1A] text-sm pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-[#F46036] focus:bg-white transition-all placeholder:text-slate-400 font-medium"
              />
            </div>
          </div>

          {/* Categories Pill Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-[#F46036]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 border-2 ${
                  selectedCategory === cat.id
                    ? 'bg-[#F46036] text-white border-[#F46036] font-black shadow-md scale-105'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                  selectedCategory === cat.id ? 'bg-white text-[#F46036]' : 'bg-slate-100 text-slate-600'
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* RESULTS SUMMARY BAR */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500 mb-6 px-1">
          <span>Mostrando <strong className="text-[#0A2647] font-black">{filteredProducts.length}</strong> productos en lista</span>
          <span className="font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Asesoría comercial directa por WhatsApp
          </span>
        </div>

        {/* PRODUCT LIST (Clean, High-Contrast Cards WITHOUT Product Images) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border-2 border-slate-100 hover:border-[#F46036] p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                {/* Header Badge Row */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#F46036] bg-[#F46036]/10 px-2.5 py-0.5 rounded-md">
                    {product.brand}
                  </span>
                  
                  {product.tag && (
                    <span className="bg-[#0A2647] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wide">
                      {product.tag}
                    </span>
                  )}
                </div>

                {/* Product Title */}
                <h3 className="font-extrabold text-base text-[#0A2647] leading-snug">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Bottom Section: Presentation + Direct Contact Button */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium flex items-center gap-1">
                    <Package className="w-3.5 h-3.5 text-[#F46036]" />
                    Presentación:
                  </span>
                  <span className="font-extrabold text-[#0A2647]">{product.presentation}</span>
                </div>

                {/* WhatsApp Direct Link */}
                <a
                  href={getWhatsAppProductLink(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs py-2.5 px-4 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 uppercase tracking-wider active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Consultar por WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border-2 border-slate-100 max-w-lg mx-auto space-y-3 shadow-sm">
            <AlertCircle className="w-12 h-12 text-[#F46036] mx-auto animate-bounce" />
            <h3 className="text-lg font-black text-[#0A2647]">No se encontraron productos</h3>
            <p className="text-xs text-slate-500">
              Intenta cambiar los términos de búsqueda o selecciona otra categoría.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('todos');
              }}
              className="mt-2 bg-[#0A2647] text-white font-black text-xs px-5 py-2.5 rounded-xl uppercase tracking-wider"
            >
              Restablecer Filtros
            </button>
          </div>
        )}

        {/* BOTTOM WHATSAPP CALLOUT */}
        <div className="mt-12 bg-[#0A2647] rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border-2 border-[#0A2647]">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-black italic tracking-tight">¿No encuentras un producto específico en la lista?</h3>
            <p className="text-xs sm:text-sm text-white/80 max-w-xl">
              Nuestro inventario en depósito se renueva diariamente. Escríbenos directamente para averiguar disponibilidad especial de marcas y cajas cerradas.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/${phone1Clean}?text=Hola%20Golonut,%20quisiera%20consultar%20por%20un%20producto%20que%20no%20veo%20en%20el%20cat%C3%A1logo`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-widest px-6 py-3.5 rounded-full shadow-lg transition-all shrink-0 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Hablar con Nacho</span>
            </a>
            <a
              href={`https://wa.me/${phone2Clean}?text=Hola%20Golonut,%20quisiera%20consultar%20por%20un%20producto%20que%20no%20veo%20en%20el%20cat%C3%A1logo`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white hover:text-[#0A2647] text-white font-black text-xs uppercase tracking-widest px-6 py-3.5 rounded-full border border-white/20 transition-all shrink-0 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Contacto 2</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
