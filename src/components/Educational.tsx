import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Map, Eye, Users, Shield, PhoneCall, 
  ChevronRight, Sparkles, AlertTriangle, CheckCircle, 
  Star, MessageSquare, Compass, Globe 
} from 'lucide-react';

export default function Educational() {
  const [activeTab, setActiveTab] = useState<'maps' | 'search' | 'reviews' | 'whatsapp'>('maps');
  const [beforeAfterToggle, setBeforeAfterToggle] = useState<'before' | 'after'>('after');

  const advantages = [
    { title: 'Mais visibilidade', desc: 'Sua empresa aparece em canais com mais de 3 bilhões de buscas mensais.', icon: Eye, color: 'text-blue-400 bg-blue-500/10' },
    { title: 'Mais clientes', desc: 'Atraia leads locais exatamente no instante em que eles possuem a intenção de compra.', icon: Users, color: 'text-cyan-400 bg-cyan-500/10' },
    { title: 'Mais autoridade', desc: 'Uma empresa verificada e bem qualificada passa confiança imediata.', icon: Shield, color: 'text-indigo-400 bg-indigo-500/10' },
    { title: 'Mais chamadas', desc: 'Clientes clicam e discam para seu telefone diretamente pelo Google Maps.', icon: PhoneCall, color: 'text-rose-400 bg-rose-500/10' },
    { title: 'Mais visitas', desc: 'Guias de GPS que traçam rotas físicas rápidas para pedestres e motoristas.', icon: Compass, color: 'text-emerald-400 bg-emerald-500/10 font-bold' },
    { title: 'Mais vendas', desc: 'Diminua o ciclo de decisão do cliente facilitando o contato instantâneo.', icon: Sparkles, color: 'text-yellow-400 bg-yellow-500/10' },
  ];

  const beforeProfile = {
    name: 'Di Napoli Pizza',
    status: 'Incompleto / Não Verificado',
    category: 'Restaurante',
    phone: 'Não inserido',
    address: 'Apenas rua (sem CEP preciso)',
    hours: 'Sem horário cadastrado',
    photos: 'Nenhuma foto real cadastrada (exibe imagem genérica da rua)',
    rating: '3.1 / 5.0 (Duas avaliações negativas sem resposta)',
    reviews: [
      { text: 'Liguei e ninguém atende...', author: 'Manoel S.', stars: 2 },
      { text: 'Cheguei lá e estava fechado.', author: 'Karina R.', stars: 1 }
    ],
    seoResult: 'Sua empresa só aparece na página 4 se digitarem o endereço inteiro.'
  };

  const afterProfile = {
    name: 'Pizzaria Di Napoli (Tijuca)',
    status: 'Perfil Verificado com Selo Azul',
    category: 'Pizzaria • Delivery • Restaurante Italiano',
    phone: '(21) 99876-5432 (WhatsApp Ativo)',
    address: 'Rua Conde de Bonfim, 342 - Tijuca, Rio de Janeiro - RJ, 20520-054',
    hours: 'Aberto Hoje: 18h às 23:30h (Atualizado recentemente)',
    photos: '50+ fotos profissionais em alta resolução do forno e cardápio',
    rating: '5.0 / 5.0 (128 avaliações positivas respondidas)',
    reviews: [
      { text: 'A melhor pizza calabresa artesanal da Tijuca! Atendimento veloz via chat.', author: 'Claudio M.', stars: 5 },
      { text: 'Instalações limpas, pizza de forno à lenha divina. Recomendo demais!', author: 'Mariana C.', stars: 5 }
    ],
    seoResult: 'Ranqueado no Top 1 do Google Maps para \"Pizzaria Tijuca\" e \"Pizza Perto de Mim\".'
  };

  return (
    <section id="o-que-e" className="py-20 bg-slate-950 border-t border-b border-white/5 relative">
      <div className="absolute inset-0 bg-radial-grid opacity-30 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono block mb-3">
            Educação & Estratégia
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
            O que é o Google Meu Negócio?
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            O Google Meu Negócio (Google Business Profile) é a ferramenta oficial e gratuita responsável por catalogar e exibir sua empresa nas pesquisas do buscador e no <strong>Google Maps</strong>. Estar fora do GMB significa abdicar de mais de 70% das pessoas ativas que pesquisam serviços na sua cidade diariamente.
          </p>
        </div>

        {/* Core Advantages Block Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {advantages.map((adv, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, borderColor: 'rgba(59, 130, 246, 0.3)' }}
              className="bg-slate-900/60 backdrop-blur rounded-2xl p-6 border border-white/5 transition-all flex flex-col justify-between"
            >
              <div>
                <div className={`h-10 w-10 rounded-xl mb-4 flex items-center justify-center shrink-0 ${adv.color}`}>
                  <adv.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-white text-base mb-2">
                  {adv.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {adv.desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-blue-400 text-[10px] font-bold uppercase tracking-wider">
                <span>Recurso Integrado</span>
                <ChevronRight size={10} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* COMPARATIVE BEFORE & AFTER INTERACTIVE CARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-900/45 p-6 sm:p-10 rounded-3xl border border-white/5">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
              <span className="text-xs font-semibold text-amber-400 font-mono tracking-wider">
                Impacto no Faturamento Estreito
              </span>
            </div>
            
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
              O diagnóstico da concorrência: Por que sua empresa não vende hoje?
            </h3>
            
            <p className="text-slate-300 text-sm leading-relaxed">
              Dê uma olhada na simulação interativa. Perfis abandonados ou mal-configurados não apenas parecem fantasmas digitais, mas são sumariamente punidos pelos robôs de rastreio de geolocalização do Google. 
            </p>

            <div className="flex gap-4 p-4 rounded-xl bg-slate-950/80 border border-white/5">
              <div className="h-8 w-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                <Sparkles size={14} />
              </div>
              <p className="text-xs text-slate-400 leading-normal">
                Na <strong>Brasils Agência Digital</strong>, nós substituímos completamente gargalos de conversão por imagens profissionais, gatilhos de avaliações rápidas, palavras-chave de alta conversão e blindagem sistêmica de endereço.
              </p>
            </div>

            {/* Toggle controls inside list */}
            <div className="flex gap-2.5 pt-2">
              <button
                onClick={() => setBeforeAfterToggle('before')}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all ${
                  beforeAfterToggle === 'before'
                    ? 'bg-red-500/25 border border-red-500/40 text-red-300'
                    : 'bg-slate-950 text-slate-400 border border-white/5 hover:text-white'
                }`}
              >
                🔴 Ver Perfil Comum (Antes)
              </button>
              <button
                onClick={() => setBeforeAfterToggle('after')}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all ${
                  beforeAfterToggle === 'after'
                    ? 'bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 shadow-lg shadow-emerald-500/5'
                    : 'bg-slate-950 text-slate-400 border border-white/5 hover:text-white'
                }`}
              >
                🟢 Ver Perfil Otimizado (Depois)
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {beforeAfterToggle === 'before' ? (
                /* BEFORE LAYOUT CARD */
                <motion.div
                  key="before"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3 }}
                  className="bg-slate-950 rounded-2xl border border-red-500/30 p-5 sm:p-6 shadow-xl relative overflow-hidden"
                >
                  {/* Warning Strip */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-red-500/80" />
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono text-red-400 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/30 flex items-center gap-1 font-bold">
                          <AlertTriangle size={10} /> Não Reivindicado
                        </span>
                        <span className="text-[9px] text-slate-500">{beforeProfile.category}</span>
                      </div>
                      <h4 className="text-lg font-bold text-slate-300 line-through decoration-red-500/80">{beforeProfile.name}</h4>
                    </div>
                    <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-2 text-right">
                      <div className="text-[10px] text-red-300 font-bold font-mono">Ranqueamento</div>
                      <div className="text-sm font-black text-white font-mono">Página 4+</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-4 mb-4 text-xs">
                    <div className="space-y-3">
                      <div>
                        <span className="text-slate-500 block text-[10px] uppercase font-mono">Telefone de Atendimento</span>
                        <span className="text-red-400 font-medium">{beforeProfile.phone}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px] uppercase font-mono">Endereço Comercial</span>
                        <span className="text-slate-300 font-medium">{beforeProfile.address}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <span className="text-slate-500 block text-[10px] uppercase font-mono">Horários de Funcionamento</span>
                        <span className="text-red-400 font-medium">{beforeProfile.hours}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px] uppercase font-mono">Mídia e Fotos do Local</span>
                        <span className="text-slate-400 italic text-[11px]">{beforeProfile.photos}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bad review simulator */}
                  <div className="bg-slate-900/60 rounded-xl p-3 border border-white/5">
                    <span className="block text-[10px] font-mono text-red-400 mb-2 font-bold">⚠️ Avaliações Críticas dos Clientes:</span>
                    <div className="space-y-2">
                      {beforeProfile.reviews.map((rev, i) => (
                        <div key={i} className="text-[11px] border-b border-white/5 last:border-0 pb-1.5 last:pb-0">
                          <div className="flex justify-between text-[10px] text-slate-400 italic mb-0.5">
                            <span>{rev.author}</span>
                            <div className="flex text-amber-500">
                              {[...Array(5)].map((_, starsIdx) => (
                                <Star key={starsIdx} size={8} className={starsIdx < rev.stars ? 'fill-current' : 'opacity-20'} />
                              ))}
                            </div>
                          </div>
                          <p className="text-slate-300">"{rev.text}"</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-red-300 bg-red-500/5 p-2 rounded-lg text-center font-medium">
                    ⚠️ {beforeProfile.seoResult}
                  </div>
                </motion.div>
              ) : (
                /* AFTER LAYOUT CARD */
                <motion.div
                  key="after"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.3 }}
                  className="bg-slate-950 rounded-2xl border border-emerald-500/40 p-5 sm:p-6 shadow-2xl relative overflow-hidden"
                >
                  {/* Verified Strip */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 to-blue-500" />
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 flex items-center gap-1 font-bold">
                          <CheckCircle size={10} className="fill-emerald-400/20" /> {afterProfile.status}
                        </span>
                        <span className="text-[9px] text-blue-400 font-bold">{afterProfile.category}</span>
                      </div>
                      <h4 className="text-lg font-bold text-white font-display flex items-center gap-1.5">
                        {afterProfile.name}
                        <span className="text-blue-400 text-sm">✓</span>
                      </h4>
                    </div>
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-2 text-right">
                      <div className="text-[10px] text-emerald-300 font-bold font-mono">Ranqueamento</div>
                      <div className="text-sm font-black text-emerald-400 font-mono">Top 1 Local 🚀</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-4 mb-4 text-xs">
                    <div className="space-y-3">
                      <div>
                        <span className="text-slate-500 block text-[10px] uppercase font-mono">Telefone de Atendimento</span>
                        <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                          {afterProfile.phone}
                          <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping" />
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px] uppercase font-mono">Endereço Comercial</span>
                        <span className="text-slate-200 font-medium">{afterProfile.address}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <span className="text-slate-500 block text-[10px] uppercase font-mono">Horários de Funcionamento</span>
                        <span className="text-emerald-400 font-medium">{afterProfile.hours}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px] uppercase font-mono">Mídia e Fotos do Local</span>
                        <span className="text-slate-200 font-semibold text-[11px] text-gradient-blue">{afterProfile.photos}</span>
                      </div>
                    </div>
                  </div>

                  {/* 5 Star reviews with response simulator */}
                  <div className="bg-slate-900/60 rounded-xl p-3 border border-white/5 space-y-3">
                    <div className="flex justify-between items-center text-[10px] font-mono text-emerald-400 font-bold">
                      <span>✓ Avaliações de Alta Performance:</span>
                      <span className="text-yellow-400">Nota 5.0 ⭐</span>
                    </div>
                    <div className="space-y-2">
                      {afterProfile.reviews.map((rev, i) => (
                        <div key={i} className="text-[11px] border-b border-white/5 last:border-0 pb-2 last:pb-0">
                          <div className="flex justify-between text-[10px] text-slate-400 italic mb-0.5">
                            <span className="font-semibold text-slate-300">{rev.author}</span>
                            <div className="flex text-yellow-400">
                              {[...Array(5)].map((_, starIdx) => <Star key={starIdx} size={8} className="fill-current" />)}
                            </div>
                          </div>
                          <p className="text-slate-200">"{rev.text}"</p>
                          <div className="mt-1 bg-slate-950/80 p-2 rounded border border-white/5 text-[10px] text-slate-400 pl-4 relative">
                            <span className="absolute left-1.5 text-blue-400 font-bold">↳</span>
                            <strong className="text-slate-300">Resposta da Pizzaria:</strong> Obrigado pelo carinho, Clientes! Preparamos tudo com ingredientes frescos e amor. Volte sempre!
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-emerald-300 bg-emerald-500/10 p-2.5 rounded-lg text-center font-bold tracking-tight">
                    🔥 {afterProfile.seoResult}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
