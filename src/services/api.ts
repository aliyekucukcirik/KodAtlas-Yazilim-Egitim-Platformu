import {
  ApiHealth,
  ArenaQuizQuestion,
  CategoryInfo,
  Concept,
  ConceptDetailResponse,
  DifficultyLevel,
  GraphData,
  LeaderboardEntry,
  LearningPath,
  MatchPair,
  TrueFalseQuestion,
  UserProfile,
} from '../types';

const API_BASE = '/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `API Hatası (HTTP ${res.status})`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  getHealth: () => request<ApiHealth>('/health'),

  getCategories: async (): Promise<CategoryInfo[]> => {
    const res = await request<{ data: CategoryInfo[] }>('/categories');
    return res.data;
  },

  getConcepts: async (params?: {
    q?: string;
    category?: string;
    level?: string;
    sort?: 'order' | 'az';
  }): Promise<Concept[]> => {
    const sp = new URLSearchParams();
    if (params?.q) sp.set('q', params.q);
    if (params?.category && params.category !== 'all') sp.set('category', params.category);
    if (params?.level && params.level !== 'all') sp.set('level', params.level);
    if (params?.sort) sp.set('sort', params.sort);
    const qs = sp.toString() ? `?${sp.toString()}` : '';
    const res = await request<{ total: number; data: Concept[] }>(`/concepts${qs}`);
    return res.data;
  },

  getConceptDetail: (id: string) => request<ConceptDetailResponse>(`/concepts/${encodeURIComponent(id)}`),

  createConcept: (payload: {
    title: string;
    shortTitle?: string;
    englishTerm?: string;
    category: string;
    level: DifficultyLevel;
    summary: string;
    whatIsIt: string;
    whyUsed: string;
    howItWorks: string;
    realLifeAnalogy?: string;
    projectExample?: string;
    whereUsed?: string[];
    tags?: string[];
  }) =>
    request<{ message: string; data: Concept }>('/concepts', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateConcept: (id: string, payload: Partial<Concept>) =>
    request<{ message: string; data: Concept }>(`/concepts/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteConcept: (id: string) =>
    request<{ message: string; id: string }>(`/concepts/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  getLearningPaths: async (): Promise<LearningPath[]> => {
    const res = await request<{ data: LearningPath[] }>('/paths');
    return res.data;
  },

  getGraph: () => request<GraphData>('/graph'),

  getProgress: async (userId = 'default'): Promise<string[]> => {
    const res = await request<{ completedIds: string[] }>(`/progress/${encodeURIComponent(userId)}`);
    return res.completedIds;
  },

  toggleProgress: async (conceptId: string, userId = 'default'): Promise<string[]> => {
    const res = await request<{ completedIds: string[] }>(`/progress/${encodeURIComponent(userId)}/toggle`, {
      method: 'POST',
      body: JSON.stringify({ conceptId }),
    });
    return res.completedIds;
  },

  getBookmarks: async (userId = 'default'): Promise<string[]> => {
    const res = await request<{ bookmarkedIds: string[] }>(`/bookmarks/${encodeURIComponent(userId)}`);
    return res.bookmarkedIds;
  },

  toggleBookmark: async (conceptId: string, userId = 'default'): Promise<string[]> => {
    const res = await request<{ bookmarkedIds: string[] }>(`/bookmarks/${encodeURIComponent(userId)}/toggle`, {
      method: 'POST',
      body: JSON.stringify({ conceptId }),
    });
    return res.bookmarkedIds;
  },

  getNote: (conceptId: string, userId = 'default') =>
    request<{ content: string; updatedAt: string | null }>(
      `/notes/${encodeURIComponent(userId)}/${encodeURIComponent(conceptId)}`
    ),

  saveNote: (conceptId: string, content: string, userId = 'default') =>
    request<{ content: string; updatedAt: string | null }>(
      `/notes/${encodeURIComponent(userId)}/${encodeURIComponent(conceptId)}`,
      {
        method: 'PUT',
        body: JSON.stringify({ content }),
      }
    ),

  getRandomQuiz: async (count = 10, category = 'all'): Promise<ArenaQuizQuestion[]> => {
    const res = await request<{ total: number; data: ArenaQuizQuestion[] }>(
      `/quiz/random?count=${count}&category=${encodeURIComponent(category)}`
    );
    return res.data;
  },

  checkQuiz: (conceptId: string, selectedIndex: number, userId = 'default') =>
    request<{
      isCorrect: boolean;
      correctIndex: number;
      explanation: string;
      completedIds: string[];
    }>('/quiz/check', {
      method: 'POST',
      body: JSON.stringify({ conceptId, selectedIndex, userId }),
    }),

  register: (payload: { username: string; fullName: string; password: string; avatarColor?: string }) =>
    request<{ message: string; user: UserProfile }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { username: string; password: string }) =>
    request<{ message: string; user: UserProfile }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getProfile: (userId = 'default') =>
    request<UserProfile>(`/profile/${encodeURIComponent(userId)}`),

  updateProfile: (userId: string, payload: { fullName?: string; bio?: string; avatarColor?: string }) =>
    request<UserProfile>(`/profile/${encodeURIComponent(userId)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  getLeaderboard: async (): Promise<LeaderboardEntry[]> => {
    const res = await request<{ data: LeaderboardEntry[] }>('/leaderboard');
    return res.data;
  },

  getMatchPairs: async (count = 6): Promise<MatchPair[]> => {
    const res = await request<{ data: MatchPair[] }>(`/games/match?count=${count}`);
    return res.data;
  },

  getTrueFalseQuestions: async (count = 12): Promise<TrueFalseQuestion[]> => {
    const res = await request<{ data: TrueFalseQuestion[] }>(`/games/truefalse?count=${count}`);
    return res.data;
  },

  recordGameScore: (payload: { userId: string; gameType: string; score: number; xpEarned: number }) =>
    request<{ message: string; user: UserProfile }>('/games/score', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
