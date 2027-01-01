import {
  BookOpen,
  CheckCircle2,
  Compass,
  Crown,
  Eye,
  Flame,
  Gamepad2,
  Landmark,
  Layers,
  Lock,
  Mountain,
  Sparkles,
  Star,
  Swords,
  Unlock,
} from 'lucide-react';
import {
  ALL_CURRICULUM_CARDS,
  INSCRIPTION_COUNT,
  KARNAK_SENTENCE_COUNT,
  TIER_METADATA,
  WEST_BANK_SENTENCE_COUNT,
} from '../data/curriculum';
import {
  countEarnedGoldStars,
  TOTAL_COLLECTIBLE_STARS,
} from '../lib/goldStars';
import {
  getDueCards,
  getNextNewCards,
  getTierStats,
  isCardIntroduced,
  isCardMastered,
  isCardPassed,
  isTierUnlocked,
  TIER_UNLOCK_RATIO,
} from '../lib/srs';
import type { TierNumber } from '../types/hieroglyph';
import type { PersistedAppState } from '../types/srs';
import { QuadratRenderer } from './hieroglyphs/QuadratRenderer';
import type { UnitNumber } from './modes/UnitOverview';
import { cartouche, g, h } from '../data/layoutHelpers';

export type AppRoute =
  | 'home'
  | 'study'
  | 'drills'
  | 'names'
  | 'karnak'
  | 'westbank'
  | 'decoder'
  | 'arcade'
  | 'guide'
  | 'unit'
  | 'stars';

interface DashboardProps {
  state: PersistedAppState;
  onStartReview: () => void;
  onStartLesson: (tier?: TierNumber) => void;
  onStartDrill: (tier?: TierNumber) => void;
  onOpenUnit: (unit: UnitNumber) => void;
  onNavigate: (route: AppRoute) => void;
  onToggleUnlockAll: () => void;
}

const HERO_SAMPLE_CARTOUCHE = cartouche('prenomen', g('N5'), h(g('F12'), g('C10')));

