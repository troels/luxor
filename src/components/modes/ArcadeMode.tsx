import { useEffect, useMemo, useState } from 'react';
import { Flame, Heart, Play, RotateCcw, Timer, Zap } from 'lucide-react';
import { ALL_CURRICULUM_CARDS } from '../../data/curriculum';
import {
  generateMultipleChoiceQuestion,
  type MultipleChoiceQuestion,
  shuffleArray,
} from '../../lib/quizEngine';
import { isCardPassed } from '../../lib/srs';
import type { ArcadeStats, CardProgress } from '../../types/srs';
import { GoldStarCelebration } from '../GoldStarCelebration';
import { QuadratRenderer } from '../hieroglyphs/QuadratRenderer';

type ArcadeVariant = 'blitz' | 'survival';

interface ArcadeModeProps {
  progressMap: Record<string, CardProgress>;
  arcadeStats: ArcadeStats;
  onRecordResult: (variant: ArcadeVariant, value: number) => void;
  totalStars?: number;
  onOpenStars?: () => void;
}

const BLITZ_SECONDS = 60;
const INITIAL_HEARTS = 3;

export function ArcadeMode({
  progressMap,
  arcadeStats,
  onRecordResult,
  totalStars,
  onOpenStars,
}: ArcadeModeProps) {
  const learnedCards = useMemo(
    () => ALL_CURRICULUM_CARDS.filter((c) => isCardPassed(progressMap[c.id])),
    [progressMap]
  );

  const [variant, setVariant] = useState<ArcadeVariant>('blitz');
  const [deckScope, setDeckScope] = useState<'learned' | 'all'>(
    learnedCards.length >= 3 ? 'learned' : 'all'
  );
  const [status, setStatus] = useState<'lobby' | 'playing' | 'gameover'>('lobby');

  const [timeLeft, setTimeLeft] = useState(BLITZ_SECONDS);
  const [hearts, setHearts] = useState(INITIAL_HEARTS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestRunStreak, setBestRunStreak] = useState(0);
  const [question, setQuestion] = useState<MultipleChoiceQuestion | null>(null);
  const [flashState, setFlashState] = useState<'correct' | 'wrong' | null>(null);

  const isStrictLearned = deckScope === 'learned' && learnedCards.length >= 3;
  const pool = useMemo(
    () => (isStrictLearned ? learnedCards : ALL_CURRICULUM_CARDS),
    [isStrictLearned, learnedCards]
  );

  function nextRandomQuestion(currentStreak: number): MultipleChoiceQuestion {
    const picked = shuffleArray(pool)[0] ?? ALL_CURRICULUM_CARDS[0]!;
    const mode = Math.random() < 0.7 ? 'glyph-to-meaning' : 'meaning-to-glyph';
    const allowRtl = currentStreak >= 2;
    return generateMultipleChoiceQuestion(
      picked,
      mode,
      pool,
      allowRtl,
      Math.random,
      isStrictLearned
    );
  }

  function startGame(chosenVariant: ArcadeVariant = variant) {
    setVariant(chosenVariant);
    setScore(0);
    setStreak(0);
    setBestRunStreak(0);
    setTimeLeft(BLITZ_SECONDS);
    setHearts(INITIAL_HEARTS);
    setFlashState(null);
    setQuestion(nextRandomQuestion(0));
    setStatus('playing');
  }

  function finishGame(finalScore: number, finalBestStreak: number) {
    setStatus('gameover');
    if (variant === 'blitz') {
      onRecordResult('blitz', finalScore);
    } else {
      onRecordResult('survival', finalBestStreak);
    }
  }

  // Countdown timer for 60s Blitz
  useEffect(() => {
    if (status !== 'playing' || variant !== 'blitz') return;
    if (timeLeft <= 0) {
      finishGame(score, bestRunStreak);
      return;
    }

    const id = window.setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearInterval(id);
  }, [status, variant, timeLeft, score, bestRunStreak]);

  function handleAnswer(optionId: string) {
    if (!question || status !== 'playing' || flashState) return;

    const correct = optionId === question.target.id;
    if (correct) {
      const nextStreak = streak + 1;
      const nextBest = Math.max(bestRunStreak, nextStreak);
      const multiplier = Math.min(4, 1 + Math.floor(streak / 3));
      const nextScore = score + 100 * multiplier;

      setStreak(nextStreak);
      setBestRunStreak(nextBest);
      setScore(nextScore);
      setFlashState('correct');

      window.setTimeout(() => {
        setFlashState(null);
        setQuestion(nextRandomQuestion(nextStreak));
      }, 180);
    } else {
      setStreak(0);
      setFlashState('wrong');

      if (variant === 'survival') {
        const nextHearts = hearts - 1;
        setHearts(nextHearts);
        if (nextHearts <= 0) {
          window.setTimeout(() => {
            setFlashState(null);
            finishGame(score, bestRunStreak);
          }, 320);
          return;
        }
      }

      window.setTimeout(() => {
        setFlashState(null);
        setQuestion(nextRandomQuestion(0));
      }, 320);
    }
  }

  // LOBBY
  if (status === 'lobby') {
    return (
      <div className="mx-auto max-w-xl space-y-4">
        <div className="carved-stone rounded-2xl border border-amber-900/20 bg-white/95 p-5 dark:border-stone-800 dark:bg-stone-900">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
            <Zap className="h-5 w-5" />
            <span className="text-xs font-extrabold tracking-wide uppercase">
              Reflex Memorization Game
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-stone-900 dark:text-white">
            Luxor Temple Arcade
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Build instant sight-reading speed on signs, gods, royal titles, and
            pharaoh cartouches—including mirrored Right-to-Left carvings once your
            combo heats up!
          </p>

          {/* High Scores */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-amber-50/90 p-3 dark:bg-stone-950/75">
              <div className="text-xs font-medium text-stone-600 dark:text-stone-400">
                Best 60s Blitz Score
              </div>
              <div className="mt-0.5 text-xl font-extrabold text-amber-700 dark:text-amber-400">
                {arcadeStats.bestBlitzScore}
              </div>
            </div>
            <div className="rounded-xl bg-rose-50/80 p-3 dark:bg-stone-950/75">
              <div className="text-xs font-medium text-stone-600 dark:text-stone-400">
                Best 3-Life Streak
              </div>
              <div className="mt-0.5 text-xl font-extrabold text-rose-700 dark:text-rose-400">
                {arcadeStats.bestSurvivalStreak}
              </div>
            </div>
          </div>

          {/* Deck Scope */}
          {learnedCards.length >= 3 && (
            <div className="mt-4">
              <label className="block text-xs font-bold text-stone-600 dark:text-stone-400">
                Card Pool
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeckScope('learned')}
                  className={`min-h-11 rounded-xl border px-3 py-2 text-xs font-bold ${
                    deckScope === 'learned'
                      ? 'border-amber-600 bg-amber-100 text-amber-950 dark:bg-amber-500/20 dark:text-amber-200'
                      : 'border-stone-300 bg-white dark:border-stone-700 dark:bg-stone-800'
                  }`}
                >
                  Learned Cards ({learnedCards.length})
                </button>
                <button
                  type="button"
                  onClick={() => setDeckScope('all')}
                  className={`min-h-11 rounded-xl border px-3 py-2 text-xs font-bold ${
                    deckScope === 'all'
                      ? 'border-amber-600 bg-amber-100 text-amber-950 dark:bg-amber-500/20 dark:text-amber-200'
                      : 'border-stone-300 bg-white dark:border-stone-700 dark:bg-stone-800'
                  }`}
                >
                  Full Luxor Deck ({ALL_CURRICULUM_CARDS.length})
                </button>
              </div>
            </div>
          )}

          {/* Mode Launchers */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => startGame('blitz')}
              className="flex min-h-16 items-center justify-between rounded-2xl bg-amber-600 p-4 text-left text-white shadow-xs hover:bg-amber-700 active:scale-[0.99]"
            >
              <div>
                <div className="flex items-center gap-1.5 text-base font-extrabold">
                  <Timer className="h-5 w-5" />
                  60s Temple Blitz
                </div>
                <div className="text-xs text-amber-100">
                  Race the clock with up to ×4 combo
                </div>
              </div>
              <Play className="h-5 w-5 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => startGame('survival')}
              className="flex min-h-16 items-center justify-between rounded-2xl bg-rose-700 p-4 text-left text-white shadow-xs hover:bg-rose-800 active:scale-[0.99]"
            >
              <div>
                <div className="flex items-center gap-1.5 text-base font-extrabold">
                  <Heart className="h-5 w-5" />
                  3-Life Survival
                </div>
                <div className="text-xs text-rose-100">
                  No timer · See how far your streak goes
                </div>
              </div>
              <Play className="h-5 w-5 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // GAME OVER
  if (status === 'gameover') {
    const isNewRecord =
      variant === 'blitz'
        ? score >= arcadeStats.bestBlitzScore && score > 0
        : bestRunStreak >= arcadeStats.bestSurvivalStreak && bestRunStreak > 0;

    return (
      <div className="mx-auto max-w-md rounded-2xl border border-amber-700/30 bg-white/95 p-6 text-center dark:border-stone-800 dark:bg-stone-900">
        <GoldStarCelebration
          label={
            isNewRecord
              ? 'New Record Gold Star!'
              : 'Arcade Run Gold Star!'
          }
          totalStars={totalStars}
          onOpenIndex={onOpenStars}
        />
        {isNewRecord && (
          <span className="mt-3 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-extrabold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
            New Personal Best!
          </span>
        )}
        <h2 className="mt-2 text-2xl font-extrabold">
          {variant === 'blitz' ? `${score} Points` : `${bestRunStreak} Streak`}
        </h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Best combo streak this run: <strong>{bestRunStreak}</strong>
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => startGame(variant)}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-3 text-sm font-bold text-white hover:bg-amber-700"
          >
            <RotateCcw className="h-4 w-4" />
            Play Again
          </button>
          <button
            type="button"
            onClick={() => setStatus('lobby')}
            className="min-h-11 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-xs font-bold text-stone-700 dark:border-stone-700 dark:text-stone-300"
          >
            Switch Arcade Mode
          </button>
        </div>
      </div>
    );
  }

  // ACTIVE GAMEPLAY
  if (!question) return null;
  const multiplier = Math.min(4, 1 + Math.floor(streak / 3));

  return (
    <div className="mx-auto max-w-xl space-y-3">
      {/* HUD */}
      <div className="flex items-center justify-between rounded-xl border border-stone-300/80 bg-white/90 px-3.5 py-2.5 dark:border-stone-800 dark:bg-stone-900">
        {variant === 'blitz' ? (
          <div
            className={`flex items-center gap-1.5 text-sm font-extrabold ${
              timeLeft <= 10 ? 'text-rose-600 animate-pulse' : ''
            }`}
          >
            <Timer className="h-4 w-4" />
            {timeLeft}s
          </div>
        ) : (
          <div className="flex items-center gap-1">
            {Array.from({ length: INITIAL_HEARTS }).map((_, idx) => (
              <Heart
                key={idx}
                className={`h-5 w-5 ${
                  idx < hearts
                    ? 'fill-rose-600 text-rose-600'
                    : 'text-stone-300 dark:text-stone-700'
                }`}
              />
            ))}
          </div>
        )}

        <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-700 dark:text-amber-400">
          <Flame className="h-4 w-4 text-orange-500" />
          Streak {streak} {multiplier > 1 && `(×${multiplier})`}
        </div>

        <div className="text-sm font-extrabold">
          {variant === 'blitz' ? `${score} pts` : `Best: ${bestRunStreak}`}
        </div>
      </div>

      {/* Prompt + Rapid Thumb Choices */}
      <div
        className={`rounded-2xl border p-4 transition-colors ${
          flashState === 'correct'
            ? 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/40'
            : flashState === 'wrong'
              ? 'border-rose-500 bg-rose-50/90 dark:bg-rose-950/40'
              : 'border-stone-300/90 bg-white/95 dark:border-stone-800 dark:bg-stone-900'
        }`}
      >
        {question.type === 'glyph-to-meaning' ? (
          <>
            <div className="flex min-h-28 flex-col items-center justify-center rounded-2xl bg-[#f7f0df] p-4 dark:bg-stone-950">
              <QuadratRenderer
                node={question.target.layout}
                direction={question.direction}
                size="xl"
              />
              {question.direction === 'rtl' && (
                <span className="mt-1.5 text-[11px] font-bold text-sky-800 dark:text-sky-300">
                  ← Mirrored RTL
                </span>
              )}
            </div>

            <div className="mt-3 space-y-2">
              {question.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleAnswer(opt.id)}
                  className="flex min-h-13 w-full items-center justify-between rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-left hover:border-amber-600 active:bg-amber-100 dark:border-stone-700 dark:bg-stone-800"
                >
                  <span className="text-sm font-bold">{opt.meaning}</span>
                  <span className="ml-2 shrink-0 font-mono text-xs text-stone-500 dark:text-stone-400">
                    {opt.pronounce}
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="rounded-2xl bg-amber-50/90 p-3.5 text-center dark:bg-stone-950">
              <div className="text-lg font-extrabold">{question.target.meaning}</div>
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                “{question.target.pronounce}”
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {question.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleAnswer(opt.id)}
                  aria-label={opt.meaning}
                  className="flex min-h-26 items-center justify-center rounded-2xl border border-stone-300 bg-[#f7f0df] p-3 hover:border-amber-600 active:bg-amber-100 dark:border-stone-700 dark:bg-stone-950"
                >
                  <QuadratRenderer node={opt.layout} size="md" />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
