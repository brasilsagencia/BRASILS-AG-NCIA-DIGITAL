import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Flame, Crown, CreditCard, ArrowRight, Sparkles, AlertCircle, MessageCircle } from 'lucide-react';
import { PLANS_DATA } from '../data';
import { GMBPlan } from '../types';

export default function Planos() {
  const [billingCycle, setBillingCycle] = useState<'normal' | 'installments'>('normal');

  const handleSelectPlan = (plan: GMBPlan) => {
    // Scroll smoothly to contact form and auto-select the chosen service
    const contactSection = document.querySelector('#contato');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Dispatch a custom event to change the selected plan in the contact form state
    const event = new CustomEvent('autoSelectPlan', { detail: plan.id });
    window.dispatchEvent(event);
  };

  const getWhatsappHref = (plan: GMBPlan) => {
    const baseUrl = 'https://wa.me/5521990029982';
    let text = '';
    
    if (plan.id === 'basic') {
      text = 'Olá! Estou muito interessado no Plano Criação Básica de R$ 97,00 da Brasils Agência Digital para colocar minha empresa no Google Maps. Como iniciamos?';
    } else if (plan.id === 'complete') {
      text = 'Olá! Quero contratar o Plano Criação Completa de R$ 297,00 (Mais Selecionado) da Brasils Agência Digital para explodir meu posicionamento local no Google. Poderia me ajudar?';
    } else if (plan.id === 'premium') {
      text = 'Olá! Tenho interesse no Plano Gerenciamento Mensal GMB de R$ 600,00 da Brasils Agência Digital para dominar completamente minha região e concorrência no Google Maps por 12 meses. Como funciona?';
    }
    
    return `${baseUrl}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="planos" className="py-20 md:py-28 relative overflow-hidden bg-radial-grid">
      
      {/* Lights decorations */}
      <div className="absolute top-1/4 right-[5%] w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-96 h-96 bg-indigo-500/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono block mb-3">
            Custos Transparentes e Diretos
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
            Planos Sob Medida para o Seu Negócio Crescer
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Sem pegadinhas ou tarifas ocultas. Escolha o nível de projeção que sua empresa precisa e comece a faturar com tráfego orgânico geolocalizado hoje mesmo.
          </p>
        </div>

        {/* Visual Payment switcher option showing installments */}
        <div className="flex justify-center items-center gap-3 mb-16">
          <span className={`text-xs font-semibold ${billingCycle === 'normal' ? 'text-white' : 'text-slate-500'} transition-colors`}>
            Preço à Vista / Pix
          </span>
          <button
            onClick={() => setBillingCycle(prev => prev === 'normal' ? 'installments' : 'normal')}
            className="w-12 h-6 rounded-full bg-slate-900 border border-white/10 relative p-1 flex items-center transition-all focus:outline-none"
            aria-label="Toggle Installments View"
          >
            <div className={`h-4 w-4 rounded-full bg-blue-500 transition-all ${billingCycle === 'installments' ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
          <div className="flex items-center gap-1.5">
            <span className={`text-xs font-semibold ${billingCycle === 'installments' ? 'text-white' : 'text-slate-500'} transition-colors`}>
              Parcelado (Cartão de Crédito)
            </span>
            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded font-bold font-mono">
              Até 12x
            </span>
          </div>
        </div>

        {/* Plan Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {PLANS_DATA.map((plan) => {
            const isPopular = plan.tagType === 'popular';
            const isPremium = plan.tagType === 'premium';
            
            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -8 }}
                className={`relative rounded-3xl border p-6 sm:p-8 flex flex-col justify-between transition-all ${
                  isPopular 
                    ? 'bg-slate-900/90 border-blue-500/40 shadow-2xl shadow-blue-500/10 gmb-glow lg:scale-[1.03] z-10' 
                    : isPremium
                    ? 'bg-slate-950/80 border-indigo-500/30 shadow-indigo-500/5'
                    : 'bg-slate-950/60 border-white/5'
                }`}
              >
                {/* Visual Accent glow for the popular complete tier */}
                {isPopular && (
                  <div className="absolute inset-x-0 -top-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent h-px w-2/3 mx-auto" />
                )}

                {/* Popular Badge overlay */}
                {plan.tag && (
                  <div className="absolute top-6 right-6">
                    <span className={`inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                      isPopular 
                        ? 'bg-blue-500/25 border-blue-400/40 text-blue-300' 
                        : isPremium
                        ? 'bg-indigo-500/25 border-indigo-400/40 text-indigo-300'
                        : 'bg-slate-900 border-white/10 text-slate-400'
                    }`}>
                      {isPopular && <Flame size={10} className="fill-blue-400/20" />}
                      {isPremium && <Crown size={10} className="fill-indigo-400/20" />}
                      {plan.tag}
                    </span>
                  </div>
                )}

                <div>
                  <h3 className="font-display font-medium text-slate-400 text-sm tracking-wider uppercase mb-1">
                    {plan.name}
                  </h3>
                  
                  {/* Price display with calculation helper according to cycle */}
                  <div className="mb-4">
                    {billingCycle === 'normal' ? (
                      <div className="flex items-baseline gap-1 animate-pulse">
                        <span className="text-slate-400 text-xs font-semibold">R$</span>
                        <span className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
                          {plan.price.toLocaleString('pt', { minimumFractionDigits: 2 })}
                        </span>
                        {plan.paymentType === 'monthly' && (
                          <span className="text-slate-400 text-xs font-medium font-mono">/mês</span>
                        )}
                      </div>
                    ) : (
                      <div>
                        {/* Installment calculation simulated */}
                        <div className="flex items-baseline gap-1">
                          <span className="text-slate-400 text-xs font-semibold">12x de R$</span>
                          <span className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
                            {plan.paymentType === 'one-time' 
                              ? Math.ceil((plan.price * 1.15) / 12).toFixed(2)
                              : Math.ceil((plan.price * 1.1) / 12).toFixed(2)
                            }
                          </span>
                          {plan.paymentType === 'monthly' && (
                            <span className="text-slate-400 text-[10px] font-mono select-none">/parcela</span>
                          )}
                        </div>
                        <span className="text-[10px] text-slate-500 italic block mt-0.5">
                          Total parcelado com taxa nominal da administradora do cartão de crédito
                        </span>
                      </div>
                    )}
                    <span className="text-[10px] text-slate-500 font-mono tracking-wider block mt-1">
                      {plan.paymentType === 'one-time' ? '✓ PAGAMENTO ÚNICO - SEM MENSALIDADE' : '✓ CONTRATO ANUAL DE 12 MESES'}
                    </span>
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed mb-6 pt-2 border-t border-white/5">
                    {plan.description}
                  </p>

                  {/* Bullet points checkmark array list representing tools configured */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <div className="h-4.5 w-4.5 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="h-3 w-3 text-blue-400" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-6 border-t border-white/5">
                  <button
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs tracking-wider transition-all cursor-pointer ${
                      isPopular
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-blue-500/25'
                        : 'bg-slate-900 border border-white/10 hover:bg-slate-800 text-slate-200 hover:text-white'
                    }`}
                  >
                    {plan.ctaText}
                  </button>

                  <a
                    href={getWhatsappHref(plan)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full justify-center flex items-center gap-2 py-3 px-4 rounded-xl bg-slate-950/50 hover:bg-emerald-500/10 border border-[#25D366]/20 hover:border-[#25D366]/60 text-slate-300 hover:text-white transition-all text-[10px] uppercase font-bold tracking-wider relative overflow-hidden animate-pulse"
                  >
                    <MessageCircle size={12} className="text-[#25D366] fill-[#25D366]/10 animate-whatsapp-wiggle" />
                    <span>Falar no Whatsapp do Consultor</span>
                    <ArrowRight size={10} className="text-slate-500" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Safe notice block */}
        <div className="max-w-2xl mx-auto p-4 rounded-xl bg-slate-900/40 border border-white/5 flex gap-3 text-slate-400 font-sans">
          <AlertCircle className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed">
            <strong>Garantia de Entrega:</strong> Todos os planos possuem acompanhamento e consultoria de ativação de endereço. A liberação final depende dos prazos de validação de vídeo ou código postal do Google, os quais nós mediamos para garantir reativação contra incidentes ou suspensões de dados.
          </p>
        </div>

      </div>
    </section>
  );
}
