import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Globe, Compass, ArrowUpRight, Search, Activity, Heart } from 'lucide-react';
import { NEIGHBORHOOD_STATS } from '../data';

export default function SEOMapa() {
  const [hoveredNeighborhood, setHoveredNeighborhood] = useState<string | null>(null);

  return (
    <section id="seo-mapa" className="py-20 md:py-28 relative overflow-hidden bg-radial-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Local SEO Text content */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono block">
              Sua Empresa no Topo do Rio
            </span>
            
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Especialistas em Google Meu Negócio no Rio de Janeiro
            </h2>
            
            <p className="text-slate-300 text-sm leading-relaxed">
              A <strong>Brasils Agência Digital</strong> é a parceira estratégica ideal para empresas nas regiões mais competitivas da capital fluminense. Posicionamos negócios locais para capturarem chamadas e visitas qualificadas de forma perfeitamente georreferenciada.
            </p>

            <div className="p-5 rounded-2xl bg-slate-900 border border-white/5 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Search size={14} className="text-blue-400" />
                Buscas de Proximidade Ativas:
              </h4>
              
              <div className="space-y-3.5">
                {NEIGHBORHOOD_STATS.map((item) => (
                  <div 
                    key={item.name}
                    onMouseEnter={() => setHoveredNeighborhood(item.name)}
                    onMouseLeave={() => setHoveredNeighborhood(null)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                      hoveredNeighborhood === item.name 
                        ? 'bg-slate-950 border-blue-500/20' 
                        : 'bg-transparent border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <MapPin size={12} className="text-blue-400" />
                      <span className="text-xs text-slate-300 font-semibold">{item.name}</span>
                    </div>
                    <div className="text-right flex items-center gap-3">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-mono">+{item.searches.toLocaleString('pt-BR')} buscas/mês</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full font-mono">
                        +{item.growth}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed italic">
              <strong>Área preferencial de cobertura do algoritmo GMB:</strong> Rio de Janeiro, Vila Isabel, Tijuca, Grajaú, Maracanã, Centro RJ e região metropolitana.
            </p>
          </div>

          {/* Right Column: High-tech custom styled Maps display representation */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900/60 border border-white/5 rounded-3xl p-4 sm:p-6 shadow-2xl relative overflow-hidden min-h-[420px] flex flex-col justify-between">
              
              {/* Internal decorative glass box */}
              <div className="absolute inset-0 bg-radial-grid opacity-30 pointer-events-none" />
              
              {/* Header inside mockup */}
              <div className="relative z-10 flex justify-between items-center bg-slate-950/80 p-3 rounded-2xl border border-white/5 mb-4">
                <div className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-emerald-400 animate-spin" />
                  <div>
                    <h4 className="text-xs font-bold text-white leading-none">Status de Indexação Regional</h4>
                    <span className="text-[9px] text-slate-500 font-mono">GOOGLE GEOTARGETING ACTIVE</span>
                  </div>
                </div>
                <div className="px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-[9px] font-bold text-blue-400">
                  ZONA NORTE & CENTRO
                </div>
              </div>

              {/* Geographic custom grid canvas simulation with Pins representing neighborhoods */}
              <div className="relative flex-1 bg-slate-950 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center p-8">
                
                {/* Background Grid decorative line representation */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px]" />

                {/* Animated visual Radar sweeps */}
                <span className="absolute h-60 w-60 rounded-full border border-blue-500/5 animate-ping opacity-20 pointer-events-none" />
                <span className="absolute h-40 w-40 rounded-full border border-blue-500/10 animate-pulse pointer-events-none" />

                {/* Simulated custom pins coordinates */}
                <div className="relative w-full h-48">
                  
                  {/* Pin 1: Brasils Agência Digital center office */}
                  <div className="absolute top-[45%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-20 hover:scale-110 transition-transform">
                    <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-blue-600 text-[10px] font-black text-white px-3 py-1 rounded-full border border-white shadow-xl whitespace-nowrap tracking-wide leading-none select-none">
                      📍 BRASILS AGÊNCIA
                    </span>
                    <span className="absolute inline-flex h-8 w-8 rounded-full bg-blue-400/30 -left-1 -top-1 animate-ping" />
                    <div className="h-6 w-6 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center shadow-lg cursor-pointer">
                      <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                    </div>
                  </div>

                  {/* Pin 2: Tijuca */}
                  <div className="absolute top-[20%] left-[25%] opacity-65 hover:opacity-100 transition-opacity">
                    <span className="text-[8px] text-slate-400 block mb-0.5 text-center font-bold">Tijuca</span>
                    <div className="h-3 w-3 rounded-full bg-cyan-500 border border-white flex items-center justify-center mx-auto" />
                  </div>

                  {/* Pin 3: Vila Isabel */}
                  <div className="absolute top-[30%] left-[75%] opacity-65 hover:opacity-100 transition-opacity">
                    <span className="text-[8px] text-slate-400 block mb-0.5 text-center font-bold">Vila Isabel</span>
                    <div className="h-3 w-3 rounded-full bg-cyan-500 border border-white flex items-center justify-center mx-auto" />
                  </div>

                  {/* Pin 4: Centro RJ */}
                  <div className="absolute top-[75%] left-[35%] opacity-65 hover:opacity-100 transition-opacity">
                    <span className="text-[8px] text-slate-400 block mb-0.5 text-center font-bold">Centro RJ</span>
                    <div className="h-3 w-3 rounded-full bg-indigo-500 border border-white flex items-center justify-center mx-auto" />
                  </div>

                  {/* Pin 5: Maracanã */}
                  <div className="absolute top-[65%] left-[80%] opacity-65 hover:opacity-100 transition-opacity">
                    <span className="text-[8px] text-slate-400 block mb-0.5 text-center font-bold">Maracanã</span>
                    <div className="h-3 w-3 rounded-full bg-indigo-500 border border-white flex items-center justify-center mx-auto" />
                  </div>

                </div>

                <div className="absolute bottom-3 left-3 bg-slate-900/90 py-1.5 px-3 rounded-lg border border-white/5 flex items-center gap-1.5 text-[10px] text-slate-400">
                  <Activity size={10} className="text-emerald-400" />
                  <span>Indexação Geográfica Otimizada RJ</span>
                </div>

              </div>

              {/* Bottom SEO micro notes block */}
              <p className="text-[9.5px] text-slate-500 text-center font-mono mt-4">
                ESTRATÉGIA HOMOLOGADA COM SERVIDORES DNS LOCAIS E COORDENADAS PRECISAS
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
