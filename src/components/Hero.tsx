import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, Phone, MessageSquare, Star, ShieldCheck, 
  TrendingUp, Compass, Search, ExternalLink, Calendar,
  Smartphone, Monitor, Bell, ThumbsUp, Send, CheckCircle2,
  MessageCircle
} from 'lucide-react';

export default function Hero() {
  const [deviceView, setDeviceView] = useState<'smartphone' | 'notebook'>('smartphone');
  const [statsCounter, setStatsCounter] = useState({ searches: 928, calls: 142, directions: 384 });
  const [reviewCount, setReviewCount] = useState(128);
  const [hasRated, setHasRated] = useState(false);

  // Background statistics increments simulating live activity
  useEffect(() => {
    const interval = setInterval(() => {
      setStatsCounter(prev => ({
        searches: prev.searches + Math.floor(Math.random() * 3) + 1,
        calls: prev.calls + (Math.random() > 0.7 ? 1 : 0),
        directions: prev.directions + (Math.random() > 0.5 ? 1 : 0),
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSimulateCall = () => {
    setStatsCounter(prev => ({ ...prev, calls: prev.calls + 1 }));
    alert('Simulação: Botão clicar para ligar acionado! Registrado +1 chamada no painel analítico do GMB.');
  };

  const handleSimulateDirections = () => {
    setStatsCounter(prev => ({ ...prev, directions: prev.directions + 1 }));
    alert('Simulação: Cliente solicitou rotas para sua empresa! Linha azul gerada no Google Maps.');
  };

  const handleSimulateRate = () => {
    if (!hasRated) {
      setReviewCount(prev => prev + 1);
      setHasRated(true);
    }
  };

  const benefitsCheck = [
    'Apareça no Google Maps',
    'Receba mais ligações',
    'Aumente visitas no WhatsApp',
    'Ganhe avaliações positivas',
    'Tenha mais autoridade local',
    'Destaque sua empresa na sua cidade',
  ];

  return (
    <section 
      id="inicio" 
      className="relative pt-24 pb-20 md:pt-32 md:pb-32 overflow-hidden bg-radial-grid"
    >
      {/* Ambient decorative lights */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/5 right-1/10 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LADO ESQUERDO: COPYWRITING & CTAS */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Promo Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 w-fit mb-6 animate-pulse">
              <span className="flex h-2 w-2 rounded-full bg-blue-400" />
              <span className="text-xs font-semibold text-blue-300 uppercase tracking-widest">
                Parceiro de Negócios Local
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6">
              Sua empresa aparecendo no{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400">
                Google
              </span>{' '}
              e recebendo clientes todos os dias.
            </h1>

            {/* Subheadline */}
            <p className="text-slate-300 text-base sm:text-lg mb-8 leading-relaxed max-w-2xl">
              Tenha um perfil profissional no Google Meu Negócio e seja encontrado por pessoas próximas prontas para comprar o que você vende na sua região.
            </p>

            {/* List of benefits with neat bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {benefitsCheck.map((bName, index) => (
                <div key={index} className="flex items-start gap-2 text-slate-200">
                  <div className="mt-1 h-5 w-5 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                  </div>
                  <span className="text-sm font-medium text-slate-300 select-none">
                    {bName}
                  </span>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
              <button
                onClick={() => handleScrollTo('#planos')}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm tracking-wide shadow-lg shadow-blue-500/20 active:scale-95 transition-all text-center cursor-pointer"
              >
                QUERO CRIAR MEU PERFIL
              </button>
              
              <a
                href="https://wa.me/5521990029982?text=Ol%C3%A1%21+Gostaria+de+saber+mais+sobre+a+otimiza%C3%A7%C3%A3o+de+Google+Meu+Neg%C3%B3cio+pela+Brasils+Ag%C3%AAncia+Digital."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-slate-900/80 border border-[#25D366]/30 hover:border-[#25D366]/90 hover:bg-emerald-500/10 text-slate-200 hover:text-white font-bold text-sm transition-all text-center animate-whatsapp-btn"
              >
                <MessageCircle className="h-4.5 w-4.5 text-[#25D366] fill-[#25D366]/20 animate-whatsapp-wiggle" />
                <span>FALAR NO WHATSAPP</span>
              </a>
            </div>

            {/* Proof element */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/5">
              <div className="flex -space-x-2">
                {[
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80',
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80',
                  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=80&h=80&q=80',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Cliente cadastrado"
                    className="h-8 w-8 rounded-full border border-slate-950 object-cover"
                    referrerPolicy="no-referrer"
                  />
                ))}
                <div className="h-8 w-8 rounded-full bg-blue-600 border border-slate-950 flex items-center justify-center text-[10px] font-bold text-white">
                  +100
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-white ml-1">5.0 / 5.0</span>
                </div>
                <p className="text-xs text-slate-400">
                  Mais de 100 empresas locais otimizadas e faturando
                </p>
              </div>
            </div>

          </div>

          {/* LADO DIREITO: INTERACTIVE 3D PLATFORM SIMULATOR */}
          <div className="lg:col-span-6 relative flex flex-col items-center">
            
            {/* View Selector Switch (Notebook vs Smartphone) */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-white/5 rounded-xl mb-4 z-20 shadow-lg shadow-black/40">
              <button
                onClick={() => setDeviceView('smartphone')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  deviceView === 'smartphone' 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Smartphone size={13} />
                Smartphone
              </button>
              <button
                onClick={() => setDeviceView('notebook')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  deviceView === 'notebook' 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Monitor size={13} />
                Notebook
              </button>
            </div>

            {/* Device Container */}
            <motion.div
              key={deviceView}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full relative max-w-md pointer-events-auto"
            >
              {/* Conditional viewport render */}
              {deviceView === 'smartphone' ? (
                /* SMARTPHONE PHONE BODY MOCKUP */
                <div className="mx-auto w-[280px] sm:w-[320px] rounded-[40px] border-[8px] border-slate-800 bg-slate-900 shadow-2xl p-1.5 relative gmb-glow">
                  {/* Speaker Top */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 h-4 w-20 bg-slate-800 rounded-full z-10 flex items-center justify-center">
                    <span className="h-1 w-8 bg-slate-700 rounded-full" />
                  </div>
                  
                  {/* Smartphone Glass Content Panel */}
                  <div className="rounded-[32px] bg-slate-950 overflow-hidden text-slate-100 flex flex-col h-[520px] text-[11px] selection:bg-blue-600">
                    
                    {/* Simulated Mobile Maps top search block */}
                    <div className="p-3 pt-6 bg-slate-900 border-b border-white/5 flex items-center gap-2">
                      <div className="flex-1 bg-slate-950 border border-white/10 rounded-full px-3 py-1.5 flex items-center justify-between text-slate-400">
                        <span className="text-[10px]">Pizzaria perto de mim</span>
                        <Search size={10} className="text-blue-400" />
                      </div>
                      <div className="h-6 w-6 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-[9px] text-blue-400 font-bold">
                        RJ
                      </div>
                    </div>

                    {/* Google Maps Visual Sim Content */}
                    <div className="relative h-20 bg-blue-950/40 border-b border-white/5 overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-radial-grid opacity-60" />
                      {/* Decorative Simulated Path Route */}
                      <svg className="absolute inset-0 w-full h-full text-blue-500/60" preserveAspectRatio="none">
                        <path d="M 40 80 Q 90 20, 160 50 T 280 20" stroke="currentColor" fill="none" strokeWidth="4" strokeLinecap="round" />
                      </svg>
                      {/* Animated location ping indicator */}
                      <div className="absolute top-[48px] left-[157px]">
                        <span className="absolute inline-flex h-4 w-4 rounded-full bg-blue-400 opacity-75 animate-ping" />
                        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-blue-500 border border-white flex items-center justify-center text-[7px] text-white">
                          📍
                        </span>
                      </div>
                      <span className="absolute bottom-1 right-2 text-[9px] text-slate-400 font-mono bg-slate-950/80 px-1 py-0.5 rounded border border-white/5">
                        Tijuca, RJ
                      </span>
                    </div>

                    {/* Active Google Meu Negócio Card Overlay */}
                    <div className="flex-1 overflow-y-auto p-3 space-y-3 no-scrollbar">
                      
                      {/* Top profile Header inside phone */}
                      <div className="bg-slate-900/90 rounded-2xl p-3 border border-white/5 relative">
                        <span className="absolute top-3 right-3 shrink-0 flex items-center gap-1 text-[8px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-full border border-emerald-500/30">
                          <CheckCircle2 size={7} /> Verificado
                        </span>
                        
                        <div className="text-[9px] text-blue-400 font-semibold mb-0.5 uppercase tracking-wider font-mono">
                          Pizzaria & Delivery
                        </div>
                        <h4 className="text-sm font-bold text-white font-display mb-1">
                          Pizzaria Di Napoli
                        </h4>
                        
                        {/* Star reviews dynamic sim */}
                        <div className="flex items-center gap-1 mb-2">
                          <span className="font-bold text-white text-xs">5.0</span>
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                          <span className="text-slate-400 hover:underline cursor-pointer" onClick={handleSimulateRate}>
                            ({reviewCount} avaliações)
                          </span>
                        </div>

                        {/* Interactive Buttons for client calls / whatsapp simulations */}
                        <div className="grid grid-cols-4 gap-1.5 pt-2 border-t border-white/5">
                          <button 
                            onClick={handleSimulateCall}
                            className="bg-slate-950 hover:bg-slate-800 border border-white/10 rounded-xl p-2 flex flex-col items-center justify-center text-[8px] font-semibold text-slate-300 hover:text-white transition-colors"
                          >
                            <Phone size={12} className="text-blue-400 mb-1" />
                            Ligar
                          </button>
                          
                          <button 
                            onClick={handleSimulateDirections}
                            className="bg-slate-950 hover:bg-slate-800 border border-white/10 rounded-xl p-2 flex flex-col items-center justify-center text-[8px] font-semibold text-slate-300 hover:text-white transition-colors"
                          >
                            <Compass size={12} className="text-blue-400 mb-1" />
                            Rotas
                          </button>

                          <a 
                            href="https://wa.me/5521990029982"
                            target="_blank"
                            rel="noreferrer"
                            className="bg-slate-950 hover:bg-emerald-950/40 border border-[#25D366]/20 hover:border-[#25D366]/50 rounded-xl p-2 flex flex-col items-center justify-center text-[8px] font-semibold text-slate-300 hover:text-white transition-colors text-center animate-pulse"
                          >
                            <MessageCircle size={12} className="text-[#25D366] fill-[#25D366]/10 mb-1" />
                            WhatsApp
                          </a>

                          <a 
                            href="#contato"
                            onClick={(e) => { e.preventDefault(); handleScrollTo('#contato'); }}
                            className="bg-blue-600 hover:bg-blue-500 rounded-xl p-2 flex flex-col items-center justify-center text-[8px] font-bold text-white transition-colors"
                          >
                            <ExternalLink size={12} className="text-white mb-1" />
                            Site GMB
                          </a>
                        </div>
                      </div>

                      {/* Photo / Product Grid Mockup */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-[9px] text-slate-400 px-1">
                          <span>Fotos do Estabelecimento</span>
                          <span className="text-blue-400 hover:underline cursor-pointer">Ver mais (+50)</span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          <div className="h-14 rounded-lg bg-slate-900 border border-white/5 overflow-hidden relative group">
                            <img 
                              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=150&q=80" 
                              alt="Pizza" 
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="h-14 rounded-lg bg-slate-900 border border-white/5 overflow-hidden relative group">
                            <img 
                              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=150&q=80" 
                              alt="Interior do restaurante" 
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="h-14 rounded-lg bg-slate-900 border border-white/5 overflow-hidden relative group">
                            <img 
                              src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=150&q=80" 
                              alt="Pizza no Forno" 
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Interactive Insights Counter within mobile */}
                      <div className="bg-gradient-to-br from-slate-900 to-blue-950/40 rounded-2xl p-3 border border-blue-500/20">
                        <div className="flex items-center gap-1 text-[9px] font-bold text-blue-400 mb-2">
                          <TrendingUp size={11} /> 
                          Métricas do Mês no Google Maps
                        </div>
                        <div className="grid grid-cols-3 gap-1 divide-x divide-white/5 text-center">
                          <div>
                            <div className="text-xs font-bold text-white font-mono animate-pulse">{statsCounter.searches}</div>
                            <div className="text-[7.5px] text-slate-400">Visualizações</div>
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white font-mono">{statsCounter.directions}</div>
                            <div className="text-[7.5px] text-slate-400">Rotas Clientes</div>
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white font-mono text-emerald-400">{statsCounter.calls}</div>
                            <div className="text-[7.5px] text-slate-400">Ligações Diretas</div>
                          </div>
                        </div>
                      </div>

                      {/* Profile details block */}
                      <div className="bg-slate-900/50 rounded-xl p-2.5 border border-white/5 text-[9px] space-y-1.5 text-slate-300">
                        <div className="flex items-center gap-2">
                          <MapPin size={10} className="text-slate-500" />
                          <span>Rua Conde de Bonfim, 342 - Tijuca, Rio de Janeiro - RJ</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone size={10} className="text-slate-500" />
                          <span>(21) 99876-5432</span>
                        </div>
                        <div className="flex items-center gap-2 text-emerald-400">
                          <Calendar size={10} className="text-emerald-500" />
                          <span>Aberto até às 23:30</span>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              ) : (
                /* NOTEBOOK DISPLAY BODY MOCKUP */
                <div className="mx-auto w-full max-w-lg rounded-2xl border-4 border-slate-800 bg-slate-950 shadow-2xl relative gmb-glow overflow-hidden">
                  
                  {/* Top System Bar */}
                  <div className="h-6 bg-slate-950 border-b border-white/5 flex items-center justify-between px-3">
                    <div className="flex gap-1">
                      <span className="h-2 w-2 rounded-full bg-rose-500" />
                      <span className="h-2 w-2 rounded-full bg-amber-500" />
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    </div>
                    <div className="text-[9px] bg-slate-900 px-8 py-0.5 rounded border border-white/5 text-slate-400 truncate max-w-[200px] font-mono">
                      google.com/search?q=pizzaria+tijuca+rj
                    </div>
                    <span className="h-2 w-2 bg-transparent" />
                  </div>

                  {/* Search Engine and GMB Desktop Layout */}
                  <div className="p-3 bg-slate-950 text-slate-100 flex flex-col text-[10px] h-[320px]">
                    
                    {/* Top Simulated search header */}
                    <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-white/5">
                      <span className="text-blue-500 font-display font-black text-xs">G</span>
                      <span className="text-rose-500 font-display font-black text-xs">o</span>
                      <span className="text-amber-500 font-display font-black text-xs">o</span>
                      <span className="text-blue-500 font-display font-black text-xs">g</span>
                      <span className="text-emerald-500 font-display font-black text-xs">l</span>
                      <span className="text-rose-500 font-display font-black text-xs">e</span>
                      <div className="bg-slate-900 border border-white/10 rounded-full px-3 py-1 flex-1 flex items-center justify-between text-slate-300 ml-2">
                        <span>pizzaria tijuca rj</span>
                        <Search size={10} className="text-blue-400" />
                      </div>
                    </div>

                    {/* Results Columns */}
                    <div className="grid grid-cols-12 gap-3 flex-1 overflow-hidden">
                      
                      {/* Left Organic Results */}
                      <div className="col-span-7 space-y-2.5 overflow-y-auto no-scrollbar pr-1">
                        <div className="p-2.5 rounded-lg bg-slate-900/40 border border-white/5">
                          <span className="text-sky-400 text-xs hover:underline cursor-pointer font-medium block">
                            As 10 Melhores Pizzarias na Tijuca - RJ - Guia Gastronômico
                          </span>
                          <span className="text-slate-500 text-[8px] block">https://guiagastronomico.com/rj/tijuca</span>
                          <p className="text-slate-400 text-[9px] mt-0.5 line-clamp-2">
                            Confira as pizzarias mais bem avaliadas na Tijuca RJ. Avaliações com fotos, fotos do forno a lenha, e-card de rotas e contato.
                          </p>
                        </div>
                        
                        <div className="p-2.5 rounded-lg bg-slate-900/40 border border-white/5">
                          <span className="text-sky-400 text-xs hover:underline cursor-pointer font-medium block">
                            Pizzaria Delivery Entrega Rápida Tijuca Maracanã
                          </span>
                          <span className="text-slate-500 text-[8px] block">https://deliveryrapidorj.com.br</span>
                          <p className="text-slate-400 text-[9px] mt-0.5 line-clamp-2">
                            Peça sua pizza favorita com entrega expressa grátis na Tijuca. Atendimento de terça a domingo das 18h às 23:30h.
                          </p>
                        </div>
                      </div>

                      {/* Right Column: Google Meu Negócio Desktop Panel (Bento Style) */}
                      <div className="col-span-5 bg-slate-900 rounded-xl p-2.5 border border-blue-500/20 flex flex-col justify-between overflow-hidden">
                        
                        <div>
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="text-blue-400 text-[8px] font-bold tracking-tight uppercase flex items-center gap-0.5 bg-blue-500/10 px-1 py-0.5 rounded">
                              📌 Top Regional
                            </span>
                            <span className="text-slate-400 text-[8px]">Google Maps</span>
                          </div>
                          
                          <h5 className="font-bold text-white text-[11px] truncate">Pizzaria Di Napoli</h5>
                          
                          <div className="flex items-center gap-1 mb-1.5">
                            <span className="font-bold text-yellow-400 text-[9.5px]">5.0</span>
                            <div className="flex text-yellow-400">
                              {[...Array(5)].map((_, i) => <Star key={i} size={8} className="fill-current" />)}
                            </div>
                            <span className="text-slate-400 text-[7.5px]">({reviewCount})</span>
                          </div>

                          <div className="text-[8.5px] text-slate-300 space-y-1">
                            <div className="flex gap-1 py-0.5">
                              <span className="text-slate-500">Endereço:</span>
                              <span className="text-slate-300 truncate">R. Conde de Bonfim, 342 - Tijuca</span>
                            </div>
                            <div className="flex gap-1 py-0.5">
                              <span className="text-slate-500">Telefone:</span>
                              <span className="text-slate-300">(21) 99876-5432</span>
                            </div>
                          </div>
                        </div>

                        {/* Impressions Graph Simulation inside desktop mockup */}
                        <div className="mt-2 pt-2 border-t border-white/5">
                          <div className="flex items-center justify-between text-[7.5px] text-slate-400 mb-1">
                            <span>Gráfico de Desempenho Local</span>
                            <span className="text-emerald-400 font-bold font-mono">+118%</span>
                          </div>
                          <div className="h-10 bg-slate-950/80 rounded border border-white/5 flex items-end justify-between px-2 py-1 gap-1">
                            <div className="w-2.5 bg-blue-500/20 h-[30%] rounded-sm" />
                            <div className="w-2.5 bg-blue-500/35 h-[45%] rounded-sm" />
                            <div className="w-2.5 bg-blue-500/50 h-[60%] rounded-sm" />
                            <div className="w-2.5 bg-blue-500/65 h-[50%] rounded-sm" />
                            <div className="w-2.5 bg-blue-500/80 h-[80%] rounded-sm" />
                            <div className="w-2.5 bg-blue-500 h-[100%] rounded-sm" />
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>
                </div>
              )}

              {/* Floating aesthetic badges representing premium conversion values */}
              <div className="absolute -top-6 -right-6 md:-right-10 bg-slate-900/90 backdrop-blur border border-white/10 rounded-2xl p-3 shadow-2xl flex items-center gap-3 animate-bounce max-w-[140px]">
                <div className="h-8 w-8 bg-emerald-500/20 rounded-xl flex items-center justify-center border border-emerald-500/40">
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                </div>
                <div>
                  <h6 className="text-[10px] text-slate-400 font-semibold leading-none">Presença</h6>
                  <span className="text-xs font-bold text-white font-mono">10x Mais Leads</span>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-slate-900/90 backdrop-blur border border-white/10 rounded-2xl p-3 shadow-2xl flex items-center gap-3 hidden sm:flex max-w-[150px]">
                <div className="h-8 w-8 bg-blue-500/20 rounded-xl flex items-center justify-center border border-blue-500/40">
                  <Star className="h-4 w-4 text-blue-400 fill-blue-400/20" />
                </div>
                <div>
                  <h6 className="text-[10px] text-slate-400 font-semibold leading-none">Reputação</h6>
                  <span className="text-xs font-bold text-white font-mono">Nota ⭐ 5.0</span>
                </div>
              </div>

            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
