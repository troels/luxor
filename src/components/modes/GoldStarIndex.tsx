import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Gamepad2,
  Landmark,
  Layers,
  Lock,
  Mountain,
  Search,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
import { CARDS_BY_TIER, TIER_METADATA } from '../../data/curriculum';
import { LUXOR_INSCRIPTIONS } from '../../data/inscriptions';
import { KARNAK_ROOMS } from '../../data/karnakRooms';
import { WEST_BANK_MONUMENTS } from '../../data/westBankRooms';
import {
  countEarnedGoldStars,
  getEarnedStarIdsSet,
  TOTAL_COLLECTIBLE_STARS,
} from '../../lib/goldStars';
import { isCardPassed } from '../../lib/srs';
import type { EarnedGoldStar, PersistedAppState } from '../../types/srs';
import { GoldStarCelebration } from '../GoldStarCelebration';
import type { UnitNumber } from './UnitOverview';

export interface StarJumpTarget {
  kind:
    | 'lesson'
    | 'review'
    | 'drill'
    | 'arcade'
    | 'unit'
    | 'decoder'
    | 'karnak'
    | 'westbank';
  unit?: UnitNumber;
  inscriptionId?: string;
  karnakSentenceId?: string;
  westBankSentenceId?: string;
}

interface GoldStarIndexProps {
  state: PersistedAppState;
  onJump: (target: StarJumpTarget) => void;
  onBack: () => void;
}

type IndexViewMode = 'earned' | 'catalog';

type StarFilterGroup =
  | 'all'
  | 'sessions'
  | 'kings-valley'
  | 'queens-valley'
  | 'westbank-temples-nobles'
  | 'karnak'
  | 'statues-units';

interface StarIndexEntry {
  id: string;
  group: Exclude<StarFilterGroup, 'all'>;
  badgeLabel: string;
  title: string;
  subtitle: string;
  earned: boolean;
  earnedAt: number | null;
  count: number;
  isSessionStar: boolean;
  progressHint?: string;
  jumpTarget: StarJumpTarget;
}

function formatEarnedDate(epochMs: number | null): string {
  if (!epochMs) return 'Earned';
  try {
    return new Date(epochMs).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return 'Earned';
  }
}

