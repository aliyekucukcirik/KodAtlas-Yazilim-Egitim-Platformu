import React, { useState } from 'react';
import { CodeExample } from '../types';
import { Play, Copy, Check, Terminal } from 'lucide-react';

export const CodePlayground: React.FC<{ example: CodeExample }> = ({ example }) => {
  const [copied, setCopied] = useState(false);
  const [output, setOutput] = useState<string[] | null>(null);

  const handleCopy = () => {
    navigator.clipboard?.writeText(example.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const runCode = () => {
    if (!example.runnableJs) return;
    const logs: string[] = [];
    const customConsole = {
      log: (...args: unknown[]) => {
        logs.push(
          args
            .map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a)))
            .join(' ')
        );
      },
    };
    try {
      const fn = new Function('console', example.runnableJs);
      fn(customConsole);
      setOutput(logs.length > 0 ? logs : ['Kod başarıyla çalıştı (çıktı yok).']);
    } catch (err) {
      setOutput([`Hata: ${err instanceof Error ? err.message : String(err)}`]);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 overflow-hidden shadow-sm">
      <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs font-semibold text-slate-200">{example.title}</span>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-indigo-300">
            {example.language}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {example.runnableJs && (
            <button
              onClick={runCode}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
            >
              <Play className="w-3.5 h-3.5" />
              Kodu Çalıştır
            </button>
          )}
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Kopyalandı' : 'Kopyala'}
          </button>
        </div>
      </div>

      <pre className="p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed text-slate-100">
        <code>{example.code}</code>
      </pre>

      {output && (
        <div className="border-t border-slate-800 bg-black/60 px-4 py-3 font-mono text-xs">
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold mb-1.5">
            <Terminal className="w-3.5 h-3.5" />
            Canlı Konsol Çıktısı:
          </div>
          <div className="space-y-1 text-emerald-200/95">
            {output.map((line, i) => (
              <div key={i} className="whitespace-pre-wrap">
                <span className="text-slate-500 mr-2">&gt;</span>
                {line}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="px-4 py-3 bg-slate-900/70 border-t border-slate-800 text-xs text-slate-300 leading-relaxed">
        <strong className="text-indigo-300">Açıklama:</strong> {example.explanation}
      </div>
    </div>
  );
};
