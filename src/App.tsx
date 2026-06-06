import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Educational from './components/Educational';
import Benefits from './components/Benefits';
import WhatWeInclude from './components/WhatWeInclude';
import Planos from './components/Planos';
import Resultados from './components/Resultados';
import Sobre from './components/Sobre';
import SEOMapa from './components/SEO_Mapa';
import FAQ from './components/FAQ';
import Contato from './components/Contato';
import Footer from './components/Footer';
import ScrollToTopLeft from './components/ScrollToTopLeft';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans select-none overflow-x-hidden selection:bg-blue-600/50 selection:text-white">
      {/* Superior Menu Fixo floating glassmorphism navbar */}
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section with interactive mock displays and dual view switcher */}
        <Hero />

        {/* What is Google Meu Negócio explainers with interactive Slider */}
        <Educational />

        {/* Benefits Grid representation */}
        <Benefits />

        {/* Dynamic configuration features checklist categorized */}
        <WhatWeInclude />

        {/* 3 Price package tier cards with installment toggle */}
        <Planos />

        {/* Animated dynamic data simulation results dashboard */}
        <Resultados />

        {/* Company presentation and history */}
        <Sobre />

        {/* SEO Coverage Maps with coordinates routing */}
        <SEOMapa />

        {/* High performance accordion FAQ */}
        <FAQ />

        {/* Lead capture Form + floating whatsapp integration */}
        <Contato />
      </main>

      {/* Floating scroll progress indicator to go top on the left side of the screen */}
      <ScrollToTopLeft />

      {/* Styled navigational and legal footer */}
      <Footer />
    </div>
  );
}
