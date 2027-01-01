export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export type CardState = 'new' | 'learning' | 'review';

export interface CardProgress {
  cardId: string;
  state: CardState;
  easeFactor: number;         // SM-2 ease factor, default 2.5, minimum 1.3
  intervalDays: number;       // Scheduled interval in days (0 = intra-session / immediate)
  repetitions: number;        // Consecutive successful reviews
  dueAt: number;              // Epoch timestamp (ms) when card is next due
  lapses: number;             // Number of times rated 'again' from 'review'
  lastReviewedAt: number | null;
}

export interface ArcadeStats {
  bestBlitzScore: number;
  bestSurvivalStreak: number;
  gamesPlayed: number;
}

export type GoldStarCategory =
  | 'lesson'
  | 'review'
  | 'drill'
  | 'karnak'
  | 'westbank'
  | 'decoder'
  | 'unit'
  | 'arcade';

export interface EarnedGoldStar {
  id: string;
  category: GoldStarCategory;
  title: string;
  subtitle: string;
  earnedAt: number;
  count: number;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  unlockAllTiers: boolean;
  newCardsPerLesson: number;
}

export interface PersistedAppState {
  version: 1;
  progress: Record<string, CardProgress>;
  completedInscriptions: string[];
  completedKarnakSentences: string[];
  completedWestBankSentences: string[];
  earnedStars: EarnedGoldStar[];
  dailyStreak: number;
  lastStudyDate: string | null; // YYYY-MM-DD in local timezone
  totalReviews: number;
  arcade: ArcadeStats;
  settings: AppSettings;
}
