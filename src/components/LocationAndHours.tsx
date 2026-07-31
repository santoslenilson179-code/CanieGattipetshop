import React from 'react';
import { MapPin, Phone, Clock, MessageCircle, Navigation, Store, Truck, ShoppingBag } from 'lucide-react';
import { COMPANY_INFO } from '../data/contentData';

export const LocationAndHours: React.FC = () => {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá! Quero saber sobre como chegar ao Pet Shop Cani & Gatti no Centro de Balneário Camboriú.'
  )}`;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    COMPANY_INFO.fullAddress
  )}`;

  return (
    <section id="localizacao" className="py-16 lg:py-24 bg-[#01BBAD] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-[#F39AD8] text-[#3F2D6F] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3 shadow-xs">
            Fácil Acesso no Centro de BC
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white drop-shadow-xs">
            Venha nos visitar ou solicite nosso Leva e Traz
          </h2>
          <p className="text-white/95 text-base mt-3">
            Estamos no coração de Balneário Camboriú, prontos para receber você e seu amigo de quatro patas.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-white/20 shadow-xl space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-purple-50 pb-8">
            
            {/* Address */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E6F8F7] text-[#01BBAD] flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#553E8E]">Endereço</h4>
                <p className="text-xs sm:text-sm text-[#3F2D6F]/80 mt-0.5 leading-relaxed">
                  {COMPANY_INFO.address}<br />
                  {COMPANY_INFO.city}
                </p>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#553E8E] hover:underline mt-2"
                >
                  <span>Abrir no Google Maps</span>
                  <Navigation className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Phone / WhatsApp */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#FDF0F9] text-[#553E8E] flex items-center justify-center shrink-0 mt-0.5">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#553E8E]">Telefone & WhatsApp</h4>
                <p className="text-xs sm:text-sm text-[#3F2D6F]/80 mt-0.5">
                  {COMPANY_INFO.phone}
                </p>
                <span className="inline-block text-[11px] text-[#553E8E] font-bold bg-[#FDF0F9] border border-[#F39AD8]/40 px-2.5 py-0.5 rounded-md mt-2">
                  Atendimento Rápido
                </span>
              </div>
            </div>

            {/* Working Hours */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E6F8F7] text-[#01BBAD] flex items-center justify-center shrink-0 mt-0.5">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#553E8E]">Horário</h4>
                <p className="text-xs sm:text-sm text-[#3F2D6F]/80 mt-0.5">
                  {COMPANY_INFO.openingHours}
                </p>
                <p className="text-xs font-bold text-[#01BBAD] mt-2">
                  ✔ {COMPANY_INFO.statusText}
                </p>
              </div>
            </div>

          </div>

          {/* Facilites & Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-2">
            
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#3F2D6F]">
              <span className="flex items-center gap-1.5 bg-[#E6F8F7] px-3 py-1.5 rounded-lg border border-[#01BBAD]/20">
                <ShoppingBag className="w-4 h-4 text-[#553E8E]" />
                <span>Loja Física</span>
              </span>
              <span className="flex items-center gap-1.5 bg-[#E6F8F7] px-3 py-1.5 rounded-lg border border-[#01BBAD]/20">
                <Store className="w-4 h-4 text-[#553E8E]" />
                <span>Retirada</span>
              </span>
              <span className="flex items-center gap-1.5 bg-[#E6F8F7] px-3 py-1.5 rounded-lg border border-[#01BBAD]/20">
                <Truck className="w-4 h-4 text-[#01BBAD]" />
                <span>Leva e Traz</span>
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#553E8E] hover:bg-[#3F2D6F] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-sm transition-all text-center"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#553E8E]" />
              <span>Chamar no WhatsApp</span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};

