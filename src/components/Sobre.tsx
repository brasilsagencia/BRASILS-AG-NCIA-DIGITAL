import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, MessageSquareHeart, CheckCircle, Flame, Star } from 'lucide-react';

export default function Sobre() {
  const stats = [
    { value: '8+', label: 'Anos de Experiência', desc: 'Atuando na linha de frente do SEO Local e automações comerciais.' },
    { value: '+100', label: 'Empresas Otimizadas', desc: 'Fichas em todos os nichos: restaurantes, clínicas, advocacia, etc.' },
    { value: 'Nota 5.0', label: 'Avaliação dos Clientes', desc: 'Reputação máxima unânime pelas implementações e suporte rápido.' },
  ];

  const trustKeys = [
    { title: 'Selos de Confiança Certificados', desc: 'Técnicas 100% alinhadas com as diretrizes e regras oficiais do buscador Google para evitar bloqueios.' },
    { title: 'Atendimento e Suporte Rápido', desc: 'Contato ágil via WhatsApp sempre que precisar realizar alguma alteração ou atualização de dados no perfil.' },
    { title: 'Suporte Técnico e Blindagem', desc: 'Monitoramento sistemático preventivo contra sugestões maliciosas de alteração de endereço por seus concorrentes.' },
    { title: 'Experiência Comprovada', desc: 'Análise detalhada de comportamento de busca por bairros, assegurando indexação geolocalizada precisa.' }
  ];

  return (
    <section id="quem-somos" className="py-20 md:py-28 relative overflow-hidden bg-radial-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Context Copy */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono block">
              Quem é a Brasils Agência Digital
            </span>
            
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Especialistas em Google Meu Negócio e SEO Local de Alta Conversão
            </h2>
            
            <p className="text-slate-300 text-sm leading-relaxed">
              A <strong>Brasils Agência Digital</strong> atua há mais de 8 anos ajudando empresas e comércios de bairro a dominarem os buscadores orgânicos locais e multiplicarem sua captação física de leads qualificados. 
            </p>
            
            <p className="text-slate-400 text-xs leading-relaxed">
              Nosso time domina o funcionamento interno do algoritmo do Google Maps. Nós não apenas inserimos informações na ficha; nós elaboramos roteiros de atração física, organizamos produtos, otimizamos tags semânticas locais e criamos pontes diretas para seu time comercial fechar vendas no WhatsApp.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/5">
              {trustKeys.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="h-4.5 w-4.5 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
                      <CheckCircle className="h-3 w-3 text-blue-400" />
                    </div>
                    <h4 className="text-xs font-bold text-white tracking-tight">{item.title}</h4>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal pl-6">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Brand and Stats list */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Stat Counters cards bento stack */}
            <div className="flex flex-col gap-4">
              {stats.map((st, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 6, borderColor: 'rgba(59, 130, 246, 0.2)' }}
                  className="bg-slate-900/60 p-6 rounded-2xl border border-white/5 backdrop-blur flex items-center justify-between gap-6 transition-all"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                      {st.label}
                    </span>
                    <p className="text-[11px] text-slate-400 leading-normal max-w-sm">
                      {st.desc}
                    </p>
                  </div>
                  
                  {/* Glowing metric number */}
                  <div className="shrink-0 text-right">
                    <span className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 font-display">
                      {st.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Simulated official badge/banner representing verified certifications */}
            <div className="bg-slate-900 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-theme-emerald/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <h5 className="text-[11px] font-bold text-white uppercase tracking-wider font-mono">Ranqueamento Protegido:</h5>
                <p className="text-[10px] text-slate-400">
                  Agência parceira em conformidade com as diretrizes do Google Meu Negócio. Zero riscos de suspensão de dados.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
