import type {
  AppSettings,
  CardProgress,
  EarnedGoldStar,
  GoldStarCategory,
  PersistedAppState,
} from '../types/srs';

export const STORAGE_KEY = 'anki-hieroglyphics:v1';

const VALID_STAR_CATEGORIES = new Set<GoldStarCategory>([
  'lesson',
  'review',
  'drill',
  'karnak',
  'westbank',
  'decoder',
  'unit',
  'arcade',
]);

export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getDefaultTheme(): 'light' | 'dark' {
  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}

export function createDefaultState(overrideSettings?: Partial<AppSettings>): PersistedAppState {
  return {
    version: 1,
    progress: {},
    completedInscriptions: [],
    completedKarnakSentences: [],
    completedWestBankSentences: [],
    earnedStars: [],
    dailyStreak: 0,
    lastStudyDate: null,
    totalReviews: 0,
    arcade: {
      bestBlitzScore: 0,
      bestSurvivalStreak: 0,
      gamesPlayed: 0,
    },
    settings: {
      theme: getDefaultTheme(),
      unlockAllTiers: false,
      newCardsPerLesson: 5,
      ...overrideSettings,
    },
  };
}

export function loadAppState(): PersistedAppState {
  const fallback = createDefaultState();
  if (typeof window === 'undefined' || !window.localStorage) {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return fallback;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
    if (!parsed || typeof parsed !== 'object') {
      return fallback;
    }

    const validProgress: Record<string, CardProgress> = {};
    if (parsed.progress && typeof parsed.progress === 'object') {
      for (const [cardId, entry] of Object.entries(parsed.progress)) {
        if (
          entry &&
          typeof entry === 'object' &&
          typeof entry.easeFactor === 'number' &&
          typeof entry.intervalDays === 'number' &&
          typeof entry.dueAt === 'number'
        ) {
          validProgress[cardId] = {
            cardId,
            state:
              entry.state === 'learning' || entry.state === 'review'
                ? entry.state
                : 'new',
            easeFactor: entry.easeFactor,
            intervalDays: entry.intervalDays,
            repetitions: typeof entry.repetitions === 'number' ? entry.repetitions : 0,
            dueAt: entry.dueAt,
            lapses: typeof entry.lapses === 'number' ? entry.lapses : 0,
            lastReviewedAt:
              typeof entry.lastReviewedAt === 'number' ? entry.lastReviewedAt : null,
          };
        }
      }
    }

    return {
      version: 1,
      progress: validProgress,
      completedInscriptions: Array.isArray(parsed.completedInscriptions)
        ? parsed.completedInscriptions.filter((x): x is string => typeof x === 'string')
        : [],
      completedKarnakSentences: Array.isArray(parsed.completedKarnakSentences)
        ? parsed.completedKarnakSentences.filter(
            (x): x is string => typeof x === 'string'
          )
        : [],
      completedWestBankSentences: Array.isArray(
        parsed.completedWestBankSentences
      )
        ? parsed.completedWestBankSentences.filter(
            (x): x is string => typeof x === 'string'
          )
        : [],
      earnedStars: Array.isArray(parsed.earnedStars)
        ? parsed.earnedStars
            .filter(
              (s): s is EarnedGoldStar =>
                Boolean(
                  s &&
                    typeof s === 'object' &&
                    typeof s.id === 'string' &&
                    typeof s.category === 'string' &&
                    VALID_STAR_CATEGORIES.has(s.category as GoldStarCategory) &&
                    typeof s.title === 'string' &&
                    typeof s.earnedAt === 'number'
                )
            )
            .map((s) => ({
              id: s.id,
              category: s.category,
              title: s.title,
              subtitle: typeof s.subtitle === 'string' ? s.subtitle : '',
              earnedAt: s.earnedAt,
              count:
                typeof s.count === 'number' && s.count >= 1
                  ? Math.floor(s.count)
                  : 1,
            }))
        : [],
      dailyStreak: typeof parsed.dailyStreak === 'number' ? parsed.dailyStreak : 0,
      lastStudyDate:
        typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
      totalReviews: typeof parsed.totalReviews === 'number' ? parsed.totalReviews : 0,
      arcade: {
        bestBlitzScore:
          typeof parsed.arcade?.bestBlitzScore === 'number'
            ? parsed.arcade.bestBlitzScore
            : 0,
        bestSurvivalStreak:
          typeof parsed.arcade?.bestSurvivalStreak === 'number'
            ? parsed.arcade.bestSurvivalStreak
            : 0,
        gamesPlayed:
          typeof parsed.arcade?.gamesPlayed === 'number'
            ? parsed.arcade.gamesPlayed
            : 0,
      },
      settings: {
        theme:
          parsed.settings?.theme === 'dark' || parsed.settings?.theme === 'light'
            ? parsed.settings.theme
            : fallback.settings.theme,
        unlockAllTiers:
          typeof parsed.settings?.unlockAllTiers === 'boolean'
            ? parsed.settings.unlockAllTiers
            : false,
        newCardsPerLesson:
          typeof parsed.settings?.newCardsPerLesson === 'number' &&
          parsed.settings.newCardsPerLesson >= 3 &&
          parsed.settings.newCardsPerLesson <= 15
            ? parsed.settings.newCardsPerLesson
            : 5,
      },
    };
  } catch {
    return fallback;
  }
}

export function saveAppState(state: PersistedAppState): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota exceeded or private browsing errors gracefully
  }
}

export function computeUpdatedStreak(
  prevStreak: number,
  prevStudyDate: string | null,
  now: Date = new Date()
): { dailyStreak: number; lastStudyDate: string } {
  const today = getLocalDateString(now);
  if (prevStudyDate === today) {
    return {
      dailyStreak: Math.max(1, prevStreak),
      lastStudyDate: today,
    };
  }

  const yesterdayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const yesterday = getLocalDateString(yesterdayDate);

  if (prevStudyDate === yesterday) {
    return {
      dailyStreak: prevStreak + 1,
      lastStudyDate: today,
    };
  }

  return {
    dailyStreak: 1,
    lastStudyDate: today,
  };
}
