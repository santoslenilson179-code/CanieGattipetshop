import React, { useState } from 'react';
import { Instagram, ExternalLink, Heart, Video, Image as ImageIcon } from 'lucide-react';

export const InstagramReelSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'post' | 'reel'>('all');

  const mediaItems = [
    {
      id: 'post-dnwvm',
      type: 'post' as const,
      title: 'Publicação no Feed',
      subtitle: 'Post especial do nosso amiguinho',
      url: 'https://www.instagram.com/caniegattipetshop/p/DNWVM-2N5Lu/',
      embedUrl: 'https://www.instagram.com/p/DNWVM-2N5Lu/embed',
    },
    {
      id: 'reel-dtycz',
      type: 'reel' as const,
      title: 'Vídeo Reel Especial',
      subtitle: 'Bastidores do banho & tosa',
      url: 'https://www.instagram.com/caniegattipetshop/reel/DTyCzgKjgK5/',
      embedUrl: 'https://www.instagram.com/reel/DTyCzgKjgK5/embed',
    },
  ];

  const filteredItems = activeTab === 'all' 
    ? mediaItems 
    : mediaItems.filter(item => item.type === activeTab);

  return (
    <section className="py-16 lg:py-20 bg-[#E6F8F7] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#FDF0F9] border border-[#F39AD8]/60 px-4 py-1.5 rounded-full text-xs font-bold text-[#553E8E] mb-3 shadow-xs">
            <Instagram className="w-4 h-4 text-[#F39AD8]" />
            <span>Siga-nos no Instagram @caniegattipetshop</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#553E8E] tracking-tight">
            Nossos Destaques no Instagram
          </h2>
          <p className="text-[#3F2D6F]/80 text-base mt-3">
            Acompanhe as fotos e vídeos dos nossos amiguinhos pets no Pet Shop Cani & Gatti em Balneário Camboriú!
          </p>

          {/* Filter Tabs */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'all'
                  ? 'bg-[#553E8E] text-white shadow-md'
                  : 'bg-white text-[#3F2D6F] hover:bg-white/90 border border-purple-100'
              }`}
            >
              Todos os Destaques
            </button>
            <button
              onClick={() => setActiveTab('post')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'post'
                  ? 'bg-[#553E8E] text-white shadow-md'
                  : 'bg-white text-[#3F2D6F] hover:bg-white/90 border border-purple-100'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Foto Post</span>
            </button>
            <button
              onClick={() => setActiveTab('reel')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'reel'
                  ? 'bg-[#553E8E] text-white shadow-md'
                  : 'bg-white text-[#3F2D6F] hover:bg-white/90 border border-purple-100'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Vídeo Reel</span>
            </button>
          </div>
        </div>

        {/* Media Embeds Grid */}
        <div className={`grid grid-cols-1 ${filteredItems.length > 1 ? 'md:grid-cols-2' : 'max-w-md mx-auto'} gap-8 justify-items-center`}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="w-full max-w-[420px] bg-white p-3 sm:p-4 rounded-3xl shadow-xl border border-[#01BBAD]/20 flex flex-col items-center justify-between"
            >
              {/* Top Bar inside card */}
              <div className="w-full flex items-center justify-between pb-3 px-2 border-b border-purple-50">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-[2px]">
                    <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                      <Heart className="w-4 h-4 text-[#553E8E] fill-[#F39AD8]" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#553E8E]">caniegattipetshop</h4>
                    <p className="text-[10px] text-[#3F2D6F]/70">{item.subtitle}</p>
                  </div>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#553E8E] hover:text-[#3F2D6F] transition-colors"
                >
                  <span>Abrir Post</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Embed iframe */}
              <div className="w-full flex justify-center py-3 overflow-hidden rounded-2xl min-h-[480px]">
                <iframe
                  src={item.embedUrl}
                  title={`Instagram ${item.title}`}
                  className="w-full max-w-[380px] h-[480px] sm:h-[520px] border-0 rounded-xl"
                  frameBorder="0"
                  scrolling="no"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                ></iframe>
              </div>

              {/* Bottom action button */}
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 hover:opacity-95 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl shadow-md transition-all mt-1"
              >
                <Instagram className="w-4 h-4" />
                <span>Ver Publicação no Instagram</span>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

