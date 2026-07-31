import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, MessageCircle, Menu, X, Heart, Star } from 'lucide-react';
import { COMPANY_INFO } from '../data/contentData';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá! Vim pelo site do Pet Shop Cani & Gatti e gostaria de agendar um horário para o meu pet.'
  )}`;

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Banner Bar - Dark Purple background */}
      <div className="bg-[#3F2D6F] text-white text-xs py-2 px-4 border-b border-purple-800/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1.5 font-medium text-white/90">
              <MapPin className="w-3.5 h-3.5 text-[#F39AD8] shrink-0" />
              <span>{COMPANY_INFO.address} - Balneário Camboriú - SC</span>
            </span>
            <span className="hidden md:inline text-white/40">|</span>
            <span className="flex items-center gap-1.5 text-[#F39AD8] font-bold uppercase tracking-wider text-[11px]">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>{COMPANY_INFO.statusText}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1 text-white font-semibold">
              <Star className="w-3.5 h-3.5 fill-[#F39AD8] stroke-[#F39AD8]" />
              <span>4,6 no Google</span>
              <span className="text-white/70 font-normal">({COMPANY_INFO.googleReviewCount} avaliações)</span>
            </div>
            <a
              href={`tel:${COMPANY_INFO.whatsappNumber}`}
              className="flex items-center gap-1.5 hover:text-[#F39AD8] transition-colors font-medium text-white/90"
            >
              <Phone className="w-3.5 h-3.5 text-[#F39AD8]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar - Glass style */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'glass shadow-md py-3'
            : 'bg-white/95 backdrop-blur-md py-4 border-b border-purple-100/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <img
              src="./assets/images/logo-cani-gatti.png"
              alt="Pet Shop Cani & Gatti"
              className="logo h-12 w-auto object-contain rounded-xl shadow-xs border border-purple-100/30 transition-transform group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-[#553E8E] leading-tight">
                Cani & Gatti
              </span>
              <span className="text-[10px] font-bold text-[#01BBAD] uppercase tracking-widest">
                Pet Shop • BC
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 text-xs font-bold uppercase tracking-wider text-[#3F2D6F]">
            <a href="#sobre" className="hover:text-[#01BBAD] transition-colors">
              Sobre
            </a>
            <a href="#servicos" className="hover:text-[#01BBAD] transition-colors">
              Serviços
            </a>
            <a href="#depoimentos" className="hover:text-[#01BBAD] transition-colors">
              Avaliações
            </a>
            <a href="#localizacao" className="hover:text-[#01BBAD] transition-colors">
              Contato
            </a>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#553E8E] hover:bg-[#3F2D6F] text-white font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-sm transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#553E8E]" />
              <span>Agendar no WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#553E8E] hover:bg-purple-50 transition-colors"
            aria-label="Menu principal"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-lg border-b border-purple-100 px-5 pt-3 pb-6 space-y-3 shadow-xl">
            <a
              href="#sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#3F2D6F] hover:text-[#553E8E] font-medium border-b border-purple-50 text-sm"
            >
              Sobre Nós
            </a>
            <a
              href="#servicos"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#3F2D6F] hover:text-[#553E8E] font-medium border-b border-purple-50 text-sm"
            >
              Serviços & Banho
            </a>
            <a
              href="#depoimentos"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#3F2D6F] hover:text-[#553E8E] font-medium border-b border-purple-50 text-sm"
            >
              Avaliações (4.6★)
            </a>
            <a
              href="#localizacao"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#3F2D6F] hover:text-[#553E8E] font-medium text-sm"
            >
              Como Chegar / Horários
            </a>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#553E8E] text-white font-bold text-sm py-3 rounded-xl shadow-sm"
              >
                <MessageCircle className="w-5 h-5 fill-white text-[#553E8E]" />
                <span>Agendar pelo WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

