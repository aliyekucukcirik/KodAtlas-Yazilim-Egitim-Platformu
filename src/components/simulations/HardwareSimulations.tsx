import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, StepForward, Power, Shuffle } from 'lucide-react';

// 1. CPU Fetch-Decode-Execute Cycle Simulator
const CPU_PROGRAM = [
  { addr: '0x00', op: 'LOAD', val: 12, desc: 'RAM’den 12 değerini Register A’ya yükle' },
  { addr: '0x01', op: 'ADD', val: 8, desc: 'ALU ile Register A’ya 8 ekle (12 + 8 = 20)' },
  { addr: '0x02', op: 'MUL', val: 3, desc: 'ALU ile Register A’yı 3 ile çarp (20 × 3 = 60)' },
  { addr: '0x03', op: 'STORE', val: 60, desc: 'Sonucu (60) RAM çıktı adresine yaz' },
];

const PHASES = ['FETCH (Getir)', 'DECODE (Çöz)', 'EXECUTE (Yürüt)'] as const;

export const CpuCycleSim: React.FC = () => {
  const [pc, setPc] = useState(0);
  const [phase, setPhase] = useState(0);
  const [regA, setRegA] = useState(0);
  const [ramOut, setRamOut] = useState<number | null>(null);
  const [running, setRunning] = useState(false);

  const stepForward = () => {
    if (pc >= CPU_PROGRAM.length) {
      setRunning(false);
      return;
    }
    const inst = CPU_PROGRAM[pc];
    if (phase < 2) {
      setPhase(phase + 1);
    } else {
      // Execute effect
      if (inst.op === 'LOAD') setRegA(inst.val);
      if (inst.op === 'ADD') setRegA((prev) => prev + inst.val);
      if (inst.op === 'MUL') setRegA((prev) => prev * inst.val);
      if (inst.op === 'STORE') setRamOut(regA);

      if (pc + 1 < CPU_PROGRAM.length) {
        setPc(pc + 1);
        setPhase(0);
      } else {
        setPc(CPU_PROGRAM.length);
        setRunning(false);
      }
    }
  };

  const reset = () => {
    setRunning(false);
    setPc(0);
    setPhase(0);
    setRegA(0);
    setRamOut(null);
  };

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(stepForward, 1000);
    return () => clearInterval(timer);
  });

  const currentInst = CPU_PROGRAM[Math.min(pc, CPU_PROGRAM.length - 1)];
  const finished = pc >= CPU_PROGRAM.length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => (finished ? reset() : setRunning(!running))}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {finished ? 'Baştan Başlat' : running ? 'Duraklat' : 'Otomatik Çalıştır'}
          </button>
          <button
            onClick={stepForward}
            disabled={finished}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 disabled:opacity-40 text-sm font-medium transition"
          >
            <StepForward className="w-4 h-4" />
            Adım İlerle
          </button>
          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm transition"
          >
            <RotateCcw className="w-4 h-4" />
            Sıfırla
          </button>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono">
          {PHASES.map((p, idx) => (
            <span
              key={p}
              className={`px-2.5 py-1 rounded-full font-semibold transition ${
                !finished && phase === idx
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-200/80 dark:bg-slate-800 text-slate-500'
              }`}
            >
              {p}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* RAM */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3">
            RAM Bellek (Komutlar & Çıktı)
          </div>
          <div className="space-y-2 font-mono text-xs">
            {CPU_PROGRAM.map((inst, i) => {
              const active = !finished && pc === i;
              return (
                <div
                  key={inst.addr}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg border transition ${
                    active
                      ? 'bg-blue-500/15 border-blue-500 text-blue-700 dark:text-blue-300 font-bold'
                      : i < pc
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-500'
                      : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <span>{inst.addr}</span>
                  <span>
                    {inst.op} {inst.val}
                  </span>
                  <span className="text-[10px] opacity-75">
                    {active ? '← FETCH' : i < pc ? '✓ Bitti' : 'Bekliyor'}
                  </span>
                </div>
              );
            })}
            <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">0xFF (Çıktı Adresi)</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">
                {ramOut !== null ? ramOut : '—'}
              </span>
            </div>
          </div>
        </div>

        {/* CPU */}
        <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/5 p-4 flex flex-col justify-between">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
            CPU (Merkezi İşlem Birimi)
          </div>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className={`p-3 rounded-lg border transition ${!finished && phase === 0 ? 'border-indigo-500 bg-indigo-500/15' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950'}`}>
              <div className="text-[11px] text-slate-500">Program Sayacı (PC)</div>
              <div className="text-lg font-mono font-bold">{finished ? 'HALT' : currentInst.addr}</div>
            </div>
            <div className={`p-3 rounded-lg border transition ${!finished && phase === 2 ? 'border-amber-500 bg-amber-500/15' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950'}`}>
              <div className="text-[11px] text-slate-500">Register A (Akümülatör)</div>
              <div className="text-lg font-mono font-bold text-indigo-600 dark:text-indigo-400">{regA}</div>
            </div>
            <div className={`p-3 rounded-lg border transition ${!finished && phase === 1 ? 'border-violet-500 bg-violet-500/15' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950'}`}>
              <div className="text-[11px] text-slate-500">Kontrol Birimi (CU)</div>
              <div className="text-sm font-mono font-bold">
                {finished ? 'TAMAMLANDI' : `${currentInst.op} ${currentInst.val}`}
              </div>
            </div>
            <div className={`p-3 rounded-lg border transition ${!finished && phase === 2 ? 'border-emerald-500 bg-emerald-500/15' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950'}`}>
              <div className="text-[11px] text-slate-500">ALU Durumu</div>
              <div className="text-sm font-semibold">
                {finished ? 'Boşta' : phase === 2 ? 'Hesaplıyor...' : 'Hazır'}
              </div>
            </div>
          </div>
          <div className="text-xs px-3 py-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
            <strong>Anlık İşlem:</strong>{' '}
            {finished
              ? 'Tüm komutlar yürütüldü! Sonuç (60) RAM’e yazıldı.'
              : `${PHASES[phase]} — ${currentInst.desc}`}
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. RAM & 8-Bit Binary Interactive Visualizer
export const RamBinarySim: React.FC = () => {
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]); // 'A' = 65
  const [powerOn, setPowerOn] = useState(true);
  const [ssdSaved, setSsdSaved] = useState<number>(65);

  const weights = [128, 64, 32, 16, 8, 4, 2, 1];
  const decimal = powerOn ? bits.reduce((acc, b, i) => acc + b * weights[i], 0) : 0;
  const hex = '0x' + decimal.toString(16).toUpperCase().padStart(2, '0');
  const ascii = decimal >= 32 && decimal <= 126 ? String.fromCharCode(decimal) : 'Kontrol Karakteri';

  const toggleBit = (index: number) => {
    if (!powerOn) return;
    setBits((prev) => prev.map((b, i) => (i === index ? (b === 1 ? 0 : 1) : b)));
  };

  const setPreset = (val: number) => {
    setPowerOn(true);
    const bin = val.toString(2).padStart(8, '0').split('').map(Number);
    setBits(bin);
  };

  const togglePower = () => {
    if (powerOn) {
      setPowerOn(false);
      setBits([0, 0, 0, 0, 0, 0, 0, 0]);
    } else {
      setPowerOn(true);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-slate-500 mr-1">Hızlı Örnek:</span>
          {[
            { label: "'A' (65)", val: 65 },
            { label: "'K' (75)", val: 75 },
            { label: "'7' (55)", val: 55 },
            { label: 'Max (255)', val: 255 },
          ].map((p) => (
            <button
              key={p.label}
              onClick={() => setPreset(p.val)}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-200 dark:bg-slate-800 hover:bg-indigo-500 hover:text-white transition"
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSsdSaved(decimal)}
            disabled={!powerOn}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white transition"
          >
            SSD’ye Kaydet
          </button>
          <button
            onClick={togglePower}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              powerOn
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            <Power className="w-3.5 h-3.5" />
            {powerOn ? 'Elektriği Kes (RAM Testi)' : 'Bilgisayarı Aç'}
          </button>
        </div>
      </div>

      {/* 8 Bit Switch Board */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {bits.map((bit, i) => (
          <button
            key={i}
            onClick={() => toggleBit(i)}
            disabled={!powerOn}
            className={`p-3 rounded-xl border-2 text-center transition-all ${
              !powerOn
                ? 'border-slate-300 dark:border-slate-800 bg-slate-200/50 dark:bg-slate-900 opacity-50 cursor-not-allowed'
                : bit === 1
                ? 'border-indigo-500 bg-indigo-600 text-white shadow-md shadow-indigo-500/20 -translate-y-0.5'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-400'
            }`}
          >
            <div className="text-[10px] opacity-75 font-mono mb-1">2^{7 - i} ({weights[i]})</div>
            <div className="text-2xl font-mono font-extrabold">{bit}</div>
            <div className="text-[10px] mt-1 opacity-75">{bit === 1 ? '5V (AÇIK)' : '0V'}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500">Onluk (Decimal)</div>
          <div className="text-2xl font-mono font-bold text-indigo-600 dark:text-indigo-400">{decimal}</div>
        </div>
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500">16’lık (Hex)</div>
          <div className="text-2xl font-mono font-bold text-violet-600 dark:text-violet-400">{hex}</div>
        </div>
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500">ASCII Karakteri</div>
          <div className="text-2xl font-mono font-bold text-sky-600 dark:text-sky-400">
            {powerOn ? (ascii.length === 1 ? `'${ascii}'` : '—') : 'SİLİNDİ'}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
          <div className="text-xs text-emerald-700 dark:text-emerald-400">SSD (Kalıcı Disk)</div>
          <div className="text-2xl font-mono font-bold text-emerald-700 dark:text-emerald-300">
            {ssdSaved} ({ssdSaved >= 32 && ssdSaved <= 126 ? `'${String.fromCharCode(ssdSaved)}'` : '—'})
          </div>
        </div>
      </div>
      {!powerOn && (
        <div className="text-xs text-rose-600 dark:text-rose-400 bg-rose-500/10 border border-rose-500/25 px-3 py-2 rounded-lg">
          Elektrik kesildiğinde RAM’deki tüm bitler sıfırlandı (Geçici Bellek). Ancak SSD’ye kaydettiğiniz değer ({ssdSaved}) korundu!
        </div>
      )}
    </div>
  );
};

// 3. Algorithm Sorting (Bubble Sort) Step Visualizer
export const AlgorithmSortSim: React.FC = () => {
  const [arr, setArr] = useState<number[]>([64, 25, 82, 14, 48, 91, 33, 52]);
  const [comparing, setComparing] = useState<[number, number] | null>(null);
  const [sortedFrom, setSortedFrom] = useState<number>(8);
  const [steps, setSteps] = useState(0);
  const [running, setRunning] = useState(false);
  const [iIdx, setIIdx] = useState(0);
  const [jIdx, setJIdx] = useState(0);

  const shuffle = () => {
    setRunning(false);
    const next = Array.from({ length: 8 }, () => Math.floor(Math.random() * 85) + 12);
    setArr(next);
    setComparing(null);
    setSortedFrom(8);
    setSteps(0);
    setIIdx(0);
    setJIdx(0);
  };

  const step = () => {
    if (iIdx >= arr.length - 1) {
      setSortedFrom(0);
      setComparing(null);
      setRunning(false);
      return;
    }
    const nextArr = [...arr];
    setComparing([jIdx, jIdx + 1]);
    setSteps((s) => s + 1);

    if (nextArr[jIdx] > nextArr[jIdx + 1]) {
      const tmp = nextArr[jIdx];
      nextArr[jIdx] = nextArr[jIdx + 1];
      nextArr[jIdx + 1] = tmp;
      setArr(nextArr);
    }

    if (jIdx + 1 < arr.length - 1 - iIdx) {
      setJIdx(jIdx + 1);
    } else {
      setSortedFrom(arr.length - 1 - iIdx);
      setIIdx(iIdx + 1);
      setJIdx(0);
    }
  };

  useEffect(() => {
    if (!running) return;
    const t = setInterval(step, 350);
    return () => clearInterval(t);
  });

  const isDone = sortedFrom === 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setRunning(!running)}
            disabled={isDone}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-sm font-semibold transition"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {running ? 'Duraklat' : 'Sıralamayı Başlat'}
          </button>
          <button
            onClick={step}
            disabled={isDone}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 disabled:opacity-40 text-sm font-medium transition"
          >
            <StepForward className="w-4 h-4" />
            Tek Adım
          </button>
          <button
            onClick={shuffle}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm transition"
          >
            <Shuffle className="w-4 h-4" />
            Karıştır
          </button>
        </div>
        <div className="text-xs font-mono text-slate-600 dark:text-slate-400">
          Karşılaştırma Adımı: <strong>{steps}</strong> • Karmaşıklık: <strong>O(n²)</strong>
        </div>
      </div>

      <div className="h-48 flex items-end justify-center gap-2 sm:gap-3 p-4 rounded-xl bg-slate-100 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
        {arr.map((val, idx) => {
          const isComp = comparing && (comparing[0] === idx || comparing[1] === idx);
          const isSorted = idx >= sortedFrom;
          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <span className="text-xs font-mono font-bold">{val}</span>
              <div
                style={{ height: `${val}%` }}
                className={`w-full max-w-[44px] rounded-t-lg transition-all duration-300 ${
                  isSorted
                    ? 'bg-emerald-500'
                    : isComp
                    ? 'bg-amber-500 shadow-lg shadow-amber-500/30'
                    : 'bg-indigo-500/80'
                }`}
              />
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-indigo-500" /> Sırasız</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-500" /> Karşılaştırılan İkili</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-500" /> Kesinleşmiş (Sıralı)</span>
      </div>
    </div>
  );
};
