import React, { useState, useEffect, useMemo } from 'react';
import { CategoryId, CategoryInfo, Concept, DifficultyLevel, LearningPath, SimulationId } from '../types';
import { api } from '../services/api';
import { LEVEL_LABELS } from '../data/categories';
import { CategoryIcon } from './CategoryIcon';
import { SIMULATIONS_CATALOG, SimulationHost } from './simulations/SimulationHost';
import {
  Search,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Compass,
  BookOpen,
  Play,
  Network,
  Clock,
  Filter,
  Database,
  Loader2,
  Gamepad2,
  Trophy,
  Flame,
} from 'lucide-react';

interface SharedDataProps {
  categories: CategoryInfo[];
  concepts: Concept[];
  learningPaths: LearningPath[];
  completedIds: string[];
  onSelectConcept: (id: string) => void;
}

// 1. HOME VIEW
export const HomeView: React.FC<
  SharedDataProps & {
    onOpenSearch: () => void;
    onNavigate: (
      view: 'categories' | 'alphabetical' | 'paths' | 'simulations' | 'graph' | 'quiz' | 'games' | 'profile' | 'admin',
      categoryId?: CategoryId
    ) => void;
  }
> = ({ categories, concepts, learningPaths, completedIds, onSelectConcept, onOpenSearch, onNavigate }) => {
  const progressPct = concepts.length > 0 ? Math.round((completedIds.length / concepts.length) * 100) : 0;
  const dailyConcept = concepts.length > 0 ? concepts[new Date().getDate() % concepts.length] : null;

  return (
    <div className="space-y-12 pb-16">
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 sm:p-11 shadow-sm grid-pattern">
        <div className="max-w-3xl space-y-5 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
            <Database className="w-3.5 h-3.5" />
            Canlı REST API + SQLite • {concepts.length} Kavram • {categories.length} Kategori • 10 Simülasyon
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
            Bilgisayarın Temelinden{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 bg-clip-text text-transparent">
              İleri Yazılım Mimarisine
            </span>{' '}
            İnteraktif Yolculuk
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            KodAtlas, arka planda çalışan <strong>Node.js + Express REST API</strong> ve <strong>SQLite</strong> veritabanıyla
            tüm kavramları dinamik olarak sunar; canlı simülasyonlar, çalışan kod örnekleri ve ilişkisel kavram haritasıyla öğrenmeyi kolaylaştırır.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onSelectConcept(concepts[0]?.id || 'bilgisayar-nedir')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-500/25 transition"
            >
              <Play className="w-4 h-4" />
              Sıfırdan Başla (#1 Bilgisayar Nedir?)
            </button>
            <button
              onClick={onOpenSearch}
              className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium border border-slate-200 dark:border-slate-700 transition"
            >
              <Search className="w-4 h-4 text-indigo-500" />
              <span>API’de Ara...</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700">
                Ctrl K
              </kbd>
            </button>
            <button
              onClick={() => onNavigate('games')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-95 text-white text-sm font-bold shadow-md transition"
            >
              <Gamepad2 className="w-4 h-4" />
              Oynayarak Öğren (3 Oyun)
            </button>
            <button
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 text-sm font-bold transition"
            >
              <Trophy className="w-4 h-4" />
              Süreli Quiz Arenası
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center font-mono font-extrabold text-emerald-700 dark:text-emerald-300">
              %{progressPct}
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Öğrenme İlerlemeniz: {completedIds.length} / {concepts.length} Kavram
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Tamamladığınız dersler ve quiz sonuçları SQLite veritabanına API üzerinden kaydedilir.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('paths')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              Öğrenme Yolları <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <button
              onClick={() => onNavigate('graph')}
              className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
            >
              <Network className="w-3.5 h-3.5" /> Kavram Haritası
            </button>
          </div>
        </div>
      </section>

      {/* Daily Featured Concept + Quick Highlights */}
      {dailyConcept && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <Flame className="w-3.5 h-3.5" /> Günün Öne Çıkan Kavramı
              </span>
              <h3 className="text-xl font-extrabold">{dailyConcept.title}</h3>
              <p className="text-xs text-slate-300 max-w-xl leading-relaxed">{dailyConcept.summary}</p>
            </div>
            <button
              onClick={() => onSelectConcept(dailyConcept.id)}
              className="px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-indigo-50 text-xs font-extrabold shrink-0 transition"
            >
              Dersi İncele →
            </button>
          </div>

          <button
            onClick={() => onNavigate('profile')}
            className="p-6 rounded-3xl bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-rose-500/10 border border-amber-500/30 hover:border-amber-500 text-left flex flex-col justify-between transition card-hover"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-amber-700 dark:text-amber-300">Profil & Sıralama</span>
              <Trophy className="w-5 h-5 text-amber-500" />
            </div>
            <div className="my-2">
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">Liderlik Tablosu & Rozetler</div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Giriş yap, XP topla ve rozetlerini SQLite profilinde sakla.
              </p>
            </div>
            <span className="text-xs font-bold text-amber-700 dark:text-amber-300">Profile Git →</span>
          </button>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {categories.length} Ana Bilgi Kategorisi
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Donanımdan yapay zekâya ve siber güvenliğe kadar tüm disiplinler
            </p>
          </div>
          <button
            onClick={() => onNavigate('alphabetical')}
            className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            A–Z Alfabetik Liste →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => {
            const items = concepts.filter((c) => c.category === cat.id);
            const doneCount = items.filter((i) => completedIds.includes(i.id)).length;
            return (
              <button
                key={cat.id}
                onClick={() => onNavigate('categories', cat.id)}
                className="group p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/60 hover:shadow-md text-left transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2.5 rounded-xl border ${cat.bgClass} ${cat.textClass} ${cat.borderClass}`}>
                      <CategoryIcon name={cat.iconName} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500">
                      {doneCount}/{items.length} kavram
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Konuları İncele</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Daily Featured Concept + Quick Highlights */}
      {dailyConcept && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <Flame className="w-3.5 h-3.5" /> Günün Öne Çıkan Kavramı
              </span>
              <h3 className="text-xl font-extrabold">{dailyConcept.title}</h3>
              <p className="text-xs text-slate-300 max-w-xl leading-relaxed">{dailyConcept.summary}</p>
            </div>
            <button
              onClick={() => onSelectConcept(dailyConcept.id)}
              className="px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-indigo-50 text-xs font-extrabold shrink-0 transition"
            >
              Dersi İncele →
            </button>
          </div>

          <button
            onClick={() => onNavigate('profile')}
            className="p-6 rounded-3xl bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-rose-500/10 border border-amber-500/30 hover:border-amber-500 text-left flex flex-col justify-between transition card-hover"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-amber-700 dark:text-amber-300">Profil & Sıralama</span>
              <Trophy className="w-5 h-5 text-amber-500" />
            </div>
            <div className="my-2">
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">Liderlik Tablosu & Rozetler</div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Giriş yap, XP topla ve rozetlerini SQLite profilinde sakla.
              </p>
            </div>
            <span className="text-xs font-bold text-amber-700 dark:text-amber-300">Profile Git →</span>
          </button>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Seviyeye Göre Öğrenme Yolları
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Nereden başlayacağınızı bilmiyorsanız seviyenize uygun rehberli müfredatı takip edin
            </p>
          </div>
          <button
            onClick={() => onNavigate('paths')}
            className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Tüm Yolları Aç →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {learningPaths.map((path) => {
            const done = path.conceptIds.filter((id) => completedIds.includes(id)).length;
            const pct = path.conceptIds.length > 0 ? Math.round((done / path.conceptIds.length) * 100) : 0;
            const firstUnfinished =
              path.conceptIds.find((id) => !completedIds.includes(id)) || path.conceptIds[0];

            return (
              <div
                key={path.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                      {LEVEL_LABELS[path.id]}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {path.estimatedHours}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {path.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {path.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-slate-500 mb-1">
                      <span>{done}/{path.conceptIds.length} tamamlandı</span>
                      <span>%{pct}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full bg-indigo-600 rounded-full transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <button
                    onClick={() => onSelectConcept(firstUnfinished)}
                    className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                  >
                    {done > 0 ? 'Kaldığın Yerden Devam Et →' : 'Bu Yola Başla →'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

// 2. CATEGORIES VIEW
export const CategoriesView: React.FC<
  Pick<SharedDataProps, 'categories' | 'concepts' | 'completedIds' | 'onSelectConcept'> & {
    initialCategory?: CategoryId;
  }
> = ({ categories, concepts, completedIds, onSelectConcept, initialCategory }) => {
  const [selectedCat, setSelectedCat] = useState<CategoryId | 'all'>(initialCategory || 'all');

  useEffect(() => {
    setSelectedCat(initialCategory || 'all');
  }, [initialCategory]);

  const visibleCategories =
    selectedCat === 'all' ? categories : categories.filter((c) => c.id === selectedCat);

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Kategorilere Göre Tüm Kavramlar
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {categories.length} ana yazılım disiplininde toplam {concepts.length} canlı API dersi
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCat('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
            selectedCat === 'all'
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
          }`}
        >
          Tümü ({concepts.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCat(cat.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
              selectedCat === cat.id
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
            }`}
          >
            <CategoryIcon name={cat.iconName} className="w-3.5 h-3.5" />
            {cat.shortName}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {visibleCategories.map((cat) => {
          const items = concepts.filter((c) => c.category === cat.id);
          return (
            <section key={cat.id} className="space-y-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl border ${cat.bgClass} ${cat.textClass} ${cat.borderClass}`}>
                  <CategoryIcon name={cat.iconName} className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{cat.name}</h2>
                  <p className="text-xs text-slate-500">{cat.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {items.map((c) => {
                  const done = completedIds.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      onClick={() => onSelectConcept(c.id)}
                      className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:shadow-sm text-left transition flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[11px] font-mono text-slate-400">#{c.order}</span>
                          <div className="flex items-center gap-1.5">
                            {c.simulationId && (
                              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                                Simülasyon
                              </span>
                            )}
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                              {LEVEL_LABELS[c.level]}
                            </span>
                            {done && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                          </div>
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                          {c.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {c.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

// 3. ALPHABETICAL A-Z VIEW (Queries GET /api/concepts?sort=az live!)
export const AlphabeticalView: React.FC<
  Pick<SharedDataProps, 'categories' | 'completedIds' | 'onSelectConcept'>
> = ({ categories, completedIds, onSelectConcept }) => {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<DifficultyLevel | 'all'>('all');
  const [catFilter, setCatFilter] = useState<CategoryId | 'all'>('all');
  const [items, setItems] = useState<Concept[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const t = setTimeout(() => {
      api
        .getConcepts({ q: search, category: catFilter, level: levelFilter, sort: 'az' })
        .then((data) => {
          if (!cancelled) setItems(data);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 120);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [search, catFilter, levelFilter]);

  const grouped = useMemo(() => {
    const map: Record<string, Concept[]> = {};
    items.forEach((c) => {
      const letter = c.title.charAt(0).toLocaleUpperCase('tr-TR');
      if (!map[letter]) map[letter] = [];
      map[letter].push(c);
    });
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b, 'tr-TR'));
  }, [items]);

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            A’dan Z’ye Alfabetik Kavram Dizini
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            REST API üzerinden canlı filtrelenen Türkçe alfabetik liste ({items.length} sonuç)
          </p>
        </div>
        <span className="text-[11px] font-mono text-slate-400">GET /api/concepts?sort=az</span>
      </div>

      <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Alfabetik listede API ile ara..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm outline-none focus:border-indigo-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value as CategoryId | 'all')}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
          >
            <option value="all">Tüm Kategoriler</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as DifficultyLevel | 'all')}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
          >
            <option value="all">Tüm Seviyeler</option>
            <option value="baslangic">Başlangıç</option>
            <option value="orta">Orta</option>
            <option value="ileri">İleri</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {grouped.map(([letter]) => (
          <a
            key={letter}
            href={`#harf-${letter}`}
            className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 flex items-center justify-center text-xs font-bold transition"
          >
            {letter}
          </a>
        ))}
      </div>

      {loading ? (
        <div className="py-12 flex items-center justify-center gap-2 text-slate-500 text-sm">
          <Loader2 className="w-5 h-5 animate-spin text-indigo-500" /> API’den yükleniyor...
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map(([letter, list]) => (
            <div key={letter} id={`harf-${letter}`} className="scroll-mt-20 space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-extrabold flex items-center justify-center text-base">
                  {letter}
                </span>
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                <span className="text-xs font-mono text-slate-400">{list.length} kavram</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {list.map((c) => {
                  const cat = categories.find((x) => x.id === c.category);
                  const done = completedIds.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      onClick={() => onSelectConcept(c.id)}
                      className="flex items-start justify-between gap-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 text-left transition group"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                          {c.title}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {c.summary}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 mt-2">
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {cat?.shortName}
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                            {LEVEL_LABELS[c.level]}
                          </span>
                        </div>
                      </div>
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      ) : (
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 shrink-0 mt-1" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// 4. LEARNING PATHS VIEW
export const LearningPathsView: React.FC<SharedDataProps> = ({
  categories,
  concepts,
  learningPaths,
  completedIds,
  onSelectConcept,
}) => {
  const [activeLevel, setActiveLevel] = useState<DifficultyLevel>('baslangic');
  const activePath = learningPaths.find((p) => p.id === activeLevel) || learningPaths[0];
  if (!activePath) return null;

  return (
    <div className="space-y-6 pb-16">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          <Compass className="w-4 h-4" /> Rehberli Müfredat (GET /api/paths)
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
          Öğrenme Yolları (Başlangıç → Orta → İleri)
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Konuları rastgele değil, birbirinin temeli olacak doğru pedagojik sırayla öğrenin.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {learningPaths.map((p) => {
          const done = p.conceptIds.filter((id) => completedIds.includes(id)).length;
          const active = p.id === activeLevel;
          return (
            <button
              key={p.id}
              onClick={() => setActiveLevel(p.id)}
              className={`p-4 rounded-2xl border text-left transition ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/20'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span>{LEVEL_LABELS[p.id]} Seviyesi</span>
                <span className="font-mono">{done}/{p.conceptIds.length}</span>
              </div>
              <div className={`text-sm font-extrabold ${active ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                {p.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{activePath.title}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{activePath.description}</p>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
            Tahmini Süre: {activePath.estimatedHours}
          </span>
        </div>

        <div className="space-y-3">
          {activePath.conceptIds.map((cid, idx) => {
            const concept = concepts.find((c) => c.id === cid);
            if (!concept) return null;
            const cat = categories.find((x) => x.id === concept.category);
            const done = completedIds.includes(cid);

            return (
              <button
                key={cid}
                onClick={() => onSelectConcept(cid)}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 bg-slate-50/60 dark:bg-slate-950/50 text-left transition group"
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-extrabold shrink-0 ${
                    done
                      ? 'bg-emerald-500 text-white'
                      : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                  }`}
                >
                  {done ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                      {concept.title}
                    </span>
                    {concept.simulationId && (
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                        İnteraktif Simülasyon
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {concept.summary}
                  </p>
                </div>
                <span className="hidden sm:inline text-xs font-medium text-slate-400 shrink-0">
                  {cat?.shortName}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// 5. INTERACTIVE SIMULATIONS LAB VIEW
export const SimulationsGalleryView: React.FC<{ onSelectConcept: (id: string) => void }> = ({
  onSelectConcept,
}) => {
  const [activeSim, setActiveSim] = useState<SimulationId>('cpu-cycle');
  const activeMeta = SIMULATIONS_CATALOG.find((s) => s.id === activeSim)!;

  return (
    <div className="space-y-6 pb-16">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-4 h-4" /> Görsel & İnteraktif Laboratuvar
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
          İnteraktif Simülasyonlar (10 Laboratuvar)
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Karmaşık donanım, ağ, veritabanı, mimari ve yapay zekâ süreçlerini bizzat deneyimleyerek öğrenin.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-2">
          {SIMULATIONS_CATALOG.map((sim) => (
            <button
              key={sim.id}
              onClick={() => setActiveSim(sim.id)}
              className={`w-full p-3.5 rounded-xl border text-left transition ${
                activeSim === sim.id
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span className="text-xs font-bold">{sim.title}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-semibold shrink-0 ${
                    activeSim === sim.id
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {sim.badge}
                </span>
              </div>
              <p className={`text-[11px] line-clamp-2 ${activeSim === sim.id ? 'text-indigo-100' : 'text-slate-500'}`}>
                {sim.subtitle}
              </p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 space-y-4">
          <SimulationHost id={activeSim} />
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <BookOpen className="w-4 h-4 text-indigo-500" />
              Bu simülasyonun detaylı teorik anlatımını ve kod örneklerini incelemek ister misiniz?
            </div>
            <button
              onClick={() => onSelectConcept(activeMeta.conceptId)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shrink-0 transition"
            >
              İlgili Derse Git <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
