import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/contentData';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show quick notification prompt after 3 seconds
    const timer = setTimeout(() => setShowTooltip(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá! Vim pelo site do Pet Shop Cani & Gatti e gostaria de agendar um horário para o meu pet.'
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Tooltip Card */}
      {showTooltip && (
        <div className="pointer-events-auto bg-white/95 backdrop-blur-md text-[#3F2D6F] p-4 rounded-2xl shadow-xl border border-[#01BBAD]/20 max-w-xs transition-all duration-300 relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-[#3F2D6F]/50 hover:text-[#553E8E] p-1"
            aria-label="Fechar notificação"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#01BBAD] animate-pulse" />
            <span className="text-xs font-bold text-[#01BBAD] uppercase tracking-wider">
              Atendimento Aberto
            </span>
          </div>

          <p className="text-xs font-bold text-[#553E8E] leading-snug">
            Precisa de banho ou tosa para esta semana?
          </p>
          <p className="text-[11px] text-[#3F2D6F]/80 mt-1">
            Agende pelo WhatsApp! Seg a sex: 8h30-18h30 | Sáb: 8h30-14h30.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 bg-[#553E8E] hover:bg-[#3F2D6F] text-white font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl transition-all shadow-xs"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white text-[#553E8E]" />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>
      )}

      {/* Floating Circle Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto w-14 h-14 rounded-full bg-[#553E8E] hover:bg-[#3F2D6F] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 relative group"
        aria-label="Agendar atendimento no WhatsApp"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#F39AD8] border-2 border-white text-[9px] font-bold flex items-center justify-center text-[#3F2D6F]">
          1
        </span>
        <MessageCircle className="w-7 h-7 fill-white text-[#553E8E]" />
      </a>

    </div>
  );
};

