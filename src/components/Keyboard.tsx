import React from 'react';

interface KeyboardProps {
  highlightedNotes: number[]; // Indices 0-11
  rootNote: number; // The root note index 0-11
}

const Keyboard: React.FC<KeyboardProps> = ({ highlightedNotes, rootNote }) => {
  // We'll show 21 keys (1.75 octaves) to save space and fit A4
  const keys = Array.from({ length: 21 }, (_, i) => i);
  
  const isBlackKey = (index: number) => {
    const pos = index % 12;
    return [1, 3, 6, 8, 10].includes(pos);
  };

  return (
    <div className="flex items-start justify-center h-16 w-full overflow-hidden select-none shadow-inner rounded-md bg-slate-100 p-1 border border-slate-200">
      <div className="flex relative">
        {keys.map((i) => {
          const noteIndex = i % 12;
          const isActive = highlightedNotes.includes(noteIndex);
          const black = isBlackKey(i);
          const isRoot = noteIndex === rootNote;

          return (
            <div
              key={i}
              className={`
                key ${black ? 'black-key' : 'white-key'} 
                ${isActive ? 'key-active' : ''}
                flex items-end justify-center pb-1
              `}
            >
              {isActive && isRoot && (
                <div className={`w-1.5 h-1.5 rounded-full ${black ? 'bg-white' : 'bg-amber-900'} opacity-50 mb-0.5`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Keyboard;
