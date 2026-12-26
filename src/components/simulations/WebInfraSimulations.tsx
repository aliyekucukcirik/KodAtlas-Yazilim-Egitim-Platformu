import React, { useState } from 'react';
import { Send, Plus, Trash2, Search, CheckCircle2, XCircle, Layers, Cpu } from 'lucide-react';

// 4. HTTP / REST API Request-Response Simulator
const API_SCENARIOS = [
  {
    id: 'get-ok',
    method: 'GET',
    path: '/api/v1/kurslar',
    status: 200,
    statusText: '200 OK',
    latency: '42 ms',
    response: { basarili: true, toplam: 2, veriler: [{ id: 1, ad: 'Algoritmalar' }, { id: 2, ad: 'REST API' }] },
  },
  {
    id: 'post-created',
    method: 'POST',
    path: '/api/v1/siparisler',
    status: 201,
    statusText: '201 Created',
    latency: '78 ms',
    response: { basarili: true, siparisId: 'SP-9042', durum: 'OLUSTURULDU' },
  },
  {
    id: 'get-401',
    method: 'GET',
    path: '/api/v1/admin/rapor',
    status: 401,
    statusText: '401 Unauthorized',
    latency: '14 ms',
    response: { hata: 'Geçerli JWT Bearer token bulunamadı!' },
  },
  {
    id: 'get-404',
    method: 'GET',
    path: '/api/v1/urunler/9999',
    status: 404,
    statusText: '404 Not Found',
    latency: '26 ms',
    response: { hata: '9999 numaralı ürün veritabanında bulunamadı.' },
  },
];

