import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  CheckCircle2,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { ALL_CURRICULUM_CARDS } from '../../data/curriculum';
import { generateMultipleChoiceQuestion } from '../../lib/quizEngine';
import { formatIntervalPreview, isCardPassed } from '../../lib/srs';
import type {
  CurriculumCard,
  ReadingDirection,
  TierNumber,
} from '../../types/hieroglyph';
import type { CardProgress, ReviewRating } from '../../types/srs';
import { GoldStarCelebration } from '../GoldStarCelebration';
import { QuadratRenderer } from '../hieroglyphs/QuadratRenderer';
import { SignInspector } from '../hieroglyphs/SignInspector';

export type SrsSessionMode = 'lesson' | 'review';

interface SrsSessionProps {
  mode: SrsSessionMode;
  initialCards: CurriculumCard[];
  progressMap: Record<string, CardProgress>;
  onRateCard: (cardId: string, rating: ReviewRating) => void;
  onCompleteSession?: (info: {
    mode: SrsSessionMode;
    cardsCount: number;
    tier?: TierNumber;
  }) => void;
  totalStars?: number;
  onOpenStars?: () => void;
  onExit: () => void;
}

const RATINGS: {
  key: ReviewRating;
  label: string;
  shortcut: string;
  classes: string;
}[] = [
  {
    key: 'again',
    label: 'Again',
    shortcut: '1',
    classes:
      'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100 active:bg-rose-200 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200',
  },
  {
    key: 'hard',
    label: 'Hard',
    shortcut: '2',
    classes:
      'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100 active:bg-amber-200 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200',
  },
  {
    key: 'good',
    label: 'Good',
    shortcut: '3',
    classes:
      'border-emerald-400 bg-emerald-50 text-emerald-950 hover:bg-emerald-100 active:bg-emerald-200 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200',
  },
  {
    key: 'easy',
    label: 'Easy',
    shortcut: '4',
    classes:
      'border-sky-300 bg-sky-50 text-sky-950 hover:bg-sky-100 active:bg-sky-200 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200',
  },
];

const KIND_BADGE: Record<CurriculumCard['kind'], string> = {
  sign: 'Hieroglyphic Sign',
  number: 'Monumental Number',
  formula: 'Royal Title / Statue Formula',
  god: 'Deity of Luxor & Egypt',
  cartouche: 'Pharaoh Cartouche',
};

