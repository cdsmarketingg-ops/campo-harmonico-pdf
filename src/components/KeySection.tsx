import React from 'react';
import { HarmonicField } from '../musicData';
import ChordCard from './ChordCard';
import { Music } from 'lucide-react';

interface KeySectionProps {
  field: HarmonicField;
}

const KeySection: React.FC<KeySectionProps> = ({ field }) => {
  return (
    <div className="flex flex-col w-full">
      {/* Major Section */}
      <div className="a4-page page-break flex flex-col">
        <header className="border-b-2 border-emerald-600 pb-4 mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Tonalidade: <span className="text-emerald-600">{field.key} Maior</span>
            </h2>
            <p className="text-slate-500 text-sm font-medium">Guia Mestre de Campos Harmônicos</p>
          </div>
          <Music className="text-emerald-600 w-8 h-8 opacity-20" />
        </header>

        <section className="flex-grow">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-6 w-1 bg-emerald-600 rounded-full" />
            <h3 className="text-xl font-bold text-slate-800">Campo Harmônico Maior</h3>
          </div>
          <div className="flex flex-col gap-2">
            {field.major.map((chord, i) => (
              <ChordCard key={i} chord={chord} />
            ))}
          </div>
        </section>

        <footer className="mt-8 pt-4 border-t border-slate-100 flex justify-between text-[10px] text-slate-400 font-medium uppercase tracking-widest">
          <span>Eliab Campos Teclas © 2026</span>
          <span>Página de Referência - {field.key} Maior</span>
        </footer>
      </div>

      {/* Minor Section */}
      <div className="a4-page page-break flex flex-col">
        <header className="border-b-2 border-emerald-600 pb-4 mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Tonalidade: <span className="text-emerald-600">{field.key} Menor</span>
            </h2>
            <p className="text-slate-500 text-sm font-medium">Guia Mestre de Campos Harmônicos</p>
          </div>
          <Music className="text-emerald-600 w-8 h-8 opacity-20" />
        </header>

        <section className="flex-grow">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-6 w-1 bg-emerald-600 rounded-full" />
            <h3 className="text-xl font-bold text-slate-800">Campo Harmônico Menor Natural</h3>
          </div>
          <div className="flex flex-col gap-2">
            {field.minor.map((chord, i) => (
              <ChordCard key={i} chord={chord} />
            ))}
          </div>
        </section>

        <footer className="mt-8 pt-4 border-t border-slate-100 flex justify-between text-[10px] text-slate-400 font-medium uppercase tracking-widest">
          <span>Eliab Campos Teclas © 2026</span>
          <span>Página de Referência - {field.key} Menor</span>
        </footer>
      </div>
    </div>
  );
};

export default KeySection;
