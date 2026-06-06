import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, Users, PhoneCall, Compass, Globe, 
  ChevronRight, ArrowUpRight, BarChart3, PieChart 
} from 'lucide-react';

interface NicheMetric {
  title: string;
  views: string;
  viewsGrow: string;
  calls: string;
  callsGrow: string;
  routes: string;
  routesGrow: string;
  web: string;
  webGrow: string;
  chartPath: string;
  subText: string;
}

export default function Resultados() {
  const [selectedNiche, setSelectedNiche] = useState<'food' | 'health' | 'services'>('food');
  const [activeTab, setActiveTab] = useState<'views' | 'actions'>('views');

  const nicheData: Record<'food' | 'health' | 'services', NicheMetric> = {
    food: {
      title: 'Pizzaria Di Napoli — Tijuca RJ',
      views: '28,400',
      viewsGrow: '+145%',
      calls: '840',
      callsGrow: '+82%',
      routes: '1,420',
      routesGrow: '+118%',
      web: '2,980',
      webGrow: '+235%',
      chartPath: 'M 10,130 C 60,110 80,75 140,95 C 200,115 250,35 320,55 C 390,75 420,15 490,5',
      subText: 'Foco em buscas noturnas por "pizzaria delivery perto de mim" na Tijuca e Maracanã.'
    },
    health: {
      title: 'Cliniodonto — Vila Isabel RJ',
      views: '16,200',
      viewsGrow: '+92%',
      calls: '412',
      callsGrow: '+68%',
      routes: '344',
      routesGrow: '+74%',
      web: '1,120',
      webGrow: '+140%',
      chartPath: 'M 10,130 C 60,120 120,105 180,75 C 240,45 300,60 360,40 C 420,20 460,35 490,12',
      subText: 'Foco em consultas especializadas de canal, aparelhos e implantes em Vila Isabel.'
    },
    services: {
      title: 'Construtora Alencar — Grajaú RJ',
      views: '8,900',
      viewsGrow: '+188%',
      calls: '210',
      callsGrow: '+115%',
      routes: '112',
      routesGrow: '+48%',
      web: '560',
      webGrow: '+290%',
      chartPath: 'M 10,140 C 50,130 110,115 170,95 C 230,75 290,45 350,30 C 410,15 450,22 490,2',
      subText: 'Otimização para orçamentos de reformas residenciais de alto padrão na Zona Norte.'
    }
  };

  const active = nicheData[selectedNiche];

  return (
    <section id="resultados" className="py-20 md:py-28 bg-slate-950 border-t border-b border-white/5 relative">
      <div className="absolute inset-0 bg-radial-grid opacity-30 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 text-left max-w-2xl">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono block mb-3">
              Métricas e Resultados Reais
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
              Empresas Locais Estão Recebendo Clientes Todos os Dias no Google
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              O tráfego de proximidade é o marketing digital com a maior taxa de fechamento. Explore as métricas de crescimento e de telefone tocando para nossos parceiros reais em diferentes nichos.
            </p>
          </div>
          
          {/* Niche selector buttons */}
          <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
            <button
              onClick={() => setSelectedNiche('food')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                selectedNiche === 'food' 
                  ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/10' 
                  : 'bg-slate-900 text-slate-400 border-white/5 hover:text-white'
              }`}
            >
              🍕 Pizzaria / Delivery
            </button>
            <button
              onClick={() => setSelectedNiche('health')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                selectedNiche === 'health' 
                  ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/10' 
                  : 'bg-slate-900 text-slate-400 border-white/5 hover:text-white'
              }`}
            >
              🦷 Consultório Odonto
            </button>
            <button
              onClick={() => setSelectedNiche('services')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                selectedNiche === 'services' 
                  ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/10' 
                  : 'bg-slate-900 text-slate-400 border-white/5 hover:text-white'
              }`}
            >
              🛠️ Reformas / Serviços
            </button>
          </div>
        </div>

        {/* Dynamic Analytics Dashboard Visual Mockup */}
        <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 sm:p-10 backdrop-blur-sm shadow-2xl">
          
          {/* Head Header within Dashboard */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-white/5 mb-8">
            <div>
              <span className="text-[10px] uppercase tracking-wider font-mono text-blue-400 font-bold block mb-1">
                Visualizando Painel Ativo de Performance GMB
              </span>
              <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                {active.title}
                <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping" />
              </h3>
            </div>
            <div className="text-[11px] text-slate-400 italic">
              📍 Localização: Zona Norte, Rio de Janeiro
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual Custom Chart SVG (Left columns) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex justify-between items-center text-xs text-slate-400 px-1">
                <span className="flex items-center gap-1.5">
                  <BarChart3 size={14} className="text-blue-400" />
                  Visualizações Mensais via Google Maps
                </span>
                <span className="text-emerald-400 font-bold font-mono">Desempenho Ascendente 📈</span>
              </div>

              {/* Chart canvas mock */}
              <div className="h-60 bg-slate-950/90 rounded-2xl border border-white/5 p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-grid opacity-20 pointer-events-none" />
                
                {/* Horizontal guide grids */}
                <div className="w-full flex-1 flex flex-col justify-between relative z-10 opacity-20">
                  <span className="w-full border-t border-white" />
                  <span className="w-full border-t border-white" />
                  <span className="w-full border-t border-white" />
                  <span className="w-full border-t border-white" />
                </div>

                {/* Real interactive path rendering using selected niche metrics */}
                <svg className="absolute bottom-[40px] inset-x-0 w-full h-[150px] text-blue-500 px-8" preserveAspectRatio="none">
                  {/* Glowing linear gradient fill */}
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Underlay Gradient */}
                  <path
                    d={`${active.chartPath} L 490,150 L 10,150 Z`}
                    fill="url(#chartGlow)"
                    className="transition-all duration-700 ease-in-out"
                  />
                  
                  {/* Dynamic Line Stroke */}
                  <motion.path
                    d={active.chartPath}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className="transition-all duration-700 ease-in-out"
                  />
                </svg>

                {/* Horizontal label axes */}
                <div className="flex justify-between text-[9px] text-slate-500 font-mono pt-4 z-10 border-t border-white/5">
                  <span>Mês 1 (Criação)</span>
                  <span>Mês 2 (Config)</span>
                  <span>Mês 3 (SEO)</span>
                  <span>Mês 4 (Índice Top)</span>
                  <span>Mês Atuais (Ranqueados)</span>
                </div>
              </div>
              
              <p className="text-[11px] text-slate-400 italic text-center">
                *Nota: {active.subText}
              </p>
            </div>

            {/* Metrics cards Bento Grid inside right columns */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Box 1: Views */}
              <div className="bg-slate-950/80 p-5 rounded-2xl border border-white/5">
                <div className="flex justify-between items-center text-slate-400 text-xs mb-3">
                  <span>Visualizações</span>
                  <Users size={12} className="text-blue-400" />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl font-black text-white font-mono">{active.views}</span>
                  <span className="text-[10px] text-emerald-400 font-bold font-mono">{active.viewsGrow}</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-tight">Impressões no motor de busca e no mapa do Google.</p>
              </div>

              {/* Box 2: Calls */}
              <div className="bg-slate-950/80 p-5 rounded-2xl border border-white/5">
                <div className="flex justify-between items-center text-slate-400 text-xs mb-3">
                  <span>Ligações Diretas</span>
                  <PhoneCall size={12} className="text-rose-400" />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl font-black text-white font-mono">{active.calls}</span>
                  <span className="text-[10px] text-emerald-400 font-bold font-mono">{active.callsGrow}</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-tight">Clientes que discaram para a empresa via celular em um clique.</p>
              </div>

              {/* Box 3: Directions */}
              <div className="bg-slate-950/80 p-5 rounded-2xl border border-white/5">
                <div className="flex justify-between items-center text-slate-400 text-xs mb-3">
                  <span>Rotas Geradas</span>
                  <Compass size={12} className="text-emerald-400" />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl font-black text-white font-mono">{active.routes}</span>
                  <span className="text-[10px] text-emerald-400 font-bold font-mono">{active.routesGrow}</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-tight">Clientes que abriram o GPS para ir até o estabelecimento físico.</p>
              </div>

              {/* Box 4: Web */}
              <div className="bg-slate-950/80 p-5 rounded-2xl border border-white/5">
                <div className="flex justify-between items-center text-slate-400 text-xs mb-3">
                  <span>Cliques WhatsApp</span>
                  <Globe size={12} className="text-indigo-400" />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl font-black text-white font-mono">{active.web}</span>
                  <span className="text-[10px] text-emerald-400 font-bold font-mono">{active.webGrow}</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-tight">Direcionamento de leads qualificados para fechar no chat.</p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
