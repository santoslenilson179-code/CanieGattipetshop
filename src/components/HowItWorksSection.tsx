import React from 'react';
import { MessageCircle, Calendar, Sparkles, HeartHandshake, ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS, COMPANY_INFO } from '../data/contentData';

const iconMap: Record<string, React.ReactNode> = {
  MessageCircle: <MessageCircle className="w-6 h-6 text-emerald-500" />,
  Calendar: <Calendar className="w-6 h-6 text-sky-500" />,
  Sparkles: <Sparkles className="w-6 h-6 text-amber-500" />,
  HeartHandshake: <HeartHandshake className="w-6 h-6 text-rose-500" />
};

export const HowItWorksSection: React.FC = () => {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá! Quero agendar um atendimento para meu pet pelo passo a passo do site.'
  )}`;

  return (
    <section className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-3.5 py-1 rounded-full">
            Simples, Rápido e Sem Fila
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
            Como funciona o agendamento no Pet Shop Cani & Gatti
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Apenas 4 passos simples para dar ao seu pet a melhor experiência de banho e tosa de Balneário Camboriú.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {HOW_IT_WORKS.map((item, index) => (
            <div
              key={item.step}
              className="bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:border-sky-200 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Step Number Badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-3xl font-extrabold font-heading text-sky-600/30 group-hover:text-sky-600 transition-colors">
                  {item.step}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-white shadow-xs flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform">
                  {iconMap[item.icon]}
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold font-heading text-slate-900 group-hover:text-sky-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Arrow Indicator for desktop */}
              {index < HOW_IT_WORKS.length - 1 && (
                <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-sky-300">
                  <ArrowRight className="w-6 h-6" />
                </div>
              )}
            </div>
          ))}

        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-12 text-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm px-8 py-3.5 rounded-2xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all"
          >
            <MessageCircle className="w-5 h-5 fill-white text-emerald-500" />
            <span>Agendar meu pet em 1 minuto</span>
          </a>
        </div>

      </div>
    </section>
  );
};
