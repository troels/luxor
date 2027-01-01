import {
  CARDS_BY_TIER,
  INSCRIPTION_COUNT,
  KARNAK_SENTENCE_COUNT,
  TIER_METADATA,
  WEST_BANK_SENTENCE_COUNT,
} from '../data/curriculum';
import type { TierNumber } from '../types/hieroglyph';
import type {
  CardProgress,
  EarnedGoldStar,
  GoldStarCategory,
  PersistedAppState,
} from '../types/srs';
import { isCardPassed } from './srs';

/** Total named monument, room & curriculum unit collectible Gold Stars */
export const TOTAL_COLLECTIBLE_STARS =
  WEST_BANK_SENTENCE_COUNT +
  KARNAK_SENTENCE_COUNT +
  INSCRIPTION_COUNT +
  TIER_METADATA.length; // 105 + 21 + 12 + 6 = 144

const MAX_SESSION_STARS = 400;

export function getCompletedUnitTiers(
  progressMap: Record<string, CardProgress>
): TierNumber[] {
  const completed: TierNumber[] = [];
  for (const meta of TIER_METADATA) {
    const cards = CARDS_BY_TIER[meta.tier];
    if (
      cards.length > 0 &&
      cards.every((c) => isCardPassed(progressMap[c.id]))
    ) {
      completed.push(meta.tier);
    }
  }
  return completed;
}

/**
 * Computes the complete set of unique Gold Star IDs earned by the user,
 * combining persisted `earnedStars` with any retroactively completed rooms,
 * monuments, and curriculum units.
 */
export function getEarnedStarIdsSet(state: PersistedAppState): Set<string> {
  const ids = new Set<string>();

  for (const star of state.earnedStars) {
    ids.add(star.id);
  }
  for (const wbId of state.completedWestBankSentences) {
    ids.add(`westbank:${wbId}`);
  }
  for (const kId of state.completedKarnakSentences) {
    ids.add(`karnak:${kId}`);
  }
  for (const inscId of state.completedInscriptions) {
    ids.add(`decoder:${inscId}`);
  }
  for (const tier of getCompletedUnitTiers(state.progress)) {
    ids.add(`unit:${tier}`);
  }

  return ids;
}

export function countEarnedGoldStars(state: PersistedAppState): number {
  return getEarnedStarIdsSet(state).size;
}

export function upsertCollectibleStar(
  prevStars: EarnedGoldStar[],
  input: {
    id: string;
    category: GoldStarCategory;
    title: string;
    subtitle: string;
  },
  now: number = Date.now()
): EarnedGoldStar[] {
  const existingIdx = prevStars.findIndex((s) => s.id === input.id);
  if (existingIdx >= 0) {
    const existing = prevStars[existingIdx]!;
    const updated: EarnedGoldStar = {
      ...existing,
      title: input.title || existing.title,
      subtitle: input.subtitle || existing.subtitle,
      count: existing.count + 1,
    };
    const next = [...prevStars];
    next[existingIdx] = updated;
    return next;
  }

  return [
    {
      id: input.id,
      category: input.category,
      title: input.title,
      subtitle: input.subtitle,
      earnedAt: now,
      count: 1,
    },
    ...prevStars,
  ];
}

export function appendSessionStar(
  prevStars: EarnedGoldStar[],
  input: {
    category: 'lesson' | 'review' | 'drill' | 'arcade';
    title: string;
    subtitle: string;
  },
  now: number = Date.now()
): EarnedGoldStar[] {
  const existingSessionCount = prevStars.filter(
    (s) => s.category === input.category
  ).length;
  const id = `${input.category}:${now}-${existingSessionCount + 1}`;
  const created: EarnedGoldStar = {
    id,
    category: input.category,
    title: input.title,
    subtitle: input.subtitle,
    earnedAt: now,
    count: 1,
  };
  const combined = [created, ...prevStars];
  if (combined.length <= MAX_SESSION_STARS) {
    return combined;
  }
  return combined.slice(0, MAX_SESSION_STARS);
}
