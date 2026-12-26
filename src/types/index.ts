export type DifficultyLevel = 'baslangic' | 'orta' | 'ileri';

export type CategoryId =
  | 'donanim'
  | 'yazilim'
  | 'web'
  | 'veritabani'
  | 'sunucu-devops'
  | 'mimari'
  | 'mobil'
  | 'yapay-zeka'
  | 'test-guvenlik';

export type SimulationId =
  | 'cpu-cycle'
  | 'ram-binary'
  | 'http-api'
  | 'docker-vm'
  | 'sql-index'
  | 'cache-flow'
  | 'message-queue'
  | 'jwt-auth'
  | 'algorithm-sort'
  | 'ai-llm';

export interface CodeExample {
  title: string;
  language: string;
  code: string;
  explanation: string;
  runnableJs?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ProcessStep {
  title: string;
  detail: string;
}

export interface Concept {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  englishTerm?: string;
  category: CategoryId;
  level: DifficultyLevel;
  readTimeMinutes: number;
  summary: string;
  whatIsIt: string;
  whyUsed: string;
  howItWorks: string;
  whereUsed: string[];
  realLifeAnalogy: string;
  projectExample: string;
  processSteps: ProcessStep[];
  keyTakeaways: string[];
  relatedIds: string[];
  codeExample?: CodeExample;
  simulationId?: SimulationId;
  quiz: QuizQuestion;
  tags: string[];
  isCustom?: boolean;
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  color: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  iconName: string;
  conceptCount?: number;
}

export interface LearningPath {
  id: DifficultyLevel;
  title: string;
  subtitle: string;
  description: string;
  estimatedHours: string;
  badgeColor: string;
  conceptIds: string[];
}

export interface ConceptDetailResponse {
  concept: Concept;
  relatedConcepts: Concept[];
  prevConcept: { id: string; shortTitle: string; sortOrder: number } | null;
  nextConcept: { id: string; shortTitle: string; sortOrder: number } | null;
  totalConcepts: number;
}

export interface GraphNode {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  category: CategoryId;
  level: DifficultyLevel;
  simulationId?: SimulationId;
  color: string;
  categoryName: string;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: Array<{ from: string; to: string }>;
}

export interface ApiHealth {
  status: string;
  timestamp: string;
  totalConcepts: number;
  totalCategories: number;
  customConcepts: number;
  withSimulations: number;
  database: string;
}

export interface ArenaQuizQuestion {
  conceptId: string;
  conceptTitle: string;
  category: CategoryId;
  level: DifficultyLevel;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface UserBadge {
  id: string;
  title: string;
  desc: string;
  icon: string;
}

export interface GameScoreEntry {
  gameType: string;
  score: number;
  xpEarned: number;
  playedAt: string;
}

export interface UserProfile {
  id: string;
  username: string;
  fullName: string;
  avatarColor: string;
  bio: string;
  createdAt: string;
  xp: number;
  rank: string;
  completedCount: number;
  totalConcepts: number;
  bookmarksCount: number;
  badges: UserBadge[];
  recentScores: GameScoreEntry[];
}

export interface LeaderboardEntry {
  id: string;
  username: string;
  fullName: string;
  avatarColor: string;
  completedCount: number;
  xp: number;
}

export interface MatchPair {
  id: string;
  term: string;
  definition: string;
  category: string;
}

export interface TrueFalseQuestion {
  conceptId: string;
  term: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export type AppView =
  | 'home'
  | 'concept'
  | 'categories'
  | 'alphabetical'
  | 'paths'
  | 'simulations'
  | 'graph'
  | 'quiz'
  | 'games'
  | 'profile'
  | 'admin';
