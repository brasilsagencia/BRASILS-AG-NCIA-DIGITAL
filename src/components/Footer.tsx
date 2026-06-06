import React from 'react';
import { Mail, Phone, MapPin, MessageSquare, ShieldCheck, Heart, ArrowUp, Send, MessageCircle, Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#070b13] border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-grid opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          
          {/* Column 1: Brand presentation */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <span className="font-display font-bold text-white text-base tracking-wider">B</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-white text-sm tracking-tight leading-none">
                  BRASILS
                </span>
                <span className="text-[9px] text-slate-400 font-mono tracking-wider">
                  AGÊNCIA DIGITAL
                </span>
              </div>
            </div>
            
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Especialistas gaúchos e cariocas em Google Meu Negócio, SEO Local, automações e presença digital. Nós colocamos seu comércio em evidência para quem quer comprar de você hoje.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-[10px] text-slate-500 font-mono">
                <ShieldCheck size={12} className="text-blue-500" />
                <span>Conformidade com Diretrizes do Google</span>
              </div>

              {/* Social Media Links Block */}
              <div className="flex items-center gap-3 pt-1">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="h-8 w-8 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:text-pink-500 hover:border-pink-500/20 hover:bg-pink-500/5 transition-all"
                  aria-label="Siga-nos no Instagram"
                >
                  <Instagram size={14} />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="h-8 w-8 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:text-blue-500 hover:border-blue-500/20 hover:bg-blue-500/5 transition-all"
                  aria-label="Curta no Facebook"
                >
                  <Facebook size={14} />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="h-8 w-8 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/20 hover:bg-cyan-400/5 transition-all"
                  aria-label="Nossos contatos no LinkedIn"
                >
                  <Linkedin size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Links Rápidos
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Início', href: '#inicio' },
                { name: 'Benefícios', href: '#beneficios' },
                { name: 'Planos', href: '#planos' },
                { name: 'Resultados', href: '#resultados' },
                { name: 'Quem Somos', href: '#quem-somos' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollToSection(e, link.href)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Coverage regions */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Cobertura SEO Local
            </h4>
            <ul className="space-y-2 text-[11px] text-slate-400">
              <li>• Rio de Janeiro (Geral)</li>
              <li>• Vila Isabel & Tijuca</li>
              <li>• Grajaú & Maracanã</li>
              <li>• Centro RJ & Zona Sul</li>
              <li>• Região Metropolitana & Franquias</li>
            </ul>
          </div>

          {/* Column 4: Contact details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Contato imediato
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Mail size={12} className="text-slate-500" />
                <a href="mailto:contato@brasilsagenciadigital.com.br" className="hover:text-blue-400 transition-colors">
                  contato@brasilsagenciadigital.com.br
                </a>
              </div>
              
              <div className="flex items-center gap-2">
                <MessageCircle size={12} className="text-[#25D366] fill-[#25D366]/10 animate-whatsapp-wiggle" />
                <a href="https://wa.me/5521990029982" target="_blank" rel="noreferrer" className="hover:text-[#25D366] transition-colors font-medium">
                  (21) 99002-9982
                </a>
              </div>

              <div className="flex items-start gap-2">
                <MapPin size={12} className="text-slate-500 shrink-0 mt-0.5" />
                <span>
                  Atendimento Digital • Rio de Janeiro, Brasil
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Sub-footer container */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 text-[11px] text-slate-500">
          
          <div className="space-y-1 text-center sm:text-left">
            <div>
              &copy; {currentYear} <strong>Brasils Agência Digital</strong>. Todos os direitos reservados.
            </div>
            <div className="text-[10px] text-slate-600 font-mono">
              CNPJ: 51.120.415/0001-30
            </div>
          </div>

          <div className="flex gap-4">
            <a href="#inicio" onClick={(e) => handleScrollToSection(e, '#inicio')} className="hover:text-slate-300 transition-colors">
              Políticas de Privacidade
            </a>
            <span className="text-slate-800">|</span>
            <a href="#inicio" onClick={(e) => handleScrollToSection(e, '#inicio')} className="hover:text-slate-300 transition-colors">
              Termos de Serviço
            </a>
          </div>

          {/* Scroll to Top button */}
          <button
            onClick={handleScrollToTop}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-400 hover:text-white transition-all cursor-pointer shadow-lg shadow-black/50"
            aria-label="Voltar para o Topo"
          >
            <ArrowUp size={12} />
          </button>

        </div>

      </div>
    </footer>
  );
}
