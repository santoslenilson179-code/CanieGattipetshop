import React from 'react';
import { Heart, Award, Sparkles, ShieldCheck, Scissors, Smile } from 'lucide-react';
import { BENEFITS } from '../data/contentData';

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-5 h-5 text-rose-500" />,
  Award: <Award className="w-5 h-5 text-blue-custom" />,
  Sparkles: <Sparkles className="w-5 h-5 text-amber-500" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-green-custom" />,
  Scissors: <Scissors className="w-5 h-5 text-blue-custom" />,
  Smile: <Smile className="w-5 h-5 text-purple-500" />
};

export const BenefitsBar: React.FC = () => {
  return (
    <section id="beneficios" className="py-16 bg-[#F8FAFC] border-y border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-blue-100 text-blue-custom px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest mb-3">
            Por que escolher a Cani & Gatti?
          </span>
          <h2 className="text-3xl font-bold text-slate-900">
            Tudo o que seu melhor amigo precisa em um só lugar
          </h2>
          <p className="text-slate-600 text-base mt-3">
            Compromisso absoluto com a saúde, a beleza e o bem-estar do seu cão ou gato no Centro de Balneário Camboriú.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-blue-100/70 flex items-center justify-center mb-4 transition-colors">
                {iconMap[item.iconName] || <Heart className="w-5 h-5 text-blue-custom" />}
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-custom transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
