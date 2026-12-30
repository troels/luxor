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

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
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
  rng: () => number = Math.random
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
  const fallbackPool = shuffleArray(ALL_CURRICULUM_CARDS, rng);

  const chosen: CurriculumCard[] = [];

  for (const bucket of [sameKindAndTier, sameKind, fallbackPool]) {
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
  rng: () => number = Math.random
): MultipleChoiceQuestion {
  const distractors = pickDistractors(target, pool, 3, rng);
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
  rng: () => number = Math.random
): SignBuilderQuestion {
  const expectedSignIds = target.componentSignIds;
  const usedIds = new Set(expectedSignIds);

  const decoyCandidates = shuffleArray(
    GLYPH_SIGNS.filter((s) => !usedIds.has(s.id)).map((s) => s.id),
    rng
  );
  const decoyCount = Math.min(4, Math.max(3, 7 - Math.min(4, expectedSignIds.length)));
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

export function generateMixedDrillBatch(
  eligibleCards: CurriculumCard[],
  batchSize: number = 10,
  includeSignBuilder: boolean = true,
  rng: () => number = Math.random
): DrillQuestion[] {
  const source = eligibleCards.length >= 4 ? eligibleCards : ALL_CURRICULUM_CARDS;
  const questions: DrillQuestion[] = [];
  let bag = shuffleArray(source, rng);

  for (let i = 0; i < batchSize; i += 1) {
    if (bag.length === 0) {
      bag = shuffleArray(source, rng);
    }
    const target = bag.pop()!;
    const canBuild =
      includeSignBuilder &&
      target.componentSignIds.length >= 2 &&
      target.componentSignIds.length <= 8;

    const roll = rng();
    if (canBuild && i % 3 === 2) {
      questions.push(generateSignBuilderQuestion(target, rng));
    } else if (roll < 0.55) {
      questions.push(
        generateMultipleChoiceQuestion(target, 'glyph-to-meaning', source, true, rng)
      );
    } else {
      questions.push(
        generateMultipleChoiceQuestion(target, 'meaning-to-glyph', source, false, rng)
      );
    }
  }

  return questions;
}