export function Dashboard({
  state,
  onStartReview,
  onStartLesson,
  onStartDrill,
  onOpenUnit,
  onNavigate,
  onToggleUnlockAll,
}: DashboardProps) {
  const dueCards = getDueCards(ALL_CURRICULUM_CARDS, state.progress);
  const nextNewCards = getNextNewCards(
    ALL_CURRICULUM_CARDS,
    state.progress,
    state.settings.unlockAllTiers,
    state.settings.newCardsPerLesson
  );

  const totalCards = ALL_CURRICULUM_CARDS.length;
  const introducedCount = ALL_CURRICULUM_CARDS.filter((c) =>
    isCardIntroduced(state.progress[c.id])
  ).length;
  const passedCount = ALL_CURRICULUM_CARDS.filter((c) =>
    isCardPassed(state.progress[c.id])
  ).length;
  const masteredCount = ALL_CURRICULUM_CARDS.filter((c) =>
    isCardMastered(state.progress[c.id])
  ).length;
  const readinessPct = Math.round((introducedCount / totalCards) * 100);
  const totalGoldStars = countEarnedGoldStars(state);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="carved-stone relative overflow-hidden rounded-2xl border border-amber-900/20 bg-gradient-to-br from-amber-100/90 via-[#f5ebd6] to-amber-50 p-4 sm:p-6 shadow-xs dark:border-amber-300/15 dark:from-stone-900 dark:via-stone-900/95 dark:to-amber-950/30">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-800/10 px-2.5 py-0.5 text-xs font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-300">
              <Compass className="h-3.5 w-3.5" />
              Luxor Monument Curriculum
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50">
              Read the Statues of Luxor
            </h1>
            <p className="max-w-xl text-sm text-stone-700 dark:text-stone-300">
              Master ancient Egyptian signs, royal titles, Theban gods, and pharaoh
              cartouches from Karnak, Luxor Temple, Medinet Habu, and the Valley of
              the Kings.
            </p>
          </div>

          <div className="hidden sm:flex flex-col items-center rounded-xl border border-amber-900/15 bg-white/60 px-4 py-2.5 dark:border-amber-200/10 dark:bg-stone-950/50">
            <QuadratRenderer node={HERO_SAMPLE_CARTOUCHE} size="md" />
            <span className="mt-1 text-[11px] font-medium text-stone-600 dark:text-stone-400">
              Usermaatre · Luxor Temple
            </span>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          <div className="rounded-xl border border-amber-900/10 bg-white/75 p-3 dark:border-stone-800 dark:bg-stone-950/60">
            <div className="flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-400">
              <Flame className="h-4 w-4 text-orange-500" />
              Daily Streak
            </div>
            <div className="mt-1 text-xl font-bold text-stone-900 dark:text-white">
              {state.dailyStreak} {state.dailyStreak === 1 ? 'day' : 'days'}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('stars')}
            className="rounded-xl border border-amber-500/45 bg-gradient-to-br from-amber-50 via-yellow-50/90 to-amber-100/80 p-3 text-left transition hover:border-amber-600 active:scale-[0.99] dark:border-amber-400/35 dark:from-amber-950/65 dark:via-stone-950/80 dark:to-amber-900/35"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300">
              <Star className="h-4 w-4 fill-amber-400 text-amber-600 dark:text-amber-300" />
              Gold Stars Index
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-1">
              <span className="text-xl font-extrabold text-amber-900 dark:text-amber-200">
                ★ {totalGoldStars}
              </span>
              <span className="text-[11px] font-bold text-amber-800 underline dark:text-amber-300">
                View All →
              </span>
            </div>
          </button>

          <div className="rounded-xl border border-amber-900/10 bg-white/75 p-3 dark:border-stone-800 dark:bg-stone-950/60">
            <div className="text-xs font-medium text-stone-600 dark:text-stone-400">
              Signs & Names Learned
            </div>
            <div className="mt-1 text-xl font-bold text-stone-900 dark:text-white">
              {introducedCount}{' '}
              <span className="text-sm font-normal text-stone-500">/ {totalCards}</span>
            </div>
          </div>

          <div className="rounded-xl border border-amber-900/10 bg-white/75 p-3 dark:border-stone-800 dark:bg-stone-950/60">
            <div className="text-xs font-medium text-stone-600 dark:text-stone-400">
              SRS Mastered (3d+)
            </div>
            <div className="mt-1 text-xl font-bold text-emerald-700 dark:text-emerald-400">
              {masteredCount}
            </div>
          </div>

          <div className="rounded-xl border border-amber-900/10 bg-white/75 p-3 dark:border-stone-800 dark:bg-stone-950/60">
            <div className="text-xs font-medium text-stone-600 dark:text-stone-400">
              Statues Decoded
            </div>
            <div className="mt-1 text-xl font-bold text-sky-800 dark:text-sky-300">
              {state.completedInscriptions.length}{' '}
              <span className="text-sm font-normal text-stone-500">
                / {INSCRIPTION_COUNT}
              </span>
            </div>
          </div>
        </div>

        {/* Readiness Bar */}
        <div className="mt-3.5">
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-stone-700 dark:text-stone-300">
            <span>Luxor Monument Readiness</span>
            <span>{readinessPct}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-amber-900/15 dark:bg-stone-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-600 to-emerald-600 transition-all duration-300"
              style={{ width: `${Math.max(readinessPct, introducedCount > 0 ? 3 : 0)}%` }}
            />
          </div>
        </div>
      </section>

      {/* Primary Daily Study CTAs (Thumb-Friendly) */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onStartReview}
          disabled={dueCards.length === 0}
          className={`flex min-h-20 items-center justify-between rounded-2xl border p-4 text-left transition-all ${
            dueCards.length > 0
              ? 'border-sky-800 bg-sky-900 text-white shadow-sm hover:bg-sky-800 active:scale-[0.99] dark:border-sky-500 dark:bg-sky-800 dark:hover:bg-sky-700'
              : 'border-stone-300/80 bg-white/60 text-stone-500 cursor-not-allowed dark:border-stone-800 dark:bg-stone-900/50 dark:text-stone-400'
          }`}
        >
          <div>
            <div className="flex items-center gap-2 text-base font-bold">
              <Layers className="h-5 w-5 shrink-0" />
              {dueCards.length > 0 ? 'Review Due SRS Cards' : 'SRS Reviews Caught Up'}
            </div>
            <p
              className={`mt-0.5 text-xs ${
                dueCards.length > 0 ? 'text-sky-100' : 'text-stone-500 dark:text-stone-400'
              }`}
            >
              {dueCards.length > 0
                ? `${dueCards.length} card${dueCards.length === 1 ? '' : 's'} ready for Anki spaced-repetition recall`
                : introducedCount === 0
                  ? 'Learn your first 5 hieroglyphs to start your review queue'
                  : 'All learned signs are scheduled for future days'}
            </p>
          </div>
          <span
            className={`ml-3 flex h-11 min-w-11 items-center justify-center rounded-xl px-2.5 text-base font-extrabold ${
              dueCards.length > 0
                ? 'bg-amber-400 text-stone-950'
                : 'bg-stone-200/80 text-stone-600 dark:bg-stone-800 dark:text-stone-400'
            }`}
          >
            {dueCards.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onStartLesson()}
          disabled={nextNewCards.length === 0}
          className={`flex min-h-20 items-center justify-between rounded-2xl border p-4 text-left transition-all ${
            nextNewCards.length > 0
              ? 'border-amber-700 bg-amber-600 text-white shadow-sm hover:bg-amber-700 active:scale-[0.99] dark:border-amber-500 dark:bg-amber-600 dark:hover:bg-amber-500'
              : 'border-stone-300/80 bg-white/60 text-stone-500 cursor-not-allowed dark:border-stone-800 dark:bg-stone-900/50'
          }`}
        >
          <div>
            <div className="flex items-center gap-2 text-base font-bold">
              <Sparkles className="h-5 w-5 shrink-0" />
              {nextNewCards.length > 0
                ? `Learn ${nextNewCards.length} New Hieroglyphs`
                : 'All Curriculum Cards Learned!'}
            </div>
            <p
              className={`mt-0.5 text-xs ${
                nextNewCards.length > 0 ? 'text-amber-50' : 'text-stone-500'
              }`}
            >
              {nextNewCards.length > 0
                ? `Guided mnemonics + active check (Tier ${nextNewCards[0]!.tier})`
                : 'Practice any tier anytime in Mixed Drills or Statue Decoder'}
            </p>
          </div>
          <span className="ml-3 rounded-xl bg-white/20 px-3 py-2 text-sm font-bold">
            Start →
          </span>
        </button>
      </section>

      {/* Game & Reference Modes Quick Grid */}
      <section className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
        <button
          type="button"
          onClick={() => onNavigate('stars')}
          className="flex min-h-24 flex-col justify-between rounded-xl border border-amber-500/50 bg-gradient-to-br from-amber-50 via-yellow-50/80 to-amber-100/70 p-3.5 text-left transition hover:border-amber-600 active:bg-amber-100 dark:border-amber-400/35 dark:from-amber-950/55 dark:to-stone-900/90 dark:hover:border-amber-300"
        >
          <Star className="h-5 w-5 fill-amber-400 text-amber-600 dark:text-amber-300" />
          <div>
            <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Gold Stars
            </div>
            <div className="text-xs text-amber-900/80 dark:text-amber-300/90">
              {totalGoldStars} earned · {TOTAL_COLLECTIBLE_STARS} rooms
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onStartDrill()}
          className="flex min-h-24 flex-col justify-between rounded-xl border border-stone-300/80 bg-white/85 p-3.5 text-left transition hover:border-amber-600 active:bg-amber-50 dark:border-stone-800 dark:bg-stone-900/85 dark:hover:border-amber-400"
        >
          <Swords className="h-5 w-5 text-amber-700 dark:text-amber-400" />
          <div>
            <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Mixed Drills
            </div>
            <div className="text-xs text-stone-600 dark:text-stone-400">
              {passedCount > 0
                ? `${passedCount} passed card${passedCount === 1 ? '' : 's'}`
                : 'Pass Lesson 1 first'}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('names')}
          className="flex min-h-24 flex-col justify-between rounded-xl border border-amber-600/35 bg-amber-50/75 p-3.5 text-left transition hover:border-amber-600 active:bg-amber-100/70 dark:border-amber-500/30 dark:bg-stone-900/85 dark:hover:border-amber-400"
        >
          <Crown className="h-5 w-5 text-amber-700 dark:text-amber-400" />
          <div>
            <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Find by Signs
            </div>
            <div className="text-xs text-stone-600 dark:text-stone-400">
              Kings, Gods & Phrases
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('karnak')}
          className="flex min-h-24 flex-col justify-between rounded-xl border border-sky-700/35 bg-sky-50/75 p-3.5 text-left transition hover:border-sky-700 active:bg-sky-100/70 dark:border-sky-500/30 dark:bg-stone-900/85 dark:hover:border-sky-400"
        >
          <Landmark className="h-5 w-5 text-sky-800 dark:text-sky-400" />
          <div>
            <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Karnak Rooms
            </div>
            <div className="text-xs text-stone-600 dark:text-stone-400">
              {state.completedKarnakSentences.length}/{KARNAK_SENTENCE_COUNT}{' '}
              wall sentences
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('westbank')}
          className="flex min-h-24 flex-col justify-between rounded-xl border border-emerald-700/35 bg-emerald-50/75 p-3.5 text-left transition hover:border-emerald-700 active:bg-emerald-100/70 dark:border-emerald-500/30 dark:bg-stone-900/85 dark:hover:border-emerald-400"
        >
          <Mountain className="h-5 w-5 text-emerald-800 dark:text-emerald-400" />
          <div>
            <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
              West Bank Rooms
            </div>
            <div className="text-xs text-stone-600 dark:text-stone-400">
              {state.completedWestBankSentences.length}/{WEST_BANK_SENTENCE_COUNT}{' '}
              temples & tombs
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('decoder')}
          className="flex min-h-24 flex-col justify-between rounded-xl border border-stone-300/80 bg-white/85 p-3.5 text-left transition hover:border-amber-600 active:bg-amber-50 dark:border-stone-800 dark:bg-stone-900/85 dark:hover:border-amber-400"
        >
          <Compass className="h-5 w-5 text-sky-800 dark:text-sky-400" />
          <div>
            <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Statue Decoder
            </div>
            <div className="text-xs text-stone-600 dark:text-stone-400">
              Columns & RTL direction
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('arcade')}
          className="flex min-h-24 flex-col justify-between rounded-xl border border-stone-300/80 bg-white/85 p-3.5 text-left transition hover:border-amber-600 active:bg-amber-50 dark:border-stone-800 dark:bg-stone-900/85 dark:hover:border-amber-400"
        >
          <Gamepad2 className="h-5 w-5 text-rose-600 dark:text-rose-400" />
          <div>
            <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Arcade Streak
            </div>
            <div className="text-xs text-stone-600 dark:text-stone-400">
              60s Blitz · Best {state.arcade.bestBlitzScore}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('guide')}
          className="flex min-h-24 flex-col justify-between rounded-xl border border-stone-300/80 bg-white/85 p-3.5 text-left transition hover:border-amber-600 active:bg-amber-50 dark:border-stone-800 dark:bg-stone-900/85 dark:hover:border-amber-400"
        >
          <BookOpen className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
          <div>
            <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Field Guide
            </div>
            <div className="text-xs text-stone-600 dark:text-stone-400">
              Pharaoh Spotter & Lookup
            </div>
          </div>
        </button>
      </section>

      {/* 7-Tier Roadmap */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
              7-Tier Luxor Learning Path
            </h2>
            <p className="text-xs text-stone-600 dark:text-stone-400">
              Each tier unlocks at 60% of the previous tier—or unlock everything below.
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleUnlockAll}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              state.settings.unlockAllTiers
                ? 'border-amber-600 bg-amber-100 text-amber-950 dark:border-amber-400 dark:bg-amber-500/20 dark:text-amber-200'
                : 'border-stone-300 bg-white/80 text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200'
            }`}
          >
            {state.settings.unlockAllTiers ? (
              <>
                <Unlock className="h-4 w-4 text-amber-700 dark:text-amber-300" />
                All Tiers Unlocked
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                Unlock All Tiers
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {TIER_METADATA.map((meta) => {
            const stats = getTierStats(meta.tier, state.progress);
            const unlocked = isTierUnlocked(
              meta.tier,
              state.progress,
              state.settings.unlockAllTiers
            );
            const pct = Math.round((stats.introduced / stats.total) * 100);
            const remainingNew = stats.total - stats.introduced;

            let lockRequirementText = '';
            if (!unlocked && meta.tier > 1) {
              const prevTier = (meta.tier - 1) as TierNumber;
              const prevStats = getTierStats(prevTier, state.progress);
              const needed = Math.ceil(prevStats.total * TIER_UNLOCK_RATIO);
              lockRequirementText = `Learn ${needed} cards in Tier ${prevTier} (${prevStats.introduced}/${needed}) or tap Unlock All Tiers`;
            }

            return (
              <div
                key={meta.tier}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                  unlocked
                    ? 'border-stone-300/90 bg-white/90 dark:border-stone-800 dark:bg-stone-900/90'
                    : 'border-stone-300/50 bg-stone-100/70 opacity-85 dark:border-stone-800/60 dark:bg-stone-900/45'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-md bg-amber-900/10 px-2 py-0.5 text-[11px] font-bold tracking-wide text-amber-900 uppercase dark:bg-amber-400/15 dark:text-amber-300">
                        Unit {meta.tier}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenUnit(meta.tier)}
                        className="mt-1 block text-left text-base font-bold text-stone-900 hover:text-amber-700 hover:underline dark:text-stone-100 dark:hover:text-amber-300"
                      >
                        {meta.title}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenUnit(meta.tier)}
                      aria-label={`View Unit ${meta.tier}: ${meta.title}`}
                      className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg border border-stone-300/90 bg-stone-50 px-2.5 py-1 text-xs font-bold text-stone-700 hover:border-amber-600 hover:text-amber-800 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Unit ({stats.introduced}/{stats.total})
                    </button>
                  </div>

                  <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                    {meta.description}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-sky-900 dark:text-sky-300">
                    In Luxor: {meta.luxorPayoff}
                  </p>

                  {/* Tier Progress Bar */}
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
                    <div
                      className="h-full rounded-full bg-amber-600 transition-all dark:bg-amber-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3.5">
                  {unlocked ? (
                    <div className="flex items-center gap-2">
                      {remainingNew > 0 ? (
                        <button
                          type="button"
                          onClick={() => onStartLesson(meta.tier)}
                          className="min-h-11 flex-1 rounded-xl bg-amber-600 px-3 py-2 text-xs font-bold text-white hover:bg-amber-700 active:bg-amber-800"
                        >
                          Learn New ({Math.min(remainingNew, state.settings.newCardsPerLesson)})
                        </button>
                      ) : (
                        <div className="inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-xl bg-emerald-100/80 px-3 py-2 text-xs font-bold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <CheckCircle2 className="h-4 w-4" />
                          All Introduced
                        </div>
                      )}

                      {stats.passed > 0 && (
                        <button
                          type="button"
                          onClick={() => onStartDrill(meta.tier)}
                          className="min-h-11 rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2 text-xs font-bold text-stone-800 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                        >
                          Drill ({stats.passed})
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="flex min-h-11 items-center gap-2 rounded-xl border border-dashed border-stone-300 px-3 py-2 text-xs text-stone-600 dark:border-stone-700 dark:text-stone-400">
                      <Lock className="h-4 w-4 shrink-0" />
                      <span>{lockRequirementText}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Unit 7 Monument Decoder Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-sky-800/30 bg-gradient-to-br from-sky-50/90 to-amber-50/70 p-4 md:col-span-2 dark:border-sky-400/25 dark:from-sky-950/40 dark:to-stone-900">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-block rounded-md bg-sky-900/15 px-2 py-0.5 text-[11px] font-bold tracking-wide text-sky-900 uppercase dark:bg-sky-400/15 dark:text-sky-300">
                  Unit 7 · Capstone Simulator
                </span>
                <button
                  type="button"
                  onClick={() => onOpenUnit(7)}
                  className="mt-1 block text-left text-base font-bold text-stone-900 hover:text-sky-800 hover:underline dark:text-stone-100 dark:hover:text-sky-300"
                >
                  Real Luxor Statue & Obelisk Inscription Decoder
                </button>
                <p className="mt-0.5 text-xs text-stone-700 dark:text-stone-300">
                  Spot reading direction from animal faces, read vertical columns &
                  mirrored Right-to-Left carvings, and translate 8 authentic Luxor
                  monuments clause by clause.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenUnit(7)}
                  aria-label="View Unit 7: Real Luxor Statue & Obelisk Inscriptions"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-sky-800/30 bg-white/85 px-3.5 py-2.5 text-xs font-bold text-sky-950 hover:border-sky-700 dark:border-sky-400/30 dark:bg-stone-900 dark:text-sky-200"
                >
                  <Eye className="h-4 w-4" />
                  View Unit ({INSCRIPTION_COUNT})
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('decoder')}
                  className="min-h-11 shrink-0 rounded-xl bg-sky-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-800 dark:bg-sky-700 dark:hover:bg-sky-600"
                >
                  Open Statue Decoder ({state.completedInscriptions.length}/{INSCRIPTION_COUNT})
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
