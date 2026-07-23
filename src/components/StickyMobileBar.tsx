import React from 'react';
import { MessageSquare, BookOpen, Send } from 'lucide-react';

interface StickyMobileBarProps {
  onOpenCatalog: () => void;
  onOpenContact: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({
  onOpenCatalog,
  onOpenContact
}) => {
  const phone1Clean = "5493413689102";
  const phone2Clean = "5493413731402";

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t-2 border-slate-100 p-2.5 px-3 shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        
        {/* WhatsApp Contact 1 */}
        <a
          href={`https://wa.me/${phone1Clean}?text=${encodeURIComponent('Hola Golonut, quiero consultar catálogo y lista de precios mayorista.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-[11px] uppercase tracking-wider py-2.5 px-2 rounded-full flex items-center justify-center gap-1 shadow-sm transition-all active:scale-95 text-center leading-tight"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>Contacto 1</span>
        </a>

        {/* WhatsApp Contact 2 */}
        <a
          href={`https://wa.me/${phone2Clean}?text=${encodeURIComponent('Hola Golonut, quiero consultar precios y disponibilidad de productos.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-[11px] uppercase tracking-wider py-2.5 px-2 rounded-full flex items-center justify-center gap-1 shadow-sm transition-all active:scale-95 text-center leading-tight"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>Contacto 2</span>
        </a>

        {/* Catalog Button */}
        <button
          onClick={onOpenCatalog}
          className="bg-[#0A2647] text-white font-black text-[11px] uppercase tracking-wider py-2.5 px-3 rounded-full flex items-center gap-1 shrink-0"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#F46036]" />
          <span>Productos</span>
        </button>

      </div>
    </div>
  );
};
