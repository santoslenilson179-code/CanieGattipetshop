import React from 'react';
import { Star, Quote, CheckCircle2, ThumbsUp } from 'lucide-react';
import { REVIEWS, COMPANY_INFO } from '../data/contentData';

export const SocialProofSection: React.FC = () => {
  return (
    <section id="depoimentos" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          
          <div className="inline-flex items-center gap-2 bg-[#FDF0F9] border border-[#F39AD8]/60 px-4 py-1.5 rounded-full text-xs font-bold text-[#553E8E] mb-3">
            <Star className="w-4 h-4 fill-[#F39AD8] stroke-[#F39AD8]" />
            <span>Avaliação 4,6 / 5,0 no Google</span>
            <span className="text-[#3F2D6F] font-normal">({COMPANY_INFO.googleReviewCount} avaliações)</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#553E8E]">
            Quem ama, recomenda o Pet Shop Cani & Gatti
          </h2>
          <p className="text-[#3F2D6F]/80 text-base mt-3">
            Veja o que os tutores de Balneário Camboriú dizem sobre o nosso cuidado com seus pets.
          </p>

          {/* Google Score Summary Bar */}
          <div className="mt-8 p-6 bg-[#E6F8F7] rounded-3xl border border-[#01BBAD]/20 max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-4">
              <div className="text-4xl font-bold text-[#553E8E]">4,6</div>
              <div>
                <div className="flex text-[#F39AD8] gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#553E8E] stroke-[#553E8E]" />
                  ))}
                </div>
                <p className="text-xs text-[#3F2D6F]/80 font-medium mt-1">Baseado em 65+ avaliações reais do Google</p>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Pet+Shop+Cani+Gatti+Balneario+Camboriu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-white bg-[#553E8E] hover:bg-[#3F2D6F] px-4 py-2.5 rounded-xl shadow-xs transition-all uppercase tracking-wider"
            >
              <span>Ver no Google Maps</span>
              <ThumbsUp className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-[#E6F8F7]/60 hover:bg-[#E6F8F7] p-6 sm:p-8 rounded-3xl border border-[#01BBAD]/20 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between relative group"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#01BBAD]/30 group-hover:text-[#553E8E]/20 transition-colors pointer-events-none" />

              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#553E8E] stroke-[#553E8E]" />
                  ))}
                </div>

                {/* Comment Text */}
                <p className="text-[#3F2D6F] text-sm sm:text-base leading-relaxed italic font-medium">
                  "{review.comment}"
                </p>
              </div>

              {/* Author & Pet Info */}
              <div className="pt-6 mt-6 border-t border-[#01BBAD]/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#553E8E] text-white font-bold flex items-center justify-center text-sm shadow-xs">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#553E8E] flex items-center gap-1.5">
                      <span>{review.author}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#01BBAD] fill-[#01BBAD]/20" />
                    </h4>
                    <p className="text-xs text-[#3F2D6F]/80">
                      Tutor(a) do <span className="font-bold text-[#553E8E]">{review.petName}</span> ({review.petType})
                    </p>
                  </div>
                </div>

                <span className="text-[11px] text-[#3F2D6F]/60 font-medium">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

