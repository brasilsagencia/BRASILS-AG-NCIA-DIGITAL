import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTopLeft() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      // Calculate scroll progress percentage
      if (docHeight > 0) {
        const progress = (scrollTop / docHeight) * 100;
        setScrollProgress(progress);
      }

      // Show button only when scrolled down more than 350px
      if (scrollTop > 350) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // SVG Circle stroke dash math
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: -20, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -20, scale: 0.8 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-6 left-6 z-50 pointer-events-auto"
          id="scroll-to-top-container"
        >
          <button
            onClick={scrollToTop}
            id="scroll-to-top-btn"
            className="relative flex items-center justify-center h-14 w-14 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-white/5 hover:border-blue-500/30 text-slate-300 hover:text-white shadow-2xl transition-all cursor-pointer group active:scale-90"
            aria-label="Voltar para o Topo"
          >
            {/* SVG Progress Ring */}
            <svg className="absolute -rotate-90 w-full h-full p-1 pointer-events-none" viewBox="0 0 48 48">
              {/* Background tracking circle */}
              <circle
                cx="24"
                cy="24"
                r={radius}
                className="stroke-slate-800/60"
                strokeWidth="2.5"
                fill="transparent"
              />
              {/* Dynamic scroll progress indicator */}
              <circle
                cx="24"
                cy="24"
                r={radius}
                className="stroke-blue-500 transition-all duration-100"
                strokeWidth="2.5"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>

            {/* Glowing active state element */}
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>

            {/* Micro tooltip displayed on hover */}
            <span className="absolute left-16 bg-slate-900 text-[10px] text-zinc-200 px-2.5 py-1 rounded-lg border border-white/10 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-mono tracking-tight font-semibold">
              Voltar ao TOPO ({Math.round(scrollProgress)}%)
            </span>

            {/* Center icon ArrowUp */}
            <ArrowUp className="h-5 w-5 stroke-[2.5] relative z-10 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
