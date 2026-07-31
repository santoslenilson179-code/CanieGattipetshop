import React from 'react';
import { MessageCircle, Heart, CheckCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/contentData';

export const FinalCTA: React.FC = () => {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá! Quero agendar o banho/tosa do meu pet agora pelo Pet Shop Cani & Gatti.'
  )}`;

  return (
    <section className="py-16 lg:py-24 bg-[#01BBAD] text-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Floating Heart Icon */}
        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center mx-auto mb-6 shadow-sm">
          <Heart className="w-8 h-8 fill-[#F39AD8] text-[#F39AD8]" />
        </div>

        {/* Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl mx-auto leading-tight drop-shadow-xs">
          Agende agora mesmo o banho ou a tosa do seu pet
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-white/95 max-w-2xl mx-auto mt-4 leading-relaxed font-medium">
          Clique no botão abaixo e fale conosco pelo WhatsApp. Cuidado profissional, carinho de sobra e seu melhor amigo extremamente feliz!
        </p>

        {/* Value Bullets */}
        <div className="flex flex-wrap items-center justify-center gap-3 my-8 text-xs sm:text-sm font-bold text-white">
          <span className="flex items-center gap-1.5 bg-white/15 px-4 py-2 rounded-full border border-white/20 backdrop-blur-xs">
            <CheckCircle className="w-4 h-4 text-[#F39AD8]" />
            <span>Resposta em poucos minutos</span>
          </span>
          <span className="flex items-center gap-1.5 bg-white/15 px-4 py-2 rounded-full border border-white/20 backdrop-blur-xs">
            <CheckCircle className="w-4 h-4 text-[#F39AD8]" />
            <span>Sem filas de espera</span>
          </span>
          <span className="flex items-center gap-1.5 bg-white/15 px-4 py-2 rounded-full border border-white/20 backdrop-blur-xs">
            <CheckCircle className="w-4 h-4 text-[#F39AD8]" />
            <span>Horários flexíveis</span>
          </span>
        </div>

        {/* Big Purple WhatsApp Button */}
        <div className="pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#553E8E] hover:bg-[#3F2D6F] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg transition-all group"
          >
            <MessageCircle className="w-6 h-6 fill-white text-[#553E8E]" />
            <span>Agendar pelo WhatsApp Agora</span>
          </a>
        </div>

        {/* Live Status Note */}
        <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-white/90 bg-white/15 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F39AD8] animate-pulse" />
          <span>Equipe online no WhatsApp • Atendimento no Centro de Balneário Camboriú</span>
        </div>

      </div>
    </section>
  );
};

