import React, { useState } from 'react';
import { GALLERY } from '../data/contentData';
import { GalleryItem } from '../types';
import { Maximize2, X } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  return (
    <section id="galeria" className="py-16 lg:py-24 bg-[#F8FAFC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-blue-100 text-blue-custom px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest mb-3">
            Nossos Clientes Felizes
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Galeria de fotos Cani & Gatti
          </h2>
          <p className="text-slate-600 text-base mt-3">
            Confira alguns momentos do nosso espaço, equipe e pets super cheirosos pós banho e tosa.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative rounded-3xl overflow-hidden bg-slate-200 aspect-[4/3] cursor-pointer shadow-sm hover:shadow-md transition-all duration-500 border border-slate-100"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-xs font-bold text-blue-custom uppercase tracking-wider mb-1">
                  {item.category}
                </span>
                <h3 className="text-white font-bold text-base flex items-center justify-between">
                  <span>{item.title}</span>
                  <Maximize2 className="w-4 h-4 text-white" />
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="aspect-[4/3] sm:aspect-[16/10] bg-black">
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-blue-custom uppercase tracking-wider">
                    {selectedImage.category}
                  </span>
                  <h4 className="text-lg font-bold">{selectedImage.title}</h4>
                </div>
                <span className="text-xs text-slate-400">Pet Shop Cani & Gatti • BC</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
