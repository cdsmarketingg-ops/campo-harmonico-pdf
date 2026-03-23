import React from 'react';
import { ScaleGroup } from '../musicData';
import ScaleCard from './ScaleCard';
import { Music } from 'lucide-react';

interface ScaleSectionProps {
  group: ScaleGroup;
}

const ScaleSection: React.FC<ScaleSectionProps> = ({ group }) => {
  const isModes = group.title.includes('Modos');
  const accentColor = isModes ? 'border-cobalt' : 'border-blue-500';

  return (
    <div className="a4-page page-break flex flex-col">
      <header className={`border-b-2 ${accentColor} pb-4 mb-8 flex justify-between items-end`}>
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {group.title}
          </h2>
          <p className="text-slate-500 text-sm font-medium">Diccionario Visual de Escalas y Modos</p>
        </div>
        <Music className="text-cobalt w-8 h-8 opacity-20" />
      </header>

      <section className="flex-grow">
        <div className="flex flex-col gap-1">
          {group.scales.map((scale, i) => (
            <ScaleCard key={i} scale={scale} />
          ))}
        </div>
      </section>

      <footer className="mt-8 pt-4 border-t border-slate-100 flex justify-between text-[10px] text-slate-400 font-medium uppercase tracking-widest">
        <span>Eliab Campos Teclas © 2026</span>
        <span>{group.title}</span>
      </footer>
    </div>
  );
};

export default ScaleSection;
