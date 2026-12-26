import React, { useState, useEffect } from 'react';
import { Zap, Trash2, Plus, ShieldCheck, ShieldAlert, Sparkles, Lock } from 'lucide-react';

// 7. Cache (Redis) Hit/Miss Simulator
export const CacheFlowSim: React.FC = () => {
  const [cache, setCache] = useState<Record<string, { ad: string; fiyat: string }>>({});
  const [logs, setLogs] = useState<Array<{ key: string; hit: boolean; ms: number }>>([]);

  const DB: Record<string, { ad: string; fiyat: string }> = {
    'urun:101': { ad: 'Kablosuz Kulaklık', fiyat: '2.490 TL' },
    'urun:102': { ad: 'Mekanik Klavye', fiyat: '1.850 TL' },
    'urun:103': { ad: '4K Monitör', fiyat: '11.900 TL' },
  };

  const fetchProduct = (key: string) => {
    const isHit = Boolean(cache[key]);
    if (isHit) {
      setLogs((prev) => [{ key, hit: true, ms: 2 }, ...prev.slice(0, 4)]);
    } else {
      setCache((prev) => ({ ...prev, [key]: DB[key] }));
      setLogs((prev) => [{ key, hit: false, ms: 125 }, ...prev.slice(0, 4)]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {Object.entries(DB).map(([key, item]) => (
          <button
            key={key}
            onClick={() => fetchProduct(key)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
          >
            <Zap className="w-3.5 h-3.5" />
            İste: {item.ad}
          </button>
        ))}
        <button
          onClick={() => {
            setCache({});
            setLogs([]);
          }}
          className="ml-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Trash2 className="w-3.5 h-3.5" /> Cache Temizle (Invalidate)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
          <div className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 mb-2">
            Redis Önbellek (RAM — ~2 ms)
          </div>
          {Object.keys(cache).length === 0 ? (
            <div className="text-xs text-slate-500 py-3">Önbellek boş. Bir ürüne tıklayın (ilk istek Cache Miss olacak).</div>
          ) : (
            <div className="space-y-1.5 font-mono text-xs">
              {Object.entries(cache).map(([k, v]) => (
                <div key={k} className="flex justify-between px-2.5 py-1.5 rounded bg-white dark:bg-slate-900 border border-emerald-500/20">
                  <span className="text-emerald-600 dark:text-emerald-400">{k}</span>
                  <span>{v.ad} ({v.fiyat})</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          <div className="text-xs font-bold uppercase text-slate-600 dark:text-slate-400 mb-2">
            Son İstek Günlüğü
          </div>
          {logs.length === 0 ? (
            <div className="text-xs text-slate-500 py-3">Aynı ürüne 2. kez tıklayarak hız farkını görün!</div>
          ) : (
            <div className="space-y-1.5 font-mono text-xs">
              {logs.map((l, idx) => (
                <div key={idx} className="flex items-center justify-between px-2.5 py-1.5 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <span>{l.key}</span>
                  <span className={l.hit ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-amber-600 dark:text-amber-400 font-bold'}>
                    {l.hit ? `CACHE HIT (${l.ms}ms)` : `CACHE MISS → DB (${l.ms}ms)`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 8. Message Queue (Producer -> Broker -> Consumer) Simulator
export const MessageQueueSim: React.FC = () => {
  const [queue, setQueue] = useState<string[]>([]);
  const [processed, setProcessed] = useState(0);
  const [counter, setCounter] = useState(1);

  const enqueue = (amount: number) => {
    const newItems: string[] = [];
    for (let i = 0; i < amount; i++) {
      newItems.push(`Sipariş #${counter + i}`);
    }
    setCounter((c) => c + amount);
    setQueue((q) => [...q, ...newItems]);
  };

  useEffect(() => {
    if (queue.length === 0) return;
    const timer = setInterval(() => {
      setQueue((prev) => {
        if (prev.length === 0) return prev;
        setProcessed((p) => p + 1);
        return prev.slice(1);
      });
    }, 850);
    return () => clearInterval(timer);
  }, [queue.length]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => enqueue(1)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
        >
          <Plus className="w-3.5 h-3.5" /> +1 Sipariş Gönder
        </button>
        <button
          onClick={() => enqueue(5)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition"
        >
          <Zap className="w-3.5 h-3.5" /> 5x Trafik Patlaması!
        </button>
        <span className="ml-auto text-xs font-mono text-slate-600 dark:text-slate-400">
          Kuyrukta: <strong>{queue.length}</strong> • İşlenen: <strong className="text-emerald-600 dark:text-emerald-400">{processed}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div className="p-3 rounded-xl border border-indigo-500/30 bg-indigo-500/5 text-center flex flex-col justify-center">
          <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Producer (Sipariş API)</div>
          <div className="text-[11px] text-slate-500 mt-1">İsteği 20ms’de kuyruğa bırakır, kullanıcıyı bekletmez.</div>
        </div>

        <div className="p-3 rounded-xl border border-amber-500/40 bg-amber-500/5">
          <div className="text-xs font-bold text-amber-600 dark:text-amber-400 mb-2 text-center">
            Message Queue (FIFO Kuyruk)
          </div>
          <div className="flex flex-wrap gap-1.5 min-h-[44px] items-center justify-center">
            {queue.length === 0 ? (
              <span className="text-[11px] text-slate-400">Kuyruk boş</span>
            ) : (
              queue.slice(0, 8).map((item) => (
                <span key={item} className="px-2 py-1 rounded bg-amber-500 text-white text-[11px] font-mono font-bold animate-pulse">
                  {item}
                </span>
              ))
            )}
            {queue.length > 8 && <span className="text-xs font-mono">+{queue.length - 8}</span>}
          </div>
        </div>

        <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 text-center flex flex-col justify-center">
          <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Consumer (Fatura Worker)</div>
          <div className="text-[11px] text-slate-500 mt-1">
            {queue.length > 0 ? `İşleniyor: ${queue[0]}...` : 'Boşta, yeni mesaj bekliyor.'}
          </div>
        </div>
      </div>
    </div>
  );
};

// 9. JWT Authentication & Tamper Detection Simulator
export const JwtAuthSim: React.FC = () => {
  const [role, setRole] = useState<'uye' | 'admin'>('uye');
  const [tampered, setTampered] = useState(false);

  const headerB64 = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9';
  const payloadB64 = tampered
    ? 'eyJ1c2VyIjoiYWxpIiwicm9sZSI6ImFkbWluX0hBQ0tFRCJ9'
    : role === 'admin'
    ? 'eyJ1c2VyIjoiYWxpIiwicm9sZSI6ImFkbWluIn0'
    : 'eyJ1c2VyIjoiYWxpIiwicm9sZSI6InV5ZSJ9';
  const signature = role === 'admin' ? 'SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c' : 'TJVA95OrM7E2cBab30RMHrHDcEfxjoYZgeFONFh7HgQ';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => {
            setRole('uye');
            setTampered(false);
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
            role === 'uye' && !tampered ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 dark:border-slate-700'
          }`}
        >
          Standart Üye Girişi
        </button>
        <button
          onClick={() => {
            setRole('admin');
            setTampered(false);
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
            role === 'admin' && !tampered ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 dark:border-slate-700'
          }`}
        >
          Admin Girişi
        </button>
        <button
          onClick={() => setTampered(true)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white transition"
        >
          Payload’u Kurcala (Saldırı Testi!)
        </button>
      </div>

      {/* Color-Coded Token */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs break-all leading-relaxed">
        <span className="text-rose-400">{headerB64}</span>
        <span className="text-slate-500">.</span>
        <span className="text-violet-400">{payloadB64}</span>
        <span className="text-slate-500">.</span>
        <span className="text-sky-400">{signature}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-3 rounded-xl border border-rose-500/30 bg-rose-500/5">
          <div className="font-bold text-rose-500 mb-1">1. HEADER</div>
          <div>{'{ "alg": "HS256", "typ": "JWT" }'}</div>
        </div>
        <div className="p-3 rounded-xl border border-violet-500/30 bg-violet-500/5">
          <div className="font-bold text-violet-500 mb-1">2. PAYLOAD (Veri)</div>
          <div>{`{ "user": "ali", "role": "${tampered ? 'admin (SAHTE!)' : role}" }`}</div>
        </div>
        <div className="p-3 rounded-xl border border-sky-500/30 bg-sky-500/5">
          <div className="font-bold text-sky-500 mb-1 flex items-center gap-1">
            <Lock className="w-3.5 h-3.5" /> 3. SIGNATURE
          </div>
          <div>HMACSHA256(Header+Payload, SECRET)</div>
        </div>
      </div>

      <div
        className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold ${
          tampered
            ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400'
            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400'
        }`}
      >
        {tampered ? <ShieldAlert className="w-5 h-5 shrink-0" /> : <ShieldCheck className="w-5 h-5 shrink-0" />}
        {tampered
          ? '401 UNAUTHORIZED — İmza uyuşmadı! Payload değiştirildiği için sunucu sahte token’ı anında reddetti.'
          : `200 OK — İmza geçerli! Kimlik: "ali" | Yetki: ${role === 'admin' ? 'Admin Paneli Açık (AuthZ Onaylı)' : 'Yalnızca Standart Kullanıcı Sayfaları'}.`}
      </div>
    </div>
  );
};

// 10. AI / LLM Next-Token Prediction Visualizer
const LLM_PROMPTS = [
  {
    prompt: 'Yazılım dünyasında algoritmalar',
    tokens: ['Yazılım', ' dünyasında', ' algoritmalar'],
    candidates: [
      { token: ' problem', prob: 64 },
      { token: ' verimlilik', prob: 22 },
      { token: ' kodun', prob: 10 },
      { token: ' kahve', prob: 4 },
    ],
  },
  {
    prompt: 'REST API istemci ile sunucu arasında',
    tokens: ['REST', ' API', ' istemci', ' ile', ' sunucu', ' arasında'],
    candidates: [
      { token: ' JSON', prob: 58 },
      { token: ' HTTP', prob: 28 },
      { token: ' güvenli', prob: 11 },
      { token: ' müzik', prob: 3 },
    ],
  },
];

export const AiLlmSim: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [temp, setTemp] = useState(0.3);
  const [picked, setPicked] = useState<string | null>(null);

  const item = LLM_PROMPTS[idx];

  const generateNext = () => {
    if (temp < 0.5) {
      setPicked(item.candidates[0].token);
    } else if (temp < 0.85) {
      const r = Math.random();
      setPicked(r < 0.6 ? item.candidates[0].token : item.candidates[1].token);
    } else {
      const rand = item.candidates[Math.floor(Math.random() * item.candidates.length)];
      setPicked(rand.token);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {LLM_PROMPTS.map((p, i) => (
          <button
            key={p.prompt}
            onClick={() => {
              setIdx(i);
              setPicked(null);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              idx === i ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            Prompt {i + 1}
          </button>
        ))}
        <div className="flex items-center gap-2 ml-auto text-xs">
          <span className="text-slate-500">Temperature (Yaratıcılık):</span>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.1"
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="w-24 accent-indigo-600"
          />
          <strong className="font-mono w-6">{temp.toFixed(1)}</strong>
        </div>
      </div>

      {/* Tokenized input */}
      <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="text-[11px] text-slate-500 mb-2">1. Tokenization (Metnin Parçalanması):</div>
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {item.tokens.map((t, i) => (
            <span key={i} className="px-2 py-1 rounded bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">
              {t}
            </span>
          ))}
          {picked && (
            <span className="px-2 py-1 rounded bg-emerald-500 text-white font-bold animate-pulse">
              {picked}
            </span>
          )}
        </div>
      </div>

      {/* Probability Bars */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            2. Sıradaki Token Olasılık Dağılımı (Softmax):
          </span>
          <button
            onClick={generateNext}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
          >
            <Sparkles className="w-3.5 h-3.5" /> Sıradaki Token’ı Üret
          </button>
        </div>
        {item.candidates.map((c) => (
          <div key={c.token} className="flex items-center gap-3 text-xs font-mono">
            <span className="w-24 text-right font-semibold">{c.token}</span>
            <div className="flex-1 h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                style={{ width: `${c.prob}%` }}
                className={`h-full rounded-full transition-all ${
                  picked === c.token ? 'bg-emerald-500' : 'bg-indigo-500'
                }`}
              />
            </div>
            <span className="w-10 text-slate-500">%{c.prob}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
