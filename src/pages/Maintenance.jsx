import React from 'react';
import { Sparkles } from 'lucide-react';

const Maintenance = () => {
  return (
    <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center bg-[#09090b]">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-xl px-6 text-center">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-10">
          <Sparkles className="w-3 h-3 mr-2" />
          Project Status
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white leading-tight">
          Still in <br />
          <span className="gradient-text">Development</span>
        </h1>
        
        <p className="text-gray-400 text-base md:text-lg mb-12 max-w-sm mx-auto leading-relaxed">
          I'm currently building <span className="text-white font-semibold">PixelPort</span>, 
          a simple and elegant portfolio builder.
        </p>

        <div className="flex flex-col items-center gap-4">
          <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent"></div>
          <div className="text-sm font-medium text-gray-300">
            Crafted with care by <span className="text-white font-bold underline decoration-primary/40 underline-offset-4 tracking-tight">Lester Bucag</span>
          </div>
        </div>

        <div className="mt-20 flex items-center justify-center gap-2 text-gray-600 text-[10px] font-bold uppercase tracking-widest">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50"></div>
          Work in Progress
        </div>
      </div>

      {/* Subtle Grid Background */}
      <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      </div>
    </div>
  );
};

export default Maintenance;
