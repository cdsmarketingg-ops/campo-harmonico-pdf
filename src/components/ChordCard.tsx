import React from 'react';
import { ChordInfo } from '../musicData';
import Keyboard from './Keyboard';

interface ChordCardProps {
  chord: ChordInfo;
}

const ChordCard: React.FC<ChordCardProps> = ({ chord }) => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-4 p-3 border border-slate-200 rounded-xl bg-white shadow-sm mb-3 break-inside-avoid overflow-hidden">
      <div className="flex flex-col items-center md:items-start min-w-[120px]">
        <div className="text-[9px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-0.5">
          Grau {chord.degree}
        </div>
        <div className="text-lg font-bold text-slate-900 leading-tight">
          {chord.name}
        </div>
      </div>
      <div className="flex-grow w-full overflow-hidden">
        <Keyboard highlightedNotes={chord.notes} rootNote={chord.root} />
      </div>
    </div>
  );
};

export default ChordCard;
