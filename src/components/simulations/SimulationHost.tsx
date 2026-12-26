import React from 'react';
import { SimulationId } from '../../types';
import { CpuCycleSim, RamBinarySim, AlgorithmSortSim } from './HardwareSimulations';
import { HttpApiSim, DockerVmSim, SqlIndexSim } from './WebInfraSimulations';
import { CacheFlowSim, MessageQueueSim, JwtAuthSim, AiLlmSim } from './ArchAiSimulations';
import { Sparkles } from 'lucide-react';

export interface SimulationMeta {
  id: SimulationId;
  title: string;
  subtitle: string;
  badge: string;
  conceptId: string;
}

export const SIMULATIONS_CATALOG: SimulationMeta[] = [
  {
    id: 'cpu-cycle',
    title: 'CPU Fetch-Decode-Execute Simülatörü',
    subtitle: 'RAM’den komutların getirilip Kontrol Birimi ve ALU’da adım adım işlenmesini izleyin.',
    badge: 'Donanım',
    conceptId: 'islemci-cpu',
  },
  {
    id: 'ram-binary',
    title: '8-Bit İkilik Sistem & RAM/SSD Laboratuvarı',
    subtitle: 'Bit anahtarlarını açıp kapatın; onluk, hex, ASCII dönüşümünü ve elektrik kesintisini test edin.',
    badge: 'Donanım',
    conceptId: 'bit-byte-ikilik',
  },
  {
    id: 'algorithm-sort',
    title: 'Algoritma Sıralama Görselleştirici',
    subtitle: 'Bubble Sort algoritmasının diziyi adım adım nasıl sıraladığını canlı izleyin.',
    badge: 'Yazılım',
    conceptId: 'veri-yapilari-algoritmalar',
  },
  {
    id: 'http-api',
    title: 'HTTP & REST API İstek-Yanıt Akışı',
    subtitle: 'GET/POST isteklerinin sunucu ve veritabanından geçip JSON yanıtına dönüşmesini deneyimleyin.',
    badge: 'Web',
    conceptId: 'api-rest-api',
  },
  {
    id: 'sql-index',
    title: 'SQL Full Table Scan vs B-Tree İndeks Yarışı',
    subtitle: '1 milyon satırlık tabloda indeksli ve indekssiz sorgu hızını karşılaştırın.',
    badge: 'Veritabanı',
    conceptId: 'tablo-kayit-iliski-indeks',
  },
  {
    id: 'docker-vm',
    title: 'Docker Konteyner vs Sanal Makine (VM)',
    subtitle: 'Uygulama sayısı arttıkça RAM tüketimi ve çekirdek paylaşımı farkını gözlemleyin.',
    badge: 'DevOps',
    conceptId: 'docker-konteyner',
  },
  {
    id: 'cache-flow',
    title: 'Redis Cache Hit / Miss Simülatörü',
    subtitle: 'İlk istekte veritabanı gecikmesini, ikinci istekte 2ms önbellek hızını test edin.',
    badge: 'Mimari',
    conceptId: 'cache-onbellekleme',
  },
  {
    id: 'message-queue',
    title: 'Message Queue Asenkron İşleme',
    subtitle: 'Ani trafik patlamasında kuyruk ve worker’ların sistemi çökmeden nasıl koruduğunu görün.',
    badge: 'Mimari',
    conceptId: 'kuyruklama-message-queue',
  },
  {
    id: 'jwt-auth',
    title: 'JWT Token & İmza Doğrulama Laboratuvarı',
    subtitle: 'Header.Payload.Signature yapısını inceleyin ve saldırı testiyle imza korumasını deneyin.',
    badge: 'Güvenlik',
    conceptId: 'jwt-auth',
  },
  {
    id: 'ai-llm',
    title: 'LLM Tokenization & Olasılık Simülatörü',
    subtitle: 'Büyük Dil Modellerinin metni token’lara bölüp Temperature ayarıyla sonraki kelimeyi seçmesini görün.',
    badge: 'Yapay Zekâ',
    conceptId: 'buyuk-dil-modelleri-llm',
  },
];

export const SimulationHost: React.FC<{ id: SimulationId }> = ({ id }) => {
  const meta = SIMULATIONS_CATALOG.find((s) => s.id === id);

  const renderSim = () => {
    switch (id) {
      case 'cpu-cycle':
        return <CpuCycleSim />;
      case 'ram-binary':
        return <RamBinarySim />;
      case 'algorithm-sort':
        return <AlgorithmSortSim />;
      case 'http-api':
        return <HttpApiSim />;
      case 'docker-vm':
        return <DockerVmSim />;
      case 'sql-index':
        return <SqlIndexSim />;
      case 'cache-flow':
        return <CacheFlowSim />;
      case 'message-queue':
        return <MessageQueueSim />;
      case 'jwt-auth':
        return <JwtAuthSim />;
      case 'ai-llm':
        return <AiLlmSim />;
    }
  };

  return (
    <div className="rounded-2xl border border-indigo-500/25 bg-white dark:bg-slate-900/90 shadow-sm overflow-hidden">
      <div className="px-5 py-3.5 bg-gradient-to-r from-indigo-500/10 via-sky-500/10 to-transparent border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {meta?.title || 'İnteraktif Simülasyon'}
            </h3>
          </div>
          {meta && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{meta.subtitle}</p>}
        </div>
        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 shrink-0">
          İnteraktif
        </span>
      </div>
      <div className="p-5">{renderSim()}</div>
    </div>
  );
};
