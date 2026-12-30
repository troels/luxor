import { describe, expect, it } from 'vitest';
import { ALL_CURRICULUM_CARDS, CARDS_BY_TIER } from '../../data/curriculum';
import {
  DAY_MS,
  formatIntervalPreview,
  getDueCards,
  isTierUnlocked,
  MIN_EASE_FACTOR,
  scheduleCard,
  TIER_UNLOCK_RATIO,
} from '../srs';
import type { CardProgress } from '../../types/srs';

describe('SM-2 Spaced Repetition Scheduler', () => {
  const T0 = 1_700_000_000_000;

  it('graduates a new card to 1 day on Good and 4 days on Easy', () => {
    const good = scheduleCard(undefined, 'sign-G1', 'good', T0);
    expect(good.state).toBe('review');
    expect(good.intervalDays).toBe(1);
    expect(good.dueAt).toBe(T0 + DAY_MS);

    const easy = scheduleCard(undefined, 'sign-G1', 'easy', T0);
    expect(easy.state).toBe('review');
    expect(easy.intervalDays).toBe(4);
    expect(easy.easeFactor).toBe(2.65);
  });

  it('grows review intervals and handles lapses without dropping easeFactor below 1.3', () => {
    let card = scheduleCard(undefined, 'sign-S34', 'good', T0);
    card = scheduleCard(card, 'sign-S34', 'good', T0 + DAY_MS);
    expect(card.intervalDays).toBe(3);

    card = scheduleCard(card, 'sign-S34', 'good', T0 + 4 * DAY_MS);
    expect(card.intervalDays).toBe(8);

    // Repeated lapses floor easeFactor at MIN_EASE_FACTOR (1.3)
    for (let i = 0; i < 10; i += 1) {
      card = scheduleCard(card, 'sign-S34', 'again', T0 + 10 * DAY_MS);
      // Re-graduate so we can lapse from review again
      card = { ...card, state: 'review', intervalDays: 3 };
    }
    expect(card.easeFactor).toBe(MIN_EASE_FACTOR);
    expect(card.lapses).toBe(10);
  });

  it('formats Anki interval preview labels cleanly', () => {
    expect(formatIntervalPreview(undefined, 'sign-G1', 'again')).toBe('<1m');
    expect(formatIntervalPreview(undefined, 'sign-G1', 'hard')).toBe('12h');
    expect(formatIntervalPreview(undefined, 'sign-G1', 'good')).toBe('1d');
    expect(formatIntervalPreview(undefined, 'sign-G1', 'easy')).toBe('4d');
  });

  it('returns only due introduced cards sorted by dueAt', () => {
    const c1 = ALL_CURRICULUM_CARDS[0]!;
    const c2 = ALL_CURRICULUM_CARDS[1]!;
    const c3 = ALL_CURRICULUM_CARDS[2]!;

    const progress: Record<string, CardProgress> = {
      [c1.id]: {
        cardId: c1.id,
        state: 'review',
        easeFactor: 2.5,
        intervalDays: 1,
        repetitions: 1,
        dueAt: T0 + 5000, // Future — not due yet
        lapses: 0,
        lastReviewedAt: T0,
      },
      [c2.id]: {
        cardId: c2.id,
        state: 'review',
        easeFactor: 2.5,
        intervalDays: 1,
        repetitions: 1,
        dueAt: T0 - 1000,
        lapses: 0,
        lastReviewedAt: T0 - DAY_MS,
      },
      [c3.id]: {
        cardId: c3.id,
        state: 'learning',
        easeFactor: 2.5,
        intervalDays: 0,
        repetitions: 0,
        dueAt: T0 - 5000,
        lapses: 1,
        lastReviewedAt: T0 - 6000,
      },
    };

    const due = getDueCards(ALL_CURRICULUM_CARDS, progress, T0);
    expect(due.map((c) => c.id)).toEqual([c3.id, c2.id]);
  });

  it('unlocks Tier 2 once 60% of Tier 1 is introduced, or immediately when unlockAll is enabled', () => {
    const emptyProgress: Record<string, CardProgress> = {};
    expect(isTierUnlocked(1, emptyProgress, false)).toBe(true);
    expect(isTierUnlocked(2, emptyProgress, false)).toBe(false);
    expect(isTierUnlocked(6, emptyProgress, true)).toBe(true);

    const tier1Cards = CARDS_BY_TIER[1];
    const needed = Math.ceil(tier1Cards.length * TIER_UNLOCK_RATIO);
    const partialProgress: Record<string, CardProgress> = {};

    for (let i = 0; i < needed; i += 1) {
      const id = tier1Cards[i]!.id;
      partialProgress[id] = scheduleCard(undefined, id, 'good', T0);
    }

    expect(isTierUnlocked(2, partialProgress, false)).toBe(true);
  });
});
