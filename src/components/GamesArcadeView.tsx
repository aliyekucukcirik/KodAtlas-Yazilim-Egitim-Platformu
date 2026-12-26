import React, { useState, useEffect, useMemo } from 'react';
import { Concept, MatchPair, TrueFalseQuestion, UserProfile } from '../types';
import { api } from '../services/api';
import {
  Gamepad2,
  Shuffle,
  Timer,
  CheckCircle2,
  XCircle,
  Sparkles,
  RotateCcw,
  Flame,
  Layers,
  Zap,
} from 'lucide-react';

interface GamesArcadeViewProps {
  userId: string;
  concepts: Concept[];
  onProfileUpdated: (profile: UserProfile) => void;
  onSelectConcept: (id: string) => void;
}

type GameTab = 'match' | 'truefalse' | 'flashcards';

export const GamesArcadeView: React.FC<GamesArcadeViewProps> = ({
  userId,
  concepts,
  onProfileUpdated,
  onSelectConcept,
}) => {
  const [activeGame, setActiveGame] = useState<GameTab>('match');

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-bold">
            <Gamepad2 className="w-3.5 h-3.5" /> Oyunlaştırılmış Öğrenme Merkezi (SQLite XP Destekli)
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Oynayarak Yazılım Öğren!
          </h1>
          <p className="text-sm text-indigo-100 max-w-2xl">
            Kavram Eşleştirme, 45 Saniyelik Doğru/Yanlış Refleks Maratonu ve İnteraktif Bilgi Kartları ile öğrendiklerini kalıcı hale getir, XP toplayıp liderlik tablosunda yüksel.
          </p>
        </div>
      </div>

      {/* Game Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { id: 'match' as GameTab, title: 'Kavram Eşleştirme', desc: 'Terimleri doğru tanımlarıyla eşleştir', icon: <Shuffle className="w-5 h-5" /> },
          { id: 'truefalse' as GameTab, title: 'Doğru / Yanlış Blitz', desc: '45 saniyede hızlı refleks testi', icon: <Zap className="w-5 h-5" /> },
          { id: 'flashcards' as GameTab, title: '3D Bilgi Kartları', desc: 'Kartları çevir, analojilerle tekrar et', icon: <Layers className="w-5 h-5" /> },
        ].map((g) => (
          <button
            key={g.id}
            onClick={() => setActiveGame(g.id)}
            className={`p-4 rounded-2xl border text-left transition flex items-center gap-3.5 ${
              activeGame === g.id
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/20'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
            }`}
          >
            <div className={`p-2.5 rounded-xl ${activeGame === g.id ? 'bg-white/20' : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'}`}>
              {g.icon}
            </div>
            <div>
              <div className="text-sm font-extrabold">{g.title}</div>
              <div className={`text-xs ${activeGame === g.id ? 'text-indigo-100' : 'text-slate-500'}`}>{g.desc}</div>
            </div>
          </button>
        ))}
      </div>

      {activeGame === 'match' && <ConceptMatchGame userId={userId} onProfileUpdated={onProfileUpdated} />}
      {activeGame === 'truefalse' && <TrueFalseBlitzGame userId={userId} onProfileUpdated={onProfileUpdated} />}
      {activeGame === 'flashcards' && <FlashcardsGame concepts={concepts} onSelectConcept={onSelectConcept} />}
    </div>
  );
};

// GAME 1: Concept Match Arena
const ConceptMatchGame: React.FC<{ userId: string; onProfileUpdated: (p: UserProfile) => void }> = ({
  userId,
  onProfileUpdated,
}) => {
  const [pairs, setPairs] = useState<MatchPair[]>([]);
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);

  const loadGame = async () => {
    const data = await api.getMatchPairs(6);
    setPairs(data);
    setSelectedTerm(null);
    setMatchedIds([]);
    setSeconds(0);
    setMistakes(0);
    setFinished(false);
  };

  useEffect(() => {
    loadGame();
  }, []);

  useEffect(() => {
    if (finished || pairs.length === 0) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [finished, pairs.length]);

  const shuffledDefs = useMemo(
    () => [...pairs].sort((a, b) => a.definition.localeCompare(b.definition)),
    [pairs]
  );

  const handleSelectDef = async (defId: string) => {
    if (!selectedTerm || matchedIds.includes(defId)) return;
    if (selectedTerm === defId) {
      const nextMatched = [...matchedIds, defId];
      setMatchedIds(nextMatched);
      setSelectedTerm(null);
      if (nextMatched.length === pairs.length) {
        setFinished(true);
        const xpEarned = Math.max(80, 260 - seconds * 2 - mistakes * 20);
        try {
          const res = await api.recordGameScore({
            userId,
            gameType: 'Kavram Eşleştirme',
            score: pairs.length,
            xpEarned,
          });
          onProfileUpdated(res.user);
        } catch {
          // ignore
        }
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongFlash(defId);
      setTimeout(() => setWrongFlash(null), 500);
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Kavram Eşleştirme Arenası</h2>
          <p className="text-xs text-slate-500">Soldan bir terim seç, sağdan doğru açıklamasını tıkla!</p>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono font-bold">
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
            <Timer className="w-4 h-4" /> {seconds} sn
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            {matchedIds.length}/{pairs.length} Eşleşti
          </span>
          <button
            onClick={loadGame}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Yeni Tur
          </button>
        </div>
      </div>

      {finished ? (
        <div className="py-10 text-center space-y-4">
          <div className="text-4xl">🎉</div>
          <h3 className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            Tüm Kavramları {seconds} Saniyede Eşleştirdin!
          </h3>
          <p className="text-sm text-slate-500">
            Hata: {mistakes} • Kazanılan XP: +{Math.max(80, 260 - seconds * 2 - mistakes * 20)} XP (Profile eklendi!)
          </p>
          <button
            onClick={loadGame}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold"
          >
            Yeni 6 Kavramla Tekrar Oyna
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase text-slate-400">1. Kavramlar</div>
            {pairs.map((p) => {
              const isMatched = matchedIds.includes(p.id);
              const isSelected = selectedTerm === p.id;
              return (
                <button
                  key={p.id}
                  disabled={isMatched}
                  onClick={() => setSelectedTerm(p.id)}
                  className={`w-full p-3.5 rounded-xl border text-left text-sm font-bold transition ${
                    isMatched
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300 opacity-60'
                      : isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md scale-[1.01]'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  {isMatched ? '✓ ' : ''}{p.term}
                </button>
              );
            })}
          </div>
          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase text-slate-400">2. Açıklamalar</div>
            {shuffledDefs.map((p) => {
              const isMatched = matchedIds.includes(p.id);
              const isWrong = wrongFlash === p.id;
              return (
                <button
                  key={p.id}
                  disabled={isMatched}
                  onClick={() => handleSelectDef(p.id)}
                  className={`w-full p-3.5 rounded-xl border text-left text-xs leading-relaxed transition ${
                    isMatched
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300 opacity-60'
                      : isWrong
                      ? 'bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  {p.definition}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// GAME 2: 45-Second True/False Blitz
const TrueFalseBlitzGame: React.FC<{ userId: string; onProfileUpdated: (p: UserProfile) => void }> = ({
  userId,
  onProfileUpdated,
}) => {
  const [questions, setQuestions] = useState<TrueFalseQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lastFeedback, setLastFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const startBlitz = async () => {
    const data = await api.getTrueFalseQuestions(15);
    setQuestions(data);
    setIdx(0);
    setTimeLeft(45);
    setScore(0);
    setCombo(0);
    setLastFeedback(null);
    setFinished(false);
    setRunning(true);
  };

  useEffect(() => {
    if (!running || finished) return;
    if (timeLeft <= 0) {
      setRunning(false);
      setFinished(true);
      api
        .recordGameScore({ userId, gameType: 'Doğru/Yanlış Blitz', score, xpEarned: score * 25 })
        .then((r) => onProfileUpdated(r.user))
        .catch(() => {});
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [running, finished, timeLeft]);

  const answer = (choice: boolean) => {
    if (!running || idx >= questions.length) return;
    const q = questions[idx];
    const ok = choice === q.isTrue;
    if (ok) {
      setScore((s) => s + 1);
      setCombo((c) => c + 1);
    } else {
      setCombo(0);
    }
    setLastFeedback({ ok, text: q.explanation });
    if (idx + 1 >= questions.length) {
      setRunning(false);
      setFinished(true);
      const finalScore = ok ? score + 1 : score;
      api
        .recordGameScore({ userId, gameType: 'Doğru/Yanlış Blitz', score: finalScore, xpEarned: finalScore * 25 })
        .then((r) => onProfileUpdated(r.user))
        .catch(() => {});
    } else {
      setIdx((i) => i + 1);
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm">
      {!running && !finished ? (
        <div className="py-10 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/15 text-amber-600 flex items-center justify-center">
            <Zap className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold">45 Saniye Doğru / Yanlış Maratonu</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Ekranda beliren kavram-tanım eşleşmesinin DOĞRU mu YANLIŞ mı olduğuna hızla karar ver!
          </p>
          <button
            onClick={startBlitz}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md"
          >
            Maratonu Başlat (45 sn)
          </button>
        </div>
      ) : finished ? (
        <div className="py-10 text-center space-y-4">
          <div className="text-4xl">⚡</div>
          <h3 className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
            Süre Doldu! Skorun: {score} Doğru
          </h3>
          <p className="text-sm text-slate-500">Kazanılan XP: +{score * 25} XP (SQLite profiline işlendi)</p>
          <button
            onClick={startBlitz}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold"
          >
            Tekrar Oyna
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-mono font-extrabold text-sm ${
              timeLeft <= 10 ? 'bg-rose-500/15 text-rose-600 animate-pulse' : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'
            }`}>
              <Timer className="w-4 h-4" /> {timeLeft} sn
            </span>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-600 inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" /> Seri: {combo}x
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-600">
                Skor: {score}
              </span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-extrabold">
              {questions[idx]?.term}
            </span>
            <p className="text-base sm:text-lg font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
              "{questions[idx]?.statement}"
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => answer(true)}
              className="py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-md transition active:scale-95"
            >
              <CheckCircle2 className="w-5 h-5" /> DOĞRU
            </button>
            <button
              onClick={() => answer(false)}
              className="py-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-md transition active:scale-95"
            >
              <XCircle className="w-5 h-5" /> YANLIŞ
            </button>
          </div>

          {lastFeedback && (
            <div className={`p-3 rounded-xl text-xs font-medium ${
              lastFeedback.ok
                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
            }`}>
              {lastFeedback.text}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// GAME 3: Interactive 3D Flashcards
const FlashcardsGame: React.FC<{ concepts: Concept[]; onSelectConcept: (id: string) => void }> = ({
  concepts,
  onSelectConcept,
}) => {
  const [deck, setDeck] = useState<Concept[]>(() => [...concepts].sort(() => Math.random() - 0.5));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = deck[idx] || concepts[0];
  if (!card) return null;

  const nextCard = () => {
    setFlipped(false);
    setIdx((i) => (i + 1) % deck.length);
  };

  const shuffleDeck = () => {
    setFlipped(false);
    setDeck([...concepts].sort(() => Math.random() - 0.5));
    setIdx(0);
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-slate-500">
          Kart {idx + 1} / {deck.length}
        </span>
        <button
          onClick={shuffleDeck}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Shuffle className="w-3.5 h-3.5" /> Desteyi Karıştır
        </button>
      </div>

      <button
        onClick={() => setFlipped(!flipped)}
        className={`w-full min-h-[260px] p-8 rounded-3xl border-2 text-center flex flex-col items-center justify-center gap-4 transition-all duration-300 cursor-pointer ${
          flipped
            ? 'bg-gradient-to-br from-emerald-500/10 to-sky-500/10 border-emerald-500/40'
            : 'bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border-indigo-500/40'
        }`}
      >
        {!flipped ? (
          <>
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-600 text-white">
              Ön Yüz — Cevabı Görmek İçin Tıkla
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {card.title}
            </h3>
            {card.englishTerm && (
              <span className="text-sm font-mono text-indigo-600 dark:text-indigo-400">{card.englishTerm}</span>
            )}
          </>
        ) : (
          <>
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-600 text-white inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Arka Yüz — Özet & Analoji
            </span>
            <p className="text-base font-semibold text-slate-800 dark:text-slate-100 max-w-2xl">
              {card.summary}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xl bg-white/70 dark:bg-slate-900/70 p-3 rounded-xl">
              💡 <strong>Analoji:</strong> {card.realLifeAnalogy}
            </p>
          </>
        )}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onSelectConcept(card.id)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:border-indigo-500"
        >
          Detaylı Ders Sayfasına Git →
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFlipped(!flipped)}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold"
          >
            Kartı Çevir
          </button>
          <button
            onClick={nextCard}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
          >
            Sonraki Kart →
          </button>
        </div>
      </div>
    </div>
  );
};
