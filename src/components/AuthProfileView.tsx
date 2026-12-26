import React, { useState, useEffect } from 'react';
import { LeaderboardEntry, UserProfile } from '../types';
import { api } from '../services/api';
import {
  User,
  LogIn,
  UserPlus,
  LogOut,
  Trophy,
  Award,
  Save,
  Sparkles,
  CheckCircle2,
  Bookmark,
  Gamepad2,
} from 'lucide-react';

interface AuthProfileViewProps {
  profile: UserProfile | null;
  onAuthSuccess: (user: UserProfile) => void;
  onLogout: () => void;
}

const AVATAR_COLORS = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#ef4444'];

export const AuthProfileView: React.FC<AuthProfileViewProps> = ({
  profile,
  onAuthSuccess,
  onLogout,
}) => {
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [avatarColor, setAvatarColor] = useState('#4f46e5');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [editName, setEditName] = useState(profile?.fullName || '');
  const [editBio, setEditBio] = useState(profile?.bio || '');
  const [editColor, setEditColor] = useState(profile?.avatarColor || '#4f46e5');
  const [savedNotice, setSavedNotice] = useState(false);

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    if (profile) {
      setEditName(profile.fullName);
      setEditBio(profile.bio);
      setEditColor(profile.avatarColor);
    }
    api.getLeaderboard().then(setLeaderboard).catch(() => {});
  }, [profile]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res =
        authTab === 'login'
          ? await api.login({ username, password })
          : await api.register({ username, fullName, password, avatarColor });
      onAuthSuccess(res.user);
      setUsername('');
      setPassword('');
      setFullName('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'İşlem başarısız.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!profile) return;
    setBusy(true);
    try {
      const updated = await api.updateProfile(profile.id, {
        fullName: editName,
        bio: editBio,
        avatarColor: editColor,
      });
      onAuthSuccess(updated);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2000);
    } finally {
      setBusy(false);
    }
  };

  const isGuest = !profile || profile.id === 'default';

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Top Profile Banner */}
      {profile && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl text-white flex items-center justify-center text-2xl font-extrabold shadow-md shrink-0"
              style={{ backgroundColor: profile.avatarColor }}
            >
              {profile.fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {profile.fullName}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                  {profile.rank}
                </span>
              </div>
              <p className="text-xs font-mono text-slate-500">@{profile.username}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{profile.bio}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-center">
              <div className="text-[10px] uppercase font-bold text-amber-600">Toplam XP</div>
              <div className="text-lg font-mono font-extrabold text-amber-700 dark:text-amber-300">{profile.xp}</div>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-center">
              <div className="text-[10px] uppercase font-bold text-emerald-600">Tamamlanan</div>
              <div className="text-lg font-mono font-extrabold text-emerald-700 dark:text-emerald-300">
                {profile.completedCount}/{profile.totalConcepts}
              </div>
            </div>
            {!isGuest && (
              <button
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-rose-500/30 text-rose-600 hover:bg-rose-500/10 text-xs font-bold"
              >
                <LogOut className="w-4 h-4" /> Çıkış Yap
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Auth or Edit Profile */}
        <div className="lg:col-span-7 space-y-6">
          {/* Login / Register Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-500" />
                {isGuest ? 'Hesabına Giriş Yap veya Kayıt Ol' : 'Başka Hesaba Geç / Yeni Hesap'}
              </h2>
              <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
                <button
                  onClick={() => { setAuthTab('login'); setError(null); }}
                  className={`px-3 py-1 rounded-lg transition ${authTab === 'login' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
                >
                  Giriş Yap
                </button>
                <button
                  onClick={() => { setAuthTab('register'); setError(null); }}
                  className={`px-3 py-1 rounded-lg transition ${authTab === 'register' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
                >
                  Kayıt Ol
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {error}
              </div>
            )}

            <form onSubmit={handleAuth} className="space-y-3">
              {authTab === 'register' && (
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ad Soyad (örn. Ali Yılmaz)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm outline-none focus:border-indigo-500"
                />
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Kullanıcı adı (demo: ogrenci)"
                  className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm outline-none focus:border-indigo-500"
                />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Şifre (demo: 123456)"
                  className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              {authTab === 'register' && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">Avatar Rengi:</span>
                  {AVATAR_COLORS.map((col) => (
                    <button
                      type="button"
                      key={col}
                      onClick={() => setAvatarColor(col)}
                      className={`w-6 h-6 rounded-full border-2 ${avatarColor === col ? 'border-slate-900 dark:border-white scale-110' : 'border-transparent'}`}
                      style={{ backgroundColor: col }}
                    />
                  ))}
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition"
              >
                {authTab === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                {authTab === 'login' ? 'Giriş Yap (POST /api/auth/login)' : 'Hesap Oluştur (POST /api/auth/register)'}
              </button>
            </form>
          </div>

          {/* Profile Settings */}
          {profile && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
              <h2 className="text-base font-extrabold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" /> Profilini Düzenle (PUT /api/profile)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Ad Soyad"
                  className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
                />
                <input
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  placeholder="Kısa biyografi"
                  className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm"
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {AVATAR_COLORS.map((col) => (
                    <button
                      type="button"
                      key={col}
                      onClick={() => setEditColor(col)}
                      className={`w-6 h-6 rounded-full border-2 ${editColor === col ? 'border-slate-900 dark:border-white scale-110' : 'border-transparent'}`}
                      style={{ backgroundColor: col }}
                    />
                  ))}
                </div>
                <button
                  onClick={handleSaveProfile}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  <Save className="w-3.5 h-3.5" /> {savedNotice ? 'Kaydedildi ✓' : 'Profili Güncelle'}
                </button>
              </div>
            </div>
          )}

          {/* Badges */}
          {profile && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
              <h2 className="text-base font-extrabold flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-500" /> Kazanılan Rozetler ({profile.badges.length})
              </h2>
              {profile.badges.length === 0 ? (
                <p className="text-xs text-slate-500">İlk dersini tamamlayarak veya bir oyun oynayarak ilk rozetini kazan!</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {profile.badges.map((b) => (
                    <div key={b.id} className="flex items-center gap-3 p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/20">
                      <span className="text-2xl">{b.icon}</span>
                      <div>
                        <div className="text-sm font-bold">{b.title}</div>
                        <div className="text-xs text-slate-500">{b.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Leaderboard + Recent Game Scores */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
            <h2 className="text-base font-extrabold flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" /> Liderlik Tablosu (SQLite)
            </h2>
            <div className="space-y-2">
              {leaderboard.map((u, idx) => (
                <div
                  key={u.id}
                  className={`flex items-center justify-between p-3 rounded-xl border ${
                    profile?.id === u.id
                      ? 'bg-indigo-500/10 border-indigo-500/40'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 text-center font-mono font-extrabold text-sm text-amber-600">
                      #{idx + 1}
                    </span>
                    <div
                      className="w-8 h-8 rounded-full text-white flex items-center justify-center text-xs font-extrabold"
                      style={{ backgroundColor: u.avatarColor }}
                    >
                      {u.fullName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-bold">{u.fullName}</div>
                      <div className="text-[11px] text-slate-500">@{u.username} • {u.completedCount} ders</div>
                    </div>
                  </div>
                  <span className="font-mono font-extrabold text-xs px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300">
                    {u.xp} XP
                  </span>
                </div>
              ))}
            </div>
          </div>

          {profile && profile.recentScores.length > 0 && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
              <h2 className="text-base font-extrabold flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-emerald-500" /> Son Oyun & Quiz Skorları
              </h2>
              <div className="space-y-2">
                {profile.recentScores.map((s, i) => (
                  <div key={i} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <span className="font-bold">{s.gameType}</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">
                      Skor: {s.score} • +{s.xpEarned} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {profile && (
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <div>
                  <div className="font-extrabold text-base">{profile.completedCount}</div>
                  <div className="text-slate-500">Bitirilen Ders</div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-2.5">
                <Bookmark className="w-5 h-5 text-amber-500" />
                <div>
                  <div className="font-extrabold text-base">{profile.bookmarksCount}</div>
                  <div className="text-slate-500">Favori Ders</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
