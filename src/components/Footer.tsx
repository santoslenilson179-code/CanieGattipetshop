import React from 'react';
import { Heart, MapPin, Phone, Clock, MessageCircle, Facebook, Instagram, ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/contentData';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá! Vim pelo site do Pet Shop Cani & Gatti.'
  )}`;

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Logo className="h-12 w-12 rounded-xl shadow-xs" />
              <div className="flex flex-col">
                <span className="font-bold text-base text-white">Pet Shop Cani & Gatti</span>
                <span className="text-xs text-slate-400">Balneário Camboriú / SC</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Pet Shop especializado em banho, tosa, hidratação e artigos pet no Centro de Balneário Camboriú. Amor e cuidado em primeiro lugar.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-blue-custom text-slate-400 hover:text-white flex items-center justify-center transition-colors border border-slate-700"
                aria-label="Facebook do Pet Shop Cani e Gatti"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white flex items-center justify-center transition-colors border border-slate-700"
                aria-label="Instagram do Pet Shop Cani e Gatti"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-green-custom text-slate-400 hover:text-white flex items-center justify-center transition-colors border border-slate-700"
                aria-label="WhatsApp do Pet Shop Cani e Gatti"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Nossos Serviços
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li><a href="#servicos" className="hover:text-blue-custom transition-colors">Banho & Hidratação</a></li>
              <li><a href="#servicos" className="hover:text-blue-custom transition-colors">Tosa Higiênica & Raça</a></li>
              <li><a href="#servicos" className="hover:text-blue-custom transition-colors">Higiene de Ouvidos e Unhas</a></li>
              <li><a href="#servicos" className="hover:text-blue-custom transition-colors">Roupinhas Pet Exclusivas</a></li>
              <li><a href="#servicos" className="hover:text-blue-custom transition-colors">Acessórios & Coleiras</a></li>
              <li><a href="#servicos" className="hover:text-blue-custom transition-colors">Rações & Petiscos Selecionados</a></li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li><a href="#sobre" className="hover:text-blue-custom transition-colors">Sobre o Pet Shop</a></li>
              <li><a href="#servicos" className="hover:text-blue-custom transition-colors">Serviços & Banhos</a></li>
              <li><a href="#depoimentos" className="hover:text-blue-custom transition-colors">Avaliações Google (4.6★)</a></li>
              <li><a href="#localizacao" className="hover:text-blue-custom transition-colors">Localização & Contato</a></li>
            </ul>
          </div>

          {/* Col 4: Address & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Contato & Localização
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-custom shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.fullAddress}</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-custom shrink-0" />
                <a href={`tel:${COMPANY_INFO.whatsappNumber}`} className="hover:text-green-custom transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{COMPANY_INFO.openingHours}</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="inline-block text-[11px] bg-emerald-950 text-green-custom border border-emerald-800/80 px-2.5 py-1 rounded-md font-semibold">
                ✔ Seg a sex: 8h30-18h30 | Sáb: 8h30-14h30
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. Todos os direitos reservados. Balneário Camboriú - SC.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-xl border border-slate-700"
              aria-label="Voltar ao topo"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
