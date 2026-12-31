import { useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Lock,
  MapPin,
  Sparkles,
  Swords,
  Unlock,
} from 'lucide-react';
import {
  CARDS_BY_TIER,
  TIER_METADATA,
} from '../../data/curriculum';
import { LUXOR_INSCRIPTIONS } from '../../data/inscriptions';
import {
  getTierStats,
  isCardIntroduced,
  isCardMastered,
  isCardPassed,
  isTierUnlocked,
} from '../../lib/srs';
import type {
  CurriculumCard,
  ReadingDirection,
  TierNumber,
} from '../../types/hieroglyph';
import type { CardProgress } from '../../types/srs';
import { QuadratRenderer } from '../hieroglyphs/QuadratRenderer';
import { SignInspector } from '../hieroglyphs/SignInspector';

export type UnitNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

interface UnitOverviewProps {
  unit: UnitNumber;
  progressMap: Record<string, CardProgress>;
  completedInscriptions: string[];
  unlockAllTiers: boolean;
  newCardsPerLesson: number;
  onSelectUnit: (unit: UnitNumber) => void;
  onStartUnitLesson: (tier: TierNumber) => void;
  onStartUnitDrill: (tier: TierNumber) => void;
  onOpenInscriptionInDecoder: (inscriptionId: string) => void;
  onToggleUnlockAll: () => void;
  onBack: () => void;
}

type StatusFilter = 'all' | 'passed' | 'remaining';

