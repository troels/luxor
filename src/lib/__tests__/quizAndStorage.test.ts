import { beforeEach, describe, expect, it } from 'vitest';
import { ALL_CURRICULUM_CARDS, CARD_BY_ID } from '../../data/curriculum';
import {
  appendSessionStar,
  countEarnedGoldStars,
  upsertCollectibleStar,
} from '../goldStars';
import {
  generateMixedDrillBatch,
  generateMultipleChoiceQuestion,
  generateSignBuilderQuestion,
} from '../quizEngine';
import {
  computeUpdatedStreak,
  createDefaultState,
  loadAppState,
  saveAppState,
  STORAGE_KEY,
} from '../storage';

describe('Quiz Engine & LocalStorage Persistence', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('picks 4 unique multiple-choice options matching target CardKind (e.g. cartouche vs cartouche)', () => {
    const ramesses = CARD_BY_ID['cartouche-ramesses2-prenomen']!;
    const q = generateMultipleChoiceQuestion(ramesses, 'glyph-to-meaning');

    expect(q.options).toHaveLength(4);
    expect(new Set(q.options.map((o) => o.id)).size).toBe(4);
    expect(q.options.some((o) => o.id === ramesses.id)).toBe(true);
    for (const opt of q.options) {
      expect(opt.kind).toBe('cartouche');
    }
  });

  it('generates distinct tile instances for Sign-Builder cards containing repeated signs (e.g. nb-tawy)', () => {
    const nbTawy = CARD_BY_ID['formula-nb-tawy']!;
    const q = generateSignBuilderQuestion(nbTawy);

    expect(q.expectedSignIds).toEqual(['V30', 'N16', 'N16']);
    const n16Tiles = q.poolTiles.filter((t) => t.signId === 'N16');
    expect(n16Tiles.length).toBeGreaterThanOrEqual(2);
    expect(new Set(q.poolTiles.map((t) => t.tileId)).size).toBe(
      q.poolTiles.length
    );
  });

  it('round-trips PersistedAppState via localStorage and recovers safely from corrupted JSON', () => {
    const state = createDefaultState({ theme: 'dark', unlockAllTiers: true });
    state.dailyStreak = 4;
    state.arcade.bestBlitzScore = 1800;
    saveAppState(state);

    const loaded = loadAppState();
    expect(loaded.settings.theme).toBe('dark');
    expect(loaded.settings.unlockAllTiers).toBe(true);
    expect(loaded.dailyStreak).toBe(4);
    expect(loaded.arcade.bestBlitzScore).toBe(1800);

    window.localStorage.setItem(STORAGE_KEY, '{not-valid-json');
    const recovered = loadAppState();
    expect(recovered.version).toBe(1);
    expect(recovered.progress).toEqual({});
    expect(recovered.earnedStars).toEqual([]);
  });

  it('persists earned Gold Stars, increments replay counts, and counts retroactive completions', () => {
    const state = createDefaultState();
    expect(countEarnedGoldStars(state)).toBe(0);

    state.earnedStars = upsertCollectibleStar(
      state.earnedStars,
      {
        id: 'westbank:wb-kv62-mouth-1',
        category: 'westbank',
        title: 'Tomb KV62 — King Tutankhamun',
        subtitle: 'Opening of the Mouth',
      },
      1000
    );
    state.earnedStars = upsertCollectibleStar(
      state.earnedStars,
      {
        id: 'westbank:wb-kv62-mouth-1',
        category: 'westbank',
        title: 'Tomb KV62 — King Tutankhamun',
        subtitle: 'Opening of the Mouth',
      },
      2000
    );
    expect(state.earnedStars).toHaveLength(1);
    expect(state.earnedStars[0]?.count).toBe(2);

    state.earnedStars = appendSessionStar(
      state.earnedStars,
      {
        category: 'lesson',
        title: 'Guided Lesson Graduated (Unit 1)',
        subtitle: 'Unlocked 5 new Luxor hieroglyph cards',
      },
      3000
    );
    // Also simulate a previously completed Karnak sentence before earnedStars existed
    state.completedKarnakSentences = ['k1-seti2-1'];

    saveAppState(state);
    const reloaded = loadAppState();
    expect(reloaded.earnedStars).toHaveLength(2);
    expect(countEarnedGoldStars(reloaded)).toBe(3);
  });

  it('increments daily streak across consecutive calendar days and resets after gaps', () => {
    const day1 = new Date(2026, 11, 28, 10, 0, 0);
    const s1 = computeUpdatedStreak(0, null, day1);
    expect(s1).toEqual({ dailyStreak: 1, lastStudyDate: '2026-12-28' });

    // Same day study keeps streak at 1
    const s1b = computeUpdatedStreak(s1.dailyStreak, s1.lastStudyDate, day1);
    expect(s1b.dailyStreak).toBe(1);

    // Consecutive next day increments to 2
    const day2 = new Date(2026, 11, 29, 19, 30, 0);
    const s2 = computeUpdatedStreak(s1.dailyStreak, s1.lastStudyDate, day2);
    expect(s2).toEqual({ dailyStreak: 2, lastStudyDate: '2026-12-29' });

    // Skipping a day resets to 1
    const day4 = new Date(2026, 11, 31, 9, 0, 0);
    const s4 = computeUpdatedStreak(s2.dailyStreak, s2.lastStudyDate, day4);
    expect(s4).toEqual({ dailyStreak: 1, lastStudyDate: '2026-12-31' });
  });

  it('restricts Drills strictly to passed lesson cards for both targets and options', () => {
    expect(generateMixedDrillBatch([])).toEqual([]);

    // Simulate passing 5 cards (including a Tier 4 formula so sameKind is empty within pool)
    const passed = [
      ALL_CURRICULUM_CARDS[0]!,
      ALL_CURRICULUM_CARDS[1]!,
      ALL_CURRICULUM_CARDS[2]!,
      ALL_CURRICULUM_CARDS[3]!,
      CARD_BY_ID['formula-za-ra']!,
    ];
    const passedIds = new Set(passed.map((c) => c.id));

    const batch = generateMixedDrillBatch(passed);
    expect(batch).toHaveLength(5);

    for (const q of batch) {
      expect(passedIds.has(q.target.id)).toBe(true);
      if (q.type !== 'sign-builder') {
        for (const opt of q.options) {
          expect(passedIds.has(opt.id)).toBe(true);
        }
      }
    }
  });
});
