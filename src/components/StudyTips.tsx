import React from 'react';
import { Lightbulb, Target, BrainCircuit, Headphones } from 'lucide-react';

const StudyTips: React.FC = () => {
  return (
    <div className="a4-page page-break flex flex-col">
      <header className="border-b-2 border-emerald-600 pb-4 mb-8">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Dicas de Estudo e <span className="text-emerald-600">Aplicação</span>
        </h2>
        <p className="text-slate-500 text-sm font-medium">Fundamentos Teóricos para o Tecladista Moderno</p>
      </header>

      <div className="grid grid-cols-1 gap-8">
        <section className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <Target className="text-emerald-600" />
            <h3 className="text-xl font-bold text-slate-800">Progressões Comuns</h3>
          </div>
          <ul className="space-y-4 text-sm text-slate-600">
            <li>
              <strong className="text-slate-800">II - V - I:</strong> A progressão mais importante no Jazz e na música popular. 
              Em Dó Maior: <code className="bg-white px-2 py-1 rounded border">Dm - G - C</code>.
            </li>
            <li>
              <strong className="text-slate-800">I - VI - IV - V:</strong> A base de milhares de canções pop. 
              Em Dó Maior: <code className="bg-white px-2 py-1 rounded border">C - Am - F - G</code>.
            </li>
            <li>
              <strong className="text-slate-800">I - V - VI - IV:</strong> Outra variante pop extremamente comum. 
              Em Dó Maior: <code className="bg-white px-2 py-1 rounded border">C - G - Am - F</code>.
            </li>
          </ul>
        </section>

        <section className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Headphones className="text-emerald-600" />
            <h3 className="text-xl font-bold text-slate-800">Treinamento Auditivo</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Para "tirar músicas de ouvido", identifique primeiro a tonalidade. Uma vez que você saiba o tom, 
            limite suas opções aos 7 acordes do campo harmônico. A maioria das músicas populares 
            não sai desses graus.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-50 p-4 rounded-xl">
              <span className="text-xs font-bold text-emerald-700 uppercase block mb-1">Dica 1</span>
              <p className="text-xs text-emerald-900">Cante as escalas enquanto toca os acordes para internalizar o som de cada grau.</p>
            </div>
            <div className="bg-emerald-50 p-4 rounded-xl">
              <span className="text-xs font-bold text-emerald-700 uppercase block mb-1">Dica 2</span>
              <p className="text-xs text-emerald-900">Preste atenção ao baixo; ele geralmente toca a fundamental do acorde no primeiro tempo.</p>
            </div>
          </div>
        </section>

        <section className="bg-slate-900 text-white p-8 rounded-2xl relative overflow-hidden">
          <BrainCircuit className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5" />
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="text-emerald-400" />
            <h3 className="text-xl font-bold">Como usar este guia</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Não tente memorizar tudo de uma vez. Escolha um tom por semana. 
            Toque o campo harmônico em ordem ascendente e descendente. Visualize as formas no teclado mostradas em cada página.
            A chave é a repetição e a aplicação prática em músicas reais.
          </p>
        </section>
      </div>

      <footer className="mt-auto pt-8 border-t border-slate-100 flex justify-between text-[10px] text-slate-400 font-medium uppercase tracking-widest">
        <span>Eliab Campos Teclas © 2026</span>
        <span>Seção Teórica</span>
      </footer>
    </div>
  );
};

export default StudyTips;