export function SrsSession({
  mode,
  initialCards,
  progressMap,
  onRateCard,
  onCompleteSession,
  totalStars,
  onOpenStars,
  onExit,
}: SrsSessionProps) {
  // Queue of cards for the session
  const [queue, setQueue] = useState<CurriculumCard[]>(initialCards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [direction, setDirection] = useState<ReadingDirection>('ltr');
  const [selectedSignId, setSelectedSignId] = useState<string | null>(null);

  // Lesson sub-phase: 'study' introduces cards with mnemonics, 'quiz' reinforces & graduates them
  const [lessonPhase, setLessonPhase] = useState<'study' | 'quiz'>('study');
  const [quizChoiceId, setQuizChoiceId] = useState<string | null>(null);
  const [completedCount, setCompletedCount] = useState(0);

  const currentCard = queue[index] ?? null;

  const lessonQuizQuestion = useMemo(() => {
    if (!currentCard || mode !== 'lesson' || lessonPhase !== 'quiz') {
      return null;
    }
    const passedPool = ALL_CURRICULUM_CARDS.filter(
      (c) =>
        isCardPassed(progressMap[c.id]) ||
        initialCards.some((ic) => ic.id === c.id)
    );
    return generateMultipleChoiceQuestion(
      currentCard,
      'glyph-to-meaning',
      passedPool,
      false,
      Math.random,
      passedPool.length >= 2
    );
  }, [currentCard, mode, lessonPhase, index, initialCards, progressMap]);

  // Keyboard shortcuts for desktop review speed
  useEffect(() => {
    if (mode !== 'review' || !currentCard) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setRevealed(true);
        return;
      }
      if (revealed) {
        const map: Record<string, ReviewRating> = {
          '1': 'again',
          '2': 'hard',
          '3': 'good',
          '4': 'easy',
        };
        const rating = map[e.key];
        if (rating) {
          e.preventDefault();
          handleReviewGrade(rating);
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  function handleReviewGrade(rating: ReviewRating) {
    if (!currentCard) return;
    onRateCard(currentCard.id, rating);

    if (rating === 'again') {
      // Re-append card at the end of the active session queue just like Anki
      setQueue((prev) => [...prev, currentCard]);
    } else {
      const nextDone = completedCount + 1;
      setCompletedCount(nextDone);
      if (index + 1 >= queue.length) {
        onCompleteSession?.({ mode: 'review', cardsCount: nextDone });
      }
    }

    setRevealed(false);
    setSelectedSignId(null);
    setDirection('ltr');
    setIndex((i) => i + 1);
  }

  function handleLessonNextStudyCard() {
    setSelectedSignId(null);
    setDirection('ltr');
    if (index + 1 < queue.length) {
      setIndex(index + 1);
    } else {
      // Transition to active recall check for all cards in the lesson batch
      setLessonPhase('quiz');
      setIndex(0);
      setQuizChoiceId(null);
    }
  }

  function handleLessonQuizAnswer(chosenId: string) {
    if (!currentCard || quizChoiceId) return;
    setQuizChoiceId(chosenId);
  }

  function handleLessonQuizContinue() {
    if (!currentCard || !quizChoiceId) return;
    const isCorrect = quizChoiceId === currentCard.id;

    if (isCorrect) {
      onRateCard(currentCard.id, 'good');
      const nextDone = completedCount + 1;
      setCompletedCount(nextDone);
      if (index + 1 >= queue.length) {
        onCompleteSession?.({
          mode: 'lesson',
          cardsCount: nextDone,
          tier: currentCard.tier,
        });
      }
    } else {
      onRateCard(currentCard.id, 'again');
      // Re-queue at end of quiz batch so user gets another try before finishing lesson!
      setQueue((prev) => [...prev, currentCard]);
    }

    setQuizChoiceId(null);
    setSelectedSignId(null);
    setIndex((i) => i + 1);
  }

  if (initialCards.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-stone-300/80 bg-white/90 p-6 text-center dark:border-stone-800 dark:bg-stone-900">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h2 className="mt-3 text-xl font-bold">Nothing Due Right Now</h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Your spaced repetition queue is clear. Learn new cards or jump into Mixed
          Drills or the Luxor Statue Decoder!
        </p>
        <button
          type="button"
          onClick={onExit}
          className="mt-5 min-h-12 w-full rounded-xl bg-amber-600 px-4 py-3 text-sm font-bold text-white hover:bg-amber-700"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Session Complete View
  if (!currentCard) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-amber-700/30 bg-white/95 p-6 text-center shadow-sm dark:border-amber-500/25 dark:bg-stone-900">
        <GoldStarCelebration
          label={
            mode === 'lesson'
              ? 'Lesson Gold Star Earned!'
              : 'Review Gold Star Earned!'
          }
          totalStars={totalStars}
          onOpenIndex={onOpenStars}
        />
        <h2 className="mt-3 text-2xl font-bold text-stone-900 dark:text-white">
          {mode === 'lesson' ? 'Lesson Graduated to SRS!' : 'Review Session Complete!'}
        </h2>
        <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-300">
          {mode === 'lesson'
            ? `You unlocked and verified ${completedCount} new Luxor hieroglyph cards. They are now scheduled in your spaced-repetition deck.`
            : `You completed ${completedCount} spaced-repetition cards. Consistency now means effortless statue reading in Luxor!`}
        </p>

        <button
          type="button"
          onClick={onExit}
          className="mt-6 min-h-12 w-full rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white hover:bg-amber-700"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  // ==========================================================================
  // LESSON PHASE 1: GUIDED INTRODUCTION
  // ==========================================================================
  if (mode === 'lesson' && lessonPhase === 'study') {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-200/70 dark:text-stone-300 dark:hover:bg-stone-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Exit
          </button>

          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
            <Sparkles className="h-4 w-4" />
            New Card {index + 1} of {queue.length}
          </div>

          <button
            type="button"
            onClick={() => setDirection((d) => (d === 'ltr' ? 'rtl' : 'ltr'))}
            className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-stone-300 bg-white/80 px-3 py-1.5 text-xs font-semibold text-stone-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            {direction === 'ltr' ? 'LTR →' : '← RTL'}
          </button>
        </div>

        <div className="carved-stone rounded-2xl border border-amber-900/20 bg-white/95 p-4 sm:p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900/95">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-md bg-amber-900/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 uppercase dark:bg-amber-400/15 dark:text-amber-300">
              Tier {currentCard.tier} · {KIND_BADGE[currentCard.kind]}
            </span>
            <span className="font-mono text-xs font-semibold text-stone-500 dark:text-stone-400">
              {currentCard.transliteration}
            </span>
          </div>

          {/* Carved Glyph Display */}
          <div className="my-5 flex min-h-32 flex-col items-center justify-center rounded-2xl border border-amber-900/15 bg-[#f7f0df] p-5 dark:border-amber-200/10 dark:bg-stone-950/75">
            <QuadratRenderer
              node={currentCard.layout}
              direction={direction}
              size="xl"
              selectedSignId={selectedSignId}
              onSelectSign={setSelectedSignId}
            />
            {direction === 'rtl' && (
              <span className="mt-2 text-[11px] font-semibold text-sky-800 dark:text-sky-300">
                Mirrored Right → Left (just like right-facing temple walls!)
              </span>
            )}
          </div>

          <div className="text-center">
            <h2 className="text-xl font-extrabold text-stone-900 sm:text-2xl dark:text-white">
              {currentCard.meaning}
            </h2>
            <p className="mt-0.5 text-sm font-semibold text-amber-800 dark:text-amber-300">
              Pronounced: “{currentCard.pronounce}” ({currentCard.transliteration})
            </p>
            {currentCard.subtitle && (
              <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                {currentCard.subtitle}
              </p>
            )}
          </div>

          <div className="mt-4 space-y-2.5 text-sm">
            <div className="rounded-xl bg-amber-50/90 p-3 dark:bg-amber-950/30">
              <span className="font-bold text-amber-900 dark:text-amber-300">
                Memory Hook:{' '}
              </span>
              <span className="text-stone-800 dark:text-stone-200">
                {currentCard.mnemonic}
              </span>
            </div>

            <div className="rounded-xl bg-stone-100/85 p-3 text-xs leading-relaxed text-stone-700 dark:bg-stone-800/70 dark:text-stone-300">
              <span className="font-bold text-stone-900 dark:text-stone-100">
                Sign Breakdown:{' '}
              </span>
              {currentCard.literalBreakdown}
            </div>

            {currentCard.spotterTip && (
              <div className="rounded-xl border border-sky-800/20 bg-sky-50/80 p-3 text-xs text-sky-950 dark:border-sky-400/20 dark:bg-sky-950/35 dark:text-sky-200">
                <span className="font-bold">Luxor Spotter Tip: </span>
                {currentCard.spotterTip}
              </div>
            )}

            {currentCard.luxorLocations && currentCard.luxorLocations.length > 0 && (
              <div className="flex items-start gap-1.5 text-xs text-stone-600 dark:text-stone-400">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
                <span>
                  <strong className="text-stone-800 dark:text-stone-200">
                    Where to spot in Luxor:{' '}
                  </strong>
                  {currentCard.luxorLocations.join(' · ')}
                </span>
              </div>
            )}
          </div>

          {currentCard.componentSignIds.length > 1 && (
            <div className="mt-4">
              <SignInspector
                signIds={currentCard.componentSignIds}
                direction={direction}
                activeSignId={selectedSignId}
                onActiveSignChange={setSelectedSignId}
              />
            </div>
          )}

          <button
            type="button"
            onClick={handleLessonNextStudyCard}
            className="mt-5 min-h-13 w-full rounded-xl bg-amber-600 px-4 py-3 text-sm font-bold text-white shadow-xs hover:bg-amber-700 active:bg-amber-800"
          >
            {index + 1 < queue.length
              ? `Next New Card (${index + 2}/${queue.length}) →`
              : 'Quick Check to Lock Them In →'}
          </button>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // LESSON PHASE 2: QUICK REINFORCEMENT CHECK
  // ==========================================================================
  if (mode === 'lesson' && lessonPhase === 'quiz' && lessonQuizQuestion) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 dark:text-stone-300"
          >
            <ArrowLeft className="h-4 w-4" />
            Exit
          </button>
          <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
            Lesson Check · {index + 1} of {queue.length}
          </span>
        </div>

        <div className="rounded-2xl border border-stone-300/90 bg-white/95 p-4 sm:p-6 dark:border-stone-800 dark:bg-stone-900">
          <p className="text-center text-xs font-semibold tracking-wide text-stone-500 uppercase dark:text-stone-400">
            What does this inscription mean?
          </p>

          <div className="my-4 flex min-h-28 items-center justify-center rounded-2xl bg-[#f7f0df] p-4 dark:bg-stone-950">
            <QuadratRenderer node={currentCard.layout} size="xl" />
          </div>

          <div className="space-y-2">
            {lessonQuizQuestion.options.map((opt) => {
              const isChosen = quizChoiceId === opt.id;
              const isCorrect = opt.id === currentCard.id;
              let btnStyle =
                'border-stone-300 bg-white hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800/80';

              if (quizChoiceId) {
                if (isCorrect) {
                  btnStyle =
                    'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100';
                } else if (isChosen) {
                  btnStyle =
                    'border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-100';
                } else {
                  btnStyle = 'border-stone-200 opacity-55 dark:border-stone-800';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(quizChoiceId)}
                  onClick={() => handleLessonQuizAnswer(opt.id)}
                  className={`flex min-h-13 w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${btnStyle}`}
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

          {quizChoiceId && (
            <div className="mt-4 space-y-3">
              <div className="rounded-xl bg-amber-50/90 p-3 text-xs text-stone-800 dark:bg-stone-800 dark:text-stone-200">
                <strong>Remember:</strong> {currentCard.mnemonic}
              </div>
              <button
                type="button"
                onClick={handleLessonQuizContinue}
                className="min-h-12 w-full rounded-xl bg-amber-600 px-4 py-3 text-sm font-bold text-white hover:bg-amber-700"
              >
                Continue →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==========================================================================
  // ANKI SPACED REPETITION REVIEW MODE
  // ==========================================================================
  const cardProgress = progressMap[currentCard.id];
  const remainingCount = queue.length - index;

  return (
    <div className="mx-auto max-w-2xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-200/70 dark:text-stone-300 dark:hover:bg-stone-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <span className="text-xs font-bold text-stone-700 dark:text-stone-300">
          {remainingCount} Due Remaining · {completedCount} Done
        </span>

        <button
          type="button"
          onClick={() => setDirection((d) => (d === 'ltr' ? 'rtl' : 'ltr'))}
          className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-stone-300 bg-white/80 px-3 py-1.5 text-xs font-semibold text-stone-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          {direction === 'ltr' ? 'LTR' : 'RTL'}
        </button>
      </div>

      <div className="carved-stone rounded-2xl border border-stone-300/90 bg-white/95 p-4 sm:p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900/95">
        <div className="flex items-center justify-between text-xs">
          <span className="rounded-md bg-amber-900/10 px-2 py-0.5 font-bold text-amber-900 uppercase dark:bg-amber-400/15 dark:text-amber-300">
            Tier {currentCard.tier} · {KIND_BADGE[currentCard.kind]}
          </span>
          {cardProgress && cardProgress.intervalDays > 0 && (
            <span className="text-stone-500 dark:text-stone-400">
              Interval: {Math.round(cardProgress.intervalDays)}d
            </span>
          )}
        </div>

        {/* Carved Prompt Box (tapping when unrevealed flips card on mobile!) */}
        <div
          onClick={() => {
            if (!revealed) setRevealed(true);
          }}
          role={!revealed ? 'button' : undefined}
          tabIndex={!revealed ? 0 : undefined}
          className={`my-4 flex min-h-36 flex-col items-center justify-center rounded-2xl border border-amber-900/15 bg-[#f7f0df] p-5 dark:border-amber-200/10 dark:bg-stone-950/80 ${
            !revealed ? 'cursor-pointer active:scale-[0.995]' : ''
          }`}
        >
          <QuadratRenderer
            node={currentCard.layout}
            direction={direction}
            size="xl"
            selectedSignId={revealed ? selectedSignId : null}
            onSelectSign={revealed ? setSelectedSignId : undefined}
          />
          {!revealed && (
            <span className="mt-3 text-xs font-medium text-stone-500 dark:text-stone-400">
              Recall sound & meaning, then tap to reveal
            </span>
          )}
        </div>

        {!revealed ? (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="min-h-14 w-full rounded-xl bg-sky-900 px-4 py-3.5 text-base font-bold text-white shadow-xs hover:bg-sky-800 active:bg-sky-950 dark:bg-sky-700 dark:hover:bg-sky-600"
          >
            Show Answer
          </button>
        ) : (
          <div className="space-y-4">
            <div className="border-t border-stone-200 pt-3 text-center dark:border-stone-800">
              <h2 className="text-xl font-extrabold text-stone-900 sm:text-2xl dark:text-white">
                {currentCard.meaning}
              </h2>
              <p className="mt-0.5 text-sm font-semibold text-amber-800 dark:text-amber-300">
                “{currentCard.pronounce}” ({currentCard.transliteration})
              </p>
              {currentCard.subtitle && (
                <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                  {currentCard.subtitle}
                </p>
              )}
            </div>

            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-amber-50/85 p-3 text-stone-800 dark:bg-amber-950/30 dark:text-stone-200">
                <strong className="text-amber-900 dark:text-amber-300">
                  Mnemonic:{' '}
                </strong>
                {currentCard.mnemonic}
              </div>
              <div className="rounded-xl bg-stone-100/80 p-3 text-stone-700 dark:bg-stone-800/70 dark:text-stone-300">
                <strong>Breakdown: </strong>
                {currentCard.literalBreakdown}
              </div>
              {currentCard.spotterTip && (
                <div className="rounded-xl border border-sky-800/15 bg-sky-50/75 p-2.5 text-sky-950 dark:border-sky-400/20 dark:bg-sky-950/35 dark:text-sky-200">
                  <strong>Spotter Tip: </strong>
                  {currentCard.spotterTip}
                </div>
              )}
            </div>

            {currentCard.componentSignIds.length > 1 && (
              <SignInspector
                signIds={currentCard.componentSignIds}
                direction={direction}
                activeSignId={selectedSignId}
                onActiveSignChange={setSelectedSignId}
              />
            )}

            {/* 4-Button Mobile Thumb-Zone Anki Grading Bar */}
            <div>
              <p className="mb-1.5 text-center text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                How well did you recall it?
              </p>
              <div className="grid grid-cols-4 gap-2">
                {RATINGS.map((r) => {
                  const preview = formatIntervalPreview(
                    cardProgress,
                    currentCard.id,
                    r.key
                  );
                  return (
                    <button
                      key={r.key}
                      type="button"
                      onClick={() => handleReviewGrade(r.key)}
                      className={`flex min-h-14 flex-col items-center justify-center rounded-xl border px-2 py-2 transition ${r.classes}`}
                    >
                      <span className="text-xs font-extrabold sm:text-sm">
                        {r.label}
                      </span>
                      <span className="text-[11px] font-mono opacity-80">
                        {preview}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
