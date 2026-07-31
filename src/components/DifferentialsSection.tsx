import React from 'react';
import { CheckCircle2, Heart, Shield, Sparkles, MapPin, UserCheck, PackageCheck } from 'lucide-react';
import { DIFFERENTIALS } from '../data/contentData';

export const DifferentialsSection: React.FC = () => {
  const icons = [
    <UserCheck className="w-5 h-5 text-blue-custom" />,
    <Heart className="w-5 h-5 text-rose-500" />,
    <Shield className="w-5 h-5 text-green-custom" />,
    <Sparkles className="w-5 h-5 text-amber-500" />,
    <PackageCheck className="w-5 h-5 text-purple-600" />,
    <MapPin className="w-5 h-5 text-blue-custom" />
  ];

  return (
    <section className="py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-blue-100 text-blue-custom px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest mb-3">
            Diferenciais Cani & Gatti
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            O padrão de excelência que seu pet merece
          </h2>
          <p className="text-slate-600 text-base mt-3">
            Padrões rigorosos de higiene, carinho constante e localização privilegiada no Centro de BC.
          </p>
        </div>

        {/* Differentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DIFFERENTIALS.map((diff, idx) => (
            <div
              key={idx}
              className="bg-[#F8FAFC] p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-sm transition-all flex items-start gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 border border-slate-100 shadow-2xs">
                {icons[idx] || <CheckCircle2 className="w-5 h-5 text-blue-custom" />}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {diff.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  {diff.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
