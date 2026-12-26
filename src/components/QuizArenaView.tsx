import React, { useState, useEffect } from 'react';
import { ArenaQuizQuestion, CategoryId, CategoryInfo, UserProfile } from '../types';
import { api } from '../services/api';
import { Trophy, Play, Flame, CheckCircle2, XCircle, RotateCcw, ArrowRight, Sparkles, Timer } from 'lucide-react';

interface QuizArenaViewProps {
  userId: string;
  categories: CategoryInfo[];
  onSelectConcept: (id: string) => void;
  onSyncCompletedIds: (ids: string[]) => void;
  onProfileUpdated: (profile: UserProfile) => void;
}

const QUESTION_SECONDS = 20;

export const QuizArenaView: React.FC<QuizArenaViewProps> = ({
  userId,
  categories,
  onSelectConcept,
  onSyncCompletedIds,
  onProfileUpdated,
}) => {
  const [selectedCat, setSelectedCat] = useState<CategoryId | 'all'>('all');
  const [count, setCount] = useState(10);
  const [questions, setQuestions] = useState<ArenaQuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS);
  const [score, setScore] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [status, setStatus] = useState<'setup' | 'playing' | 'finished'>('setup');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status !== 'playing' || picked !== null || timedOut) return;
    if (timeLeft <= 0) {
      setTimedOut(true);
      setStreak(0);
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [status, picked, timedOut, timeLeft]);

  const startQuiz = async () => {
    setLoading(true);
    try {
      const qs = await api.getRandomQuiz(count, selectedCat);
      setQuestions(qs);
      setCurrentIdx(0);
      setPicked(null);
      setTimedOut(false);
      setTimeLeft(QUESTION_SECONDS);
      setScore(0);
      setXpEarned(0);
      setStreak(0);
      setBestStreak(0);
      setStatus('playing');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (optIdx: number) => {
    if (picked !== null || timedOut) return;
    setPicked(optIdx);
    const q = questions[currentIdx];
    const isCorrect = optIdx === q.correctIndex;
    if (isCorrect) {
      const timeBonus = timeLeft * 5;
      setScore((s) => s + 1);
      setXpEarned((x) => x + 80 + timeBonus);
      setStreak((st) => {
        const next = st + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
    } else {
      setStreak(0);
    }
    try {
      const res = await api.checkQuiz(q.conceptId, optIdx, userId);
      onSyncCompletedIds(res.completedIds);
    } catch {
      // ignore
    }
  };

  const nextQuestion = async () => {
    if (currentIdx + 1 >= questions.length) {
      setStatus('finished');
      try {
        const res = await api.recordGameScore({
          userId,
          gameType: 'Süreli Quiz Arenası',
          score,
          xpEarned,
        });
        onProfileUpdated(res.user);
      } catch {
        // ignore
      }
    } else {
      setCurrentIdx((i) => i + 1);
      setPicked(null);
      setTimedOut(false);
      setTimeLeft(QUESTION_SECONDS);
    }
  };

  if (status === 'setup') {
    return (
      <div className="max-w-3xl mx-auto space-y-6 pb-16">
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid-pattern space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold">
            <Timer className="w-3.5 h-3.5" /> Süreli Bilgi Yarışması • Soru Başına {QUESTION_SECONDS} Saniye!
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              KodAtlas Süreli Quiz Arenası
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
              Her soru için <strong>{QUESTION_SECONDS} saniye</strong> süren var! Ne kadar hızlı doğru cevap verirsen o kadar fazla hız bonusu XP kazanır ve Liderlik Tablosunda yükselirsin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Kategori Seçimi
              </label>
              <select
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value as CategoryId | 'all')}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm font-semibold"
              >
                <option value="all">Tüm Kategoriler (Karışık)</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Soru Sayısı
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[5, 10, 15].map((n) => (
                  <button
                    key={n}
                    onClick={() => setCount(n)}
                    className={`py-2.5 rounded-xl text-sm font-bold border transition ${
                      count === n
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    {n} Soru
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={startQuiz}
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-500/25 transition"
          >
            <Play className="w-4 h-4" />
            {loading ? 'Sorular Hazırlanıyor...' : 'Süreli Sınavı Başlat'}
          </button>
        </div>
      </div>
    );
  }

  if (status === 'finished') {
    const pct = Math.round((score / Math.max(questions.length, 1)) * 100);
    return (
      <div className="max-w-2xl mx-auto pb-16">
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-6 shadow-sm">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-amber-400 to-indigo-600 text-white flex items-center justify-center shadow-lg">
            <Trophy className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {pct >= 80 ? 'Muhteşem Performans!' : pct >= 50 ? 'Güzel İlerleme!' : 'Harika Bir Başlangıç!'}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Kazanılan +{xpEarned} XP SQLite profiline ve Liderlik Tablosuna kaydedildi!
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
              <div className="text-xs text-slate-500">Doğru</div>
              <div className="text-2xl font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
                {score}/{questions.length}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/25">
              <div className="text-xs text-slate-500">Kazanılan XP</div>
              <div className="text-2xl font-mono font-extrabold text-indigo-600 dark:text-indigo-400">+{xpEarned}</div>
            </div>
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25">
              <div className="text-xs text-slate-500">En İyi Seri</div>
              <div className="text-2xl font-mono font-extrabold text-amber-600 dark:text-amber-400">{bestStreak}x</div>
            </div>
          </div>

          <button
            onClick={() => setStatus('setup')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition"
          >
            <RotateCcw className="w-4 h-4" /> Yeni Süreli Sınav Başlat
          </button>
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];
  const answered = picked !== null || timedOut;
  const timePct = Math.round((timeLeft / QUESTION_SECONDS) * 100);
  const timerColor =
    timeLeft <= 5 ? 'bg-rose-500' : timeLeft <= 10 ? 'bg-amber-500' : 'bg-emerald-500';

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-mono font-bold text-slate-500">
          Soru {currentIdx + 1} / {questions.length}
        </div>
        <div className="flex items-center gap-2.5 text-xs font-bold">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono font-extrabold ${
              timeLeft <= 5
                ? 'bg-rose-500/15 text-rose-600 animate-pulse'
                : timeLeft <= 10
                ? 'bg-amber-500/15 text-amber-600'
                : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
            }`}
          >
            <Timer className="w-4 h-4" /> {timeLeft} sn
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
            <Flame className="w-3.5 h-3.5" /> {streak}x
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
            <Sparkles className="w-3.5 h-3.5" /> {xpEarned} XP
          </span>
        </div>
      </div>

      {/* Live Countdown Bar */}
      <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className={`h-full transition-all duration-1000 linear ${timerColor}`}
          style={{ width: `${timePct}%` }}
        />
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
            Konu: {q.conceptTitle}
          </span>
          <button
            onClick={() => onSelectConcept(q.conceptId)}
            className="text-xs font-semibold text-slate-400 hover:text-indigo-500"
          >
            Dersi İncele →
          </button>
        </div>

        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
          {q.question}
        </h2>

        <div className="space-y-2.5">
          {q.options.map((opt, idx) => {
            const isCorrect = idx === q.correctIndex;
            const isPicked = idx === picked;
            let cls = 'border-slate-200 dark:border-slate-800 hover:border-indigo-400 bg-slate-50 dark:bg-slate-950/60';
            if (answered) {
              if (isCorrect) cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 font-semibold';
              else if (isPicked) cls = 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200';
              else cls = 'border-slate-200 dark:border-slate-800 opacity-50';
            }
            return (
              <button
                key={idx}
                disabled={answered}
                onClick={() => handleAnswer(idx)}
                className={`w-full flex items-center justify-between gap-3 text-left px-4 py-3.5 rounded-xl border text-sm transition ${cls}`}
              >
                <span>
                  <strong className="font-mono mr-2">{String.fromCharCode(65 + idx)})</strong>
                  {opt}
                </span>
                {answered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                {answered && isPicked && !isCorrect && <XCircle className="w-5 h-5 text-rose-500 shrink-0" />}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="pt-2 space-y-4">
            <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
              timedOut
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
                : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}>
              <strong>{timedOut ? '⏱️ Süre Doldu! ' : 'Açıklama: '}</strong>
              {q.explanation}
            </div>
            <div className="flex justify-end">
              <button
                onClick={nextQuestion}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition"
              >
                {currentIdx + 1 >= questions.length ? 'Sonucu Gör' : 'Sonraki Soru'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
