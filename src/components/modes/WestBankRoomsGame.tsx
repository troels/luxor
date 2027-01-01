import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Map,
  MapPin,
  Mountain,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { extractSignIds } from '../../data/layoutHelpers';
import {
  ALL_WEST_BANK_ROOMS,
  ALL_WEST_BANK_SENTENCES,
  WEST_BANK_MONUMENTS,
} from '../../data/westBankRooms';
import { shuffleArray } from '../../lib/quizEngine';
import type {
  KarnakSentence,
  WestBankMonument,
  WestBankRoom,
  WestBankSiteCategory,
} from '../../types/hieroglyph';
import { GoldStarCelebration } from '../GoldStarCelebration';
import { QuadratRenderer } from '../hieroglyphs/QuadratRenderer';
import { SignInspector } from '../hieroglyphs/SignInspector';

interface WestBankRoomsGameProps {
  completedSentences: string[];
  initialSentenceId?: string;
  onCompleteSentence: (
    sentenceId: string,
    meta?: { title: string; subtitle: string }
  ) => void;
  totalStars?: number;
  onOpenStars?: () => void;
}

type SiteFilter =
  | 'all'
  | 'kings-valley'
  | 'queens-valley'
  | 'temples'
  | 'nobles';

const CATEGORY_GROUPS: {
  id: WestBankSiteCategory;
  label: string;
  subtitle: string;
}[] = [
  {
    id: 'mortuary-temple',
    label: 'West Bank Mortuary Temples & Palaces (7 Sites · 21 Rooms)',
    subtitle:
      'Hatshepsut · Mentuhotep II & Thutmose III · Medinet Habu · Ramesseum · Memnon & Qurna · Merenptah & Malkata · Ptolemaic & Roman Temples',
  },
  {
    id: 'kings-valley',
    label: 'Valley of the Kings — All 18 Decorated Royal Tombs (54 Rooms)',
    subtitle:
      'KV1 · KV2 · KV4 · KV6 · KV8 · KV9 · KV11 Harpers · KV14 · KV15 · KV16 · KV17 Seti I · KV34 · KV35 · KV43 · KV47 · KV57 · KV62 Tutankhamun · WV22/WV23',
  },
  {
    id: 'queens-valley',
    label: 'Valley of the Queens — All 8 Decorated Tombs (24 Rooms)',
    subtitle:
      'QV66 Nefertari · QV55 Amun-her-khepeshef · QV44 Khaemwaset · QV52 Queen Tyti · QV42 · QV43 · QV68/QV60 Meritamen & Nebettawy · QV80/QV51 Tuya & Isis',
  },
  {
    id: 'artisan-noble-tomb',
    label: 'Deir el-Medina Artisans & Sheikh Abd el-Qurna Nobles (6 Rooms)',
    subtitle:
      'TT1 Sennedjem · TT359 Inherkhau · TT96 Sennefer · TT52 Nakht · TT69 Menna · TT100 Vizier Rekhmire',
  },
];

const CATEGORY_BADGES: Record<WestBankSiteCategory, string> = {
  'mortuary-temple': 'Mortuary Temple',
  'kings-valley': 'Valley of the Kings',
  'queens-valley': 'Valley of the Queens',
  'artisan-noble-tomb': 'Artisans & Nobles Tomb',
};

function matchesSiteFilter(
  monument: WestBankMonument,
  filter: SiteFilter
): boolean {
  if (filter === 'kings-valley') return monument.category === 'kings-valley';
  if (filter === 'queens-valley') return monument.category === 'queens-valley';
  if (filter === 'temples') return monument.category === 'mortuary-temple';
  if (filter === 'nobles') return monument.category === 'artisan-noble-tomb';
  return true;
}

