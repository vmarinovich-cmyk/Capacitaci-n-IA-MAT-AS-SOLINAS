
import React from 'react';

const ObjectiveSlide: React.FC = () => {
  return (
    <div className="h-full w-full flex bg-[#0a0c10] slide-enter">
      {/* Left Panel */}
      <div className="w-1/3 border-r border-white/5 flex flex-col items-center justify-center p-12 bg-gradient-to-b from-[#0a0c10] to-[#0e1217]">
        <div className="w-24 h-24 bg-[#1a1d23] rounded-2xl flex items-center justify-center mb-8 shadow-inner">
           <svg className="w-12 h-12 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
              <circle cx="12" cy="12" r="9" />
           </svg>
        </div>
        <h2 className="text-4xl font-bold mb-2">Objetivo</h2>
        <p className="text-gray-500 uppercase tracking-widest text-sm font-semibold">Nuestra Visión</p>
      </div>

      {/* Right Panel */}
      <div className="flex-1 p-24 flex flex-col justify-center">
        <blockquote className="relative mb-16">
          <span className="absolute -top-10 -left-6 text-8xl text-white/5 font-serif">“</span>
          <p className="text-3xl md:text-4xl font-semibold leading-snug">
            "Adoptar herramientas de IA para automatizar y optimizar tareas del día a día, impulsando eficiencia e innovación en cada rol."
          </p>
        </blockquote>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="bg-[#161b22] p-8 rounded-3xl border border-white/5 hover:border-cyan-400/30 transition-all group">
            <div className="w-12 h-12 bg-cyan-400/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-400/20">
               <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
               </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">Eficiencia Radical</h3>
            <p className="text-gray-400 leading-relaxed">
              Automatización de flujos de trabajo críticos para liberar potencial creativo.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#161b22] p-8 rounded-3xl border border-white/5 hover:border-purple-400/30 transition-all group">
            <div className="w-12 h-12 bg-purple-400/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-400/20">
               <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.691.31a2 2 0 01-1.78 0l-.691-.31a6 6 0 00-3.86-.517l-2.387.477a2 2 0 00-1.022.547l-.372 1.488a10.001 10.001 0 0011.032 11.032l1.488-.372a2 2 0 001.022-.547l1.127-1.127a2 2 0 00.547-1.022l.372-1.488a10.001 10.001 0 00-11.032-11.032l-1.488.372a2 2 0 00-1.022.547l-1.127 1.127z" />
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
               </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">Cultura de Innovación</h3>
            <p className="text-gray-400 leading-relaxed">
              Integrar herramientas generativas como socios en la toma de decisiones.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ObjectiveSlide;
