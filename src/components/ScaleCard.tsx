import React from 'react';
import { ScaleInfo } from '../musicData';
import Keyboard from './Keyboard';

interface ScaleCardProps {
  scale: ScaleInfo;
}

const ScaleCard: React.FC<ScaleCardProps> = ({ scale }) => {
  const isMode = scale.type === 'Modo';
  const accentColor = isMode ? 'text-cobalt' : 'text-blue-600';
  
  return (
    <div className="flex flex-col md:flex-row items-center gap-4 p-3 border border-slate-200 rounded-xl bg-white shadow-sm mb-3 break-inside-avoid overflow-hidden">
      <div className="flex flex-col items-center md:items-start min-w-[160px]">
        <div className={`text-[9px] font-black ${accentColor} uppercase tracking-[0.2em] mb-0.5`}>
          {scale.type} • {scale.formula}
        </div>
        <div className="text-lg font-bold text-slate-900 leading-tight">
          {scale.name}
        </div>
      </div>
      <div className="flex-grow w-full overflow-hidden">
        <Keyboard highlightedNotes={scale.notes} rootNote={scale.root} />
      </div>
    </div>
  );
};

export default ScaleCard;
