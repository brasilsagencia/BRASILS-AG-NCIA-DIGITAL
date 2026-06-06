import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, MessageCircle } from 'lucide-react';
import { FAQ_DATA } from '../data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(prev => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-20 bg-slate-950 border-t border-b border-white/5 relative">
      <div className="absolute inset-0 bg-radial-grid opacity-20 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Block Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono block mb-3">
            Dúvidas Frequentes
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
            Perguntas Relacionadas ao Google Meu Negócio
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Tem alguma dúvida de como podemos otimizar sua empresa e faturar no Google Maps? Confira as respostas rápidas abaixo.
          </p>
        </div>

        {/* Accordion List Container */}
        <div className="space-y-4">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndex === idx;
            
            return (
              <div 
                key={idx}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen 
                    ? 'bg-slate-900/80 border-blue-500/20 shadow-xl' 
                    : 'bg-slate-900/30 border-white/5 hover:border-white/10'
                }`}
              >
                {/* Trigger Button bar */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-6 flex justify-between items-center gap-4 transition-colors focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-white">
                    {item.question}
                  </span>
                  
                  {/* Icon Toggle feedback */}
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                    isOpen ? 'bg-blue-600/25 border-blue-500/30 text-blue-400' : 'bg-slate-950 border-white/10 text-slate-500'
                  }`}>
                    {isOpen ? <Minus size={12} /> : <Plus size={12} />}
                  </div>
                </button>

                {/* Animated Collapsed Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-white/5">
                        <p className="text-slate-300 text-xs leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

        {/* Call to action card for custom queries */}
        <div className="mt-12 bg-slate-900/60 p-6 rounded-3xl border border-white/5 text-center space-y-4">
          <p className="text-xs text-slate-400">
            Ainda tem alguma dúvida técnica ou prefere uma proposta personalizada para sua rede de franquias?
          </p>
          <a
            href="https://wa.me/5521990029982?text=Ol%C3%A1%21+Estive+lendo+o+FAQ+da+landing+page+mas+gostaria+de+tirar+uma+d%C3%BAvida+personalizada+com+um+consultor."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-slate-950 hover:bg-emerald-500/10 border border-[#25D366]/30 hover:border-[#25D366]/90 text-slate-200 hover:text-white font-bold text-xs transition-all animate-whatsapp-btn"
          >
            <MessageCircle size={14} className="text-[#25D366] fill-[#25D366]/20 animate-whatsapp-wiggle" />
            <span>FALAR DIRETO COM CONSULTOR</span>
          </a>
        </div>

      </div>
    </section>
  );
}
