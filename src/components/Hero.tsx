import React from 'react';
import { MessageCircle, MapPin, Star } from 'lucide-react';
import { COMPANY_INFO, IMAGES } from '../data/contentData';

export const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá! Quero agendar um banho e tosa para o meu pet no Pet Shop Cani & Gatti.'
  )}`;

  return (
    <section className="relative overflow-hidden bg-[#01BBAD] py-16 lg:py-24 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            
            {/* Pink Detail Tag */}
            <div className="inline-flex items-center gap-2 bg-[#F39AD8] text-[#3F2D6F] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 w-fit mx-auto lg:mx-0 shadow-sm">
              <span>Cuidado Afetuoso em Balneário Camboriú</span>
            </div>

            {/* Main Headline - White & Pink highlights */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.15] mb-6 drop-shadow-xs">
              Amor, respeito e o melhor <span className="text-[#3F2D6F] underline decoration-[#F39AD8] decoration-4">banho & tosa</span> para seu amigo.
            </h1>

            {/* Subtitle - White text for readability on Turquoise background */}
            <p className="text-base sm:text-lg text-white/95 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0 font-normal">
              No <strong className="text-white font-bold">Pet Shop Cani & Gatti</strong>, cada cão e gato é tratado com paciência, carinho e produtos premium selecionados. Um ambiente seguro e acolhedor no Centro de BC.
            </p>

            {/* Direct CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#553E8E] hover:bg-[#3F2D6F] text-white text-xs font-bold uppercase tracking-wider px-8 py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2.5 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5 fill-white text-[#553E8E]" />
                <span>Agendar pelo WhatsApp</span>
              </a>

              <a
                href="#servicos"
                className="w-full sm:w-auto bg-white text-[#553E8E] text-xs font-bold uppercase tracking-wider px-8 py-4 rounded-xl hover:bg-white/90 transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Conhecer Serviços</span>
              </a>
            </div>

            {/* Rating Footer Strip */}
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 pt-6 border-t border-white/20">
              <div className="flex items-center gap-2">
                <span className="text-[#F39AD8] font-bold text-sm">★★★★★</span>
                <span className="text-xs font-bold text-white">4,6 no Google</span>
                <span className="text-xs text-white/80">({COMPANY_INFO.googleReviewCount} avaliações)</span>
              </div>
              <div className="h-4 w-px bg-white/30 hidden sm:block" />
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-white/90">
                <MapPin className="w-3.5 h-3.5 text-[#F39AD8]" />
                <span>{COMPANY_INFO.address}, BC</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Instagram Post Embed */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white/30 bg-white p-2.5 flex flex-col items-center max-w-md mx-auto">
              <div className="w-full flex items-center justify-between px-3 py-1.5 border-b border-purple-50 mb-1">
                <span className="text-xs font-bold text-[#553E8E] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#01BBAD] animate-pulse" />
                  Foto Oficial @caniegattipetshop
                </span>
                <a
                  href="https://www.instagram.com/caniegattipetshop/p/DLIAheFNioD/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-[#553E8E] hover:underline flex items-center gap-1"
                >
                  Ver no Insta ↗
                </a>
              </div>

              <div className="w-full overflow-hidden rounded-2xl flex justify-center bg-slate-50 min-h-[460px]">
                <iframe
                  src="https://www.instagram.com/p/DLIAheFNioD/embed"
                  title="Foto Instagram Pet Shop Cani & Gatti"
                  className="w-full max-w-[380px] h-[480px] sm:h-[510px] border-0 rounded-xl"
                  frameBorder="0"
                  scrolling="no"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                ></iframe>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

