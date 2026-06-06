import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ShieldAlert, Sparkles, Database, Globe, Bookmark, PlusCircle } from 'lucide-react';
import { INCLUDED_FEATURES_LIST } from '../data';

export default function WhatWeInclude() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Grouped segments for modern visual split
  const categories = [
    {
      id: 'SEO',
      title: 'SEO Local & Ranqueamento',
      desc: 'Otimizações táticas focadas em burlar barreiras e catapultar seu perfil para o topo.',
      badge: 'Crescimento',
      items: INCLUDED_FEATURES_LIST.filter(item => item.category === 'SEO')
    },
    {
      id: 'Cadastro',
      title: 'Estruturação & Cadastro',
      desc: 'Informações precisas de endereço, contatos e categorias comerciais blindadas.',
      badge: 'Segurança',
      items: INCLUDED_FEATURES_LIST.filter(item => item.category === 'Cadastro' || item.category === 'Links')
    },
    {
      id: 'Conversão',
      title: 'Design & Conversão',
      desc: 'Fotos profissionais, listas de serviços e gatilhos que persuadem o clique.',
      badge: 'Faturamento',
      items: INCLUDED_FEATURES_LIST.filter(item => item.category === 'Conversão' || item.category === 'Design' || item.category === 'Conteúdo')
    }
  ];

  return (
    <section id="o-que-inclui" className="py-20 md:py-28 bg-slate-950 border-t border-b border-white/5 relative">
      <div className="absolute inset-0 bg-radial-grid opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono block mb-3">
            Checklist Profissional
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
            O Que Está Incluído na Configuração?
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed max-w-2xl mx-auto">
            Garantimos a ativação de todos os parâmetros exigidos pelo painel do Google Meu Negócio, estruturado sob técnicas secretas de SEO local de ponta.
          </p>
        </div>

        {/* Structured Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {categories.map((cat, idx) => (
            <div 
              key={cat.id}
              className="bg-slate-900/40 backdrop-blur rounded-2xl border border-white/5 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full uppercase tracking-wider font-bold">
                    {cat.badge}
                  </span>
                  <span className="text-slate-600 text-xs font-mono">FASE 0{idx + 1}</span>
                </div>
                
                <h3 className="font-display font-bold text-white text-base mb-2">
                  {cat.title}
                </h3>
                
                <p className="text-slate-400 text-[11px] leading-relaxed mb-6">
                  {cat.desc}
                </p>

                {/* Checklist list inside category container */}
                <div className="space-y-3.5">
                  {cat.items.map((item, itemIdx) => {
                    const globalIdx = idx * 10 + itemIdx; // Unique id indicator
                    return (
                      <div 
                        key={item.name}
                        onMouseEnter={() => setHoveredIdx(globalIdx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        className={`group/item flex items-center gap-3 p-2 rounded-xl transition-all border ${
                          hoveredIdx === globalIdx 
                            ? 'bg-slate-950 border-blue-500/30' 
                            : 'bg-transparent border-transparent'
                        }`}
                      >
                        <div className="h-6 w-6 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0">
                          <Check className="h-3 w-3 text-emerald-400 font-bold" />
                        </div>
                        <span className="text-xs text-slate-300 group-hover:text-white transition-colors font-medium">
                          {item.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 text-[9.5px] text-slate-500 flex items-center gap-1.5 font-mono">
                <PlusCircle size={10} className="text-blue-400" />
                <span>Configuração 100% Homologada pelo Google</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic callout representation of complete setup process */}
        <div className="bg-slate-900 border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-blue-500/10 border border-blue-500/30 rounded-2xl flex items-center justify-center text-blue-400 font-display font-medium text-lg shrink-0">
              ✓
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Entrega em Alto Nível:</h4>
              <p className="text-xs text-slate-400 max-w-xl">
                Além do cadastro e otimização das palavras-chave locais, realizamos a blindagem da sua ficha comercial contra alterações não autorizadas de terceiros ou concorrentes mal-intencionados.
              </p>
            </div>
          </div>
          <a
            href="#contato"
            className="w-full sm:w-auto text-center shrink-0 bg-slate-950 border border-white/10 hover:bg-slate-900 text-slate-200 hover:text-white font-bold text-xs px-6 py-3 rounded-xl transition-all"
          >
            QUERO VERIFICAR MINHA EMPRESA
          </a>
        </div>

      </div>
    </section>
  );
}
