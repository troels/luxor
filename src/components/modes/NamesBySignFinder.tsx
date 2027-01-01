import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  Crown,
  Filter,
  MapPin,
  ScrollText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CARD_BY_ID,
  GLYPH_SIGN_MAP,
  LUXOR_PHARAOH_PAIRS,
} from '../../data/curriculum';
import {
  TIER4_FORMULA_CARDS,
  TIER5_GOD_CARDS,
} from '../../data/titlesAndGods';
import type {
  CurriculumCard,
  GlyphSign,
  PharaohPair,
  ReadingDirection,
  VisualCategory,
} from '../../types/hieroglyph';
import { QuadratRenderer } from '../hieroglyphs/QuadratRenderer';
import { SignInspector } from '../hieroglyphs/SignInspector';

type EntityFilter = 'all' | 'pharaohs' | 'gods' | 'phrases';

type PaletteCategory =
  | 'spotters'
  | 'all'
  | 'birds'
  | 'people-gods'
  | 'animals-reptiles'
  | 'sky-earth-water'
  | 'crowns-scepters'
  | 'buildings-objects'
  | 'body-plants-strokes';

interface FinderEntry {
  id: string;
  kind: 'pharaoh' | 'god' | 'phrase';
  title: string;
  signIds: string[];
  signSet: Set<string>;
  searchHaystack: string;
  pharaoh?: {
    pair: PharaohPair;
    prenomen?: CurriculumCard;
    nomen: CurriculumCard;
  };
  card?: CurriculumCard;
}

const TOP_SPOTTER_SIGN_IDS: string[] = [
  'N5',   // Sun Ra
  'S34',  // Ankh (life)
  'X8',   // Give cone (di)
  'L1',   // Scarab Kheper
  'D10',  // Wedjat Eye of Horus
  'D4',   // Eye (ir / Osiris)
  'C10',  // Maat goddess
  'Y5',   // Senet board Men
  'M17',  // Reed i (Amun)
  'M23',  // Sedge King
  'L2',   // Bee
  'V30',  // Basket Neb (lord / all)
  'R8',   // God flag
  'F35',  // Nefer
  'R4',   // Hotep offering mat
  'S43',  // Word staff (medu)
  'F31',  // 3 fox skins Mes (born of)
  'F12',  // Jackal staff User
  'U21',  // Adze Setep (chosen)
  'S38',  // Crook Heqa (ruler)
  'D28',  // Upraised Ka arms
  'R11',  // Djed stability
  'S40',  // Was dominion
  'U28',  // Wedja prosperity
  'F36',  // Sema unite
  'Y3',   // Scribe palette
  'N15',  // Duat underworld
  'R14',  // West standard
  'G26',  // Thoth ibis
  'N11',  // Crescent moon Iah
  'E23',  // Lion L
  'F9',   // Leopard head Pehty
  'D45',  // Sacred wand arm Djeser
  'O29',  // Great column Aa
  'G5',   // Horus falcon
  'Q1',   // Stepped throne (Osiris/Isis)
  'V39',  // Tyet Knot of Isis
  'M9',   // Lotus blossom
  'I10',  // Cobra (dj / djet)
  'I12',  // Rearing cobra
  'G14',  // Mut vulture
  'U7',   // Hoe Mery (beloved)
  'R19',  // Waset Luxor scepter
];

const PALETTE_TABS: { id: PaletteCategory; label: string }[] = [
  { id: 'spotters', label: 'Top Spotters' },
  { id: 'all', label: 'All Signs' },
  { id: 'sky-earth-water', label: 'Sun, Moon & Sky' },
  { id: 'people-gods', label: 'People & Gods' },
  { id: 'birds', label: 'Birds' },
  { id: 'animals-reptiles', label: 'Animals & Cobras' },
  { id: 'crowns-scepters', label: 'Crowns & Scepters' },
  { id: 'buildings-objects', label: 'Tools & Objects' },
  { id: 'body-plants-strokes', label: 'Body, Plants & Strokes' },
];

