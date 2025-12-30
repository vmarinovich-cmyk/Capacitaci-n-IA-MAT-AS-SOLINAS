
import React from 'react';

const MethodologySlide: React.FC = () => {
  return (
    <div className="h-full w-full flex bg-[#0a0c10] slide-enter">
      {/* Left Panel */}
      <div className="w-1/3 border-r border-white/5 flex flex-col items-center justify-center p-12 bg-gradient-to-b from-[#0a0c10] to-[#0e1217]">
        <div className="w-24 h-24 bg-[#1a1d23] rounded-2xl flex items-center justify-center mb-8">
           <svg className="w-12 h-12 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
           </svg>
        </div>
        <h2 className="text-4xl font-bold mb-2">Metodología</h2>
        <p className="text-gray-500 uppercase tracking-widest text-sm font-semibold">Plan de Acción</p>
      </div>

      {/* Right Panel */}
      <div className="flex-1 p-20 flex flex-col justify-center gap-6 overflow-y-auto">
        <div className="grid grid-cols-2 gap-6">
          {/* Ubicacion */}
          <div className="bg-[#161b22] border border-cyan-400/20 p-6 rounded-3xl flex items-center space-x-6">
            <div className="w-16 h-16 bg-cyan-400 rounded-2xl flex items-center justify-center flex-shrink-0">
              <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
              </svg>
            </div>
            <div>
              <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-1">Ubicación</p>
              <h4 className="text-xl font-bold">Presencial (Oficinas fyo)</h4>
            </div>
          </div>

          {/* Capacitador */}
          <div className="bg-[#161b22] border border-purple-400/20 p-6 rounded-3xl flex items-center space-x-6">
            <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center flex-shrink-0">
              <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <div>
              <p className="text-purple-400 text-xs font-bold uppercase tracking-widest mb-1">Capacitador</p>
              <h4 className="text-xl font-bold">Matías Solinas (externo)</h4>
            </div>
          </div>
        </div>

        {/* Charla Técnica */}
        <div className="bg-[#161b22] p-8 rounded-3xl border border-white/5">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-2xl font-bold">Charla técnica: 2,5 hs</h3>
              <p className="text-gray-400 mt-1">Deep dive técnico en LLMs y prompts.</p>
            </div>
            <div className="bg-cyan-900/30 text-cyan-400 px-4 py-1 rounded-full text-xs font-bold border border-cyan-400/30 uppercase tracking-widest">
              Capacidad: 30 personas
            </div>
          </div>
        </div>

        {/* Practica */}
        <div className="bg-[#161b22] p-8 rounded-3xl border border-white/5">
          <h3 className="text-2xl font-bold">Práctica: 2 hs caso específico</h3>
          <p className="text-gray-400 mt-1 mb-6">Workshop interactivo resolviendo un caso real por niveles.</p>
          
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Básico', size: '10' },
              { label: 'Intermedio', size: '15' },
              { label: 'Avanzado', size: '30' }
            ].map((level) => (
              <div 
                key={level.label} 
                className="p-4 rounded-xl bg-purple-900/20 border border-purple-500/30 flex flex-col items-center"
              >
                <div className="text-purple-300 text-[10px] font-bold uppercase tracking-widest mb-1">
                  {level.label}
                </div>
                <div className="text-white font-bold text-lg">
                  {level.size} <span className="text-[10px] text-gray-500 uppercase">Personas</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MethodologySlide;
