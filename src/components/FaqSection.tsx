import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { FAQS, COMPANY_INFO } from '../data/contentData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá! Tenho uma dúvida sobre o Pet Shop Cani & Gatti.'
  )}`;

  return (
    <section className="py-16 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block bg-[#FDF0F9] text-[#553E8E] border border-[#F39AD8]/40 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
            Dúvidas Frequentes
          </span>
          <h2 className="text-3xl font-bold text-[#553E8E]">
            Perguntas mais comuns
          </h2>
          <p className="text-[#3F2D6F]/80 text-base mt-3">
            Tire suas dúvidas sobre nosso atendimento, horários e serviços de banho e tosa.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#E6F8F7]/60 rounded-2xl border border-[#01BBAD]/20 overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => toggleIndex(idx)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-[#553E8E] hover:text-[#3F2D6F] transition-colors"
              >
                <span className="flex items-center gap-3 text-base">
                  <HelpCircle className="w-5 h-5 text-[#01BBAD] shrink-0" />
                  <span>{faq.question}</span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#553E8E] shrink-0 transition-transform duration-300 ${
                    openIndex === idx ? 'rotate-180 text-[#01BBAD]' : ''
                  }`}
                />
              </button>

              {openIndex === idx && (
                <div className="px-5 pb-5 pt-0 text-sm text-[#3F2D6F] leading-relaxed border-t border-[#01BBAD]/20 mt-1">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Support Note */}
        <div className="mt-8 text-center p-4 bg-[#FDF0F9] rounded-2xl border border-[#F39AD8]/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs sm:text-sm font-bold text-[#553E8E]">
            Ficou com mais alguma dúvida específica sobre a raça do seu pet?
          </span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#553E8E] hover:bg-[#3F2D6F] text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-xs shrink-0 transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-white text-[#553E8E]" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};

