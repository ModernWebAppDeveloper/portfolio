import React from 'react';

export default function PortfolioHome() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-slate-950">
      
      {/* 1. HERO SECTION */}
      <header className="max-w-4xl mx-auto px-6 pt-24 pb-16 md:pt-32">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-sm font-medium mb-6 border border-teal-500/20">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
          Available for Immediate Contract Roles
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
          I build high-performance, type-safe <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">Next.js & TypeScript</span> applications.
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-8">
          Software Engineer with 4+ years of experience specializing in the modern React ecosystem. I bridge the gap between pixel-perfect layouts and scalable architecture.
        </p>
        <div className="flex flex-wrap gap-4">
          <a 
            href="https://github.com/ModernWebAppDeveloper" 
            target="_blank" 
            className="px-6 py-3 bg-white text-slate-950 font-semibold rounded-lg hover:bg-slate-200 transition-colors duration-200"
          >
            Review My GitHub
          </a>
          <a 
            href="#contact" 
            className="px-6 py-3 bg-slate-900 text-slate-300 font-semibold rounded-lg border border-slate-800 hover:bg-slate-800 hover:text-white transition-colors duration-200"
          >
            Get In Touch
          </a>
        </div>
      </header>

      <hr className="max-w-4xl mx-auto border-slate-900 px-6" />

      {/* 2. CORE SPECIALTIES (Replacing Project Cards for now) */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white mb-8">Engineering Principles & Stack Mastery</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-900 hover:border-slate-800 transition-colors">
            <h3 className="text-xl font-bold text-slate-200 mb-2">⚡ Advanced Frontend Architecture</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Deep expertise in Next.js App Router, React Server Components (RSC), and strict, type-safe TypeScript configuration. Focused on component modularity, eliminating unnecessary re-renders, and semantic HTML layouts.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-900 hover:border-slate-800 transition-colors">
            <h3 className="text-xl font-bold text-slate-200 mb-2">🎨 Modern UI Engineering</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Fluid, pixel-perfect layouts engineered using Tailwind CSS, Flexbox, and CSS Grid. Strong adherence to structured CSS methodologies to build maintainable, highly accessible design systems.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-900 hover:border-slate-800 transition-colors">
            <h3 className="text-xl font-bold text-slate-200 mb-2">🛠️ Backend Integration & Tooling</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Proficient in Linux environments, version control pipelines via Git/GitHub, and backend API routing. Actively implementing automated software testing practices and AI-assisted pair-programming pipelines to maximize velocity.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-900 hover:border-slate-800 transition-colors">
            <h3 className="text-xl font-bold text-slate-200 mb-2">⚙️ Production Optimization</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Focusing heavily on performance indicators: minimizing client-side JavaScript, managing bundle size distributions, and enforcing strict data structures and algorithm design patterns for code efficiency.
            </p>
          </div>
        </div>
      </main>

      {/* 3. FOOTER / CONTACT */}
      <footer id="contact" className="max-w-4xl mx-auto px-6 pt-8 pb-24 text-center border-t border-slate-950">
        <p className="text-slate-500 text-sm mb-4">Let's build something exceptional together.</p>
        <p className="text-slate-400 font-mono text-sm">[arun.jaiswal.w21@nsut.ac.in]</p>
      </footer>

    </div>
  );
}