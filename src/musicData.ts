
export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export type ChordType = 'Major' | 'Minor' | 'Diminished' | 'Maj7' | 'm7' | '7' | 'm7b5';

export interface ChordInfo {
  degree: string;
  name: string;
  notes: number[]; // Indices in NOTES array (0-11)
  type: ChordType;
  root: number; // The root note index
}

export interface HarmonicField {
  key: string;
  major: ChordInfo[];
  minor: ChordInfo[];
}

const getNoteIndex = (note: string) => NOTES.indexOf(note);

const getChordNotes = (rootIndex: number, intervals: number[]) => {
  return intervals.map(interval => (rootIndex + interval) % 12);
};

// Formulas (intervals in semitones)
const TRIAD_MAJ = [0, 4, 7];
const TRIAD_MIN = [0, 3, 7];
const TRIAD_DIM = [0, 3, 6];

const TETRAD_MAJ7 = [0, 4, 7, 11];
const TETRAD_M7 = [0, 3, 7, 10];
const TETRAD_7 = [0, 4, 7, 10];
const TETRAD_M7B5 = [0, 3, 6, 10];

export const generateHarmonicFields = (): HarmonicField[] => {
  return NOTES.map((key, index) => {
    // Major Scale Degrees: I, ii, iii, IV, V, vi, vii°
    const majorIntervals = [0, 2, 4, 5, 7, 9, 11];
    const majorDegrees = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
    const majorTypes: ChordType[] = ['Major', 'Minor', 'Minor', 'Major', 'Major', 'Minor', 'Diminished'];

    const majorField: ChordInfo[] = majorIntervals.map((interval, i) => {
      const root = (index + interval) % 12;
      const type = majorTypes[i];
      
      let formula = TRIAD_MAJ;
      if (type === 'Minor') formula = TRIAD_MIN;
      if (type === 'Diminished') formula = TRIAD_DIM;

      const rootName = NOTES[root];
      const chordName = type === 'Major' ? rootName : type === 'Minor' ? `${rootName}m` : `${rootName}dim`;

      return {
        degree: majorDegrees[i],
        name: chordName,
        notes: formula.map(f => (root + f) % 12),
        type: type,
        root: root
      };
    });

    // Natural Minor Scale Degrees: im, ii°, III, ivm, vm, VI, VII
    const minorIntervals = [0, 2, 3, 5, 7, 8, 10];
    const minorDegrees = ['im', 'ii°', 'III', 'ivm', 'vm', 'VI', 'VII'];
    const minorTypes: ChordType[] = ['Minor', 'Diminished', 'Major', 'Minor', 'Minor', 'Major', 'Major'];

    const minorField: ChordInfo[] = minorIntervals.map((interval, i) => {
      const root = (index + interval) % 12;
      const type = minorTypes[i];

      let formula = TRIAD_MIN;
      if (type === 'Major') formula = TRIAD_MAJ;
      if (type === 'Diminished') formula = TRIAD_DIM;

      const rootName = NOTES[root];
      const chordName = type === 'Major' ? rootName : type === 'Minor' ? `${rootName}m` : `${rootName}dim`;

      return {
        degree: minorDegrees[i],
        name: chordName,
        notes: formula.map(f => (root + f) % 12),
        type: type,
        root: root
      };
    });

    return {
      key,
      major: majorField,
      minor: minorField
    };
  });
};
