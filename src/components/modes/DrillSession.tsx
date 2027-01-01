import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Delete,
  HelpCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  ALL_CURRICULUM_CARDS,
  GLYPH_SIGN_MAP,
  TIER_METADATA,
} from '../../data/curriculum';
import {
  type BuilderTile,
  type DrillQuestion,
  generateMixedDrillBatch,
} from '../../lib/quizEngine';
import { isCardPassed } from '../../lib/srs';
import type { CurriculumCard, TierNumber } from '../../types/hieroglyph';
import type { CardProgress } from '../../types/srs';
import { GoldStarCelebration } from '../GoldStarCelebration';
import { QuadratRenderer } from '../hieroglyphs/QuadratRenderer';
import { SignInspector } from '../hieroglyphs/SignInspector';

type DrillFilter = 'all-passed' | TierNumber;

interface DrillSessionProps {
  progressMap: Record<string, CardProgress>;
  initialTier?: TierNumber;
  onStartLesson: () => void;
  onCompleteDrill?: (info: {
    score: number;
    total: number;
    tier?: TierNumber;
  }) => void;
  totalStars?: number;
  onOpenStars?: () => void;
}

export function DrillSession({
  progressMap,
  initialTier,
  onStartLesson,
  onCompleteDrill,
  totalStars,
  onOpenStars,
}: DrillSessionProps) {
  // Snapshot passed lesson cards at the start/restart of each drill round
  const allPassedCards = useMemo(
    () => ALL_CURRICULUM_CARDS.filter((c) => isCardPassed(progressMap[c.id])),
    [progressMap]
  );

  const passedTiers = useMemo(() => {
    return TIER_METADATA.map((meta) => ({
      ...meta,
      cards: allPassedCards.filter((c) => c.tier === meta.tier),
    })).filter((t) => t.cards.length > 0);
  }, [allPassedCards]);

  const resolveValidFilter = (requested?: TierNumber): DrillFilter => {
    if (
      requested &&
      allPassedCards.some((c) => c.tier === requested)
    ) {
      return requested;
    }
    return 'all-passed';
  };

  const [filter, setFilter] = useState<DrillFilter>(() =>
    resolveValidFilter(initialTier)
  );
  const [limitMode, setLimitMode] = useState<'all' | '10'>('all');
  const [seed, setSeed] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);

  // Sync if user clicked "Drill Tier" from Dashboard for a specific passed tier
  useEffect(() => {
    const nextFilter = resolveValidFilter(initialTier);
    setFilter(nextFilter);
    setQIndex(0);
    setScore(0);
    resetQuestionInteractiveState();
  }, [initialTier]);

  // Answer state per question
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [placedTiles, setPlacedTiles] = useState<BuilderTile[]>([]);
  const [builderSubmitted, setBuilderSubmitted] = useState(false);
  const [showBuilderHint, setShowBuilderHint] = useState(false);

  const eligiblePool: CurriculumCard[] = useMemo(() => {
    if (filter === 'all-passed') {
      return allPassedCards;
    }
    const tierMatches = allPassedCards.filter((c) => c.tier === filter);
    return tierMatches.length > 0 ? tierMatches : allPassedCards;
  }, [filter, allPassedCards]);

  const maxQuestions =
    limitMode === '10' && eligiblePool.length > 10 ? 10 : eligiblePool.length;

  const questions: DrillQuestion[] = useMemo(() => {
    void seed;
    // Targets come from `eligiblePool` (passed cards in selected filter);
    // distractors draw strictly from `allPassedCards` so zero unlearned signs ever appear!
    return generateMixedDrillBatch(
      eligiblePool,
      maxQuestions,
      true,
      Math.random,
      allPassedCards
    );
  }, [eligiblePool, maxQuestions, allPassedCards, seed]);

  const currentQuestion = questions[qIndex] ?? null;

  function resetQuestionInteractiveState() {
    setSelectedOptionId(null);
    setPlacedTiles([]);
    setBuilderSubmitted(false);
    setShowBuilderHint(false);
  }

  function handleSelectFilter(next: DrillFilter) {
    setFilter(next);
    setQIndex(0);
    setScore(0);
    resetQuestionInteractiveState();
    setSeed((s) => s + 1);
  }

  function handleToggleLimit(next: 'all' | '10') {
    setLimitMode(next);
    setQIndex(0);
    setScore(0);
    resetQuestionInteractiveState();
    setSeed((s) => s + 1);
  }

  function handleRestart() {
    setQIndex(0);
    setScore(0);
    resetQuestionInteractiveState();
    setSeed((s) => s + 1);
  }

  function handleMcqPick(optionId: string, targetId: string) {
    if (selectedOptionId) return;
    setSelectedOptionId(optionId);
    if (optionId === targetId) {
      setScore((s) => s + 1);
    }
  }

  function handleTapPoolTile(tile: BuilderTile, maxLen: number) {
    if (builderSubmitted || placedTiles.length >= maxLen) return;
    if (placedTiles.some((t) => t.tileId === tile.tileId)) return;
    setPlacedTiles((prev) => [...prev, tile]);
  }

  function handleRemovePlacedTile(tileId: string) {
    if (builderSubmitted) return;
    setPlacedTiles((prev) => prev.filter((t) => t.tileId !== tileId));
  }

  function handleSubmitBuilder(expectedSignIds: string[]) {
    if (builderSubmitted) return;
    setBuilderSubmitted(true);
    const matches =
      placedTiles.length === expectedSignIds.length &&
      placedTiles.every((t, idx) => t.signId === expectedSignIds[idx]);
    if (matches) {
      setScore((s) => s + 1);
    }
  }

  function handleNextQuestion() {
    resetQuestionInteractiveState();
    if (qIndex + 1 >= questions.length && questions.length > 0) {
      onCompleteDrill?.({
        score,
        total: questions.length,
        tier: filter === 'all-passed' ? undefined : filter,
      });
    }
    setQIndex((i) => i + 1);
  }

  // Empty State when no lessons have been passed yet
  if (allPassedCards.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-amber-900/20 bg-white/95 p-6 text-center shadow-xs dark:border-stone-800 dark:bg-stone-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
          <Sparkles className="h-7 w-7" />
        </div>
        <h2 className="mt-3 text-xl font-extrabold text-stone-900 dark:text-white">
          Pass Your First Lesson to Start Drilling
        </h2>
        <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
          Drills only test hieroglyphs and cartouches from lessons you have
          already passed—so you will never be quizzed on unfamiliar signs.
        </p>
        <button
          type="button"
          onClick={onStartLesson}
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white hover:bg-amber-700 active:bg-amber-800"
        >
          <Sparkles className="h-4 w-4" />
          Start First Lesson →
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* Mobile-Swipeable Filter Pills (Only Passed Lessons!) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1">
          <button
            type="button"
            onClick={() => handleSelectFilter('all-passed')}
            className={`min-h-10 shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              filter === 'all-passed'
                ? 'bg-amber-600 text-white'
                : 'border border-stone-300 bg-white/80 text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
            }`}
          >
            All Passed ({allPassedCards.length})
          </button>

          {passedTiers.length > 1 &&
            passedTiers.map((t) => (
              <button
                key={t.tier}
                type="button"
                onClick={() => handleSelectFilter(t.tier)}
                className={`min-h-10 shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  filter === t.tier
                    ? 'bg-amber-600 text-white'
                    : 'border border-stone-300 bg-white/80 text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                }`}
              >
                T{t.tier}: {t.shortTitle} ({t.cards.length})
              </button>
            ))}
        </div>

        {eligiblePool.length > 10 && (
          <div className="inline-flex rounded-xl border border-stone-300 bg-white/80 p-0.5 text-[11px] font-bold dark:border-stone-700 dark:bg-stone-900">
            <button
              type="button"
              onClick={() => handleToggleLimit('all')}
              className={`rounded-lg px-2.5 py-1 ${
                limitMode === 'all'
                  ? 'bg-sky-900 text-white dark:bg-sky-700'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              All {eligiblePool.length}
            </button>
            <button
              type="button"
              onClick={() => handleToggleLimit('10')}
              className={`rounded-lg px-2.5 py-1 ${
                limitMode === '10'
                  ? 'bg-sky-900 text-white dark:bg-sky-700'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              Quick 10
            </button>
          </div>
        )}
      </div>

      {/* Finished Round Summary */}
      {!currentQuestion ? (
        <div className="rounded-2xl border border-amber-700/25 bg-white/95 p-6 text-center dark:border-stone-800 dark:bg-stone-900">
          <GoldStarCelebration
            label={
              score === questions.length
                ? 'Flawless Drill Gold Star!'
                : 'Drill Gold Star Earned!'
            }
            totalStars={totalStars}
            onOpenIndex={onOpenStars}
          />
          <h2 className="mt-3 text-2xl font-extrabold">
            Drill Complete: {score} / {questions.length}
          </h2>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            {score === questions.length
              ? 'Flawless royal scribe accuracy across your passed lessons!'
              : score >= Math.ceil(questions.length * 0.7)
                ? 'Strong monument recognition—keep sharpening those lookalike signs!'
                : 'Every miss makes the stone carvings clearer next round!'}
          </p>
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white hover:bg-amber-700"
            >
              <RotateCcw className="h-4 w-4" />
              Drill Passed Cards Again
            </button>
            <button
              type="button"
              onClick={onStartLesson}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-amber-600 bg-amber-50/80 px-5 py-3 text-sm font-bold text-amber-900 hover:bg-amber-100 dark:border-amber-500 dark:bg-amber-950/40 dark:text-amber-200"
            >
              <Sparkles className="h-4 w-4" />
              Learn Next Lesson →
            </button>
          </div>
        </div>
      ) : (
        <div className="carved-stone rounded-2xl border border-stone-300/90 bg-white/95 p-4 sm:p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900/95">
          {/* Progress Header */}
          <div className="mb-3 flex items-center justify-between text-xs font-bold text-stone-600 dark:text-stone-400">
            <span>
              Card {qIndex + 1} / {questions.length}
            </span>
            <span>Score: {score}</span>
          </div>
          <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
            <div
              className="h-full rounded-full bg-amber-600 transition-all"
              style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          {/* 1. GLYPH -> MEANING */}
          {currentQuestion.type === 'glyph-to-meaning' && (
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-500 uppercase dark:text-stone-400">
                  Read the Carved Hieroglyph
                </span>
                {currentQuestion.direction === 'rtl' && (
                  <span className="rounded-md bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-900 dark:bg-sky-950 dark:text-sky-300">
                    ← Mirrored Right-to-Left
                  </span>
                )}
              </div>

              <div className="my-3.5 flex min-h-32 items-center justify-center rounded-2xl border border-amber-900/15 bg-[#f7f0df] p-4 dark:border-amber-200/10 dark:bg-stone-950">
                <QuadratRenderer
                  node={currentQuestion.target.layout}
                  direction={currentQuestion.direction}
                  size="xl"
                />
              </div>

              <div className="space-y-2">
                {currentQuestion.options.map((opt) => {
                  const isPicked = selectedOptionId === opt.id;
                  const isAnswer = opt.id === currentQuestion.target.id;
                  let cls =
                    'border-stone-300 bg-white hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800/80';
                  if (selectedOptionId) {
                    if (isAnswer) {
                      cls =
                        'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100';
                    } else if (isPicked) {
                      cls =
                        'border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-100';
                    } else {
                      cls = 'border-stone-200 opacity-55 dark:border-stone-800';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={Boolean(selectedOptionId)}
                      onClick={() =>
                        handleMcqPick(opt.id, currentQuestion.target.id)
                      }
                      className={`flex min-h-13 w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left transition ${cls}`}
                    >
                      <div>
                        <div className="text-sm font-bold">{opt.meaning}</div>
                        <div className="text-xs opacity-75">
                          “{opt.pronounce}” ({opt.transliteration})
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedOptionId && (
                <PostAnswerExplanation
                  card={currentQuestion.target}
                  onNext={handleNextQuestion}
                />
              )}
            </div>
          )}

          {/* 2. MEANING -> GLYPH (2x2 Thumb-Friendly Carved Stone Grid) */}
          {currentQuestion.type === 'meaning-to-glyph' && (
            <div>
              <p className="text-xs font-semibold text-stone-500 uppercase dark:text-stone-400">
                Spot the Matching Inscription
              </p>
              <div className="my-3 rounded-2xl bg-amber-50/90 p-4 text-center dark:bg-stone-950/80">
                <h3 className="text-lg font-extrabold text-stone-900 sm:text-xl dark:text-white">
                  {currentQuestion.target.meaning}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  “{currentQuestion.target.pronounce}” ({currentQuestion.target.transliteration})
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {currentQuestion.options.map((opt) => {
                  const isPicked = selectedOptionId === opt.id;
                  const isAnswer = opt.id === currentQuestion.target.id;
                  let cls =
                    'border-stone-300 bg-[#f7f0df] hover:border-amber-600 dark:border-stone-700 dark:bg-stone-950';
                  if (selectedOptionId) {
                    if (isAnswer) {
                      cls =
                        'border-emerald-600 ring-2 ring-emerald-500 bg-emerald-50 dark:bg-emerald-950/50';
                    } else if (isPicked) {
                      cls =
                        'border-rose-600 ring-2 ring-rose-500 bg-rose-50 dark:bg-rose-950/50';
                    } else {
                      cls = 'border-stone-200 opacity-45 dark:border-stone-800';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={Boolean(selectedOptionId)}
                      onClick={() =>
                        handleMcqPick(opt.id, currentQuestion.target.id)
                      }
                      aria-label={opt.meaning}
                      className={`flex min-h-28 flex-col items-center justify-center rounded-2xl border p-3 transition ${cls}`}
                    >
                      <QuadratRenderer node={opt.layout} size="md" />
                      {selectedOptionId && (
                        <span className="mt-2 line-clamp-1 text-[11px] font-semibold text-stone-700 dark:text-stone-300">
                          {opt.pronounce}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOptionId && (
                <PostAnswerExplanation
                  card={currentQuestion.target}
                  onNext={handleNextQuestion}
                />
              )}
            </div>
          )}

          {/* 3. TAP-TO-ASSEMBLE SIGN BUILDER */}
          {currentQuestion.type === 'sign-builder' && (
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-500 uppercase dark:text-stone-400">
                  Assemble the Signs in Order
                </span>
                <button
                  type="button"
                  onClick={() => setShowBuilderHint((h) => !h)}
                  className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100/70 dark:text-amber-300 dark:hover:bg-stone-800"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  Hint
                </button>
              </div>

              <div className="my-2.5 rounded-2xl bg-amber-50/90 p-3.5 text-center dark:bg-stone-950/80">
                <h3 className="text-lg font-extrabold text-stone-900 dark:text-white">
                  {currentQuestion.target.meaning}
                </h3>
                <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                  “{currentQuestion.target.pronounce}” ({currentQuestion.target.transliteration})
                </p>
                {showBuilderHint && (
                  <p className="mt-2 border-t border-amber-900/10 pt-2 text-xs text-stone-700 dark:border-stone-800 dark:text-stone-300">
                    {currentQuestion.target.literalBreakdown}
                  </p>
                )}
              </div>

              {/* Target Slots */}
              <div className="my-3 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-dashed border-amber-800/35 bg-[#f7f0df] p-3.5 min-h-20 dark:border-amber-400/30 dark:bg-stone-950">
                {currentQuestion.expectedSignIds.map((expectedId, slotIdx) => {
                  const placed = placedTiles[slotIdx];
                  const sign = placed ? GLYPH_SIGN_MAP[placed.signId] : null;
                  const slotCorrect =
                    builderSubmitted && placed?.signId === expectedId;
                  const slotWrong =
                    builderSubmitted && placed?.signId !== expectedId;

                  return (
                    <button
                      key={slotIdx}
                      type="button"
                      disabled={!placed || builderSubmitted}
                      onClick={() => placed && handleRemovePlacedTile(placed.tileId)}
                      className={`flex h-14 w-13 flex-col items-center justify-center rounded-xl border text-center transition ${
                        slotCorrect
                          ? 'border-emerald-600 bg-emerald-100 dark:bg-emerald-950'
                          : slotWrong
                            ? 'border-rose-600 bg-rose-100 dark:bg-rose-950'
                            : sign
                              ? 'border-amber-700 bg-white shadow-xs dark:border-amber-400 dark:bg-stone-800'
                              : 'border-stone-300/90 bg-white/50 dark:border-stone-700 dark:bg-stone-900/60'
                      }`}
                    >
                      {sign ? (
                        <span className="font-hieroglyph text-3xl leading-none">
                          {sign.unicode}
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-stone-400">
                          {slotIdx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Sign Tile Tray */}
              {!builderSubmitted && (
                <>
                  <div className="flex flex-wrap justify-center gap-2">
                    {currentQuestion.poolTiles.map((tile) => {
                      const used = placedTiles.some((t) => t.tileId === tile.tileId);
                      const sign = GLYPH_SIGN_MAP[tile.signId];
                      if (!sign) return null;
                      return (
                        <button
                          key={tile.tileId}
                          type="button"
                          disabled={used}
                          onClick={() =>
                            handleTapPoolTile(
                              tile,
                              currentQuestion.expectedSignIds.length
                            )
                          }
                          className={`flex min-h-14 min-w-14 flex-col items-center justify-center rounded-xl border px-3 py-2 transition ${
                            used
                              ? 'border-stone-200 bg-stone-100 opacity-30 dark:border-stone-800 dark:bg-stone-900'
                              : 'border-stone-300 bg-white hover:border-amber-600 active:bg-amber-100 dark:border-stone-700 dark:bg-stone-800'
                          }`}
                        >
                          <span className="font-hieroglyph text-3xl leading-none">
                            {sign.unicode}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      disabled={placedTiles.length === 0}
                      onClick={() =>
                        setPlacedTiles((prev) => prev.slice(0, prev.length - 1))
                      }
                      className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-stone-300 px-3.5 py-2.5 text-xs font-bold text-stone-700 disabled:opacity-40 dark:border-stone-700 dark:text-stone-300"
                    >
                      <Delete className="h-4 w-4" />
                      Undo
                    </button>

                    <button
                      type="button"
                      disabled={
                        placedTiles.length !== currentQuestion.expectedSignIds.length
                      }
                      onClick={() =>
                        handleSubmitBuilder(currentQuestion.expectedSignIds)
                      }
                      className="min-h-12 flex-1 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-700 disabled:opacity-45"
                    >
                      Check Inscription
                    </button>
                  </div>
                </>
              )}

              {builderSubmitted && (
                <div className="mt-3 space-y-3">
                  <div className="flex flex-col items-center rounded-xl bg-stone-100/90 p-3 dark:bg-stone-800/80">
                    <span className="mb-1 text-xs font-bold text-stone-600 dark:text-stone-300">
                      Carved Monument Layout:
                    </span>
                    <QuadratRenderer node={currentQuestion.target.layout} size="lg" />
                  </div>
                  <PostAnswerExplanation
                    card={currentQuestion.target}
                    onNext={handleNextQuestion}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function PostAnswerExplanation({
  card,
  onNext,
}: {
  card: CurriculumCard;
  onNext: () => void;
}) {
  return (
    <div className="mt-4 space-y-3 border-t border-stone-200 pt-3 dark:border-stone-800">
      <div className="rounded-xl bg-amber-50/85 p-3 text-xs leading-relaxed text-stone-800 dark:bg-amber-950/30 dark:text-stone-200">
        <div className="flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {card.meaning} — “{card.pronounce}”
        </div>
        <p className="mt-1">{card.mnemonic}</p>
      </div>

      {card.componentSignIds.length > 1 && (
        <SignInspector signIds={card.componentSignIds} />
      )}

      <button
        type="button"
        onClick={onNext}
        className="min-h-12 w-full rounded-xl bg-sky-900 px-4 py-3 text-sm font-bold text-white hover:bg-sky-800 dark:bg-sky-700 dark:hover:bg-sky-600"
      >
        Next Card →
      </button>
    </div>
  );
}