export function WestBankRoomsGame({
  completedSentences,
  initialSentenceId,
  onCompleteSentence,
  totalStars,
  onOpenStars,
}: WestBankRoomsGameProps) {
  const initialTarget = useMemo(() => {
    if (!initialSentenceId) return null;
    for (const m of WEST_BANK_MONUMENTS) {
      for (const r of m.rooms) {
        const s = r.sentences.find((item) => item.id === initialSentenceId);
        if (s) return { monument: m, room: r, sentence: s };
      }
    }
    return null;
  }, [initialSentenceId]);

  const [siteFilter, setSiteFilter] = useState<SiteFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonumentId, setSelectedMonumentId] = useState<string>(
    initialTarget?.monument.id ?? WEST_BANK_MONUMENTS[0]!.id
  );

  const categoryCounts = useMemo(() => {
    const counts = {
      all: WEST_BANK_MONUMENTS.length,
      kingsValley: 0,
      queensValley: 0,
      temples: 0,
      nobles: 0,
    };
    for (const m of WEST_BANK_MONUMENTS) {
      if (m.category === 'kings-valley') counts.kingsValley += 1;
      else if (m.category === 'queens-valley') counts.queensValley += 1;
      else if (m.category === 'mortuary-temple') counts.temples += 1;
      else if (m.category === 'artisan-noble-tomb') counts.nobles += 1;
    }
    return counts;
  }, []);

  const visibleMonuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WEST_BANK_MONUMENTS.filter((m) => {
      if (!matchesSiteFilter(m, siteFilter)) return false;
      if (!q) return true;
      const haystack = [
        m.name,
        m.egyptianName,
        m.rulers,
        m.area,
        m.overview,
        ...m.rooms.map((r) => `${r.name} ${r.egyptianName}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [siteFilter, searchQuery]);

  const monument: WestBankMonument =
    WEST_BANK_MONUMENTS.find((m) => m.id === selectedMonumentId) ??
    visibleMonuments[0] ??
    WEST_BANK_MONUMENTS[0]!;

  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    initialTarget?.room.id ?? monument.rooms[0]!.id
  );
  const room: WestBankRoom =
    monument.rooms.find((r) => r.id === selectedRoomId) ?? monument.rooms[0]!;

  const [selectedSentenceId, setSelectedSentenceId] = useState<string>(
    initialTarget?.sentence.id ?? room.sentences[0]!.id
  );
  const sentence: KarnakSentence =
    room.sentences.find((s) => s.id === selectedSentenceId) ??
    room.sentences[0]!;

  const [direction, setDirection] = useState<'ltr' | 'rtl'>(
    sentence.defaultDirection
  );
  const [mapOpen, setMapOpen] = useState(false);
  const [wordIdx, setWordIdx] = useState(0);
  const [wordSolved, setWordSolved] = useState(false);
  const [wrongAttempts, setWrongAttempts] = useState<string[]>([]);
  const [firstTryCount, setFirstTryCount] = useState(0);
  const [showSoundHint, setShowSoundHint] = useState(false);
  const [inspectedSignIds, setInspectedSignIds] = useState<string[] | null>(
    null
  );
  const [selectedSignId, setSelectedSignId] = useState<string | null>(null);
  const [phase, setPhase] = useState<'translating' | 'complete'>('translating');
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const isRtl = direction === 'rtl';
  const activeWord = sentence.words[wordIdx] ?? null;

  const completedSet = useMemo(
    () => new Set(completedSentences),
    [completedSentences]
  );

  const masteredSitesCount = useMemo(
    () =>
      WEST_BANK_MONUMENTS.filter((m) =>
        m.rooms.every((r) => r.sentences.every((s) => completedSet.has(s.id)))
      ).length,
    [completedSet]
  );

  const shuffledOptions = useMemo(() => {
    void shuffleSeed;
    if (!activeWord) return [];
    return shuffleArray(activeWord.options);
  }, [activeWord, shuffleSeed]);

  const activeWordSignIds = useMemo(
    () => (activeWord ? extractSignIds(activeWord.layout) : []),
    [activeWord]
  );

  function resetSentenceSession(
    nextSentence: KarnakSentence,
    nextDir?: 'ltr' | 'rtl'
  ) {
    setSelectedSentenceId(nextSentence.id);
    setDirection(nextDir ?? nextSentence.defaultDirection);
    setWordIdx(0);
    setWordSolved(false);
    setWrongAttempts([]);
    setFirstTryCount(0);
    setShowSoundHint(false);
    setInspectedSignIds(null);
    setSelectedSignId(null);
    setPhase('translating');
    setShuffleSeed((s) => s + 1);
  }

  function handleSelectRoom(nextRoom: WestBankRoom) {
    setSelectedRoomId(nextRoom.id);
    const targetSentence =
      nextRoom.sentences.find((s) => !completedSet.has(s.id)) ??
      nextRoom.sentences[0]!;
    resetSentenceSession(targetSentence);
  }

  function handleSelectMonument(nextMonument: WestBankMonument) {
    setSelectedMonumentId(nextMonument.id);
    const firstUnfinishedRoom =
      nextMonument.rooms.find((r) =>
        r.sentences.some((s) => !completedSet.has(s.id))
      ) ?? nextMonument.rooms[0]!;
    setSelectedRoomId(firstUnfinishedRoom.id);
    const targetSentence =
      firstUnfinishedRoom.sentences.find((s) => !completedSet.has(s.id)) ??
      firstUnfinishedRoom.sentences[0]!;
    resetSentenceSession(targetSentence);
    setMapOpen(false);
  }

  function handleChangeFilter(nextFilter: SiteFilter) {
    setSiteFilter(nextFilter);
    const q = searchQuery.trim().toLowerCase();
    const filtered = WEST_BANK_MONUMENTS.filter((m) => {
      if (!matchesSiteFilter(m, nextFilter)) return false;
      if (!q) return true;
      return `${m.name} ${m.egyptianName} ${m.rulers}`
        .toLowerCase()
        .includes(q);
    });
    if (!filtered.some((m) => m.id === monument.id) && filtered[0]) {
      handleSelectMonument(filtered[0]);
    }
  }

  function handlePickOption(option: string) {
    if (!activeWord || wordSolved) return;

    if (option === activeWord.meaning) {
      if (wrongAttempts.length === 0) {
        setFirstTryCount((c) => c + 1);
      }
      setWordSolved(true);
    } else if (!wrongAttempts.includes(option)) {
      setWrongAttempts((prev) => [...prev, option]);
    }
  }

  function handleNextWord() {
    if (wordIdx + 1 < sentence.words.length) {
      setWordIdx((i) => i + 1);
      setWordSolved(false);
      setWrongAttempts([]);
      setShowSoundHint(false);
      setInspectedSignIds(null);
      setSelectedSignId(null);
      setShuffleSeed((s) => s + 1);
    } else {
      setPhase('complete');
      onCompleteSentence(sentence.id, {
        title: `${monument.name} — ${room.name}`,
        subtitle: sentence.title,
      });
    }
  }

  function handleInspectWord(wordSignIds: string[], clickedSignId?: string) {
    const unique = Array.from(new Set(wordSignIds));
    setInspectedSignIds(unique);
    setSelectedSignId(clickedSignId ?? unique[0] ?? null);
  }

  const currentRoomIdx = monument.rooms.findIndex((r) => r.id === room.id);
  const nextRoomInSite = monument.rooms[currentRoomIdx + 1] ?? null;
  const currentMonumentIdx = WEST_BANK_MONUMENTS.findIndex(
    (m) => m.id === monument.id
  );
  const nextMonument =
    WEST_BANK_MONUMENTS[
      (currentMonumentIdx + 1) % WEST_BANK_MONUMENTS.length
    ] ?? null;

  return (
    <div className="space-y-4">
      {/* Top Banner & West Bank Necropolis Map Toggle */}
      <section className="carved-stone rounded-2xl border border-amber-900/20 bg-gradient-to-br from-amber-100/90 via-[#f6ecd7] to-amber-50 p-4 shadow-2xs dark:border-amber-300/15 dark:from-stone-900 dark:via-stone-900/95 dark:to-amber-950/30">
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-900/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-400/15 dark:text-amber-300">
              <Mountain className="h-3.5 w-3.5" />
              Imentet Waset (𓋿𓋆) · {WEST_BANK_MONUMENTS.length} Sites ·{' '}
              {ALL_WEST_BANK_ROOMS.length} Rooms
            </div>
            <h1 className="mt-1 text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl dark:text-white">
              West Bank Temples & Graves — Room by Room
            </h1>
            <p className="mt-0.5 max-w-2xl text-xs text-stone-700 sm:text-sm dark:text-stone-300">
              Walk room by room through all 18 decorated tombs in the Valley of
              the Kings, all 8 decorated tombs in the Valley of the Queens, 7
              West Bank Mortuary Temples, Deir el-Medina, and Qurna Nobles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-xl border border-amber-900/15 bg-white/80 px-3 py-1.5 text-xs font-extrabold text-stone-800 dark:border-stone-700 dark:bg-stone-950/70 dark:text-amber-300">
              {completedSentences.length}/{ALL_WEST_BANK_SENTENCES.length} Rooms ·{' '}
              {masteredSitesCount}/{WEST_BANK_MONUMENTS.length} Sites
            </span>
            <button
              type="button"
              onClick={() => setMapOpen((o) => !o)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-sky-900 px-3 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-sky-800 dark:bg-sky-700"
            >
              <Map className="h-3.5 w-3.5" />
              {mapOpen ? 'Hide West Bank Map' : 'West Bank Map'}
              {mapOpen ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsible West Bank Necropolis Overview Map */}
        {mapOpen && (
          <div className="mt-3.5 space-y-2.5 rounded-xl border border-amber-900/15 bg-white/85 p-3 dark:border-stone-800 dark:bg-stone-950/85">
            <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-bold text-stone-700 dark:text-stone-300">
              <span>Luxor West Bank Complete Directory (Tap any Temple or Tomb)</span>
              <span className="text-[11px] text-stone-500">
                3 Rooms per Site · {ALL_WEST_BANK_ROOMS.length} Total Rooms
              </span>
            </div>
            {CATEGORY_GROUPS.map((group) => {
              const sites = WEST_BANK_MONUMENTS.filter(
                (m) => m.category === group.id
              );
              return (
                <div
                  key={group.id}
                  className="rounded-xl border border-stone-200/90 bg-[#f9f4e8] p-2.5 dark:border-stone-800 dark:bg-stone-900/80"
                >
                  <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-1">
                    <span className="text-xs font-extrabold text-amber-900 dark:text-amber-300">
                      {group.label}
                    </span>
                    <span className="text-[11px] text-stone-500 dark:text-stone-400">
                      {group.subtitle}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                    {sites.map((site) => {
                      const siteSentences = site.rooms.flatMap(
                        (r) => r.sentences
                      );
                      const doneCount = siteSentences.filter((s) =>
                        completedSet.has(s.id)
                      ).length;
                      const allDone = doneCount === siteSentences.length;
                      const isCurrent = site.id === monument.id;

                      return (
                        <button
                          key={site.id}
                          type="button"
                          onClick={() => handleSelectMonument(site)}
                          className={`flex min-h-12 items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                            isCurrent
                              ? 'border-amber-700 bg-amber-600 font-extrabold text-white'
                              : allDone
                                ? 'border-emerald-600/40 bg-emerald-50/80 font-bold text-emerald-950 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200'
                                : 'border-stone-300 bg-white font-semibold text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200'
                          }`}
                        >
                          <span className="line-clamp-1 pr-2">
                            {site.siteNumber}. {site.name}
                          </span>
                          <span className="shrink-0 font-mono text-[11px]">
                            {allDone
                              ? '✓ 3/3'
                              : `${doneCount}/${siteSentences.length}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Filter Pills (All / Kings Valley / Queens Valley / Temples / Nobles) + Instant Search + Swipeable Strip */}
      <div className="space-y-2">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1">
            {(
              [
                { id: 'all', label: `All (${categoryCounts.all})` },
                {
                  id: 'kings-valley',
                  label: `Kings Valley (${categoryCounts.kingsValley})`,
                },
                {
                  id: 'queens-valley',
                  label: `Queens Valley (${categoryCounts.queensValley})`,
                },
                { id: 'temples', label: `Temples (${categoryCounts.temples})` },
                { id: 'nobles', label: `Nobles (${categoryCounts.nobles})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => handleChangeFilter(f.id)}
                className={`min-h-10 shrink-0 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                  siteFilter === f.id
                    ? 'bg-amber-700 text-white shadow-2xs dark:bg-amber-600'
                    : 'border border-stone-300 bg-white/90 text-stone-700 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search KV11, QV52, Seti, Harpers, Tyti..."
              aria-label="Search West Bank temples and tombs"
              className="min-h-10 w-full rounded-xl border border-stone-300 bg-white/95 pr-8 pl-9 text-xs font-semibold text-stone-800 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {visibleMonuments.length === 0 ? (
          <div className="rounded-xl border border-stone-300 bg-white/90 p-3 text-xs font-semibold text-stone-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300">
            No temples or tombs match “{searchQuery}” in this category.{' '}
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSiteFilter('all');
              }}
              className="font-extrabold text-amber-800 underline dark:text-amber-300"
            >
              Show all {WEST_BANK_MONUMENTS.length} West Bank sites
            </button>
          </div>
        ) : (
          <div
            className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
            aria-label="West Bank monuments list"
          >
            {visibleMonuments.map((item) => {
              const active = item.id === monument.id;
              const itemSentences = item.rooms.flatMap((r) => r.sentences);
              const doneCount = itemSentences.filter((s) =>
                completedSet.has(s.id)
              ).length;
              const mastered = doneCount === itemSentences.length;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectMonument(item)}
                  className={`flex min-h-11 shrink-0 items-center gap-2 rounded-xl border px-3 py-1.5 text-left transition ${
                    active
                      ? 'border-amber-700 bg-amber-600 text-white shadow-2xs'
                      : 'border-stone-300 bg-white/90 text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200'
                  }`}
                >
                  <span
                    className={`flex h-6 min-w-6 items-center justify-center rounded-lg px-1 text-xs font-extrabold ${
                      active
                        ? 'bg-white/20 text-white'
                        : mastered
                          ? 'bg-emerald-600 text-white'
                          : 'bg-amber-900/10 text-amber-900 dark:bg-stone-800 dark:text-amber-300'
                    }`}
                  >
                    {mastered ? '✓' : item.siteNumber}
                  </span>
                  <div>
                    <div className="text-xs font-extrabold leading-tight">
                      {item.name}
                    </div>
                    <div
                      className={`text-[10px] ${
                        active
                          ? 'text-amber-100'
                          : 'text-stone-500 dark:text-stone-400'
                      }`}
                    >
                      {doneCount}/{item.rooms.length} rooms translated
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Selected Temple / Tomb Card & Room-by-Room Stepper */}
      <section className="rounded-2xl border border-stone-300/90 bg-white/95 p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-900/95">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold tracking-wide text-amber-800 uppercase dark:text-amber-400">
              {CATEGORY_BADGES[monument.category]} · {monument.area} ·{' '}
              {monument.rulers}
            </div>
            <h2 className="mt-0.5 text-lg font-extrabold text-stone-900 dark:text-white">
              {monument.name}
            </h2>
            <div className="font-mono text-xs font-semibold text-stone-600 dark:text-stone-400">
              {monument.egyptianName}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDirection((d) => (d === 'ltr' ? 'rtl' : 'ltr'))}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
              isRtl
                ? 'border-amber-600 bg-amber-600 text-white'
                : 'border-stone-300 bg-stone-50 text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            {isRtl ? 'Wall RTL ←' : 'Wall LTR →'}
          </button>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
          {monument.overview}
        </p>

        {/* Room 1 -> Room 2 -> Room 3 Architectural Stepper */}
        <div className="mt-3 grid grid-cols-1 gap-2 border-t border-stone-200/80 pt-3 sm:grid-cols-3 dark:border-stone-800">
          {monument.rooms.map((r) => {
            const active = r.id === room.id;
            const done = r.sentences.every((s) => completedSet.has(s.id));
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSelectRoom(r)}
                className={`flex min-h-13 flex-col justify-between rounded-xl border p-2.5 text-left transition ${
                  active
                    ? 'border-sky-900 bg-sky-900 text-white shadow-2xs dark:border-sky-600 dark:bg-sky-700'
                    : done
                      ? 'border-emerald-600/40 bg-emerald-50/75 text-stone-900 hover:border-emerald-600 dark:border-emerald-500/30 dark:bg-emerald-950/25 dark:text-stone-100'
                      : 'border-stone-300 bg-stone-50 text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-800/90 dark:text-stone-200'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-[10px] font-extrabold uppercase ${
                      active
                        ? 'text-amber-300'
                        : 'text-amber-800 dark:text-amber-400'
                    }`}
                  >
                    Room {r.roomOrder} of {monument.rooms.length}
                  </span>
                  {done && (
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${
                        active
                          ? 'text-amber-300'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    />
                  )}
                </div>
                <div className="mt-0.5 text-xs font-extrabold leading-snug">
                  {r.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Room Atmosphere & Exact Wall Pin */}
        <div className="mt-3 rounded-xl bg-amber-50/75 p-3 dark:bg-stone-950/75">
          <div className="text-xs font-extrabold text-amber-950 dark:text-amber-300">
            Inside Room {room.roomOrder}: {room.name}{' '}
            <span className="font-mono font-semibold text-stone-600 dark:text-stone-400">
              ({room.egyptianName})
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
            {room.atmosphere}
          </p>
          <div className="mt-2 flex items-start gap-1.5 text-xs text-stone-600 dark:text-stone-400">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
            <span>
              <strong>Where to look:</strong> {sentence.exactSpot}
            </span>
          </div>
        </div>
      </section>

      {/* Complete Carved / Painted Wall Sentence Ribbon */}
      <section className="carved-stone rounded-2xl border border-amber-900/25 bg-[#f5ebd4] p-4 shadow-inner dark:border-amber-400/20 dark:bg-stone-950">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-amber-950 dark:text-amber-300">
            {sentence.title} (
            {isRtl ? 'Read Right → Left' : 'Read Left → Right'})
          </span>
          <span className="text-[11px] font-semibold text-stone-600 dark:text-stone-400">
            Tap any word block to inspect its signs
          </span>
        </div>

        <div
          className={`flex flex-wrap items-stretch justify-center gap-2 ${
            isRtl ? 'flex-row-reverse' : 'flex-row'
          }`}
        >
          {sentence.words.map((w, idx) => {
            const isSolved =
              phase === 'complete' ||
              idx < wordIdx ||
              (idx === wordIdx && wordSolved);
            const isCurrent = phase === 'translating' && idx === wordIdx;
            const signIds = extractSignIds(w.layout);

            return (
              <div
                key={w.id}
                onClick={() => handleInspectWord(signIds)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleInspectWord(signIds);
                  }
                }}
                aria-label={`Sentence word ${idx + 1}`}
                className={`flex min-w-22 cursor-pointer flex-col items-center justify-between rounded-xl border p-2.5 text-center transition ${
                  isCurrent
                    ? 'border-amber-600 bg-amber-100/95 ring-2 ring-amber-500 shadow-xs dark:border-amber-400 dark:bg-amber-950/60'
                    : isSolved
                      ? 'border-emerald-700/45 bg-white/85 dark:border-emerald-500/40 dark:bg-stone-900/90'
                      : 'border-amber-900/15 bg-white/50 opacity-85 hover:opacity-100 dark:border-stone-800 dark:bg-stone-900/50'
                }`}
              >
                <span className="mb-1 rounded-full bg-amber-900/10 px-2 py-0.2 text-[10px] font-extrabold text-amber-950 dark:bg-stone-800 dark:text-amber-300">
                  Word {idx + 1}
                </span>

                <div className="my-1 flex min-h-14 items-center justify-center">
                  <QuadratRenderer
                    node={w.layout}
                    direction={direction}
                    size="md"
                  />
                </div>

                {isSolved ? (
                  <div className="mt-1 max-w-36">
                    <div className="font-mono text-[10px] font-bold text-amber-800 dark:text-amber-300">
                      {w.transliteration}
                    </div>
                    <div className="text-[11px] font-extrabold leading-tight text-emerald-900 dark:text-emerald-300">
                      {w.meaning}
                    </div>
                  </div>
                ) : (
                  <span
                    className={`mt-1 text-[11px] font-bold ${
                      isCurrent
                        ? 'text-amber-900 dark:text-amber-300'
                        : 'text-stone-400 dark:text-stone-500'
                    }`}
                  >
                    {isCurrent ? 'Translating…' : '?'}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Assembling English Sentence Bar */}
        <div className="mt-3.5 rounded-xl border border-amber-900/15 bg-white/90 p-3 dark:border-stone-800 dark:bg-stone-900/95">
          <div className="text-[11px] font-extrabold tracking-wide text-stone-500 uppercase dark:text-stone-400">
            Assembled English Sentence
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-sm">
            {sentence.words.map((w, idx) => {
              const isSolved =
                phase === 'complete' ||
                idx < wordIdx ||
                (idx === wordIdx && wordSolved);
              const isCurrent = phase === 'translating' && idx === wordIdx;

              if (isSolved) {
                return (
                  <span
                    key={w.id}
                    className="rounded-lg bg-emerald-100/90 px-2 py-0.5 font-bold text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-200"
                  >
                    {w.meaning}
                  </span>
                );
              }
              if (isCurrent) {
                return (
                  <span
                    key={w.id}
                    className="rounded-lg border border-dashed border-amber-600 bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-900 dark:border-amber-400 dark:bg-amber-950/40 dark:text-amber-300"
                  >
                    [ Word {idx + 1} ? ]
                  </span>
                );
              }
              return (
                <span
                  key={w.id}
                  className="px-1 font-mono text-xs text-stone-400 dark:text-stone-600"
                >
                  ___
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Word-by-Word Multiple Choice Stage */}
      {phase === 'translating' && activeWord && (
        <section className="rounded-2xl border border-stone-300/90 bg-white/95 p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900/95">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-900/10 px-2 py-0.5 text-[11px] font-extrabold text-amber-900 uppercase dark:bg-amber-400/15 dark:text-amber-300">
                Word {wordIdx + 1} of {sentence.words.length} ·{' '}
                {activeWord.partOfSpeech}
              </span>
              <h3 className="mt-1 text-base font-extrabold text-stone-900 dark:text-white">
                What does this word mean in the sentence?
              </h3>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowSoundHint((h) => !h);
                handleInspectWord(activeWordSignIds);
              }}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-stone-300 px-3 py-1.5 text-xs font-bold text-stone-700 hover:border-amber-500 dark:border-stone-700 dark:text-stone-300"
            >
              <Eye className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
              {showSoundHint ? 'Hide Sound & Signs' : 'Sound & Sign Hint'}
            </button>
          </div>

          <div className="mt-3 flex flex-col items-center justify-center rounded-xl border border-amber-900/15 bg-[#f7f0df] p-4 dark:border-amber-300/10 dark:bg-stone-950">
            <QuadratRenderer
              node={activeWord.layout}
              direction={direction}
              size="lg"
              selectedSignId={selectedSignId}
              onSelectSign={(id) => handleInspectWord(activeWordSignIds, id)}
            />
            {(showSoundHint || wordSolved) && (
              <div className="mt-2 text-center">
                <span className="font-mono text-xs font-extrabold text-amber-900 dark:text-amber-300">
                  “{activeWord.pronounce}” ({activeWord.transliteration})
                </span>
              </div>
            )}
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {shuffledOptions.map((option) => {
              const isCorrectOption = option === activeWord.meaning;
              const isWrongTried = wrongAttempts.includes(option);

              let btnClass =
                'border-stone-300 bg-white text-stone-900 hover:border-amber-600 active:bg-amber-50 dark:border-stone-700 dark:bg-stone-800/90 dark:text-stone-100';
              if (wordSolved && isCorrectOption) {
                btnClass =
                  'border-emerald-600 bg-emerald-600 text-white shadow-xs';
              } else if (wordSolved && !isCorrectOption) {
                btnClass =
                  'border-stone-200 bg-stone-100/70 text-stone-400 opacity-60 dark:border-stone-800 dark:bg-stone-900/50 dark:text-stone-500';
              } else if (isWrongTried) {
                btnClass =
                  'border-rose-400 bg-rose-50 text-rose-900 line-through opacity-75 cursor-not-allowed dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300';
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={wordSolved || isWrongTried}
                  onClick={() => handlePickOption(option)}
                  className={`flex min-h-13 items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${btnClass}`}
                >
                  <span>{option}</span>
                  {wordSolved && isCorrectOption && (
                    <CheckCircle2 className="ml-2 h-5 w-5 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {!wordSolved && wrongAttempts.length > 0 && (
            <p className="mt-2.5 rounded-xl border border-amber-500/40 bg-amber-50/90 p-2.5 text-xs font-semibold text-amber-950 dark:border-amber-500/30 dark:bg-amber-950/35 dark:text-amber-200">
              Not quite — tap any hieroglyph above (or{' '}
              <strong>Sound & Sign Hint</strong>) to inspect its signs, then pick
              the matching word!
            </p>
          )}

          {wordSolved && (
            <div className="mt-3.5 space-y-3 rounded-xl border border-emerald-600/35 bg-emerald-50/85 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/30">
              <div className="text-xs leading-relaxed text-stone-800 dark:text-stone-200">
                <strong className="text-emerald-900 dark:text-emerald-300">
                  Word Breakdown ({activeWord.transliteration}):{' '}
                </strong>
                {activeWord.breakdown}
              </div>

              <button
                type="button"
                onClick={handleNextWord}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-extrabold text-white shadow-xs hover:bg-emerald-800 active:scale-[0.99]"
              >
                {wordIdx + 1 < sentence.words.length ? (
                  <>
                    Next Word ({wordIdx + 2} of {sentence.words.length})
                    <ArrowRight className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    Complete Full Room Translation
                    <Sparkles className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </section>
      )}

      {/* Sentence Completed — Full Translation, Historical Context & Walk Deeper CTA */}
      {phase === 'complete' && (
        <section className="rounded-2xl border border-emerald-600/45 bg-gradient-to-br from-emerald-50/95 via-white to-amber-50/80 p-5 shadow-xs dark:border-emerald-500/35 dark:from-stone-900 dark:via-stone-900 dark:to-emerald-950/30">
          <div className="mb-3 flex justify-center">
            <GoldStarCelebration
              compact
              label={`Room ${room.roomOrder} Gold Star!`}
              totalStars={totalStars}
              onOpenIndex={onOpenStars}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3 py-1 text-xs font-extrabold text-white">
              <CheckCircle2 className="h-4 w-4" />
              Room {room.roomOrder} Translated!
            </div>
            <span className="text-xs font-extrabold text-emerald-900 dark:text-emerald-300">
              First-Try Accuracy: {firstTryCount}/{sentence.words.length} Words
            </span>
          </div>

          <h3 className="mt-3 text-lg font-extrabold leading-snug text-stone-900 sm:text-xl dark:text-white">
            “{sentence.fullTranslation}”
          </h3>

          <p className="mt-2 rounded-xl border border-amber-900/15 bg-amber-50/80 p-3 text-xs leading-relaxed text-stone-800 dark:border-stone-800 dark:bg-stone-950/70 dark:text-stone-300">
            <strong className="text-amber-900 dark:text-amber-300">
              West Bank Context:{' '}
            </strong>
            {sentence.historicalNote}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {nextRoomInSite && (
              <button
                type="button"
                onClick={() => handleSelectRoom(nextRoomInSite)}
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-sky-900 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-sky-800 dark:bg-sky-700"
              >
                Walk to Room {nextRoomInSite.roomOrder}: {nextRoomInSite.name}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {nextMonument && (
              <button
                type="button"
                onClick={() => handleSelectMonument(nextMonument)}
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-amber-700"
              >
                Next Site: {nextMonument.name}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                resetSentenceSession(
                  sentence,
                  direction === 'ltr' ? 'rtl' : 'ltr'
                )
              }
              className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Mirrored ({direction === 'ltr' ? 'RTL ←' : 'LTR →'})
            </button>
          </div>
        </section>
      )}

      {/* Tap-Any-Word / Tap-Any-Glyph Sign Inspector Drawer */}
      {inspectedSignIds && inspectedSignIds.length > 0 && (
        <section className="rounded-2xl border border-stone-300/80 bg-white/95 p-4 dark:border-stone-800 dark:bg-stone-900/95">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-extrabold text-stone-800 dark:text-stone-200">
              Sign-by-Sign Inspector
            </span>
            <button
              type="button"
              onClick={() => {
                setInspectedSignIds(null);
                setSelectedSignId(null);
              }}
              className="text-xs font-bold text-amber-800 dark:text-amber-300"
            >
              Close
            </button>
          </div>
          <SignInspector
            signIds={inspectedSignIds}
            direction={direction}
            activeSignId={selectedSignId}
            onActiveSignChange={setSelectedSignId}
          />
        </section>
      )}
    </div>
  );
}
