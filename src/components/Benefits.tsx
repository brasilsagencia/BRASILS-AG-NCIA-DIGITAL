import React from 'react';
import { motion } from 'motion/react';
import { MapPin, PhoneCall, Star, MessageSquare, ShieldCheck, TrendingUp, Compass, ArrowRight } from 'lucide-react';
import { BENEFITS_DATA } from '../data';

export default function Benefits() {
  // Safe helper to render Lucide Icons by string key maps
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'MapPin':
        return <MapPin className="h-6 w-6 text-blue-400" />;
      case 'PhoneCall':
        return <PhoneCall className="h-6 w-6 text-cyan-400" />;
      case 'Star':
        return <Star className="h-6 w-6 text-yellow-400 fill-yellow-400/20" />;
      case 'MessageSquare':
        return <MessageSquare className="h-6 w-6 text-emerald-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="h-6 w-6 text-indigo-400" />;
      case 'TrendingUp':
        return <TrendingUp className="h-6 w-6 text-rose-400" />;
      default:
        return <Compass className="h-6 w-6 text-blue-400" />;
    }
  };

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="beneficios" className="py-20 md:py-28 relative overflow-hidden bg-radial-grid">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest font-mono block mb-3">
            O Valor do Google Meu Negócio
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
            Benefícios Premium do SEO Local para Empresas
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed max-w-2xl mx-auto">
            Não é apenas sobre estar no mapa, mas sim sobre <strong>dominar as pesquisas comerciais</strong> da sua região e transformar cliques casuais em faturamento recorrente.
          </p>
        </div>

        {/* Bento Grid layout representing 6 key outputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS_DATA.map((benefit, index) => {
            // Customize card heights/sizes to feel like a bento structure
            const isLargeCard = index === 2 || index === 5;
            
            return (
              <motion.div
                key={benefit.id}
                whileHover={{ y: -6, borderColor: 'rgba(255, 255, 255, 0.15)' }}
                className={`group rounded-2xl border border-white/5 p-6 sm:p-8 flex flex-col justify-between transition-all bg-slate-900/40 backdrop-blur-sm ${
                  isLargeCard ? 'lg:col-span-1 border-blue-500/10' : ''
                }`}
                id={`benefit-card-${benefit.id}`}
              >
                <div>
                  <div className="h-12 w-12 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {renderIcon(benefit.iconName)}
                  </div>
                  
                  <h3 className="font-display font-bold text-white text-lg mb-3 tracking-snug group-hover:text-blue-300 transition-colors">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    {benefit.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-mono">
                    0{index + 1} / BENEFÍCIO
                  </span>
                  <button 
                    onClick={() => handleScrollTo('#contato')}
                    className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 font-semibold uppercase tracking-wider group/btn cursor-pointer"
                  >
                    <span>Garantir</span>
                    <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Urgent Microbanner inside Bento Grid */}
        <div className="mt-12 bg-gradient-to-r from-blue-950/40 via-slate-900 to-indigo-950/40 rounded-2xl p-6 border border-blue-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-amber-500/10 rounded-xl flex items-center justify-center shrink-0 border border-amber-500/20">
              <span className="text-amber-400 text-sm">🔥</span>
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Aviso Importante de Vagas:</h4>
              <p className="text-xs text-slate-300">
                Vagas limitadas para implementação estratégica e consultoria de SEO Local este mês.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleScrollTo('#contato')}
            className="w-full sm:w-auto shrink-0 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/10 cursor-pointer"
          >
            GARANTIR MINHA VAGA AGORA
          </button>
        </div>

      </div>
    </section>
  );
}