const FRIENDLY_SIGN_LABELS: Record<string, string> = {
  N5: 'Sun (Ra)',
  L1: 'Scarab',
  C10: 'Maat',
  Y5: 'Board (mn)',
  M17: 'Reed (i)',
  F31: '3 Tails (ms)',
  F12: 'Jackal (wsr)',
  U21: 'Adze (stp)',
  S38: 'Crook',
  V30: 'Basket (nb)',
  F35: 'Nefer',
  D28: 'Ka Arms',
  G26: 'Ibis (Thoth)',
  N11: 'Moon',
  E23: 'Lion (L)',
  F9: 'Leopard',
  D45: 'Wand Arm',
  O29: 'Column',
  G5: 'Falcon',
  Q1: 'Throne',
  D4: 'Eye (ir)',
  D10: 'Wedjat Eye',
  V39: 'Isis Knot',
  I12: 'Cobra',
  G14: 'Vulture',
  R4: 'Hotep Mat',
  U7: 'Hoe (mery)',
  S34: 'Ankh',
  O28: 'Pillar',
  R19: 'Luxor Staff',
  R8: 'God Flag',
  Z2: '3 Strokes',
  N35: 'Wave (n)',
  X1: 'Loaf (t)',
  S29: 'Cloth (s)',
  Q3: 'Stool (p)',
  V28: 'Flax (h)',
  D21: 'Mouth (r)',
  G1: 'Vulture (a)',
  G43: 'Quail (w)',
  G17: 'Owl (m)',
  N29: 'Hill (q)',
  V31: 'Basket (k)',
  D58: 'Foot (b)',
  D46: 'Hand (d)',
  I10: 'Cobra (dj)',
  I9: 'Viper (f)',
  T21: 'Harpoon',
  G25: 'Crest Ibis',
  N28: 'Sunrise',
  N16: 'Land',
  N17: 'Land Bar',
  G39: 'Duck (son)',
  C7: 'Seth',
  F23: 'Foreleg',
  W9: 'Stone Jug',
  F4: 'Lion Front',
  A50: 'Noble',
  P8: 'Oar',
  M9: 'Lotus',
  M12: '1,000 Lotus',
  D43: 'Flail Arm',
  U33: 'Pestle',
  R22: 'Min Sign',
  S42: 'Sekhem',
  W2: 'Perfume Jar',
  G38: 'Goose',
  H6: 'Feather',
  L7: 'Scorpion',
  R20: '7-Star',
  M13: 'Papyrus',
  M22: 'Rush',
  N35A: '3 Waves',
  G36: 'Swallow',
  N1: 'Sky Vault',
  N14: 'Star',
  N15: 'Duat',
  R14: 'West',
  S43: 'Word Staff',
  A30: 'Adore',
  R11: 'Djed',
  S40: 'Was Staff',
  X8: 'Give (di)',
  M23: 'Sedge King',
  L2: 'Bee',
  W24: 'Nu Pot',
  O9: 'Nephthys',
  R24: 'Arrows',
  C4: 'Ram God',
  P3: 'Barque',
  E15: 'Jackal',
  I3: 'Crocodile',
  O10: 'Hathor',
  N27: 'Horizon',
  U28: 'Prosper',
  F40: 'Joy Spine',
  F34: 'Heart',
  Y3: 'Scribe',
  U36: 'Priest Club',
  D1: 'Head',
  N41: 'Well (Wife)',
  G16: 'Two Ladies',
  G8: 'Gold Horus',
  S12: 'Gold',
  F36: 'Unite',
  W22: 'Beer Jar',
  E1: 'Bull',
  H1: 'Fowl',
  D54: 'Legs',
  D40: 'Strong Arm',
  W19: 'Like (mi)',
  O1: 'House',
  O49: 'City',
  M8: 'Lotus Pool',
  G31: 'Bennu Heron',
  N31: 'Road',
  W15: 'Water Jar',
  V29: 'Wah Swab',
  M18: 'Come (ii)',
  F13: 'Open Horns',
  U38: 'Scale',
  U13: 'Plow',
  U1: 'Sickle',
  P1: 'Ship',
  M1: 'Tree',
  T3: 'White Mace',
  T22: 'Brother',
  D39: 'Offer Arm',
  I14: 'Serpent',
  D60: 'Pure',
  R7: 'Incense',
  Y7: 'Harp',
  E32: 'Baboon',
  K1: 'Tilapia Fish',
  O25: 'Obelisk',
  N25: 'Foreign Hills',
  A24: 'Smite',
  G28: 'Find Ibis',
  I6: 'Black (Kmt)',
  A35: 'Build Wall',
  M2: 'Plants',
  G37: 'Sparrow',
  O39: 'Stone',
};