export const HttpApiSim: React.FC = () => {
  const [selectedId, setSelectedId] = useState(API_SCENARIOS[0].id);
  const [stage, setStage] = useState<0 | 1 | 2 | 3 | 4>(0); // 0 idle, 1 client->dns, 2 server, 3 db, 4 response
  const scenario = API_SCENARIOS.find((s) => s.id === selectedId) || API_SCENARIOS[0];

  const sendRequest = () => {
    setStage(1);
    setTimeout(() => setStage(2), 450);
    setTimeout(() => setStage(scenario.status === 401 ? 4 : 3), 900);
    if (scenario.status !== 401) {
      setTimeout(() => setStage(4), 1400);
    }
  };

  const nodes = [
    { label: 'İstemci (Tarayıcı)', active: stage >= 1 },
    { label: 'HTTPS / API Gateway', active: stage >= 2 },
    { label: 'Veritabanı', active: stage >= 3 && scenario.status !== 401 },
    { label: 'JSON Yanıt', active: stage === 4 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {API_SCENARIOS.map((s) => (
          <button
            key={s.id}
            onClick={() => {
              setSelectedId(s.id);
              setStage(0);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition ${
              selectedId === s.id
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-sky-400'
            }`}
          >
            {s.method} {s.path}
          </button>
        ))}
        <button
          onClick={sendRequest}
          className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition"
        >
          <Send className="w-4 h-4" />
          İstek Gönder
        </button>
      </div>

      {/* Animated Flow Nodes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {nodes.map((n, idx) => (
          <div
            key={n.label}
            className={`p-3 rounded-xl border text-center transition-all duration-300 ${
              n.active
                ? 'border-indigo-500 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 scale-[1.02]'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-500'
            }`}
          >
            <div className="text-[11px] font-mono mb-1">Adım {idx + 1}</div>
            <div className="text-xs font-bold">{n.label}</div>
          </div>
        ))}
      </div>

      {/* Response Panel */}
      <div className="rounded-xl bg-slate-950 text-slate-100 p-4 font-mono text-xs border border-slate-800">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
          <span className="text-slate-400">
            {scenario.method} https://api.kodatlas.dev{scenario.path}
          </span>
          {stage === 4 && (
            <span
              className={`px-2 py-0.5 rounded font-bold ${
                scenario.status < 300
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-rose-500/20 text-rose-400'
              }`}
            >
              {scenario.statusText} • {scenario.latency}
            </span>
          )}
        </div>
        {stage === 0 ? (
          <div className="text-slate-500 py-4 text-center">
            Yukarıdan bir senaryo seçip "İstek Gönder" butonuna tıklayın.
          </div>
        ) : stage < 4 ? (
          <div className="text-indigo-400 py-4 text-center animate-pulse">
            Paket ağ üzerinde taşınıyor...
          </div>
        ) : (
          <pre className="overflow-x-auto text-emerald-300">
            {JSON.stringify(scenario.response, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
};

// 5. Docker Containers vs Virtual Machines Simulator
export const DockerVmSim: React.FC = () => {
  const [count, setCount] = useState(3);

  const vmRamGb = count * 2.5; // Each VM boots full Guest OS
  const dockerRamGb = Number((0.4 + count * 0.25).toFixed(2));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
          Çalışan Uygulama Sayısı: <strong className="font-mono text-indigo-600 dark:text-indigo-400">{count}</strong>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCount((c) => Math.max(1, c - 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Trash2 className="w-3.5 h-3.5" /> Azalt
          </button>
          <button
            onClick={() => setCount((c) => Math.min(5, c + 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Uygulama Ekle
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* VM Stack */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                <Cpu className="w-4 h-4" /> Sanal Makineler (VM)
              </span>
              <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
                ~{vmRamGb.toFixed(1)} GB RAM • Açılış: ~35sn
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 mb-2">
              {Array.from({ length: count }).map((_, idx) => (
                <div key={idx} className="rounded-lg border border-amber-500/40 bg-white dark:bg-slate-900 p-1.5 text-center">
                  <div className="text-[10px] font-bold bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 rounded py-1 mb-1">
                    App {idx + 1}
                  </div>
                  <div className="text-[9px] bg-amber-500/20 text-amber-700 dark:text-amber-300 rounded py-1.5 font-semibold">
                    Guest OS (2GB)
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-1.5 text-center text-xs font-semibold">
            <div className="py-1.5 rounded-lg bg-amber-500/20 text-amber-800 dark:text-amber-200">Hypervisor (KVM / ESXi)</div>
            <div className="py-1.5 rounded-lg bg-slate-800 text-slate-200">Fiziksel Sunucu Donanımı</div>
          </div>
        </div>

        {/* Docker Stack */}
        <div className="rounded-xl border border-sky-500/30 bg-sky-500/5 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
                <Layers className="w-4 h-4" /> Docker Konteynerleri
              </span>
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                ~{dockerRamGb} GB RAM • Açılış: ~0.4sn
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 mb-2">
              {Array.from({ length: count }).map((_, idx) => (
                <div key={idx} className="rounded-lg border border-sky-500/40 bg-white dark:bg-slate-900 p-1.5 text-center">
                  <div className="text-[10px] font-bold bg-sky-500/20 text-sky-700 dark:text-sky-300 rounded py-2.5">
                    Konteyner {idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-1.5 text-center text-xs font-semibold">
            <div className="py-1.5 rounded-lg bg-sky-600 text-white">Docker Engine (Ortak Çekirdek)</div>
            <div className="py-1.5 rounded-lg bg-slate-700 text-slate-100">Ana İşletim Sistemi (Linux Kernel)</div>
            <div className="py-1.5 rounded-lg bg-slate-800 text-slate-200">Fiziksel Sunucu Donanımı</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 6. SQL Full Table Scan vs B-Tree Index Lookup Simulator
export const SqlIndexSim: React.FC = () => {
  const [target, setTarget] = useState(842105);
  const [searched, setSearched] = useState(false);

  const runRace = () => {
    setSearched(false);
    setTimeout(() => setSearched(true), 120);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="text-xs font-mono bg-slate-900 text-emerald-300 px-3 py-2 rounded-lg flex-1 min-w-[220px]">
          SELECT * FROM kullanicilar WHERE id = <strong>{target}</strong>;
        </div>
        <select
          value={target}
          onChange={(e) => {
            setTarget(Number(e.target.value));
            setSearched(false);
          }}
          className="px-3 py-2 rounded-lg text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
        >
          <option value={842105}>ID: 842,105 (1 Milyon satır içinde)</option>
          <option value={512004}>ID: 512,004 (Ortada)</option>
          <option value={998420}>ID: 998,420 (En Sonda)</option>
        </select>
        <button
          onClick={runRace}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition"
        >
          <Search className="w-4 h-4" />
          Sorguyu Yarıştır
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-rose-500/30 bg-rose-500/5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
              <XCircle className="w-4 h-4" /> İndeks YOK (Full Table Scan)
            </span>
            <span className="text-xs font-mono font-bold text-rose-600">O(n)</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full bg-rose-500 transition-all duration-1000 ${searched ? 'w-[92%]' : 'w-0'}`}
            />
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
            <div>Taranan Satır: <strong className="font-mono">{searched ? target.toLocaleString('tr-TR') : '—'}</strong></div>
            <div>Süre: <strong className="font-mono text-rose-600 dark:text-rose-400">{searched ? '680 ms' : '—'}</strong></div>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> B-Tree İndeks VAR
            </span>
            <span className="text-xs font-mono font-bold text-emerald-600">O(log n)</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full bg-emerald-500 transition-all duration-300 ${searched ? 'w-[8%]' : 'w-0'}`}
            />
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
            <div>Ağaç Sıçrayışı: <strong className="font-mono">{searched ? '3 Düğüm (Root → Branch → Leaf)' : '—'}</strong></div>
            <div>Süre: <strong className="font-mono text-emerald-600 dark:text-emerald-400">{searched ? '1.8 ms (~370x daha hızlı!)' : '—'}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};
