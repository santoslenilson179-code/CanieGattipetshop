import React, { useState } from 'react';
import { Dog, Cat, Sparkles, MessageCircle, Clock, Truck } from 'lucide-react';
import { COMPANY_INFO } from '../data/contentData';

export const BookingSimulator: React.FC = () => {
  const [petType, setPetType] = useState<'cao' | 'gato'>('cao');
  const [petSize, setPetSize] = useState<'pequeno' | 'medio' | 'grande'>('pequeno');
  const [service, setService] = useState<'banho' | 'tosa' | 'combo' | 'hidratacao'>('combo');
  const [needTransport, setNeedTransport] = useState<boolean>(false);
  const [petName, setPetName] = useState('');

  const getServiceLabel = () => {
    switch (service) {
      case 'banho':
        return 'Banho + Higiene Completa (unhas e ouvidos)';
      case 'tosa':
        return 'Tosa Higiênica ou de Raça';
      case 'combo':
        return 'Combo Banho + Tosa Completa + Hidratação';
      case 'hidratacao':
        return 'Banho + Hidratação de Pelos Especial';
      default:
        return 'Banho e Tosa';
    }
  };

  const getPetSizeLabel = () => {
    switch (petSize) {
      case 'pequeno':
        return 'Porte Pequeno (ex: Shih Tzu, Poodle, Yorkshire, Gatinhos)';
      case 'medio':
        return 'Porte Médio (ex: Beagle, Cocker, Bulldog)';
      case 'grande':
        return 'Porte Grande (ex: Golden, Lab, Pastor)';
    }
  };

  const generateWhatsappMessage = () => {
    const animal = petType === 'cao' ? 'Cão' : 'Gato';
    const nomePetStr = petName.trim() ? ` para o(a) ${petName.trim()}` : '';
    const transportStr = needTransport ? ' Sim, com serviço de busca/entrega.' : ' Não, levarei diretamente na loja.';

    const message = `Olá! Gostaria de agendar um horário no Pet Shop Cani & Gatti${nomePetStr}.\n\n` +
      `📌 *Detalhes do Agendamento:*\n` +
      `• Pet: ${animal}\n` +
      `• Porte: ${getPetSizeLabel()}\n` +
      `• Serviço: ${getServiceLabel()}\n` +
      `• Serviço de Leva e Traz:${transportStr}\n\n` +
      `Por favor, me informe os horários disponíveis para esta semana!`;

    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="simulador" className="py-16 lg:py-24 bg-[#F8FAFC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-blue-100 text-blue-custom px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest mb-3">
            Simulador de Agendamento Express
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Monte o atendimento perfeito para o seu pet
          </h2>
          <p className="text-slate-600 text-base mt-3">
            Selecione as opções abaixo para gerar sua mensagem personalizada direto para a nossa equipe no WhatsApp.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white text-slate-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-slate-100">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Steps Panel */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Step 1: Pet Name (Optional) */}
              <div>
                <label className="block text-xs font-bold uppercase text-blue-custom tracking-wider mb-2">
                  1. Nome do seu Pet (opcional)
                </label>
                <input
                  type="text"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  placeholder="Ex: Balthazar, Mel, Thor, Luna..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-custom focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all bg-slate-50/50"
                />
              </div>

              {/* Step 2: Animal Type */}
              <div>
                <label className="block text-xs font-bold uppercase text-blue-custom tracking-wider mb-2">
                  2. Cão ou Gato?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPetType('cao')}
                    className={`flex items-center justify-center gap-2 p-3.5 rounded-2xl border-2 font-bold text-sm transition-all ${
                      petType === 'cao'
                        ? 'border-blue-custom bg-blue-50/80 text-blue-custom shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                    }`}
                  >
                    <Dog className="w-5 h-5 text-blue-custom" />
                    <span>Cachorro</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPetType('gato')}
                    className={`flex items-center justify-center gap-2 p-3.5 rounded-2xl border-2 font-bold text-sm transition-all ${
                      petType === 'gato'
                        ? 'border-blue-custom bg-blue-50/80 text-blue-custom shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                    }`}
                  >
                    <Cat className="w-5 h-5 text-blue-custom" />
                    <span>Gatinho</span>
                  </button>
                </div>
              </div>

              {/* Step 3: Size */}
              <div>
                <label className="block text-xs font-bold uppercase text-blue-custom tracking-wider mb-2">
                  3. Porte do Animal
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPetSize('pequeno')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                      petSize === 'pequeno'
                        ? 'border-blue-custom bg-blue-50/80 text-blue-custom shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    <div className="text-sm">Pequeno</div>
                    <div className="text-[10px] text-slate-500 font-normal">Até 10kg</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPetSize('medio')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                      petSize === 'medio'
                        ? 'border-blue-custom bg-blue-50/80 text-blue-custom shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    <div className="text-sm">Médio</div>
                    <div className="text-[10px] text-slate-500 font-normal">10kg a 20kg</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPetSize('grande')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                      petSize === 'grande'
                        ? 'border-blue-custom bg-blue-50/80 text-blue-custom shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    <div className="text-sm">Grande</div>
                    <div className="text-[10px] text-slate-500 font-normal">Mais de 20kg</div>
                  </button>
                </div>
              </div>

              {/* Step 4: Service */}
              <div>
                <label className="block text-xs font-bold uppercase text-blue-custom tracking-wider mb-2">
                  4. Serviço Principal
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setService('banho')}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                      service === 'banho'
                        ? 'border-blue-custom bg-blue-50/80 text-blue-custom'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    🛁 Banho + Higiene
                  </button>

                  <button
                    type="button"
                    onClick={() => setService('tosa')}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                      service === 'tosa'
                        ? 'border-blue-custom bg-blue-50/80 text-blue-custom'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    ✂️ Tosa Higiênica/Raça
                  </button>

                  <button
                    type="button"
                    onClick={() => setService('combo')}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                      service === 'combo'
                        ? 'border-blue-custom bg-blue-50/80 text-blue-custom'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    ✨ Combo Banho + Tosa + Hidratação
                  </button>

                  <button
                    type="button"
                    onClick={() => setService('hidratacao')}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                      service === 'hidratacao'
                        ? 'border-blue-custom bg-blue-50/80 text-blue-custom'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    💧 Banho + Hidratação Pelos
                  </button>
                </div>
              </div>

              {/* Step 5: Delivery Service Option */}
              <div className="pt-1">
                <label className="flex items-center gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200 cursor-pointer hover:bg-blue-50/30 transition-colors">
                  <input
                    type="checkbox"
                    checked={needTransport}
                    onChange={(e) => setNeedTransport(e.target.checked)}
                    className="w-5 h-5 rounded text-blue-custom focus:ring-blue-custom border-slate-300"
                  />
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <Truck className="w-5 h-5 text-blue-custom shrink-0" />
                    <span>Desejo contratar busca e entrega em Balneário Camboriú</span>
                  </div>
                </label>
              </div>

            </div>

            {/* Right Summary Panel */}
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between space-y-6 shadow-sm">
              
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                  <span className="text-xs font-bold text-blue-custom uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-blue-custom" /> Resumo do Pedido
                  </span>
                  <span className="text-xs text-slate-400 font-medium">Balneário Camboriú</span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center text-slate-300">
                    <span>Pet:</span>
                    <strong className="text-white font-semibold">
                      {petName.trim() || (petType === 'cao' ? 'Cachorro' : 'Gato')} ({petType === 'cao' ? '🐶' : '🐱'})
                    </strong>
                  </div>

                  <div className="flex justify-between items-center text-slate-300">
                    <span>Porte:</span>
                    <strong className="text-white font-semibold capitalize">{petSize}</strong>
                  </div>

                  <div className="border-t border-slate-800 pt-3">
                    <span className="text-xs text-slate-400 block mb-1">Serviço Escolhido:</span>
                    <p className="text-sm font-bold text-green-custom bg-slate-800 p-2.5 rounded-xl border border-slate-700">
                      {getServiceLabel()}
                    </p>
                  </div>

                  {needTransport && (
                    <div className="flex items-center gap-2 text-xs text-blue-300 bg-slate-800 p-2 rounded-lg border border-slate-700">
                      <Truck className="w-4 h-4 text-blue-custom" />
                      <span>Com serviço de busca e entrega</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div className="space-y-3 pt-2">
                <a
                  href={generateWhatsappMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-green-custom hover:opacity-95 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-sm transition-all text-center"
                >
                  <MessageCircle className="w-5 h-5 fill-white text-green-custom" />
                  <span>Enviar Agendamento no WhatsApp</span>
                </a>

                <div className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-green-custom" />
                  <span>Resposta rápida • Aberto até 19h</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
