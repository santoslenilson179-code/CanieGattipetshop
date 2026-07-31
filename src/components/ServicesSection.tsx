import React, { useState } from 'react';
import { Bath, Scissors, Sparkles, Shirt, ShoppingBag, Bone, MessageCircle, Check, Star } from 'lucide-react';
import { SERVICES, COMPANY_INFO } from '../data/contentData';
import { ServiceItem } from '../types';

const iconMap: Record<string, React.ReactNode> = {
  Bath: <Bath className="w-5 h-5 text-[#553E8E]" />,
  Scissors: <Scissors className="w-5 h-5 text-[#553E8E]" />,
  Sparkles: <Sparkles className="w-5 h-5 text-[#553E8E]" />,
  Shirt: <Shirt className="w-5 h-5 text-[#553E8E]" />,
  ShoppingBag: <ShoppingBag className="w-5 h-5 text-[#553E8E]" />,
  Bone: <Bone className="w-5 h-5 text-[#553E8E]" />
};

export const ServicesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'grooming' | 'hygiene' | 'products'>('all');

  const filteredServices = SERVICES.filter((service) => {
    if (activeTab === 'all') return true;
    return service.category === activeTab;
  });

  const getWhatsappUrl = (serviceTitle: string) => {
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      `Olá! Gostaria de agendar o serviço de ${serviceTitle} no Pet Shop Cani & Gatti.`
    )}`;
  };

  return (
    <section id="servicos" className="py-16 lg:py-24 bg-[#01BBAD] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-[#F39AD8] text-[#3F2D6F] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3 shadow-xs">
            Serviços Especializados
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white drop-shadow-xs">
            O melhor em estética, higiene e mimos para seu Pet
          </h2>
          <p className="text-white/95 text-base mt-3">
            Utilizamos produtos selecionados de alta linha, técnicas delicadas e muito amor em cada atendimento.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'all'
                  ? 'bg-[#553E8E] text-white shadow-md'
                  : 'bg-white/90 text-[#3F2D6F] hover:bg-white border border-white/40'
              }`}
            >
              Todos os Serviços
            </button>
            <button
              onClick={() => setActiveTab('grooming')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'grooming'
                  ? 'bg-[#553E8E] text-white shadow-md'
                  : 'bg-white/90 text-[#3F2D6F] hover:bg-white border border-white/40'
              }`}
            >
              Banho e Tosa
            </button>
            <button
              onClick={() => setActiveTab('hygiene')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'hygiene'
                  ? 'bg-[#553E8E] text-white shadow-md'
                  : 'bg-white/90 text-[#3F2D6F] hover:bg-white border border-white/40'
              }`}
            >
              Higiene Pet
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'products'
                  ? 'bg-[#553E8E] text-white shadow-md'
                  : 'bg-white/90 text-[#3F2D6F] hover:bg-white border border-white/40'
              }`}
            >
              Produtos & Boutique
            </button>
          </div>
        </div>

        {/* Services Grid - White Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service: ServiceItem) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl overflow-hidden border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col group relative"
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute top-4 right-4 z-10 bg-[#F39AD8] text-[#3F2D6F] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <Star className="w-3 h-3 fill-[#3F2D6F]" />
                  <span>Mais Pedido</span>
                </div>
              )}

              {/* Service Image Header */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3F2D6F]/70 via-transparent to-transparent" />
                
                <div className="absolute bottom-3 left-4 flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-white/95 backdrop-blur-md flex items-center justify-center shadow-sm">
                    {iconMap[service.iconName]}
                  </div>
                  <span className="text-white font-bold text-sm drop-shadow-sm">
                    {service.title}
                  </span>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-[#553E8E] group-hover:text-[#3F2D6F] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#3F2D6F]/80 mt-2 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="mt-4 space-y-2">
                    {service.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#3F2D6F] font-semibold">
                        <div className="w-4 h-4 rounded-full bg-[#FDF0F9] text-[#553E8E] border border-[#F39AD8]/40 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="pt-2">
                  <a
                    href={getWhatsappUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#553E8E] hover:bg-[#3F2D6F] text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-sm transition-all"
                  >
                    <MessageCircle className="w-4 h-4 fill-white text-[#553E8E]" />
                    <span>Agendar no WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

