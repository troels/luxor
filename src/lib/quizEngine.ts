import { ALL_CURRICULUM_CARDS, GLYPH_SIGNS } from '../data/curriculum';
import type { CurriculumCard, ReadingDirection } from '../types/hieroglyph';

export interface MultipleChoiceQuestion {
  type: 'glyph-to-meaning' | 'meaning-to-glyph';
  target: CurriculumCard;
  options: CurriculumCard[];
  direction: ReadingDirection;
}

export interface BuilderTile {
  tileId: string;
  signId: string;
}

export interface SignBuilderQuestion {
  type: 'sign-builder';
  target: CurriculumCard;
  expectedSignIds: string[];
  poolTiles: BuilderTile[];
}

export type DrillQuestion = MultipleChoiceQuestion | SignBuilderQuestion;

export function shuffleArray<T>(
  items: readonly T[],
  rng: () => number = Math.random
): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = tmp;
  }
  return copy;
}

export function pickDistractors(
  target: CurriculumCard,
  pool: CurriculumCard[] = ALL_CURRICULUM_CARDS,
  count: number = 3,
  rng: () => number = Math.random,
  strictPool: boolean = false
): CurriculumCard[] {
  const isDistinct = (candidate: CurriculumCard, chosen: CurriculumCard[]) =>
    candidate.id !== target.id &&
    candidate.meaning !== target.meaning &&
    !chosen.some((c) => c.id === candidate.id || c.meaning === target.meaning);

  const sameKindAndTier = shuffleArray(
    pool.filter((c) => c.kind === target.kind && c.tier === target.tier),
    rng
  );
  const sameKind = shuffleArray(
    pool.filter((c) => c.kind === target.kind),
    rng
  );
  const anyInPool = shuffleArray(pool, rng);
  const buckets = strictPool
    ? [sameKindAndTier, sameKind, anyInPool]
    : [sameKindAndTier, sameKind, anyInPool, shuffleArray(ALL_CURRICULUM_CARDS, rng)];

  const chosen: CurriculumCard[] = [];

  for (const bucket of buckets) {
    for (const candidate of bucket) {
      if (chosen.length >= count) break;
      if (isDistinct(candidate, chosen)) {
        chosen.push(candidate);
      }
    }
    if (chosen.length >= count) break;
  }

  return chosen;
}

export function generateMultipleChoiceQuestion(
  target: CurriculumCard,
  mode: 'glyph-to-meaning' | 'meaning-to-glyph',
  pool: CurriculumCard[] = ALL_CURRICULUM_CARDS,
  allowRtlFlip: boolean = false,
  rng: () => number = Math.random,
  strictPool: boolean = false
): MultipleChoiceQuestion {
  const distractors = pickDistractors(target, pool, 3, rng, strictPool);
  const options = shuffleArray([target, ...distractors], rng);
  const direction: ReadingDirection =
    allowRtlFlip && rng() < 0.35 ? 'rtl' : 'ltr';

  return {
    type: mode,
    target,
    options,
    direction,
  };
}

export function generateSignBuilderQuestion(
  target: CurriculumCard,
  rng: () => number = Math.random,
  preferredPool?: CurriculumCard[]
): SignBuilderQuestion {
  const expectedSignIds = target.componentSignIds;
  const usedIds = new Set(expectedSignIds);

  const poolSignIds = preferredPool
    ? Array.from(
        new Set(preferredPool.flatMap((c) => c.componentSignIds))
      ).filter((id) => !usedIds.has(id))
    : [];

  const fallbackSignIds = GLYPH_SIGNS.filter(
    (s) => !usedIds.has(s.id) && !poolSignIds.includes(s.id)
  ).map((s) => s.id);

  const decoyCandidates = [
    ...shuffleArray(poolSignIds, rng),
    ...shuffleArray(fallbackSignIds, rng),
  ];

  const decoyCount = Math.min(
    4,
    Math.max(2, 7 - Math.min(4, expectedSignIds.length)),
    poolSignIds.length > 0 ? Math.max(poolSignIds.length, 2) : 4
  );
  const decoys = decoyCandidates.slice(0, decoyCount);

  const allSignIds = [...expectedSignIds, ...decoys];
  const rawTiles: BuilderTile[] = allSignIds.map((signId, index) => ({
    tileId: `tile-${index}-${signId}`,
    signId,
  }));

  return {
    type: 'sign-builder',
    target,
    expectedSignIds,
    poolTiles: shuffleArray(rawTiles, rng),
  };
}

/**
 * Generates a drill round strictly from `passedCards` (never pulling unpassed cards).
 */
export function generateMixedDrillBatch(
  passedCards: CurriculumCard[],
  maxQuestions?: number,
  includeSignBuilder: boolean = true,
  rng: () => number = Math.random,
  distractorPool?: CurriculumCard[]
): DrillQuestion[] {
  if (passedCards.length === 0) {
    return [];
  }

  const effectivePool =
    distractorPool && distractorPool.length >= passedCards.length
      ? distractorPool
      : passedCards;
  const strictPool = effectivePool.length >= 2;

  const shuffledTargets = shuffleArray(passedCards, rng);
  const limit =
    maxQuestions !== undefined
      ? Math.min(maxQuestions, shuffledTargets.length)
      : shuffledTargets.length;
  const targets = shuffledTargets.slice(0, limit);

  return targets.map((target, i) => {
    const canBuild =
      includeSignBuilder &&
      target.componentSignIds.length >= 2 &&
      target.componentSignIds.length <= 8;

    const roll = rng();
    if (canBuild && i % 3 === 2) {
      return generateSignBuilderQuestion(target, rng, effectivePool);
    }
    if (roll < 0.55) {
      return generateMultipleChoiceQuestion(
        target,
        'glyph-to-meaning',
        effectivePool,
        true,
        rng,
        strictPool
      );
    }
    return generateMultipleChoiceQuestion(
      target,
      'meaning-to-glyph',
      effectivePool,
      false,
      rng,
      strictPool
    );
  });
}
