import React, { useState } from 'react';
import { ApiHealth, CategoryId, CategoryInfo, Concept, DifficultyLevel } from '../types';
import { api } from '../services/api';
import { LEVEL_LABELS } from '../data/categories';
import {
  Database,
  Plus,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Server,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';

interface AdminCrudViewProps {
  health: ApiHealth | null;
  categories: CategoryInfo[];
  concepts: Concept[];
  onRefresh: () => Promise<void>;
  onSelectConcept: (id: string) => void;
}

export const AdminCrudView: React.FC<AdminCrudViewProps> = ({
  health,
  categories,
  concepts,
  onRefresh,
  onSelectConcept,
}) => {
  const [title, setTitle] = useState('');
  const [shortTitle, setShortTitle] = useState('');
  const [englishTerm, setEnglishTerm] = useState('');
  const [category, setCategory] = useState<CategoryId>('web');
  const [level, setLevel] = useState<DifficultyLevel>('orta');
  const [summary, setSummary] = useState('');
  const [whatIsIt, setWhatIsIt] = useState('');
  const [whyUsed, setWhyUsed] = useState('');
  const [howItWorks, setHowItWorks] = useState('');
  const [realLifeAnalogy, setRealLifeAnalogy] = useState('');
  const [projectExample, setProjectExample] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await api.createConcept({
        title,
        shortTitle: shortTitle || title,
        englishTerm: englishTerm || undefined,
        category,
        level,
        summary,
        whatIsIt,
        whyUsed,
        howItWorks,
        realLifeAnalogy: realLifeAnalogy || undefined,
        projectExample: projectExample || undefined,
      });
      setFeedback({ type: 'ok', text: `POST /api/concepts → 201 Created! "${res.data.title}" SQLite veritabanına eklendi.` });
      setTitle('');
      setShortTitle('');
      setEnglishTerm('');
      setSummary('');
      setWhatIsIt('');
      setWhyUsed('');
      setHowItWorks('');
      setRealLifeAnalogy('');
      setProjectExample('');
      await onRefresh();
    } catch (err) {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Ekleme hatası' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`"${name}" kavramını SQLite veritabanından kalıcı olarak silmek istiyor musunuz?`)) {
      return;
    }
    try {
      await api.deleteConcept(id);
      setFeedback({ type: 'ok', text: `DELETE /api/concepts/${id} → 200 OK! Kavram veritabanından silindi.` });
      await onRefresh();
    } catch (err) {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Silme hatası' });
    }
  };

  const customConcepts = concepts.filter((c) => c.isCustom);

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Server className="w-4 h-4" /> Full-Stack REST API & SQLite Yönetimi
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            API Durumu & Dinamik İçerik Yönetimi (CRUD)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Bu platformdaki tüm veriler Node.js + Express REST API ve SQLite veritabanından canlı olarak sunulur.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="/api/docs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
          >
            <ExternalLink className="w-3.5 h-3.5" /> API Dokümantasyonu (/api/docs)
          </a>
          <button
            onClick={() => onRefresh()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Yenile
          </button>
        </div>
      </div>

      {/* Live API Status Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-500/30">
          <div className="text-xs text-slate-500">Sunucu Durumu</div>
          <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> {health ? 'Çevrimiçi (200 OK)' : 'Bağlanıyor...'}
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500">Veritabanı Motoru</div>
          <div className="text-base font-extrabold text-indigo-600 dark:text-indigo-400 mt-1 flex items-center gap-1.5">
            <Database className="w-4 h-4" /> SQLite
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500">Toplam Kavram</div>
          <div className="text-2xl font-mono font-extrabold text-slate-900 dark:text-white mt-0.5">
            {health?.totalConcepts ?? concepts.length}
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500">Sonradan Eklenen</div>
          <div className="text-2xl font-mono font-extrabold text-sky-600 dark:text-sky-400 mt-0.5">
            {customConcepts.length}
          </div>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border text-xs font-semibold ${
            feedback.type === 'ok'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* POST /api/concepts Form */}
      <form
        onSubmit={handleCreate}
        className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm"
      >
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="w-5 h-5 text-indigo-500" />
            Yeni Kavram Ekle (POST /api/concepts)
          </h2>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
            SQLite INSERT
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Kavram Başlığı * (örn. GraphQL nedir?)"
            className="px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500"
          />
          <input
            value={shortTitle}
            onChange={(e) => setShortTitle(e.target.value)}
            placeholder="Kısa Başlık (örn. GraphQL)"
            className="px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500"
          />
          <input
            value={englishTerm}
            onChange={(e) => setEnglishTerm(e.target.value)}
            placeholder="İngilizce Terim (örn. Graph Query Language)"
            className="px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryId)}
            className="px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as DifficultyLevel)}
            className="px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
          >
            <option value="baslangic">Başlangıç Seviyesi</option>
            <option value="orta">Orta Seviye</option>
            <option value="ileri">İleri Seviye</option>
          </select>
        </div>

        <input
          required
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Tek cümlelik özet *"
          className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <textarea
            required
            rows={3}
            value={whatIsIt}
            onChange={(e) => setWhatIsIt(e.target.value)}
            placeholder="Nedir? *"
            className="px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500"
          />
          <textarea
            required
            rows={3}
            value={whyUsed}
            onChange={(e) => setWhyUsed(e.target.value)}
            placeholder="Neden Kullanılır? *"
            className="px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500"
          />
          <textarea
            required
            rows={3}
            value={howItWorks}
            onChange={(e) => setHowItWorks(e.target.value)}
            placeholder="Nasıl Çalışır? *"
            className="px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            value={realLifeAnalogy}
            onChange={(e) => setRealLifeAnalogy(e.target.value)}
            placeholder="Gerçek Hayat Analojisi (opsiyonel)"
            className="px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500"
          />
          <input
            value={projectExample}
            onChange={(e) => setProjectExample(e.target.value)}
            placeholder="Yazılım Projesi Örneği (opsiyonel)"
            className="px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 outline-none focus:border-indigo-500"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-bold transition"
        >
          <Plus className="w-4 h-4" />
          {submitting ? 'Kaydediliyor...' : 'Veritabanına Kaydet (POST)'}
        </button>
      </form>

      {/* Custom Added Concepts List */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
          Kullanıcı Tarafından API ile Eklenen Kavramlar ({customConcepts.length})
        </h2>
        {customConcepts.length === 0 ? (
          <p className="text-xs text-slate-500">
            Henüz özel kavram eklenmedi. Yukarıdaki formdan yeni bir kavram ekleyerek `POST /api/concepts` ve `DELETE /api/concepts/:id` işlemlerini canlı test edebilirsiniz.
          </p>
        ) : (
          <div className="space-y-2">
            {customConcepts.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{c.title}</div>
                  <div className="text-xs text-slate-500">
                    {c.category} • {LEVEL_LABELS[c.level]} • ID: <span className="font-mono">{c.id}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onSelectConcept(c.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-500/20"
                  >
                    Aç <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(c.id, c.title)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold hover:bg-rose-500/20"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Sil
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
