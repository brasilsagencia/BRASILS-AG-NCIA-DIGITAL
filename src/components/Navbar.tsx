import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Início', href: '#inicio' },
    { name: 'Benefícios', href: '#beneficios' },
    { name: 'Planos', href: '#planos' },
    { name: 'O Que Inclui', href: '#o-que-inclui' },
    { name: 'Resultados', href: '#resultados' },
    { name: 'Quem Somos', href: '#quem-somos' },
    { name: 'Contato', href: '#contato' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-3 bg-slate-950/85 backdrop-blur-md border-b border-white/5 shadow-2xl' 
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#inicio" className="flex items-center gap-2 group">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <span className="font-display font-bold text-white text-lg tracking-wider">B</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-white text-base tracking-tight leading-none group-hover:text-blue-400 transition-colors">
                BRASILS
              </span>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider">
                AGÊNCIA DIGITAL
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-1 bg-slate-900/60 p-1 rounded-full border border-white/5 backdrop-blur">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className="px-4 py-1.5 rounded-full text-xs text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </nav>

          {/* Call to Action Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contato"
              onClick={(e) => handleScrollTo(e, '#contato')}
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-semibold text-white rounded-full group bg-gradient-to-br from-blue-600 to-cyan-400 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-800 transition duration-300"
            >
              <span className="relative px-5 py-2 transition-all ease-in duration-75 bg-slate-950 rounded-full group-hover:bg-opacity-0">
                QUERO APARECER NO GOOGLE
              </span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-950/60 border border-transparent hover:border-white/5 transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-slate-950/95 border-b border-white/5 backdrop-blur-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className="block px-4 py-3 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-all text-center font-medium"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 border-t border-white/5">
                <a
                  href="#contato"
                  onClick={(e) => handleScrollTo(e, '#contato')}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-xs font-bold text-white hover:opacity-90 shadow-lg shadow-blue-500/20"
                >
                  QUERO APARECER NO GOOGLE
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
