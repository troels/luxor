import { CARDS_BY_TIER } from '../data/curriculum';
import type { CurriculumCard, TierNumber } from '../types/hieroglyph';
import type { CardProgress, ReviewRating } from '../types/srs';

export const MINUTE_MS = 60_000;
export const HOUR_MS = 3_600_000;
export const DAY_MS = 86_400_000;

export const MIN_EASE_FACTOR = 1.3;
export const DEFAULT_EASE_FACTOR = 2.5;
export const TIER_UNLOCK_RATIO = 0.6;

export function createInitialCardProgress(cardId: string): CardProgress {
  return {
    cardId,
    state: 'new',
    easeFactor: DEFAULT_EASE_FACTOR,
    intervalDays: 0,
    repetitions: 0,
    dueAt: 0,
    lapses: 0,
    lastReviewedAt: null,
  };
}

export function scheduleCard(
  existing: CardProgress | undefined,
  cardId: string,
  rating: ReviewRating,
  now: number = Date.now()
): CardProgress {
  const prev = existing ?? createInitialCardProgress(cardId);

  if (prev.state === 'new' || prev.state === 'learning') {
    switch (rating) {
      case 'again':
        return {
          ...prev,
          state: 'learning',
          intervalDays: 0,
          repetitions: 0,
          dueAt: now + MINUTE_MS,
          lastReviewedAt: now,
        };
      case 'hard':
        return {
          ...prev,
          state: 'learning',
          intervalDays: 0.5,
          repetitions: 0,
          dueAt: now + 12 * HOUR_MS,
          lastReviewedAt: now,
        };
      case 'good':
        return {
          ...prev,
          state: 'review',
          intervalDays: 1,
          repetitions: 1,
          dueAt: now + DAY_MS,
          lastReviewedAt: now,
        };
      case 'easy':
        return {
          ...prev,
          state: 'review',
          easeFactor: round2(Math.max(MIN_EASE_FACTOR, prev.easeFactor + 0.15)),
          intervalDays: 4,
          repetitions: 1,
          dueAt: now + 4 * DAY_MS,
          lastReviewedAt: now,
        };
    }
  }

  // Review state (SM-2)
  switch (rating) {
    case 'again':
      return {
        ...prev,
        state: 'learning',
        easeFactor: round2(Math.max(MIN_EASE_FACTOR, prev.easeFactor - 0.2)),
        intervalDays: 0,
        repetitions: 0,
        lapses: prev.lapses + 1,
        dueAt: now + MINUTE_MS,
        lastReviewedAt: now,
      };
    case 'hard': {
      const nextDays = Math.max(1, Math.round(prev.intervalDays * 1.2 * 10) / 10);
      return {
        ...prev,
        state: 'review',
        easeFactor: round2(Math.max(MIN_EASE_FACTOR, prev.easeFactor - 0.15)),
        intervalDays: nextDays,
        repetitions: prev.repetitions + 1,
        dueAt: now + Math.round(nextDays * DAY_MS),
        lastReviewedAt: now,
      };
    }
    case 'good': {
      const baseNext =
        prev.repetitions <= 1
          ? Math.max(3, Math.round(prev.intervalDays * prev.easeFactor))
          : Math.max(
              Math.ceil(prev.intervalDays + 1),
              Math.round(prev.intervalDays * prev.easeFactor)
            );
      return {
        ...prev,
        state: 'review',
        intervalDays: baseNext,
        repetitions: prev.repetitions + 1,
        dueAt: now + baseNext * DAY_MS,
        lastReviewedAt: now,
      };
    }
    case 'easy': {
      const easyNext = Math.max(
        4,
        Math.round(Math.max(1, prev.intervalDays) * prev.easeFactor * 1.3)
      );
      return {
        ...prev,
        state: 'review',
        easeFactor: round2(prev.easeFactor + 0.15),
        intervalDays: easyNext,
        repetitions: prev.repetitions + 1,
        dueAt: now + easyNext * DAY_MS,
        lastReviewedAt: now,
      };
    }
  }
}

export function formatIntervalPreview(
  existing: CardProgress | undefined,
  cardId: string,
  rating: ReviewRating
): string {
  const simulated = scheduleCard(existing, cardId, rating, 0);
  if (simulated.intervalDays === 0) {
    return '<1m';
  }
  if (simulated.intervalDays < 1) {
    return `${Math.round(simulated.intervalDays * 24)}h`;
  }
  const days = Math.round(simulated.intervalDays);
  if (days < 30) {
    return `${days}d`;
  }
  if (days < 365) {
    return `${(days / 30).toFixed(1)}mo`;
  }
  return `${(days / 365).toFixed(1)}y`;
}

export function isCardIntroduced(progress: CardProgress | undefined): boolean {
  return Boolean(progress && progress.state !== 'new');
}

export function isCardPassed(progress: CardProgress | undefined): boolean {
  return Boolean(
    progress &&
      (progress.state === 'review' ||
        progress.repetitions > 0 ||
        progress.lapses > 0)
  );
}

export function isCardMastered(progress: CardProgress | undefined): boolean {
  return Boolean(progress && progress.state === 'review' && progress.intervalDays >= 3);
}

export function getTierStats(
  tier: TierNumber,
  progressMap: Record<string, CardProgress>
): {
  total: number;
  introduced: number;
  passed: number;
  mastered: number;
  due: number;
} {
  const cards = CARDS_BY_TIER[tier];
  const now = Date.now();
  let introduced = 0;
  let passed = 0;
  let mastered = 0;
  let due = 0;

  for (const card of cards) {
    const p = progressMap[card.id];
    if (isCardIntroduced(p)) {
      introduced += 1;
      if (p && p.dueAt <= now) {
        due += 1;
      }
    }
    if (isCardPassed(p)) {
      passed += 1;
    }
    if (isCardMastered(p)) {
      mastered += 1;
    }
  }

  return {
    total: cards.length,
    introduced,
    passed,
    mastered,
    due,
  };
}

export function isTierUnlocked(
  tier: TierNumber,
  progressMap: Record<string, CardProgress>,
  unlockAll: boolean
): boolean {
  if (unlockAll || tier === 1) {
    return true;
  }
  const prevTier = (tier - 1) as TierNumber;
  const prevCards = CARDS_BY_TIER[prevTier];
  if (prevCards.length === 0) {
    return true;
  }
  const introducedCount = prevCards.filter((c) =>
    isCardIntroduced(progressMap[c.id])
  ).length;
  const requiredCount = Math.ceil(prevCards.length * TIER_UNLOCK_RATIO);
  return introducedCount >= requiredCount;
}

export function getDueCards(
  cards: CurriculumCard[],
  progressMap: Record<string, CardProgress>,
  now: number = Date.now()
): CurriculumCard[] {
  return cards
    .filter((card) => {
      const p = progressMap[card.id];
      return p && p.state !== 'new' && p.dueAt <= now;
    })
    .sort((a, b) => {
      const pa = progressMap[a.id]!;
      const pb = progressMap[b.id]!;
      return pa.dueAt - pb.dueAt;
    });
}

export function getNextNewCards(
  allCards: CurriculumCard[],
  progressMap: Record<string, CardProgress>,
  unlockAll: boolean,
  limit: number = 5,
  targetTier?: TierNumber
): CurriculumCard[] {
  const candidates = allCards.filter((card) => {
    if (targetTier && card.tier !== targetTier) {
      return false;
    }
    if (!targetTier && !isTierUnlocked(card.tier, progressMap, unlockAll)) {
      return false;
    }
    return !isCardIntroduced(progressMap[card.id]);
  });

  return candidates.slice(0, limit);
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