function shortSignTag(sign: GlyphSign): string {
  if (FRIENDLY_SIGN_LABELS[sign.id]) {
    return FRIENDLY_SIGN_LABELS[sign.id]!;
  }
  const cleanSound = sign.pronounce.split(/[\s(/,]+/)[0];
  return cleanSound && cleanSound !== 'silent' ? cleanSound : sign.gardinerCode;
}

export function NamesBySignFinder() {
  const [entityFilter, setEntityFilter] = useState<EntityFilter>('all');
  const [selectedSignIds, setSelectedSignIds] = useState<string[]>([]);
  const [paletteCategory, setPaletteCategory] = useState<PaletteCategory>('spotters');
  const [paletteOpen, setPaletteOpen] = useState(true);
  const [query, setQuery] = useState('');
  const [direction, setDirection] = useState<ReadingDirection>('ltr');
  const [inspectedEntryId, setInspectedEntryId] = useState<string | null>(null);
  const [showAllUnfiltered, setShowAllUnfiltered] = useState(false);

  const isRtl = direction === 'rtl';
  const normalizedQuery = query.trim().toLowerCase();

  // Build unified compendium of all Pharaohs/Queens + Gods/Goddesses + Phrases/Sayings
  const allEntries: FinderEntry[] = useMemo(() => {
    const entries: FinderEntry[] = [];

    for (const pair of LUXOR_PHARAOH_PAIRS) {
      const prenomen = pair.prenomenCardId
        ? CARD_BY_ID[pair.prenomenCardId]
        : undefined;
      const nomen = CARD_BY_ID[pair.nomenCardId];
      if (!nomen) continue;

      const rawSigns = [
        ...(prenomen?.componentSignIds ?? []),
        ...nomen.componentSignIds,
      ];
      const uniqueSigns = Array.from(new Set(rawSigns)).filter(
        (id) => GLYPH_SIGN_MAP[id]
      );
      const signDepictions = uniqueSigns
        .map((id) => GLYPH_SIGN_MAP[id]?.depiction ?? '')
        .join(' ');

      const searchHaystack = [
        pair.rulerName,
        pair.role ?? 'Pharaoh',
        pair.dynasty,
        pair.reign,
        pair.quickSpotterClue,
        ...pair.luxorSites,
        prenomen?.pronounce ?? '',
        prenomen?.transliteration ?? '',
        prenomen?.subtitle ?? '',
        nomen.pronounce,
        nomen.transliteration,
        nomen.subtitle ?? '',
        signDepictions,
      ]
        .join(' ')
        .toLowerCase();

      entries.push({
        id: `pharaoh-${pair.id}`,
        kind: 'pharaoh',
        title: pair.rulerName,
        signIds: uniqueSigns,
        signSet: new Set(uniqueSigns),
        searchHaystack,
        pharaoh: { pair, prenomen, nomen },
      });
    }

    for (const god of TIER5_GOD_CARDS) {
      const uniqueSigns = Array.from(new Set(god.componentSignIds)).filter(
        (id) => GLYPH_SIGN_MAP[id]
      );
      const signDepictions = uniqueSigns
        .map((id) => GLYPH_SIGN_MAP[id]?.depiction ?? '')
        .join(' ');

      const searchHaystack = [
        god.meaning,
        god.pronounce,
        god.transliteration,
        god.literalBreakdown,
        god.mnemonic,
        ...(god.luxorLocations ?? []),
        signDepictions,
      ]
        .join(' ')
        .toLowerCase();

      entries.push({
        id: god.id,
        kind: 'god',
        title: god.meaning,
        signIds: uniqueSigns,
        signSet: new Set(uniqueSigns),
        searchHaystack,
        card: god,
      });
    }

    for (const phrase of TIER4_FORMULA_CARDS) {
      const uniqueSigns = Array.from(new Set(phrase.componentSignIds)).filter(
        (id) => GLYPH_SIGN_MAP[id]
      );
      const signDepictions = uniqueSigns
        .map((id) => GLYPH_SIGN_MAP[id]?.depiction ?? '')
        .join(' ');

      const searchHaystack = [
        phrase.meaning,
        phrase.subtitle ?? '',
        phrase.pronounce,
        phrase.transliteration,
        phrase.literalBreakdown,
        phrase.mnemonic,
        ...(phrase.luxorLocations ?? []),
        signDepictions,
      ]
        .join(' ')
        .toLowerCase();

      entries.push({
        id: phrase.id,
        kind: 'phrase',
        title: phrase.meaning,
        signIds: uniqueSigns,
        signSet: new Set(uniqueSigns),
        searchHaystack,
        card: phrase,
      });
    }

    return entries;
  }, []);

  const pharaohTotal = useMemo(
    () => allEntries.filter((e) => e.kind === 'pharaoh').length,
    [allEntries]
  );
  const godTotal = useMemo(
    () => allEntries.filter((e) => e.kind === 'god').length,
    [allEntries]
  );
  const phraseTotal = useMemo(
    () => allEntries.filter((e) => e.kind === 'phrase').length,
    [allEntries]
  );

  // Step 1: Entries filtered by Type (All / Pharaohs / Gods / Phrases) + Text Search
  const baseFilteredEntries = useMemo(() => {
    return allEntries.filter((entry) => {
      if (entityFilter === 'pharaohs' && entry.kind !== 'pharaoh') return false;
      if (entityFilter === 'gods' && entry.kind !== 'god') return false;
      if (entityFilter === 'phrases' && entry.kind !== 'phrase') return false;
      if (normalizedQuery && !entry.searchHaystack.includes(normalizedQuery)) {
        return false;
      }
      return true;
    });
  }, [allEntries, entityFilter, normalizedQuery]);

  // Step 2: Entries ALSO containing ALL selectedSignIds (AND intersection!)
  const matchingEntries = useMemo(() => {
    if (selectedSignIds.length === 0) return baseFilteredEntries;
    return baseFilteredEntries.filter((entry) =>
      selectedSignIds.every((signId) => entry.signSet.has(signId))
    );
  }, [baseFilteredEntries, selectedSignIds]);

  // Step 3: All distinct signs used anywhere in the compendium + co-occurrence counts in `matchingEntries`
  const { allUsedSigns, coOccurrenceCounts } = useMemo(() => {
    const usedIdSet = new Set<string>();
    const totalFreq: Record<string, number> = {};
    for (const entry of allEntries) {
      for (const sId of entry.signIds) {
        usedIdSet.add(sId);
        totalFreq[sId] = (totalFreq[sId] ?? 0) + 1;
      }
    }

    const coCounts: Record<string, number> = {};
    for (const entry of matchingEntries) {
      for (const sId of entry.signIds) {
        coCounts[sId] = (coCounts[sId] ?? 0) + 1;
      }
    }

    const signsList = Array.from(usedIdSet)
      .map((id) => GLYPH_SIGN_MAP[id])
      .filter((s): s is GlyphSign => Boolean(s))
      .sort((a, b) => (totalFreq[b.id] ?? 0) - (totalFreq[a.id] ?? 0));

    return {
      allUsedSigns: signsList,
      coOccurrenceCounts: coCounts,
    };
  }, [allEntries, matchingEntries]);

  const paletteSigns = useMemo(() => {
    let subset: GlyphSign[];
    if (paletteCategory === 'spotters') {
      const spotterMap = new Map(allUsedSigns.map((s) => [s.id, s]));
      subset = TOP_SPOTTER_SIGN_IDS.map((id) => spotterMap.get(id)).filter(
        (s): s is GlyphSign => Boolean(s)
      );
      for (const selId of selectedSignIds) {
        const sign = spotterMap.get(selId);
        if (sign && !subset.some((s) => s.id === selId)) {
          subset.unshift(sign);
        }
      }
    } else if (paletteCategory === 'all') {
      subset = allUsedSigns;
    } else if (paletteCategory === 'body-plants-strokes') {
      const cats: VisualCategory[] = ['body-parts', 'plants', 'strokes-shapes'];
      subset = allUsedSigns.filter((s) => cats.includes(s.category));
    } else {
      subset = allUsedSigns.filter((s) => s.category === paletteCategory);
    }

    if (selectedSignIds.length > 0) {
      return [...subset].sort((a, b) => {
        const aSel = selectedSignIds.includes(a.id) ? 1 : 0;
        const bSel = selectedSignIds.includes(b.id) ? 1 : 0;
        if (aSel !== bSel) return bSel - aSel;
        const aHas = (coOccurrenceCounts[a.id] ?? 0) > 0 ? 1 : 0;
        const bHas = (coOccurrenceCounts[b.id] ?? 0) > 0 ? 1 : 0;
        if (aHas !== bHas) return bHas - aHas;
        return (coOccurrenceCounts[b.id] ?? 0) - (coOccurrenceCounts[a.id] ?? 0);
      });
    }

    return subset;
  }, [allUsedSigns, paletteCategory, selectedSignIds, coOccurrenceCounts]);

  function toggleSignFilter(signId: string) {
    setSelectedSignIds((prev) =>
      prev.includes(signId)
        ? prev.filter((id) => id !== signId)
        : [...prev, signId]
    );
  }

  return (
    <div className="space-y-4">
      {/* Top Controls Card */}
      <section className="rounded-2xl border border-amber-900/20 bg-white/95 p-3.5 sm:p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900/95">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-extrabold text-stone-900 sm:text-xl dark:text-white">
              Pharaohs, Gods & Phrases — Find by Signs
            </h1>
            <p className="text-xs text-stone-600 dark:text-stone-400">
              Tap 1–3 hieroglyphs you spot on a statue, obelisk, or tomb wall to
              identify the exact ruler, deity, or common Egyptian saying.
            </p>
          </div>

          {/* 1-Tap Doorway Wall Mirror Toggle */}
          <button
            type="button"
            onClick={() => setDirection((d) => (d === 'ltr' ? 'rtl' : 'ltr'))}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
              isRtl
                ? 'border-sky-700 bg-sky-900 text-white dark:border-sky-400 dark:bg-sky-700'
                : 'border-stone-300 bg-white text-stone-800 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100'
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            {isRtl ? '← Wall RTL' : 'Wall LTR →'}
          </button>
        </div>

        {/* 4-Way Entity Type Filter + Search */}
        <div className="mt-3 flex flex-col gap-2.5 lg:flex-row">
          <div className="grid grid-cols-4 gap-1 rounded-xl bg-stone-200/80 p-1 lg:w-auto lg:shrink-0 dark:bg-stone-950">
            <button
              type="button"
              onClick={() => setEntityFilter('all')}
              className={`min-h-9 rounded-lg px-2 py-1 text-[11px] sm:text-xs font-bold transition ${
                entityFilter === 'all'
                  ? 'bg-white text-stone-950 shadow-2xs dark:bg-stone-800 dark:text-white'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              All ({allEntries.length})
            </button>
            <button
              type="button"
              onClick={() => setEntityFilter('pharaohs')}
              className={`min-h-9 rounded-lg px-2 py-1 text-[11px] sm:text-xs font-bold transition ${
                entityFilter === 'pharaohs'
                  ? 'bg-white text-stone-950 shadow-2xs dark:bg-stone-800 dark:text-white'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              Kings ({pharaohTotal})
            </button>
            <button
              type="button"
              onClick={() => setEntityFilter('gods')}
              className={`min-h-9 rounded-lg px-2 py-1 text-[11px] sm:text-xs font-bold transition ${
                entityFilter === 'gods'
                  ? 'bg-white text-stone-950 shadow-2xs dark:bg-stone-800 dark:text-white'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              Gods ({godTotal})
            </button>
            <button
              type="button"
              onClick={() => setEntityFilter('phrases')}
              className={`min-h-9 rounded-lg px-2 py-1 text-[11px] sm:text-xs font-bold transition ${
                entityFilter === 'phrases'
                  ? 'bg-white text-stone-950 shadow-2xs dark:bg-stone-800 dark:text-white'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              Phrases ({phraseTotal})
            </button>
          </div>

          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              inputMode="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, saying (given life, peace, words spoken), or tomb (KV9)..."
              className="min-h-11 w-full rounded-xl border border-stone-300 bg-white pr-9 pl-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Active Selected Signs Filter Strip */}
        {selectedSignIds.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-xl border border-amber-600/40 bg-amber-50/90 p-2.5 dark:border-amber-400/30 dark:bg-amber-950/35">
            <span className="mr-1 text-xs font-extrabold text-amber-950 dark:text-amber-200">
              Must contain:
            </span>
            {selectedSignIds.map((id) => {
              const sign = GLYPH_SIGN_MAP[id];
              if (!sign) return null;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleSignFilter(id)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-amber-600 px-2.5 py-1 text-xs font-bold text-white shadow-2xs hover:bg-amber-700"
                >
                  <span
                    className={`font-hieroglyph text-xl leading-none ${
                      isRtl && sign.asymmetrical ? 'glyph-mirror' : ''
                    }`}
                  >
                    {sign.unicode}
                  </span>
                  <span>{shortSignTag(sign)}</span>
                  <X className="h-3.5 w-3.5 opacity-85" />
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedSignIds([])}
              className="ml-auto rounded-lg px-2.5 py-1 text-xs font-extrabold text-amber-900 hover:bg-amber-200/60 dark:text-amber-300 dark:hover:bg-stone-800"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Collapsible Visual Sign Picker Palette */}
        <div className="mt-3 border-t border-stone-200/80 pt-3 dark:border-stone-800">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen((o) => !o)}
              className="inline-flex min-h-9 items-center gap-1.5 text-xs font-extrabold text-stone-800 dark:text-stone-200"
            >
              <Filter className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
              Tap Signs Inside the Name or Phrase
              {paletteOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            <span className="text-xs font-bold text-amber-800 dark:text-amber-300">
              {matchingEntries.length}{' '}
              {matchingEntries.length === 1 ? 'match' : 'matches'}
            </span>
          </div>

          {paletteOpen && (
            <div className="mt-2 space-y-2.5">
              {/* Shape Category Pills */}
              <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
                {PALETTE_TABS.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setPaletteCategory(pt.id)}
                    className={`min-h-8 shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                      paletteCategory === pt.id
                        ? 'bg-sky-900 text-white dark:bg-sky-700'
                        : 'border border-stone-300 bg-stone-50 text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                    }`}
                  >
                    {pt.label}
                  </button>
                ))}
              </div>

              {/* Thumb-Friendly Hieroglyph Picker Grid */}
              <div className="grid max-h-60 grid-cols-5 gap-1.5 overflow-y-auto pr-0.5 sm:max-h-72 sm:grid-cols-8 md:grid-cols-10">
                {paletteSigns.map((sign) => {
                  const selected = selectedSignIds.includes(sign.id);
                  const count = coOccurrenceCounts[sign.id] ?? 0;
                  const unavailable = !selected && count === 0;
                  const mirror = isRtl && sign.asymmetrical;

                  return (
                    <button
                      key={sign.id}
                      type="button"
                      disabled={unavailable}
                      onClick={() => toggleSignFilter(sign.id)}
                      title={`${sign.gardinerCode} (${sign.pronounce}): ${sign.depiction}`}
                      aria-label={`Filter by sign ${sign.gardinerCode} (${sign.depiction})`}
                      className={`relative flex min-h-14 flex-col items-center justify-center rounded-xl border px-1 py-1.5 text-center transition ${
                        selected
                          ? 'border-amber-700 bg-amber-600 text-white shadow-xs ring-2 ring-amber-400'
                          : unavailable
                            ? 'border-stone-200/70 bg-stone-100/60 opacity-25 cursor-not-allowed dark:border-stone-800 dark:bg-stone-900/40'
                            : 'border-stone-300/90 bg-[#f7f0df] text-stone-900 hover:border-amber-600 active:bg-amber-100 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100'
                      }`}
                    >
                      <span
                        className={`font-hieroglyph text-2xl leading-none sm:text-3xl ${
                          mirror ? 'glyph-mirror' : ''
                        }`}
                      >
                        {sign.unicode}
                      </span>
                      <span
                        className={`mt-1 line-clamp-1 max-w-full text-[9px] font-bold leading-tight ${
                          selected
                            ? 'text-amber-50'
                            : 'text-stone-600 dark:text-stone-400'
                        }`}
                      >
                        {shortSignTag(sign)}
                      </span>
                      {count > 0 && (
                        <span
                          className={`absolute top-0.5 right-1 text-[9px] font-mono font-extrabold ${
                            selected
                              ? 'text-amber-100'
                              : 'text-stone-500 dark:text-stone-400'
                          }`}
                        >
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Matching Pharaohs, Queens, Deities & Phrases Results */}
      {matchingEntries.length === 0 ? (
        <div className="rounded-2xl border border-stone-300/80 bg-white/90 p-8 text-center dark:border-stone-800 dark:bg-stone-900">
          <p className="text-sm font-bold text-stone-800 dark:text-stone-200">
            No Pharaoh, Deity, or Phrase contains all of those signs together.
          </p>
          <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
            Try removing one sign from your filter or switching category tabs above.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSignIds([]);
              setQuery('');
              setEntityFilter('all');
            }}
            className="mt-4 min-h-11 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {(selectedSignIds.length > 0 ||
          normalizedQuery.length > 0 ||
          showAllUnfiltered
            ? matchingEntries
            : matchingEntries.slice(0, 24)
          ).map((entry) => {
            const inspected = inspectedEntryId === entry.id;

            if (entry.kind === 'pharaoh' && entry.pharaoh) {
              const { pair, prenomen, nomen } = entry.pharaoh;
              return (
                <article
                  key={entry.id}
                  className="cv-auto rounded-2xl border border-stone-300/90 bg-white/95 p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-900/95"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-900/10 px-2 py-0.5 text-[11px] font-bold text-amber-900 uppercase dark:bg-amber-400/15 dark:text-amber-300">
                          <Crown className="h-3 w-3" />
                          {pair.role ?? 'Pharaoh'}
                        </span>
                        <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                          {pair.dynasty} · {pair.reign}
                        </span>
                      </div>
                      <h2 className="mt-1 text-base font-extrabold text-stone-900 sm:text-lg dark:text-white">
                        {pair.rulerName}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setInspectedEntryId(inspected ? null : entry.id)
                      }
                      className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-stone-300 px-2.5 py-1 text-xs font-bold text-stone-700 dark:border-stone-700 dark:text-stone-300"
                    >
                      {inspected ? (
                        <>
                          Hide Details <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          Sign Details <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Cartouches */}
                  <div
                    className={`mt-3 grid grid-cols-1 gap-2.5 ${
                      prenomen ? 'sm:grid-cols-2' : ''
                    }`}
                  >
                    {prenomen && (
                      <div className="flex flex-col items-center rounded-xl border border-amber-800/20 bg-[#f7f0df] p-3 dark:border-amber-400/15 dark:bg-stone-950">
                        <span className="mb-1.5 text-[11px] font-bold text-amber-900 uppercase dark:text-amber-300">
                          Throne Name (Prenomen · 𓇓𓆤)
                        </span>
                        <QuadratRenderer
                          node={prenomen.layout}
                          direction={direction}
                          size="md"
                        />
                        <span className="mt-1.5 text-xs font-extrabold text-stone-900 dark:text-stone-100">
                          {prenomen.pronounce}
                        </span>
                        <span className="text-center text-[11px] text-stone-600 dark:text-stone-400">
                          {prenomen.subtitle}
                        </span>
                      </div>
                    )}

                    <div className="flex flex-col items-center rounded-xl border border-sky-800/20 bg-[#f7f0df] p-3 dark:border-sky-400/15 dark:bg-stone-950">
                      <span className="mb-1.5 text-[11px] font-bold text-sky-900 uppercase dark:text-sky-300">
                        {prenomen
                          ? 'Birth Name (Nomen · 𓅭𓇳)'
                          : 'Royal Cartouche'}
                      </span>
                      <QuadratRenderer
                        node={nomen.layout}
                        direction={direction}
                        size="md"
                      />
                      <span className="mt-1.5 text-xs font-extrabold text-stone-900 dark:text-stone-100">
                        {nomen.pronounce}
                      </span>
                      <span className="text-center text-[11px] text-stone-600 dark:text-stone-400">
                        {nomen.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Quick Spotter Clue & Sites */}
                  <p className="mt-2.5 rounded-xl bg-amber-50/85 p-2.5 text-xs text-stone-800 dark:bg-amber-950/30 dark:text-stone-200">
                    <strong className="text-amber-900 dark:text-amber-300">
                      Spotter Clue:{' '}
                    </strong>
                    {pair.quickSpotterClue}
                  </p>

                  <div className="mt-2 flex items-start gap-1.5 text-xs text-stone-600 dark:text-stone-400">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
                    <span>{pair.luxorSites.join(' · ')}</span>
                  </div>

                  <ConstituentSignStrip
                    signIds={entry.signIds}
                    selectedSignIds={selectedSignIds}
                    direction={direction}
                    onToggleSign={toggleSignFilter}
                  />

                  {inspected && (
                    <div className="mt-3 space-y-2 border-t border-stone-200 pt-3 dark:border-stone-800">
                      {prenomen && (
                        <p className="text-xs text-stone-700 dark:text-stone-300">
                          <strong>Throne Cartouche:</strong>{' '}
                          {prenomen.literalBreakdown}
                        </p>
                      )}
                      <p className="text-xs text-stone-700 dark:text-stone-300">
                        <strong>Birth Cartouche:</strong>{' '}
                        {nomen.literalBreakdown}
                      </p>
                      <SignInspector
                        signIds={entry.signIds}
                        direction={direction}
                      />
                    </div>
                  )}
                </article>
              );
            }

            // DEITY OR PHRASE / SAYING ENTRY
            const card = entry.card;
            if (!card) return null;
            const isPhrase = entry.kind === 'phrase';

            return (
              <article
                key={entry.id}
                className="cv-auto rounded-2xl border border-stone-300/90 bg-white/95 p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-900/95"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="flex min-h-20 min-w-36 shrink-0 items-center justify-center rounded-xl border border-amber-900/15 bg-[#f7f0df] p-3 dark:border-amber-200/10 dark:bg-stone-950">
                    <QuadratRenderer
                      node={card.layout}
                      direction={direction}
                      size="md"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {isPhrase ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-900/10 px-2 py-0.5 text-[11px] font-bold text-emerald-900 uppercase dark:bg-emerald-400/15 dark:text-emerald-300">
                            <ScrollText className="h-3 w-3" />
                            Phrase & Saying
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-md bg-sky-900/10 px-2 py-0.5 text-[11px] font-bold text-sky-900 uppercase dark:bg-sky-400/15 dark:text-sky-300">
                            <Sparkles className="h-3 w-3" />
                            Deity
                          </span>
                        )}
                        <h2 className="mt-0.5 text-base font-extrabold text-stone-900 dark:text-white">
                          {card.meaning}
                        </h2>
                        <div className="font-mono text-xs font-bold text-amber-800 dark:text-amber-300">
                          “{card.pronounce}” ({card.transliteration})
                        </div>
                        {card.subtitle && (
                          <div className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                            {card.subtitle}
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setInspectedEntryId(inspected ? null : entry.id)
                        }
                        className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl border border-stone-300 px-2.5 py-1 text-xs font-bold text-stone-700 dark:border-stone-700 dark:text-stone-300"
                      >
                        {inspected ? 'Hide' : 'Inspect'}
                      </button>
                    </div>

                    <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-300">
                      {card.mnemonic}
                    </p>

                    {card.luxorLocations && card.luxorLocations.length > 0 && (
                      <div className="mt-1.5 flex items-start gap-1 text-xs text-stone-600 dark:text-stone-400">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
                        <span>{card.luxorLocations.join(' · ')}</span>
                      </div>
                    )}
                  </div>
                </div>

                <ConstituentSignStrip
                  signIds={entry.signIds}
                  selectedSignIds={selectedSignIds}
                  direction={direction}
                  onToggleSign={toggleSignFilter}
                />

                {inspected && (
                  <div className="mt-3 space-y-2 border-t border-stone-200 pt-3 dark:border-stone-800">
                    <p className="text-xs text-stone-700 dark:text-stone-300">
                      <strong>Sign Breakdown:</strong> {card.literalBreakdown}
                    </p>
                    <SignInspector
                      signIds={entry.signIds}
                      direction={direction}
                    />
                  </div>
                )}
              </article>
            );
          })}

          {selectedSignIds.length === 0 &&
            normalizedQuery.length === 0 &&
            !showAllUnfiltered &&
            matchingEntries.length > 24 && (
              <button
                type="button"
                onClick={() => setShowAllUnfiltered(true)}
                className="min-h-12 w-full rounded-2xl border border-amber-700/35 bg-amber-50/90 px-4 py-3 text-xs font-extrabold text-amber-950 hover:bg-amber-100 dark:border-amber-400/30 dark:bg-stone-900 dark:text-amber-300"
              >
                Show All {matchingEntries.length} Entries
              </button>
            )}
        </div>
      )}
    </div>
  );
}

function ConstituentSignStrip({
  signIds,
  selectedSignIds,
  direction,
  onToggleSign,
}: {
  signIds: string[];
  selectedSignIds: string[];
  direction: ReadingDirection;
  onToggleSign: (signId: string) => void;
}) {
  const isRtl = direction === 'rtl';

  return (
    <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-stone-200/70 pt-2.5 dark:border-stone-800/80">
      <span className="mr-0.5 text-[11px] font-bold text-stone-500 dark:text-stone-400">
        Contains signs:
      </span>
      {signIds.map((id) => {
        const sign = GLYPH_SIGN_MAP[id];
        if (!sign) return null;
        const active = selectedSignIds.includes(id);
        return (
          <button
            key={id}
            type="button"
            onClick={() => onToggleSign(id)}
            title={`Tap to filter by ${sign.gardinerCode} (${sign.depiction})`}
            className={`inline-flex min-h-8 items-center gap-1 rounded-lg border px-2 py-0.5 text-xs transition ${
              active
                ? 'border-amber-700 bg-amber-500/90 font-bold text-white shadow-2xs'
                : 'border-stone-300/80 bg-stone-50 text-stone-700 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-800/90 dark:text-stone-200'
            }`}
          >
            <span
              className={`font-hieroglyph text-lg leading-none ${
                isRtl && sign.asymmetrical ? 'glyph-mirror' : ''
              }`}
            >
              {sign.unicode}
            </span>
            <span className="font-mono text-[11px]">{sign.transliteration}</span>
          </button>
        );
      })}
    </div>
  );
}
