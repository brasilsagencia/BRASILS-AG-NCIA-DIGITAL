import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Building2, User, Send, CheckCircle2, AlertCircle, MessageSquare, MessageCircle } from 'lucide-react';

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    whatsapp: '',
    empresa: '',
    cidade: '',
    servico: 'complete' // Default value matching "Mais Vendido"
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [loading, setLoading] = useState(false);

  // Listen to the custom autoSelectPlan event from the pricing plans cards
  useEffect(() => {
    const handleAutoSelect = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setFormData(prev => ({ ...prev, servico: customEvent.detail }));
      }
    };
    
    window.addEventListener('autoSelectPlan', handleAutoSelect);
    return () => window.removeEventListener('autoSelectPlan', handleAutoSelect);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrorText('');
  };

  const handlePhoneFormat = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    
    if (value.length > 10) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 6) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length > 0) {
      value = `(${value}`;
    }
    
    setFormData(prev => ({ ...prev, [e.target.name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!formData.nome.trim()) {
      setErrorText('Por favor, preencha o seu nome comercial.');
      return;
    }
    if (!formData.whatsapp.trim()) {
      setErrorText('Preencha o seu número de WhatsApp de vendas.');
      return;
    }
    if (!formData.empresa.trim()) {
      setErrorText('Por favor, insira o nome da sua empresa.');
      return;
    }
    if (!formData.cidade.trim()) {
      setErrorText('Por favor, insira sua cidade ou município.');
      return;
    }

    setLoading(true);

    // Simulate reliable API integration with server-side lead persistence
    setTimeout(() => {
      setLoading(false);
      setFormSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contato" className="py-20 md:py-28 bg-slate-950 border-t border-b border-white/5 relative">
      <div className="absolute inset-0 bg-radial-grid opacity-30 pointer-events-none" />
      
      {/* Visual background lights */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column Copy */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              <span className="text-xs font-bold text-blue-400 lg:text-left text-center block uppercase tracking-widest font-mono">
                Comece Hoje Mesmo
              </span>
              
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight lg:text-left text-center">
                Preencha o Diagnóstico e Apareça no Google!
              </h2>
              
              <p className="text-slate-300 text-sm leading-relaxed lg:text-left text-center">
                Nossos consultores realizarão uma varredura completa nas buscas da sua região para identificar brechas de ranqueamento que seus concorrentes locais estão explorando agora.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/5">
                <div className="flex items-start gap-3 text-sm text-slate-300">
                  <Mail className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-xs uppercase text-slate-500 font-mono">Nosso E-mail Oficial</span>
                    <a href="mailto:contato@brasilsagenciadigital.com.br" className="hover:text-blue-400 transition-colors">
                      contato@brasilsagenciadigital.com.br
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm text-slate-300">
                  <MessageCircle className="h-5 w-5 text-[#25D366] fill-[#25D366]/10 shrink-0 mt-0.5 animate-whatsapp-wiggle" />
                  <div>
                    <span className="font-semibold block text-xs uppercase text-slate-500 font-mono">WhatsApp Exclusivo</span>
                    <a href="https://wa.me/5521990029982" target="_blank" rel="noreferrer" className="text-slate-200 hover:text-[#25D366] transition-colors font-semibold">
                      (21) 99002-9982
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick trust checklist */}
            <div className="mt-8 pt-6 border-t border-white/5 space-y-2 hidden lg:block">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="text-emerald-400">✓</span>
                <span>Retorno imediato em até 1 hora útil via WhatsApp</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="text-emerald-400">✓</span>
                <span>Análise de palavras-chave locais grátis inclusa</span>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Capture Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900/60 backdrop-blur rounded-3xl border border-white/5 p-6 sm:p-10 shadow-2xl relative">
              
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  /* THE DYNAMIC LEAD CAPTURE FORM */
                  <motion.form
                    key="lead-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    
                    {/* Error Box display if any input missed */}
                    {errorText && (
                      <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-2.5 text-xs text-red-300">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{errorText}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name commercial */}
                      <div className="space-y-2">
                        <label className="block text-[11px] font-mono uppercase text-slate-400 hover:text-white transition-colors">
                          Seu Nome Completo
                        </label>
                        <div className="relative">
                          <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                          <input
                            type="text"
                            name="nome"
                            value={formData.nome}
                            onChange={handleChange}
                            placeholder="Claudio Medeiros"
                            className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:border-blue-500 hover:border-white/20 focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {/* WhatsApp Phone */}
                      <div className="space-y-2">
                        <label className="block text-[11px] font-mono uppercase text-slate-400 hover:text-white transition-colors">
                          WhatsApp de Vendas
                        </label>
                        <div className="relative">
                          <MessageSquare size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-500" />
                          <input
                            type="text"
                            name="whatsapp"
                            value={formData.whatsapp}
                            onChange={handlePhoneFormat}
                            placeholder="(21) 99002-9982"
                            className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:border-blue-500 hover:border-white/20 focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Company Name */}
                      <div className="space-y-2">
                        <label className="block text-[11px] font-mono uppercase text-slate-400 hover:text-white transition-colors">
                          Nome da Sua Empresa / Negócio
                        </label>
                        <div className="relative">
                          <Building2 size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                          <input
                            type="text"
                            name="empresa"
                            value={formData.empresa}
                            onChange={handleChange}
                            placeholder="Pizzaria Di Napoli — Tijuca"
                            className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:border-blue-500 hover:border-white/20 focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {/* Your City / RJ region */}
                      <div className="space-y-2">
                        <label className="block text-[11px] font-mono uppercase text-slate-400 hover:text-white transition-colors">
                          Sua Cidade & Bairros de Atendimento
                        </label>
                        <div className="relative">
                          <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                          <input
                            type="text"
                            name="cidade"
                            value={formData.cidade}
                            onChange={handleChange}
                            placeholder="Rio de Janeiro, Tijuca"
                            className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:border-blue-500 hover:border-white/20 focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                    </div>

                    {/* Services dropdown */}
                    <div className="space-y-2">
                      <label className="block text-[11px] font-mono uppercase text-slate-400">
                        Qual Plano Deseja Requisitar?
                      </label>
                      <select
                        name="servico"
                        value={formData.servico}
                        onChange={handleChange}
                        className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:border-blue-500 hover:border-white/20 focus:outline-none transition-colors cursor-pointer"
                      >
                        <option value="basic">Plano Criação Básica — R$ 97,00 (Pagamento Único)</option>
                        <option value="complete">Plano Criação Completa (Mais Solicitado) — R$ 297,00 (Pagamento Único)</option>
                        <option value="premium">Plano Gerenciamento Mensal GMB — R$ 600,00/mês (Contrato Anual)</option>
                      </select>
                    </div>

                    {/* Submit CTA button with loader spinner */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs tracking-wider transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                    >
                      {loading ? (
                        <div className="h-4.5 w-4.5 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                      ) : (
                        <>
                          <span>QUERO APARECER NO GOOGLE</span>
                          <Send size={12} />
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  /* SUCCESS DYNAMIC SCREEN DISPLAY */
                  <motion.div
                    key="success-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="py-12 text-center space-y-6 flex flex-col items-center"
                  >
                    
                    <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/40 rounded-full flex items-center justify-center text-emerald-400">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-bold font-display text-white">Solicitação Enviada com Sucesso!</h3>
                      <p className="text-xs text-slate-400 max-w-md mx-auto">
                        Olá, <strong>{formData.nome}</strong>! Nossa equipe recebeu o diagnóstico da empresa <strong>{formData.empresa}</strong> em <strong>{formData.cidade}</strong>. 
                      </p>
                    </div>

                    <div className="p-4 bg-slate-950 rounded-2xl border border-white/5 text-xs text-slate-300 max-w-sm">
                      <p className="leading-relaxed">
                        Nossos analistas em SEO Local de Rio de Janeiro já começaram a auditar seu nicho. Um consultor entrará em contato via WhatsApp (<strong>{formData.whatsapp}</strong>) nos próximos minutos para agendar sua ativação!
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setFormData({ nome: '', telefone: '', whatsapp: '', empresa: '', cidade: '', servico: 'complete' });
                          setFormSubmitted(false);
                        }}
                        className="text-xs text-blue-400 hover:text-blue-300 font-bold underline cursor-pointer"
                      >
                        Enviar outro diagnóstico comercial
                      </button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>

      {/* FIXED FLOATING WHATSAPP BUTTON */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/5521990029982?text=Ol%C3%A1%21+Vim+da+Landing+Page+e+quero+solicitar+um+diagn%C3%B3stico+de+Google+Meu+Neg%C3%B3cio+para+minha+empresa."
          target="_blank"
          rel="noreferrer"
          className="flex h-15 w-15 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white items-center justify-center border border-emerald-400/20 hover:scale-110 active:scale-95 transition-all relative group animate-whatsapp-btn"
          aria-label="Atendimento via WhatsApp"
        >
          {/* Subtle live tooltip overlay */}
          <span className="absolute right-18 bg-slate-900 text-[10px] text-white px-2.5 py-1 rounded-lg border border-white/10 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-semibold">
            💬 Fale Conosco no WhatsApp!
          </span>
          <MessageCircle className="h-7 w-7 fill-white/10 stroke-[2.3] animate-whatsapp-wiggle" />
        </a>
      </div>

    </section>
  );
}
