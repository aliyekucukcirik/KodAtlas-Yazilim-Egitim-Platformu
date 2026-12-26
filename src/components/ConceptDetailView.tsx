import React, { useState, useEffect } from 'react';
import { CategoryInfo, ConceptDetailResponse } from '../types';
import { api } from '../services/api';
import { LEVEL_LABELS } from '../data/categories';
import { CategoryIcon } from './CategoryIcon';
import { CodePlayground } from './CodePlayground';
import { SimulationHost } from './simulations/SimulationHost';
import {
  CheckCircle2,
  Circle,
  Clock,
  Lightbulb,
  Briefcase,
  ArrowLeft,
  ArrowRight,
  HelpCircle,
  Link2,
  BookOpen,
  Compass,
  Wrench,
  Sparkles,
  Loader2,
  Bookmark,
  StickyNote,
  Save,
} from 'lucide-react';

interface ConceptDetailViewProps {
  conceptId: string;
  categories: CategoryInfo[];
  isCompleted: boolean;
  isBookmarked: boolean;
  onToggleComplete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onSyncCompletedIds: (ids: string[]) => void;
  onSelectConcept: (id: string) => void;
  onSelectCategory: (categoryId: string) => void;
}

export const ConceptDetailView: React.FC<ConceptDetailViewProps> = ({
  conceptId,
  categories,
  isCompleted,
  isBookmarked,
  onToggleComplete,
  onToggleBookmark,
  onSyncCompletedIds,
  onSelectConcept,
  onSelectCategory,
}) => {
  const [detail, setDetail] = useState<ConceptDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizResult, setQuizResult] = useState<{
    isCorrect: boolean;
    correctIndex: number;
    explanation: string;
  } | null>(null);

  const [noteText, setNoteText] = useState('');
  const [noteSaving, setNoteSaving] = useState(false);
  const [noteSavedMsg, setNoteSavedMsg] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setSelectedOption(null);
    setQuizResult(null);
    setNoteSavedMsg(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    Promise.all([
      api.getConceptDetail(conceptId),
      api.getNote(conceptId).catch(() => ({ content: '', updatedAt: null })),
    ])
      .then(([res, note]) => {
        if (!cancelled) {
          setDetail(res);
          setNoteText(note.content || '');
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Kavram yüklenemedi.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [conceptId]);

  const handleSaveNote = async () => {
    setNoteSaving(true);
    setNoteSavedMsg(false);
    try {
      await api.saveNote(conceptId, noteText);
      setNoteSavedMsg(true);
      setTimeout(() => setNoteSavedMsg(false), 2500);
    } finally {
      setNoteSaving(false);
    }
  };

  const handleAnswerQuiz = async (idx: number) => {
    if (selectedOption !== null || !detail) return;
    setSelectedOption(idx);
    try {
      const res = await api.checkQuiz(detail.concept.id, idx);
      setQuizResult({
        isCorrect: res.isCorrect,
        correctIndex: res.correctIndex,
        explanation: res.explanation,
      });
      onSyncCompletedIds(res.completedIds);
    } catch {
      // Fallback local check
      const isCorrect = idx === detail.concept.quiz.correctIndex;
      setQuizResult({
        isCorrect,
        correctIndex: detail.concept.quiz.correctIndex,
        explanation: detail.concept.quiz.explanation,
      });
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-24 flex flex-col items-center justify-center gap-3 text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="text-sm font-mono">GET /api/concepts/{conceptId} yükleniyor...</span>
      </div>
    );
  }

  if (error || !detail) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center text-rose-600 dark:text-rose-400">
        {error || 'Kavram bulunamadı.'}
      </div>
    );
  }

  const { concept, relatedConcepts, prevConcept, nextConcept, totalConcepts } = detail;
  const category = categories.find((c) => c.id === concept.category) || categories[0];

  const levelStyles = {
    baslangic: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    orta: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    ileri: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
  };

  return (
    <article className="max-w-4xl mx-auto space-y-8 pb-16">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <button
                onClick={() => onSelectCategory(category.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${category.bgClass} ${category.textClass} ${category.borderClass} hover:opacity-80 transition`}
              >
                <CategoryIcon name={category.iconName} className="w-3.5 h-3.5" />
                {category.name}
              </button>
            )}
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${levelStyles[concept.level]}`}>
              {LEVEL_LABELS[concept.level]} Seviyesi
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="w-3.5 h-3.5" /> {concept.readTimeMinutes} dk okuma
            </span>
            <span className="text-xs font-mono text-slate-400">#{concept.order} / {totalConcepts}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleBookmark(concept.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                isBookmarked
                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-600 dark:text-slate-300'
              }`}
              title="Favorilere Ekle"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
              {isBookmarked ? 'Favoride' : 'Favorile'}
            </button>
            <button
              onClick={() => onToggleComplete(concept.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                isCompleted
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-slate-700 dark:text-slate-200'
              }`}
            >
              {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              {isCompleted ? 'Öğrenildi (SQLite)' : 'Öğrenildi İşaretle'}
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            {concept.title}
          </h1>
          {concept.englishTerm && (
            <p className="text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-1.5">
              {concept.englishTerm}
            </p>
          )}
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
            {concept.summary}
          </p>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2.5">
            <BookOpen className="w-4 h-4" /> Nedir?
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{concept.whatIsIt}</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-2.5">
            <Compass className="w-4 h-4" /> Neden Kullanılır?
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{concept.whyUsed}</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-2.5">
            <Wrench className="w-4 h-4" /> Nasıl Çalışır?
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{concept.howItWorks}</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2.5">
            <Sparkles className="w-4 h-4" /> Nerelerde Kullanılır?
          </h2>
          <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            {concept.whereUsed.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-slate-100/80 to-indigo-50/40 dark:from-slate-900 dark:to-indigo-950/20 border border-slate-200 dark:border-slate-800">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-4">
          Adım Adım Çalışma Mantığı & Yapı Taşları
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {concept.processSteps.map((step, idx) => (
            <div
              key={idx}
              className="relative p-4 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-sm"
            >
              <div className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-indigo-600 text-white text-xs font-bold mb-2">
                {idx + 1}
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{step.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {concept.simulationId && (
        <section>
          <SimulationHost id={concept.simulationId} />
        </section>
      )}

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/25">
          <h2 className="flex items-center gap-2 text-sm font-bold text-amber-800 dark:text-amber-300 mb-2">
            <Lightbulb className="w-4 h-4" /> Gerçek Hayat Analojisi
          </h2>
          <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{concept.realLifeAnalogy}</p>
        </div>

        <div className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/25">
          <h2 className="flex items-center gap-2 text-sm font-bold text-indigo-800 dark:text-indigo-300 mb-2">
            <Briefcase className="w-4 h-4" /> Yazılım Projesinden Örnek
          </h2>
          <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{concept.projectExample}</p>
        </div>
      </section>

      {concept.codeExample && (
        <section className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Kod Örneği & Canlı Deneme
          </h2>
          <CodePlayground example={concept.codeExample} />
        </section>
      )}

      <section className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-3">
          Akılda Kalması Gerekenler
        </h2>
        <ul className="space-y-2">
          {concept.keyTakeaways.map((tip, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-indigo-400">
            <HelpCircle className="w-4 h-4" /> Mini Bilgi Kontrolü
          </span>
          <span className="text-[10px] font-mono text-slate-400">POST /api/quiz/check</span>
        </div>
        <p className="text-base font-semibold text-slate-900 dark:text-white mb-4">
          {concept.quiz.question}
        </p>
        <div className="space-y-2">
          {concept.quiz.options.map((opt, idx) => {
            const answered = selectedOption !== null;
            const correctIdx = quizResult ? quizResult.correctIndex : concept.quiz.correctIndex;
            const isCorrect = idx === correctIdx;
            const isSelected = idx === selectedOption;
            let btnStyle =
              'border-slate-200 dark:border-slate-700 hover:border-indigo-400 bg-slate-50 dark:bg-slate-950/60';
            if (answered) {
              if (isCorrect) {
                btnStyle = 'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 font-semibold';
              } else if (isSelected) {
                btnStyle = 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200';
              } else {
                btnStyle = 'border-slate-200 dark:border-slate-800 opacity-55';
              }
            }
            return (
              <button
                key={idx}
                disabled={answered}
                onClick={() => handleAnswerQuiz(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition ${btnStyle}`}
              >
                <span className="font-mono font-bold mr-2.5">{String.fromCharCode(65 + idx)})</span>
                {opt}
              </button>
            );
          })}
        </div>
        {quizResult && (
          <div
            className={`mt-4 p-3.5 rounded-xl text-xs leading-relaxed ${
              quizResult.isCorrect
                ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25'
                : 'bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/25'
            }`}
          >
            <strong>{quizResult.isCorrect ? 'Harika, sunucu doğruladı! ' : 'Tekrar düşünelim: '}</strong>
            {quizResult.explanation}
          </div>
        )}
      </section>

      {/* Personal Study Notes (Saved in SQLite via PUT /api/notes) */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <StickyNote className="w-4 h-4 text-amber-500" /> Kişisel Ders Notlarım
          </h2>
          <span className="text-[10px] font-mono text-slate-400">PUT /api/notes/default/{concept.id}</span>
        </div>
        <textarea
          rows={3}
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          placeholder="Bu kavramla ilgili kendi notlarını buraya yazabilirsin (SQLite veritabanında güvenle saklanır)..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm outline-none focus:border-indigo-500"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
            {noteSavedMsg ? '✓ Notun SQLite veritabanına kaydedildi!' : ''}
          </span>
          <button
            onClick={handleSaveNote}
            disabled={noteSaving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold transition"
          >
            <Save className="w-3.5 h-3.5" />
            {noteSaving ? 'Kaydediliyor...' : 'Notu Kaydet'}
          </button>
        </div>
      </section>

      {relatedConcepts.length > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            <Link2 className="w-4 h-4 text-indigo-500" /> İlişkili Kavramlar (Bağlantılı Öğrenme)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedConcepts.map((rel) => {
              const relCat = categories.find((c) => c.id === rel.category);
              return (
                <button
                  key={rel.id}
                  onClick={() => onSelectConcept(rel.id)}
                  className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:shadow-md text-left transition group"
                >
                  <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 mb-1">
                    {relCat?.shortName} • {LEVEL_LABELS[rel.level]}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    {rel.shortTitle}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                    {rel.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {prevConcept ? (
          <button
            onClick={() => onSelectConcept(prevConcept.id)}
            className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500 text-left transition"
          >
            <ArrowLeft className="w-5 h-5 text-slate-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] text-slate-500">Önceki Kavram</div>
              <div className="text-sm font-bold truncate">{prevConcept.shortTitle}</div>
            </div>
          </button>
        ) : (
          <div />
        )}
        {nextConcept && (
          <button
            onClick={() => onSelectConcept(nextConcept.id)}
            className="flex items-center justify-end gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500 text-right transition"
          >
            <div className="min-w-0">
              <div className="text-[11px] text-slate-500">Sonraki Kavram</div>
              <div className="text-sm font-bold truncate">{nextConcept.shortTitle}</div>
            </div>
            <ArrowRight className="w-5 h-5 text-indigo-500 shrink-0" />
          </button>
        )}
      </footer>
    </article>
  );
};
