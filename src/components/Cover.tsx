import React from 'react';
import { Music, Piano, BookOpen, ShieldCheck } from 'lucide-react';

const Cover: React.FC = () => {
  return (
    <div className="a4-page flex flex-col items-center justify-center text-center bg-white relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-4 bg-emerald-600" />
      <div className="absolute bottom-0 left-0 w-full h-4 bg-emerald-600" />
      
      <div className="mb-12 p-6 rounded-full bg-emerald-50 text-emerald-600">
        <Piano size={80} strokeWidth={1.5} />
      </div>

      <h1 className="text-6xl font-black text-slate-900 mb-4 tracking-tighter leading-none">
        CAMPOS<br />HARMÔNICOS
      </h1>
      
      <div className="w-24 h-1.5 bg-emerald-600 mb-8 rounded-full" />

      <h2 className="text-2xl font-bold text-slate-700 mb-2 uppercase tracking-[0.2em]">
        O Guia Definitivo
      </h2>
      <p className="text-lg text-slate-500 font-medium italic mb-16">
        Teoria, Prática e Visualização em Todos os Tons
      </p>

      <div className="grid grid-cols-3 gap-8 w-full max-w-md mb-24">
        <div className="flex flex-col items-center">
          <Music className="text-emerald-600 mb-2" size={24} />
          <span className="text-[10px] font-bold uppercase text-slate-400">12 Tons</span>
        </div>
        <div className="flex flex-col items-center">
          <BookOpen className="text-emerald-600 mb-2" size={24} />
          <span className="text-[10px] font-bold uppercase text-slate-400">Teoria Aplicada</span>
        </div>
        <div className="flex flex-col items-center">
          <ShieldCheck className="text-emerald-600 mb-2" size={24} />
          <span className="text-[10px] font-bold uppercase text-slate-400">Uso Educativo</span>
        </div>
      </div>

      <div className="mt-auto flex flex-col items-center gap-1">
        <span className="text-sm font-semibold text-slate-800">Autor: Eliab Campos Teclas</span>
        <span className="text-xs text-slate-400 font-medium">Ano: 2026</span>
      </div>

      <div className="mt-12 max-w-xs text-[9px] text-slate-400 leading-relaxed uppercase tracking-wider">
        Aviso de Direitos Autorais: Este material está protegido. O uso é permitido exclusivamente para fins educativos e pessoais. Proibida a venda ou distribuição comercial sem autorização.
      </div>
    </div>
  );
};

export default Cover;
