import React from 'react';
import { MapPin, Heart, Truck, Store } from 'lucide-react';
import { IMAGES, COMPANY_INFO } from '../data/contentData';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="py-16 lg:py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Video Reel */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#01BBAD]/30 bg-white p-2.5 flex flex-col items-center">
              <div className="w-full flex items-center justify-between px-3 py-2 border-b border-purple-50">
                <span className="text-xs font-bold text-[#553E8E] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Vídeo Cani & Gatti
                </span>
                <a
                  href="https://www.instagram.com/caniegattipetshop/reel/DM_cuCMuEYM/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-[#01BBAD] hover:underline flex items-center gap-1"
                >
                  Ver no Instagram ↗
                </a>
              </div>

              <div className="w-full overflow-hidden rounded-2xl flex justify-center py-2 bg-slate-50 min-h-[460px]">
                <iframe
                  src="https://www.instagram.com/reel/DM_cuCMuEYM/embed"
                  title="Vídeo Instagram Pet Shop Cani & Gatti"
                  className="w-full max-w-[380px] h-[480px] border-0 rounded-xl"
                  frameBorder="0"
                  scrolling="no"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                ></iframe>
              </div>

              <div className="w-full mt-2 bg-white/95 backdrop-blur-md p-3 rounded-2xl border border-[#01BBAD]/20 shadow-xs">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#01BBAD]" />
                    <span className="font-bold text-[#3F2D6F]">{COMPANY_INFO.address} - BC</span>
                  </div>
                  <span className="bg-[#F39AD8] text-[#3F2D6F] font-bold px-2 py-0.5 rounded-md text-[11px]">
                    Até às 18h30
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Human Story */}
          <div className="lg:col-span-7 space-y-6">
            
            <div>
              <span className="inline-block bg-[#FDF0F9] text-[#553E8E] border border-[#F39AD8]/40 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
                Cuidado com Alma & Carinho
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#553E8E] leading-tight">
                Um espaço feito por quem ama e respeita os animais de verdade
              </h2>
            </div>

            <p className="text-[#3F2D6F]/90 text-base leading-relaxed">
              O <strong className="text-[#553E8E] font-bold">Pet Shop Cani & Gatti</strong> nasceu no coração de Balneário Camboriú do desejo de oferecer um ambiente verdadeiramente acolhedor, limpo e seguro para cães e gatos.
            </p>

            <p className="text-[#3F2D6F]/90 text-base leading-relaxed">
              Aqui, não acreditamos em processos acelerados ou padronizados. Entendemos que cada pet tem seu próprio tempo e temperamento. Por isso, nossa equipe trabalha com muita calma, carinho constante, banhos relaxantes e tosas feitas com máxima precisão.
            </p>

            {/* Human Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-[#E6F8F7] border border-[#01BBAD]/20">
                <div className="w-8 h-8 rounded-xl bg-[#553E8E] text-white flex items-center justify-center mb-2">
                  <Heart className="w-4 h-4 fill-[#F39AD8] text-[#F39AD8]" />
                </div>
                <h4 className="text-xs font-bold text-[#553E8E]">Atendimento Afetuoso</h4>
                <p className="text-[11px] text-[#3F2D6F]/80 mt-1">Ganhamos a confiança do pet com calma.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#E6F8F7] border border-[#01BBAD]/20">
                <div className="w-8 h-8 rounded-xl bg-[#01BBAD] text-white flex items-center justify-center mb-2">
                  <Truck className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-[#553E8E]">Leva e Traz em BC</h4>
                <p className="text-[11px] text-[#3F2D6F]/80 mt-1">Transporte seguro e climatizado.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#E6F8F7] border border-[#01BBAD]/20">
                <div className="w-8 h-8 rounded-xl bg-[#553E8E] text-white flex items-center justify-center mb-2">
                  <Store className="w-4 h-4 text-[#F39AD8]" />
                </div>
                <h4 className="text-xs font-bold text-[#553E8E]">Boutique & Loja</h4>
                <p className="text-[11px] text-[#3F2D6F]/80 mt-1">Rações, roupinhas e mimos.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

