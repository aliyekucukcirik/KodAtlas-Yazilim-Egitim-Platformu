import React, { useState, useEffect, useCallback } from 'react';
import { ApiHealth, AppView, CategoryId, CategoryInfo, Concept, LearningPath, UserProfile } from './types';
import { api } from './services/api';
import { CategoryIcon } from './components/CategoryIcon';
import { SearchModal } from './components/SearchModal';
import { ConceptDetailView } from './components/ConceptDetailView';
import { KnowledgeGraphView } from './components/KnowledgeGraphView';
import { AdminCrudView } from './components/AdminCrudView';
import { QuizArenaView } from './components/QuizArenaView';
import { GamesArcadeView } from './components/GamesArcadeView';
import { AuthProfileView } from './components/AuthProfileView';
import {
  HomeView,
  CategoriesView,
  AlphabeticalView,
  LearningPathsView,
  SimulationsGalleryView,
} from './components/MainViews';
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Home,
  LayoutGrid,
  ArrowDownAZ,
  Compass,
  Sparkles,
  Network,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Database,
  Loader2,
  AlertTriangle,
  Trophy,
  Bookmark,
  Gamepad2,
} from 'lucide-react';

const STORAGE_THEME = 'kodatlas_theme_v1';
const STORAGE_USER_ID = 'kodatlas_user_id_v1';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [selectedConceptId, setSelectedConceptId] = useState<string>('bilgisayar-nedir');
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedCat, setExpandedCat] = useState<CategoryId>('donanim');

  // Live REST API state
  const [userId, setUserId] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_USER_ID) || 'default';
    } catch {
      return 'default';
    }
  });
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [health, setHealth] = useState<ApiHealth | null>(null);
  const [categories, setCategories] = useState<CategoryInfo[]>([]);
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [bootLoading, setBootLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      if (saved) return saved === 'dark';
    } catch {
      // ignore
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_THEME, darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  const loadAllFromApi = useCallback(async (uid = userId) => {
    setApiError(null);
    try {
      const [h, cats, cons, paths, prog, bms, prof] = await Promise.all([
        api.getHealth(),
        api.getCategories(),
        api.getConcepts(),
        api.getLearningPaths(),
        api.getProgress(uid),
        api.getBookmarks(uid).catch(() => []),
        api.getProfile(uid).catch(() => null),
      ]);
      setHealth(h);
      setCategories(cats);
      setConcepts(cons);
      setLearningPaths(paths);
      setCompletedIds(prog);
      setBookmarkedIds(bms);
      setProfile(prof);
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : 'REST API sunucusuna (http://localhost:3001) bağlanılamadı.'
      );
    } finally {
      setBootLoading(false);
    }
  }, [userId]);

  const handleAuthSuccess = (user: UserProfile) => {
    setUserId(user.id);
    setProfile(user);
    try {
      localStorage.setItem(STORAGE_USER_ID, user.id);
    } catch {
      // ignore
    }
    loadAllFromApi(user.id);
  };

  const handleLogout = () => {
    setUserId('default');
    try {
      localStorage.setItem(STORAGE_USER_ID, 'default');
    } catch {
      // ignore
    }
    loadAllFromApi('default');
  };

  useEffect(() => {
    loadAllFromApi();
  }, [loadAllFromApi]);

  // Global Ctrl+K / Cmd+K Shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openConcept = (id: string) => {
    const found = concepts.find((c) => c.id === id);
    if (found) setExpandedCat(found.category);
    setSelectedConceptId(id);
    setView('concept');
    setMobileMenuOpen(false);
  };

  const toggleComplete = async (id: string) => {
    try {
      const updated = await api.toggleProgress(id, userId);
      setCompletedIds(updated);
      api.getProfile(userId).then(setProfile).catch(() => {});
    } catch {
      // ignore
    }
  };

  const toggleBookmark = async (id: string) => {
    try {
      const updated = await api.toggleBookmark(id, userId);
      setBookmarkedIds(updated);
      api.getProfile(userId).then(setProfile).catch(() => {});
    } catch {
      // ignore
    }
  };

  const navigateTo = (nextView: AppView, catId?: CategoryId) => {
    setView(nextView);
    setSelectedCategoryId(catId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const progressPct = concepts.length > 0 ? Math.round((completedIds.length / concepts.length) * 100) : 0;
  const xp = completedIds.length * 100;
  const rank =
    completedIds.length >= 50
      ? 'Baş Mimar'
      : completedIds.length >= 25
      ? 'Kıdemli Geliştirici'
      : completedIds.length >= 10
      ? 'Geliştirici'
      : 'Çırak';

  const navItems: Array<{ id: AppView; label: string; icon: React.ReactNode }> = [
    { id: 'home', label: 'Ana Sayfa', icon: <Home className="w-4 h-4" /> },
    { id: 'paths', label: 'Yollar', icon: <Compass className="w-4 h-4" /> },
    { id: 'categories', label: 'Kategoriler', icon: <LayoutGrid className="w-4 h-4" /> },
    { id: 'alphabetical', label: 'A–Z', icon: <ArrowDownAZ className="w-4 h-4" /> },
    { id: 'simulations', label: 'Simülasyon', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'games', label: 'Oyunlar', icon: <Gamepad2 className="w-4 h-4" /> },
    { id: 'quiz', label: 'Süreli Quiz', icon: <Trophy className="w-4 h-4" /> },
    { id: 'graph', label: 'Harita', icon: <Network className="w-4 h-4" /> },
    { id: 'admin', label: 'API', icon: <Database className="w-4 h-4" /> },
  ];

  if (bootLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300">
        <Loader2 className="w-9 h-9 animate-spin text-indigo-600" />
        <div className="text-sm font-bold">KodAtlas REST API & SQLite bağlantısı kuruluyor...</div>
        <div className="text-xs font-mono text-slate-400">GET /api/health • /api/categories • /api/concepts</div>
      </div>
    );
  }

  if (apiError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-lg w-full p-6 rounded-2xl bg-white dark:bg-slate-900 border border-rose-500/30 shadow-lg space-y-4">
          <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400">
            <AlertTriangle className="w-7 h-7 shrink-0" />
            <h1 className="text-lg font-extrabold">Backend REST API Sunucusuna Ulaşılamadı</h1>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Bu platform verileri statik olarak değil, canlı <strong>Node.js + Express + SQLite</strong> sunucusundan çekmektedir.
            Lütfen klasördeki <code>BASLAT.bat</code> dosyasına tıklayın veya terminalde <code>npm run dev</code> komutunu çalıştırın.
          </p>
          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-950 font-mono text-xs text-rose-600 dark:text-rose-400">
            {apiError}
          </div>
          <button
            onClick={() => {
              setBootLoading(true);
              loadAllFromApi();
            }}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold"
          >
            Tekrar Bağlan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-30 h-16 glass-panel border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="h-full max-w-[1600px] mx-auto px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Menü"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button onClick={() => navigateTo('home')} className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-sky-500 text-white flex items-center justify-center shadow-sm">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="text-left leading-tight">
                <div className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                  KodAtlas
                </div>
                <div className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400 hidden sm:flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  REST API • SQLite
                </div>
              </div>
            </button>
          </div>

          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition ${
                  view === item.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition"
            >
              <Search className="w-4 h-4 text-indigo-500" />
              <span className="hidden md:inline">API’de Ara...</span>
              <kbd className="hidden md:inline px-1.5 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700">
                Ctrl K
              </kbd>
            </button>

            <button
              onClick={() => navigateTo('profile')}
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/25 text-xs font-bold transition"
              title="Profil, Giriş & Liderlik Tablosu"
            >
              <span
                className="w-6 h-6 rounded-lg text-white flex items-center justify-center text-[11px] font-extrabold"
                style={{ backgroundColor: profile?.avatarColor || '#4f46e5' }}
              >
                {(profile?.fullName || 'Ö').charAt(0).toUpperCase()}
              </span>
              <span className="hidden sm:inline text-slate-800 dark:text-slate-100">
                {profile?.xp ?? xp} XP
              </span>
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
              title={darkMode ? 'Aydınlık Tema' : 'Karanlık Tema'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-[1600px] w-full mx-auto flex">
        <aside
          className={`${
            mobileMenuOpen ? 'fixed inset-y-16 left-0 z-40 block' : 'hidden'
          } lg:block lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] w-72 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-y-auto p-3 space-y-4`}
        >
          <div className="xl:hidden grid grid-cols-2 gap-1.5 pb-3 border-b border-slate-200 dark:border-slate-800">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-bold transition ${
                  view === item.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>

          {bookmarkedIds.length > 0 && (
            <div className="pb-3 border-b border-slate-200 dark:border-slate-800 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 px-2 flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5 fill-amber-500" /> Favorilerim ({bookmarkedIds.length})
              </div>
              {bookmarkedIds.slice(0, 6).map((bid) => {
                const bc = concepts.find((c) => c.id === bid);
                if (!bc) return null;
                return (
                  <button
                    key={bid}
                    onClick={() => openConcept(bid)}
                    className="w-full px-2.5 py-1.5 rounded-lg text-left text-xs text-slate-700 dark:text-slate-300 hover:bg-amber-500/10 truncate transition"
                  >
                    ★ {bc.shortTitle}
                  </button>
                );
              })}
            </div>
          )}

          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 flex items-center justify-between">
            <span>Müfredat ({concepts.length} Kavram)</span>
            <span className="text-[10px] font-mono text-emerald-500">LIVE</span>
          </div>

          <div className="space-y-1">
            {categories.map((cat) => {
              const items = concepts.filter((c) => c.category === cat.id);
              const isExpanded = expandedCat === cat.id;
              const doneInCat = items.filter((i) => completedIds.includes(i.id)).length;

              return (
                <div key={cat.id} className="rounded-xl overflow-hidden">
                  <button
                    onClick={() => setExpandedCat(cat.id)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-xs font-bold transition ${
                      isExpanded
                        ? 'bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/60'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className={cat.textClass}>
                        <CategoryIcon name={cat.iconName} className="w-4 h-4" />
                      </span>
                      <span className="truncate">{cat.shortName}</span>
                    </span>
                    <span className="flex items-center gap-1 shrink-0 text-[10px] font-mono text-slate-400">
                      {doneInCat}/{items.length}
                      {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="mt-1 ml-3 pl-2.5 border-l border-slate-200 dark:border-slate-800 space-y-0.5">
                      {items.map((c) => {
                        const isActive = view === 'concept' && selectedConceptId === c.id;
                        const isDone = completedIds.includes(c.id);
                        return (
                          <button
                            key={c.id}
                            onClick={() => openConcept(c.id)}
                            className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left text-xs transition ${
                              isActive
                                ? 'bg-indigo-600 text-white font-bold'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            <span className="truncate">{c.shortTitle}</span>
                            {isDone && (
                              <CheckCircle2
                                className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-emerald-500'}`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {view === 'home' && (
            <HomeView
              categories={categories}
              concepts={concepts}
              learningPaths={learningPaths}
              completedIds={completedIds}
              onSelectConcept={openConcept}
              onOpenSearch={() => setSearchOpen(true)}
              onNavigate={(nextView, catId) => navigateTo(nextView, catId)}
            />
          )}

          {view === 'concept' && (
            <ConceptDetailView
              conceptId={selectedConceptId}
              categories={categories}
              isCompleted={completedIds.includes(selectedConceptId)}
              isBookmarked={bookmarkedIds.includes(selectedConceptId)}
              onToggleComplete={toggleComplete}
              onToggleBookmark={toggleBookmark}
              onSyncCompletedIds={setCompletedIds}
              onSelectConcept={openConcept}
              onSelectCategory={(catId) => navigateTo('categories', catId as CategoryId)}
            />
          )}

          {view === 'categories' && (
            <CategoriesView
              categories={categories}
              concepts={concepts}
              completedIds={completedIds}
              onSelectConcept={openConcept}
              initialCategory={selectedCategoryId}
            />
          )}

          {view === 'alphabetical' && (
            <AlphabeticalView
              categories={categories}
              completedIds={completedIds}
              onSelectConcept={openConcept}
            />
          )}

          {view === 'paths' && (
            <LearningPathsView
              categories={categories}
              concepts={concepts}
              learningPaths={learningPaths}
              completedIds={completedIds}
              onSelectConcept={openConcept}
            />
          )}

          {view === 'simulations' && <SimulationsGalleryView onSelectConcept={openConcept} />}

          {view === 'graph' && (
            <KnowledgeGraphView
              categories={categories}
              completedIds={completedIds}
              onSelectConcept={openConcept}
            />
          )}

          {view === 'quiz' && (
            <QuizArenaView
              userId={userId}
              categories={categories}
              onSelectConcept={openConcept}
              onSyncCompletedIds={setCompletedIds}
              onProfileUpdated={setProfile}
            />
          )}

          {view === 'games' && (
            <GamesArcadeView
              userId={userId}
              concepts={concepts}
              onProfileUpdated={setProfile}
              onSelectConcept={openConcept}
            />
          )}

          {view === 'profile' && (
            <AuthProfileView
              profile={profile}
              onAuthSuccess={handleAuthSuccess}
              onLogout={handleLogout}
            />
          )}

          {view === 'admin' && (
            <AdminCrudView
              health={health}
              categories={categories}
              concepts={concepts}
              onRefresh={loadAllFromApi}
              onSelectConcept={openConcept}
            />
          )}
        </main>
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectConcept={openConcept}
        categories={categories}
      />
    </div>
  );
}