function MiniGoldStarIcon({ earned }: { earned: boolean }) {
  if (!earned) {
    return (
      <div
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-dashed border-stone-300 bg-stone-100/80 text-stone-400 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-600"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-none stroke-current stroke-[1.75]"
        >
          <polygon points="12,2 15.1,8.5 22.2,9.3 17,14.2 18.4,21.2 12,17.7 5.6,21.2 7,14.2 1.8,9.3 8.9,8.5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/70 bg-gradient-to-br from-amber-100 via-yellow-50 to-amber-200/80 shadow-2xs dark:border-amber-400/40 dark:from-amber-950/90 dark:via-amber-900/60 dark:to-stone-900"
    >
      <svg
        viewBox="0 0 48 48"
        className="h-7 w-7 drop-shadow-[0_2px_4px_rgba(180,83,9,0.38)]"
      >
        <polygon
          points="24,3 29.5,16.6 44.2,17.7 32.9,27.2 36.4,41.5 24,33.7 11.6,41.5 15.1,27.2 3.8,17.7 18.5,16.6"
          fill="#fbbf24"
          stroke="#b45309"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <polygon
          points="24,23.5 18.5,16.6 24,3"
          fill="#fef9c3"
          opacity="0.8"
        />
        <polygon
          points="24,23.5 24,3 29.5,16.6"
          fill="#d97706"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}

export function GoldStarIndex({ state, onJump, onBack }: GoldStarIndexProps) {
  const earnedIdsSet = useMemo(() => getEarnedStarIdsSet(state), [state]);
  const totalEarnedStars = countEarnedGoldStars(state);

  const [viewMode, setViewMode] = useState<IndexViewMode>(
    totalEarnedStars > 0 ? 'earned' : 'catalog'
  );
  const [groupFilter, setGroupFilter] = useState<StarFilterGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const persistedById = useMemo(() => {
    const map = new Map<string, EarnedGoldStar>();
    for (const s of state.earnedStars) {
      map.set(s.id, s);
    }
    return map;
  }, [state.earnedStars]);

  // Build unified catalog of all 144 collectible stars + all earned session stars
  const allEntries = useMemo<StarIndexEntry[]>(() => {
    const list: StarIndexEntry[] = [];

    // 1. Earned Session Stars (Lessons, SRS Reviews, Drills, Arcade)
    for (const s of state.earnedStars) {
      if (
        s.category === 'lesson' ||
        s.category === 'review' ||
        s.category === 'drill' ||
        s.category === 'arcade'
      ) {
        const badgeMap: Record<typeof s.category, string> = {
          lesson: 'Guided Lesson',
          review: 'SRS Review',
          drill: 'Mixed Drill',
          arcade: 'Temple Arcade',
        };
        list.push({
          id: s.id,
          group: 'sessions',
          badgeLabel: badgeMap[s.category],
          title: s.title,
          subtitle: s.subtitle,
          earned: true,
          earnedAt: s.earnedAt,
          count: s.count,
          isSessionStar: true,
          jumpTarget: { kind: s.category },
        });
      }
    }

    // 2. 6 Curriculum Unit Mastery Stars (Units 1-6)
    for (const meta of TIER_METADATA) {
      const id = `unit:${meta.tier}`;
      const cards = CARDS_BY_TIER[meta.tier];
      const passed = cards.filter((c) =>
        isCardPassed(state.progress[c.id])
      ).length;
      const earned = earnedIdsSet.has(id);
      const saved = persistedById.get(id);

      list.push({
        id,
        group: 'statues-units',
        badgeLabel: `Unit ${meta.tier} Mastery`,
        title: `Unit ${meta.tier}: ${meta.title}`,
        subtitle: meta.luxorPayoff,
        earned,
        earnedAt: saved?.earnedAt ?? null,
        count: saved?.count ?? (earned ? 1 : 0),
        isSessionStar: false,
        progressHint: `${passed}/${cards.length} cards passed`,
        jumpTarget: { kind: 'unit', unit: meta.tier },
      });
    }

    // 3. 12 Luxor Monument / Statue Inscription Stars (Unit 7 Decoder)
    for (const insc of LUXOR_INSCRIPTIONS) {
      const id = `decoder:${insc.id}`;
      const earned = earnedIdsSet.has(id);
      const saved = persistedById.get(id);

      list.push({
        id,
        group: 'statues-units',
        badgeLabel: 'Luxor Statue Decoder',
        title: `${insc.title} — ${insc.monument}`,
        subtitle: insc.site,
        earned,
        earnedAt: saved?.earnedAt ?? null,
        count: saved?.count ?? (earned ? 1 : 0),
        isSessionStar: false,
        jumpTarget: { kind: 'decoder', inscriptionId: insc.id },
      });
    }

    // 4. 21 Karnak Temple Wall Sentence Stars
    for (const room of KARNAK_ROOMS) {
      for (const sentence of room.sentences) {
        const id = `karnak:${sentence.id}`;
        const earned = earnedIdsSet.has(id);
        const saved = persistedById.get(id);

        list.push({
          id,
          group: 'karnak',
          badgeLabel: `Karnak · Room ${room.roomNumber}`,
          title: sentence.title,
          subtitle: `${room.name} (${room.egyptianName})`,
          earned,
          earnedAt: saved?.earnedAt ?? null,
          count: saved?.count ?? (earned ? 1 : 0),
          isSessionStar: false,
          jumpTarget: { kind: 'karnak', karnakSentenceId: sentence.id },
        });
      }
    }

    // 5. 105 West Bank Temple, Kings Valley, Queens Valley & Nobles Room Stars
    for (const monument of WEST_BANK_MONUMENTS) {
      const subGroup: StarIndexEntry['group'] =
        monument.category === 'kings-valley'
          ? 'kings-valley'
          : monument.category === 'queens-valley'
            ? 'queens-valley'
            : 'westbank-temples-nobles';

      const catLabel =
        monument.category === 'kings-valley'
          ? 'Kings Valley'
          : monument.category === 'queens-valley'
            ? 'Queens Valley'
            : monument.category === 'mortuary-temple'
              ? 'West Bank Temple'
              : 'Artisans & Nobles';

      for (const room of monument.rooms) {
        for (const sentence of room.sentences) {
          const id = `westbank:${sentence.id}`;
          const earned = earnedIdsSet.has(id);
          const saved = persistedById.get(id);

          list.push({
            id,
            group: subGroup,
            badgeLabel: `${catLabel} · Room ${room.roomOrder}`,
            title: `${monument.name} — ${room.name}`,
            subtitle: sentence.title,
            earned,
            earnedAt: saved?.earnedAt ?? null,
            count: saved?.count ?? (earned ? 1 : 0),
            isSessionStar: false,
            jumpTarget: { kind: 'westbank', westBankSentenceId: sentence.id },
          });
        }
      }
    }

    return list;
  }, [state, earnedIdsSet, persistedById]);

  const stats = useMemo(() => {
    let earnedCollectibles = 0;
    let sessionStars = 0;
    let kvEarned = 0;
    let kvTotal = 0;
    let qvEarned = 0;
    let qvTotal = 0;
    let wbOtherEarned = 0;
    let wbOtherTotal = 0;
    let karnakEarned = 0;
    let karnakTotal = 0;
    let statuesUnitsEarned = 0;
    let statuesUnitsTotal = 0;

    for (const item of allEntries) {
      if (item.isSessionStar) {
        sessionStars += 1;
        continue;
      }
      if (item.earned) earnedCollectibles += 1;

      if (item.group === 'kings-valley') {
        kvTotal += 1;
        if (item.earned) kvEarned += 1;
      } else if (item.group === 'queens-valley') {
        qvTotal += 1;
        if (item.earned) qvEarned += 1;
      } else if (item.group === 'westbank-temples-nobles') {
        wbOtherTotal += 1;
        if (item.earned) wbOtherEarned += 1;
      } else if (item.group === 'karnak') {
        karnakTotal += 1;
        if (item.earned) karnakEarned += 1;
      } else if (item.group === 'statues-units') {
        statuesUnitsTotal += 1;
        if (item.earned) statuesUnitsEarned += 1;
      }
    }

    return {
      earnedCollectibles,
      sessionStars,
      kvEarned,
      kvTotal,
      qvEarned,
      qvTotal,
      wbOtherEarned,
      wbOtherTotal,
      karnakEarned,
      karnakTotal,
      statuesUnitsEarned,
      statuesUnitsTotal,
    };
  }, [allEntries]);

  const visibleEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = allEntries.filter((entry) => {
      if (viewMode === 'earned' && !entry.earned) return false;
      if (groupFilter !== 'all' && entry.group !== groupFilter) return false;
      if (!q) return true;
      return `${entry.badgeLabel} ${entry.title} ${entry.subtitle}`
        .toLowerCase()
        .includes(q);
    });

    // In Earned view, show most recently earned stars first; in Catalog view, show earned stars cleanly in order
    if (viewMode === 'earned') {
      return [...filtered].sort(
        (a, b) => (b.earnedAt ?? 0) - (a.earnedAt ?? 0)
      );
    }
    return filtered;
  }, [allEntries, viewMode, groupFilter, searchQuery]);

  const collectiblePct = Math.round(
    (stats.earnedCollectibles / TOTAL_COLLECTIBLE_STARS) * 100
  );

  return (
    <div className="space-y-4">
      {/* Back Row */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold text-stone-700 hover:bg-stone-200/70 dark:text-stone-300 dark:hover:bg-stone-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </button>

        <span className="font-mono text-xs font-bold text-amber-800 dark:text-amber-300">
          Sbꜣw n Nbw · 𓇼𓏥𓈖𓋞
        </span>
      </div>

      {/* Hero Vault of Gold Stars Banner */}
      <section className="carved-stone rounded-2xl border border-amber-600/35 bg-gradient-to-br from-amber-100/95 via-[#f7eed9] to-yellow-50/90 p-4 sm:p-6 shadow-xs dark:border-amber-400/25 dark:from-stone-900 dark:via-stone-900/95 dark:to-amber-950/40">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-900/10 px-3 py-0.5 text-xs font-extrabold text-amber-900 dark:bg-amber-400/15 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Vault of Golden Stars · Gold Star Index
            </div>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl dark:text-white">
              {totalEarnedStars}{' '}
              {totalEarnedStars === 1 ? 'Gold Star' : 'Gold Stars'} Earned
            </h1>
            <p className="mt-1 max-w-xl text-xs text-stone-700 sm:text-sm dark:text-stone-300">
              Earn a permanent Gold Star every time you complete a Lesson, SRS
              Review, Drill Round, Arcade Run, Karnak Wall, Valley of the Kings
              or Queens Room, Luxor Statue, or Curriculum Unit!
            </p>
          </div>

          <div className="shrink-0">
            <GoldStarCelebration
              compact
              label={`${totalEarnedStars} Earned`}
            />
          </div>
        </div>

        {/* Category Breakdown Strip */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          <button
            type="button"
            onClick={() => setGroupFilter('sessions')}
            className="rounded-xl border border-amber-900/15 bg-white/80 p-2.5 text-left transition hover:border-amber-500 dark:border-stone-800 dark:bg-stone-950/70"
          >
            <div className="text-[11px] font-bold text-stone-500 dark:text-stone-400">
              Study & Arcade
            </div>
            <div className="mt-0.5 text-base font-extrabold text-amber-700 dark:text-amber-300">
              ★ {stats.sessionStars}
            </div>
          </button>

          <button
            type="button"
            onClick={() => setGroupFilter('kings-valley')}
            className="rounded-xl border border-amber-900/15 bg-white/80 p-2.5 text-left transition hover:border-amber-500 dark:border-stone-800 dark:bg-stone-950/70"
          >
            <div className="text-[11px] font-bold text-stone-500 dark:text-stone-400">
              Kings Valley
            </div>
            <div className="mt-0.5 text-base font-extrabold text-stone-900 dark:text-white">
              {stats.kvEarned}
              <span className="text-xs font-semibold text-stone-500">
                /{stats.kvTotal}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setGroupFilter('queens-valley')}
            className="rounded-xl border border-amber-900/15 bg-white/80 p-2.5 text-left transition hover:border-amber-500 dark:border-stone-800 dark:bg-stone-950/70"
          >
            <div className="text-[11px] font-bold text-stone-500 dark:text-stone-400">
              Queens Valley
            </div>
            <div className="mt-0.5 text-base font-extrabold text-stone-900 dark:text-white">
              {stats.qvEarned}
              <span className="text-xs font-semibold text-stone-500">
                /{stats.qvTotal}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setGroupFilter('westbank-temples-nobles')}
            className="rounded-xl border border-amber-900/15 bg-white/80 p-2.5 text-left transition hover:border-amber-500 dark:border-stone-800 dark:bg-stone-950/70"
          >
            <div className="text-[11px] font-bold text-stone-500 dark:text-stone-400">
              Temples & Nobles
            </div>
            <div className="mt-0.5 text-base font-extrabold text-stone-900 dark:text-white">
              {stats.wbOtherEarned}
              <span className="text-xs font-semibold text-stone-500">
                /{stats.wbOtherTotal}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setGroupFilter('karnak')}
            className="rounded-xl border border-amber-900/15 bg-white/80 p-2.5 text-left transition hover:border-amber-500 dark:border-stone-800 dark:bg-stone-950/70"
          >
            <div className="text-[11px] font-bold text-stone-500 dark:text-stone-400">
              Karnak Rooms
            </div>
            <div className="mt-0.5 text-base font-extrabold text-stone-900 dark:text-white">
              {stats.karnakEarned}
              <span className="text-xs font-semibold text-stone-500">
                /{stats.karnakTotal}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setGroupFilter('statues-units')}
            className="rounded-xl border border-amber-900/15 bg-white/80 p-2.5 text-left transition hover:border-amber-500 dark:border-stone-800 dark:bg-stone-950/70"
          >
            <div className="text-[11px] font-bold text-stone-500 dark:text-stone-400">
              Statues & Units
            </div>
            <div className="mt-0.5 text-base font-extrabold text-stone-900 dark:text-white">
              {stats.statuesUnitsEarned}
              <span className="text-xs font-semibold text-stone-500">
                /{stats.statuesUnitsTotal}
              </span>
            </div>
          </button>
        </div>

        {/* Monument & Room Collectible Progress Bar */}
        <div className="mt-3.5">
          <div className="mb-1 flex items-center justify-between text-xs font-bold text-stone-700 dark:text-stone-300">
            <span>
              Luxor Monument, Room & Unit Collection ({stats.earnedCollectibles}{' '}
              / {TOTAL_COLLECTIBLE_STARS})
            </span>
            <span>{collectiblePct}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-amber-900/15 dark:bg-stone-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-500 transition-all duration-300"
              style={{
                width: `${Math.max(
                  collectiblePct,
                  stats.earnedCollectibles > 0 ? 3 : 0
                )}%`,
              }}
            />
          </div>
        </div>
      </section>

      {/* View Mode Switcher (Earned Stars vs Full Earnable Catalog) + Search + Category Pills */}
      <section className="space-y-2.5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-grid grid-cols-2 gap-1 rounded-xl bg-stone-200/85 p-1 dark:bg-stone-900">
            <button
              type="button"
              onClick={() => setViewMode('earned')}
              className={`min-h-10 rounded-lg px-3.5 py-1.5 text-xs font-extrabold transition ${
                viewMode === 'earned'
                  ? 'bg-white text-amber-900 shadow-2xs dark:bg-stone-800 dark:text-amber-300'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              Earned Stars ({totalEarnedStars})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('catalog')}
              className={`min-h-10 rounded-lg px-3.5 py-1.5 text-xs font-extrabold transition ${
                viewMode === 'catalog'
                  ? 'bg-white text-amber-900 shadow-2xs dark:bg-stone-800 dark:text-amber-300'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              All Earnable ({stats.earnedCollectibles}/{TOTAL_COLLECTIBLE_STARS})
            </button>
          </div>

          <div className="relative sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search KV62, Nefertari, Karnak, Lesson..."
              aria-label="Search Gold Star Index"
              className="min-h-10 w-full rounded-xl border border-stone-300 bg-white/95 pr-8 pl-9 text-xs font-semibold text-stone-800 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear star search"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
          {(
            [
              { id: 'all', label: 'All Categories' },
              {
                id: 'sessions',
                label: `Study & Arcade (${stats.sessionStars})`,
              },
              {
                id: 'kings-valley',
                label: `Kings Valley (${stats.kvEarned}/${stats.kvTotal})`,
              },
              {
                id: 'queens-valley',
                label: `Queens Valley (${stats.qvEarned}/${stats.qvTotal})`,
              },
              {
                id: 'westbank-temples-nobles',
                label: `West Bank Temples & Nobles (${stats.wbOtherEarned}/${stats.wbOtherTotal})`,
              },
              {
                id: 'karnak',
                label: `Karnak (${stats.karnakEarned}/${stats.karnakTotal})`,
              },
              {
                id: 'statues-units',
                label: `Statues & Units (${stats.statuesUnitsEarned}/${stats.statuesUnitsTotal})`,
              },
            ] as const
          ).map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setGroupFilter(pill.id)}
              className={`min-h-9 shrink-0 rounded-xl px-3 py-1 text-xs font-bold transition ${
                groupFilter === pill.id
                  ? 'bg-amber-700 text-white shadow-2xs dark:bg-amber-600'
                  : 'border border-stone-300 bg-white/90 text-stone-700 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </section>

      {/* Empty State When Viewing Earned Stars with 0 Matches */}
      {visibleEntries.length === 0 ? (
        <section className="rounded-2xl border border-amber-900/20 bg-white/95 p-6 text-center shadow-2xs dark:border-stone-800 dark:bg-stone-900">
          {totalEarnedStars === 0 && !searchQuery ? (
            <>
              <GoldStarCelebration
                compact
                label="Earn Your First Gold Star!"
              />
              <h2 className="mt-3 text-lg font-extrabold text-stone-900 dark:text-white">
                No Gold Stars Earned Yet — Pick Your First Challenge!
              </h2>
              <p className="mx-auto mt-1 max-w-md text-xs text-stone-600 sm:text-sm dark:text-stone-400">
                Finish any Guided Lesson, Drill Round, Karnak Room, Valley of
                the Kings or Queens Tomb Room, Luxor Statue, or Arcade Game to
                add gleaming Gold Stars to your permanent index.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                <button
                  type="button"
                  onClick={() => onJump({ kind: 'lesson' })}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-amber-700"
                >
                  <Layers className="h-4 w-4" />
                  Start a Lesson
                </button>
                <button
                  type="button"
                  onClick={() => onJump({ kind: 'westbank' })}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-emerald-800"
                >
                  <Mountain className="h-4 w-4" />
                  West Bank Tombs
                </button>
                <button
                  type="button"
                  onClick={() => onJump({ kind: 'karnak' })}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-sky-900 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-sky-800 dark:bg-sky-700"
                >
                  <Landmark className="h-4 w-4" />
                  Karnak Rooms
                </button>
                <button
                  type="button"
                  onClick={() => onJump({ kind: 'arcade' })}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-rose-700 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-rose-800"
                >
                  <Gamepad2 className="h-4 w-4" />
                  60s Temple Blitz
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setGroupFilter('all');
                  setViewMode('catalog');
                }}
                className="mt-3 text-xs font-extrabold text-amber-800 underline dark:text-amber-300"
              >
                Browse all {TOTAL_COLLECTIBLE_STARS} earnable monument & room
                stars →
              </button>
            </>
          ) : (
            <div className="space-y-2">
              <p className="text-sm font-bold text-stone-700 dark:text-stone-300">
                No Gold Stars match this filter right now.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {viewMode === 'earned' && (
                  <button
                    type="button"
                    onClick={() => setViewMode('catalog')}
                    className="min-h-10 rounded-xl bg-amber-600 px-3.5 py-1.5 text-xs font-extrabold text-white"
                  >
                    Show All Earnable Stars
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setGroupFilter('all');
                  }}
                  className="min-h-10 rounded-xl border border-stone-300 px-3.5 py-1.5 text-xs font-bold text-stone-700 dark:border-stone-700 dark:text-stone-300"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}
        </section>
      ) : (
        /* Star Index Grid */
        <section
          aria-label="Gold Stars list"
          className="grid grid-cols-1 gap-2.5 md:grid-cols-2"
        >
          {visibleEntries.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => onJump(entry.jumpTarget)}
              className={`cv-auto flex min-h-20 items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition ${
                entry.earned
                  ? 'border-amber-500/55 bg-gradient-to-r from-amber-50/95 via-white to-yellow-50/65 shadow-2xs hover:border-amber-600 dark:border-amber-400/35 dark:from-stone-900 dark:via-stone-900/95 dark:to-amber-950/25'
                  : 'border-stone-300/80 bg-white/75 opacity-85 hover:border-amber-500 hover:opacity-100 dark:border-stone-800 dark:bg-stone-900/65'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <MiniGoldStarIcon earned={entry.earned} />

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                        entry.earned
                          ? 'bg-amber-900/10 text-amber-900 dark:bg-amber-400/15 dark:text-amber-300'
                          : 'bg-stone-200/80 text-stone-600 dark:bg-stone-800 dark:text-stone-400'
                      }`}
                    >
                      {entry.badgeLabel}
                    </span>

                    {entry.earned ? (
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        {formatEarnedDate(entry.earnedAt)}
                        {entry.count > 1 ? ` · ×${entry.count}` : ''}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                        {entry.progressHint ? (
                          entry.progressHint
                        ) : (
                          <>
                            <Lock className="h-3 w-3" />
                            To Earn
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <div className="mt-1 line-clamp-1 text-sm font-extrabold text-stone-900 dark:text-white">
                    {entry.title}
                  </div>
                  <div className="line-clamp-1 text-xs text-stone-600 dark:text-stone-400">
                    {entry.subtitle}
                  </div>
                </div>
              </div>

              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-extrabold ${
                  entry.earned
                    ? 'bg-amber-500/15 text-amber-900 dark:bg-amber-400/15 dark:text-amber-200'
                    : 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                }`}
              >
                {entry.earned ? 'Visit' : 'Earn'}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </section>
      )}

      {/* Quick Ways to Earn More Stars Footer Strip */}
      <section className="rounded-2xl border border-stone-300/80 bg-white/90 p-3.5 dark:border-stone-800 dark:bg-stone-900/85">
        <div className="mb-2 text-xs font-extrabold text-stone-700 dark:text-stone-300">
          Jump In & Earn More Gold Stars
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          <button
            type="button"
            onClick={() => onJump({ kind: 'lesson' })}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
          >
            <Layers className="h-3.5 w-3.5 text-amber-600" />
            New Lesson
          </button>
          <button
            type="button"
            onClick={() => onJump({ kind: 'drill' })}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
          >
            <Swords className="h-3.5 w-3.5 text-amber-600" />
            Mixed Drill
          </button>
          <button
            type="button"
            onClick={() => onJump({ kind: 'westbank' })}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
          >
            <Mountain className="h-3.5 w-3.5 text-emerald-600" />
            West Bank
          </button>
          <button
            type="button"
            onClick={() => onJump({ kind: 'karnak' })}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
          >
            <Landmark className="h-3.5 w-3.5 text-sky-600" />
            Karnak
          </button>
          <button
            type="button"
            onClick={() => onJump({ kind: 'decoder' })}
            className="col-span-2 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-800 hover:border-amber-500 sm:col-span-1 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
          >
            <Compass className="h-3.5 w-3.5 text-sky-600" />
            Statues
          </button>
        </div>
      </section>
    </div>
  );
}
