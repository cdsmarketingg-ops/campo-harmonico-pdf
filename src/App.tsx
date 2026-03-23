/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { Printer, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { generateHarmonicFields } from './musicData';
import Cover from './components/Cover';
import KeySection from './components/KeySection';
import StudyTips from './components/StudyTips';

export default function App() {
  const fields = useMemo(() => generateHarmonicFields(), []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 print:p-0 print:bg-white">
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handlePrint}
        className="fixed bottom-8 right-8 z-50 bg-emerald-600 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 no-print hover:bg-emerald-700 transition-colors"
        title="Gerar PDF / Imprimir"
      >
        <Printer size={24} />
        <span className="font-bold text-sm pr-2">Gerar PDF</span>
      </motion.button>

      {/* Main Content Container */}
      <div className="flex flex-col items-center">
        {/* Cover Page */}
        <Cover />

        {/* Study Tips Page */}
        <StudyTips />

        {/* Harmonic Field Pages for each key */}
        {fields.map((field) => (
          <KeySection key={field.key} field={field} />
        ))}
      </div>

      {/* Print Instructions Overlay (Mobile/Desktop only) */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-6 py-3 rounded-full shadow-lg border border-slate-200 flex items-center gap-3 no-print">
        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
        <p className="text-xs font-semibold text-slate-600">
          Otimizado para impressão A4. Use <kbd className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-300">Ctrl + P</kbd> ou o botão.
        </p>
      </div>
    </div>
  );
}
