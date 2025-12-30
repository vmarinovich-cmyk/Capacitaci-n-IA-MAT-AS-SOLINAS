
import React from 'react';

const NextStepsSlide: React.FC = () => {
  return (
    <div className="h-full w-full flex bg-[#0a0c10] slide-enter">
      {/* Left Panel */}
      <div className="w-1/3 border-r border-white/5 flex flex-col items-center justify-center p-12 bg-gradient-to-b from-[#0a0c10] to-[#0e1217]">
        <div className="w-24 h-24 bg-[#1a1d23] rounded-2xl flex items-center justify-center mb-8">
           <svg className="w-12 h-12 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm-9-7L8.5 11.5 12 15l6-6-1.41-1.41L12 12.17z" />
           </svg>
        </div>
        <h2 className="text-4xl font-bold mb-2 text-center">Próximos Pasos</h2>
        <p className="text-gray-500 uppercase tracking-widest text-sm font-semibold">Onboarding</p>
      </div>

      {/* Right Panel */}
      <div className="flex-1 p-24 flex flex-col justify-center relative">
        <div className="space-y-16">
          
          {/* Step 1 */}
          <div className="flex items-start group">
            <div className="flex flex-col items-center mr-8">
              <div className="w-12 h-12 bg-cyan-400 rounded-full flex items-center justify-center text-black font-bold z-10">1</div>
              <div className="w-0.5 h-16 bg-white/10 mt-2"></div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-bold">Diagnóstico Inicial</h3>
                <span className="text-red-400 text-xs font-bold uppercase tracking-widest bg-red-400/10 px-3 py-1 rounded border border-red-400/20">
                  Cierre: 07/01/2026
                </span>
              </div>
              <p className="text-gray-400 text-lg mb-4 max-w-xl">
                Completa el formulario de nivelación. <span className="text-cyan-400 font-semibold">Es obligatorio para participar.</span>
              </p>
              <button className="bg-white text-black px-6 py-3 rounded-xl font-bold flex items-center gap-3 hover:bg-gray-200 transition-colors uppercase text-sm tracking-wider">
                Formulario 
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start group">
            <div className="flex flex-col items-center mr-8">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-black font-bold z-10">2</div>
              <div className="w-0.5 h-16 bg-white/10 mt-2"></div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Validación de Proyectos</h3>
              <p className="text-gray-400 text-lg mb-4">Definición de casos de uso reales a trabajar.</p>
              <div className="bg-purple-900/30 text-purple-300 px-4 py-1 rounded-lg text-xs font-bold uppercase tracking-widest border border-purple-500/30 inline-block">
                Responsable: Líderes
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start group">
            <div className="flex flex-col items-center mr-8">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold z-10">3</div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Agenda de Sesiones</h3>
              <p className="text-gray-400 text-lg">Recibirás la cita en tu calendario según tu nivelación asignada.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default NextStepsSlide;