export function UnitOverview({
  unit,
  progressMap,
  completedInscriptions,
  unlockAllTiers,
  newCardsPerLesson,
  onSelectUnit,
  onStartUnitLesson,
  onStartUnitDrill,
  onOpenInscriptionInDecoder,
  onToggleUnlockAll,
  onBack,
}: UnitOverviewProps) {
  const [direction, setDirection] = useState<ReadingDirection>('ltr');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [expandedCardIds, setExpandedCardIds] = useState<Record<string, boolean>>({});

  const isRtl = direction === 'rtl';

  function toggleCardSigns(cardId: string) {
    setExpandedCardIds((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  }

  return (
    <div className="space-y-4">
      {/* Top Bar: Back + Unit Switcher Pills + LTR/RTL Mirror Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold text-stone-700 hover:bg-stone-200/70 dark:text-stone-300 dark:hover:bg-stone-800"
        >
          <ArrowLeft className="h-4 w-4" />
          All Units
        </button>

        <button
          type="button"
          onClick={() => setDirection((d) => (d === 'ltr' ? 'rtl' : 'ltr'))}
          className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
            isRtl
              ? 'border-sky-700 bg-sky-900 text-white dark:border-sky-400 dark:bg-sky-700'
              : 'border-stone-300 bg-white text-stone-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100'
          }`}
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          {isRtl ? '← Mirrored RTL' : 'Standard LTR →'}
        </button>
      </div>

      {/* Swipeable Unit 1..7 Selector */}
      <div className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1">
        {([1, 2, 3, 4, 5, 6, 7] as UnitNumber[]).map((u) => {
          const active = u === unit;
          const shortLabel =
            u === 7
              ? 'Statues'
              : TIER_METADATA.find((t) => t.tier === u)?.shortTitle ?? '';
          return (
            <button
              key={u}
              type="button"
              onClick={() => {
                setStatusFilter('all');
                onSelectUnit(u);
              }}
              className={`min-h-10 shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                active
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'border border-stone-300 bg-white/85 text-stone-700 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
              }`}
            >
              Unit {u}: {shortLabel}
            </button>
          );
        })}
      </div>

      {unit === 7 ? (
        <Unit7InscriptionsContent
          direction={direction}
          completedInscriptions={completedInscriptions}
          onOpenInscriptionInDecoder={onOpenInscriptionInDecoder}
        />
      ) : (
        <TierUnitContent
          tier={unit}
          direction={direction}
          statusFilter={statusFilter}
          onChangeStatusFilter={setStatusFilter}
          progressMap={progressMap}
          unlockAllTiers={unlockAllTiers}
          newCardsPerLesson={newCardsPerLesson}
          expandedCardIds={expandedCardIds}
          onToggleCardSigns={toggleCardSigns}
          onStartUnitLesson={onStartUnitLesson}
          onStartUnitDrill={onStartUnitDrill}
          onToggleUnlockAll={onToggleUnlockAll}
        />
      )}
    </div>
  );
}

function TierUnitContent({
  tier,
  direction,
  statusFilter,
  onChangeStatusFilter,
  progressMap,
  unlockAllTiers,
  newCardsPerLesson,
  expandedCardIds,
  onToggleCardSigns,
  onStartUnitLesson,
  onStartUnitDrill,
  onToggleUnlockAll,
}: {
  tier: TierNumber;
  direction: ReadingDirection;
  statusFilter: StatusFilter;
  onChangeStatusFilter: (f: StatusFilter) => void;
  progressMap: Record<string, CardProgress>;
  unlockAllTiers: boolean;
  newCardsPerLesson: number;
  expandedCardIds: Record<string, boolean>;
  onToggleCardSigns: (cardId: string) => void;
  onStartUnitLesson: (tier: TierNumber) => void;
  onStartUnitDrill: (tier: TierNumber) => void;
  onToggleUnlockAll: () => void;
}) {
  const meta = TIER_METADATA.find((t) => t.tier === tier)!;
  const cards = CARDS_BY_TIER[tier];
  const stats = getTierStats(tier, progressMap);
  const unlocked = isTierUnlocked(tier, progressMap, unlockAllTiers);
  const remainingNew = stats.total - stats.introduced;
  const pct = Math.round((stats.passed / stats.total) * 100);

  const visibleCards = cards.filter((card) => {
    const passed = isCardPassed(progressMap[card.id]);
    if (statusFilter === 'passed') return passed;
    if (statusFilter === 'remaining') return !passed;
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Unit Summary Header Card */}
      <section className="carved-stone rounded-2xl border border-amber-900/20 bg-white/95 p-4 sm:p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900/95">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="inline-block rounded-md bg-amber-900/10 px-2.5 py-0.5 text-xs font-bold tracking-wide text-amber-900 uppercase dark:bg-amber-400/15 dark:text-amber-300">
              Unit {tier} of 7 · {cards.length} Items
            </span>
            <h1 className="mt-1 text-2xl font-extrabold text-stone-900 dark:text-white">
              {meta.title}
            </h1>
          </div>

          <div className="text-right text-xs font-semibold text-stone-600 dark:text-stone-400">
            <div>
              <strong className="text-stone-900 dark:text-white">
                {stats.passed}
              </strong>{' '}
              / {stats.total} passed
            </div>
            <div className="text-emerald-700 dark:text-emerald-400">
              {stats.mastered} mastered (3d+)
            </div>
          </div>
        </div>

        <p className="mt-1.5 text-sm text-stone-700 dark:text-stone-300">
          {meta.description}
        </p>
        <p className="mt-1.5 text-xs font-semibold text-sky-900 dark:text-sky-300">
          In Luxor: {meta.luxorPayoff}
        </p>

        {/* Progress Bar */}
        <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-600 to-emerald-600 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Unit Study Actions */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          {unlocked ? (
            remainingNew > 0 ? (
              <button
                type="button"
                onClick={() => onStartUnitLesson(tier)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-amber-700 active:bg-amber-800"
              >
                <Sparkles className="h-4 w-4" />
                Learn Next {Math.min(remainingNew, newCardsPerLesson)} in Unit {tier}
              </button>
            ) : (
              <span className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-emerald-100 px-3.5 py-2 text-xs font-bold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                All Unit {tier} Lessons Introduced
              </span>
            )
          ) : (
            <button
              type="button"
              onClick={onToggleUnlockAll}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-amber-600/60 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-950 hover:bg-amber-100 dark:border-amber-400/40 dark:bg-amber-950/30 dark:text-amber-200"
            >
              <Unlock className="h-4 w-4" />
              Unlock All Units to Start Lesson Now
            </button>
          )}

          {stats.passed > 0 && (
            <button
              type="button"
              onClick={() => onStartUnitDrill(tier)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-xs font-bold text-stone-800 hover:border-amber-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
            >
              <Swords className="h-4 w-4 text-amber-700 dark:text-amber-400" />
              Drill Passed in Unit ({stats.passed})
            </button>
          )}
        </div>
      </section>

      {/* Filter Bar within Unit */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-extrabold text-stone-800 dark:text-stone-200">
          Everything in Unit {tier} ({visibleCards.length})
        </h2>

        <div className="inline-flex rounded-xl border border-stone-300 bg-white/85 p-0.5 text-xs font-bold dark:border-stone-700 dark:bg-stone-900">
          <button
            type="button"
            onClick={() => onChangeStatusFilter('all')}
            className={`rounded-lg px-2.5 py-1 ${
              statusFilter === 'all'
                ? 'bg-amber-600 text-white'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            All ({cards.length})
          </button>
          <button
            type="button"
            onClick={() => onChangeStatusFilter('passed')}
            className={`rounded-lg px-2.5 py-1 ${
              statusFilter === 'passed'
                ? 'bg-amber-600 text-white'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            Passed ({stats.passed})
          </button>
          <button
            type="button"
            onClick={() => onChangeStatusFilter('remaining')}
            className={`rounded-lg px-2.5 py-1 ${
              statusFilter === 'remaining'
                ? 'bg-amber-600 text-white'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            Unlearned ({cards.length - stats.passed})
          </button>
        </div>
      </div>

      {/* Complete Unit Cards List */}
      {visibleCards.length === 0 ? (
        <div className="rounded-2xl border border-stone-300/70 bg-white/80 p-6 text-center text-sm text-stone-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
          {statusFilter === 'passed'
            ? 'No passed cards in this unit yet—start a lesson above!'
            : 'You have passed every single card in this unit!'}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {visibleCards.map((card) => {
            const orderNumber = cards.findIndex((c) => c.id === card.id) + 1;
            const p = progressMap[card.id];
            const expanded = Boolean(expandedCardIds[card.id]);
            return (
              <UnitCardRow
                key={card.id}
                card={card}
                orderNumber={orderNumber}
                progress={p}
                direction={direction}
                expanded={expanded}
                onToggleSigns={() => onToggleCardSigns(card.id)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

function UnitCardRow({
  card,
  orderNumber,
  progress,
  direction,
  expanded,
  onToggleSigns,
}: {
  card: CurriculumCard;
  orderNumber: number;
  progress: CardProgress | undefined;
  direction: ReadingDirection;
  expanded: boolean;
  onToggleSigns: () => void;
}) {
  const mastered = isCardMastered(progress);
  const passed = isCardPassed(progress);
  const introduced = isCardIntroduced(progress);

  let statusBadge = (
    <span className="inline-flex items-center gap-1 rounded-full bg-stone-200/80 px-2 py-0.5 text-[11px] font-semibold text-stone-600 dark:bg-stone-800 dark:text-stone-400">
      <Lock className="h-3 w-3" />
      Unlearned
    </span>
  );

  if (mastered) {
    statusBadge = (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-300">
        <CheckCircle2 className="h-3 w-3" />
        Mastered · {Math.round(progress?.intervalDays ?? 3)}d
      </span>
    );
  } else if (passed) {
    statusBadge = (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
        <CheckCircle2 className="h-3 w-3" />
        Passed
      </span>
    );
  } else if (introduced) {
    statusBadge = (
      <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-900 dark:bg-sky-950 dark:text-sky-300">
        In Lesson
      </span>
    );
  }

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-stone-300/90 bg-white/95 p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-900/95">
      <div>
        {/* Card Index & SRS Status */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold text-stone-500 dark:text-stone-400">
            #{orderNumber}
          </span>
          {statusBadge}
        </div>

        {/* Carved Glyph / Cartouche + Primary Meaning */}
        <div className="mt-2.5 flex items-center gap-3.5">
          <div className="flex min-h-20 min-w-24 shrink-0 items-center justify-center rounded-xl border border-amber-900/15 bg-[#f7f0df] p-2.5 dark:border-amber-200/10 dark:bg-stone-950">
            <QuadratRenderer
              node={card.layout}
              direction={direction}
              size={card.kind === 'cartouche' ? 'sm' : 'md'}
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-base font-extrabold leading-snug text-stone-900 dark:text-white">
              {card.meaning}
            </h3>
            <div className="mt-0.5 font-mono text-xs font-bold text-amber-800 dark:text-amber-300">
              “{card.pronounce}” ({card.transliteration})
            </div>
            {card.subtitle && (
              <div className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                {card.subtitle}
              </div>
            )}
          </div>
        </div>

        {/* Breakdown, Mnemonic & Luxor Context */}
        <div className="mt-3 space-y-1.5 text-xs leading-relaxed">
          <p className="text-stone-700 dark:text-stone-300">
            <strong className="text-stone-900 dark:text-stone-100">
              Breakdown:{' '}
            </strong>
            {card.literalBreakdown}
          </p>
          <p className="rounded-lg bg-amber-50/85 p-2 text-stone-800 dark:bg-amber-950/30 dark:text-stone-200">
            <strong className="text-amber-900 dark:text-amber-300">
              Memory Hook:{' '}
            </strong>
            {card.mnemonic}
          </p>

          {card.spotterTip && (
            <p className="rounded-lg bg-sky-50/80 p-2 text-sky-950 dark:bg-sky-950/35 dark:text-sky-200">
              <strong>Spotter Tip: </strong>
              {card.spotterTip}
            </p>
          )}

          {card.luxorLocations && card.luxorLocations.length > 0 && (
            <p className="flex items-start gap-1 pt-0.5 text-stone-600 dark:text-stone-400">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
              <span>{card.luxorLocations.join(' · ')}</span>
            </p>
          )}
        </div>
      </div>

      {/* Expandable Constituent Signs Inspector for Multi-Sign Cards */}
      {card.componentSignIds.length > 1 && (
        <div className="mt-3 border-t border-stone-200/80 pt-2.5 dark:border-stone-800">
          <button
            type="button"
            onClick={onToggleSigns}
            className="inline-flex min-h-9 items-center gap-1 text-xs font-bold text-amber-800 hover:underline dark:text-amber-300"
          >
            {expanded ? (
              <>
                Hide {card.componentSignIds.length} Constituent Signs{' '}
                <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                Inspect {card.componentSignIds.length} Constituent Signs{' '}
                <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>

          {expanded && (
            <div className="mt-2">
              <SignInspector
                signIds={card.componentSignIds}
                direction={direction}
              />
            </div>
          )}
        </div>
      )}
    </article>
  );
}

function Unit7InscriptionsContent({
  direction,
  completedInscriptions,
  onOpenInscriptionInDecoder,
}: {
  direction: ReadingDirection;
  completedInscriptions: string[];
  onOpenInscriptionInDecoder: (inscriptionId: string) => void;
}) {
  return (
    <div className="space-y-4">
      <section className="carved-stone rounded-2xl border border-sky-900/25 bg-white/95 p-4 sm:p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900/95">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="inline-block rounded-md bg-sky-900/15 px-2.5 py-0.5 text-xs font-bold tracking-wide text-sky-900 uppercase dark:bg-sky-400/15 dark:text-sky-300">
              Unit 7 of 7 · {LUXOR_INSCRIPTIONS.length} Full Monument Inscriptions
            </span>
            <h1 className="mt-1 text-2xl font-extrabold text-stone-900 dark:text-white">
              Real Luxor Statue & Obelisk Inscriptions
            </h1>
          </div>
          <span className="text-xs font-bold text-sky-900 dark:text-sky-300">
            {completedInscriptions.length} / {LUXOR_INSCRIPTIONS.length} Decoded
          </span>
        </div>
        <p className="mt-1.5 text-sm text-stone-700 dark:text-stone-300">
          Complete clause-by-clause reference of all {LUXOR_INSCRIPTIONS.length}{' '}
          Luxor monument inscriptions from Luxor Temple, Karnak, Medinet Habu,
          Luxor Museum, and the West Bank tombs.
        </p>
      </section>

      <div className="space-y-4">
        {LUXOR_INSCRIPTIONS.map((insc, idx) => {
          const decoded = completedInscriptions.includes(insc.id);
          return (
            <article
              key={insc.id}
              className="rounded-2xl border border-stone-300/90 bg-white/95 p-4 sm:p-5 shadow-2xs dark:border-stone-800 dark:bg-stone-900/95"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-stone-500">
                      #{idx + 1}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
                      <MapPin className="h-3.5 w-3.5" />
                      {insc.site}
                    </span>
                  </div>
                  <h2 className="mt-0.5 text-lg font-extrabold text-stone-900 dark:text-white">
                    {insc.monument}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  {decoded && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Decoded
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenInscriptionInDecoder(insc.id)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-sky-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-800 dark:bg-sky-700"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    Practice in Decoder →
                  </button>
                </div>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                {insc.historicalContext}
              </p>

              {/* Clause-by-Clause Visual & Translation Breakdown */}
              <div className="mt-3.5 space-y-2">
                {insc.clauses.map((clause, cIdx) => (
                  <div
                    key={clause.id}
                    className="flex flex-col gap-2.5 rounded-xl border border-stone-200/90 bg-stone-50/70 p-3 sm:flex-row sm:items-center dark:border-stone-800 dark:bg-stone-950/60"
                  >
                    <div className="flex min-h-16 min-w-28 shrink-0 items-center justify-center rounded-lg border border-amber-900/15 bg-[#f7f0df] p-2 dark:border-amber-200/10 dark:bg-stone-900">
                      <QuadratRenderer
                        node={clause.layout}
                        direction={direction}
                        size="sm"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-extrabold text-stone-900 dark:text-stone-100">
                          {cIdx + 1}. {clause.translation}
                        </span>
                        <span className="font-mono text-xs font-bold text-amber-800 dark:text-amber-300">
                          ({clause.transliteration})
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                        {clause.grammarNote}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
