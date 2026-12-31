import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  Crown,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import {
  CARD_BY_ID,
  GLYPH_SIGNS,
  LUXOR_PHARAOH_PAIRS,
} from '../../data/curriculum';
import { TIER4_FORMULA_CARDS, TIER5_GOD_CARDS } from '../../data/titlesAndGods';
import type { ReadingDirection, VisualCategory } from '../../types/hieroglyph';
import { QuadratRenderer } from '../hieroglyphs/QuadratRenderer';
import { SignInspector } from '../hieroglyphs/SignInspector';

type GuideTab = 'pharaohs' | 'signs';
type ShapeFilter = 'all' | VisualCategory | 'formulae-gods';

const CATEGORY_PILLS: { id: ShapeFilter; label: string }[] = [
  { id: 'all', label: 'All Signs' },
  { id: 'birds', label: 'Birds' },
  { id: 'people-gods', label: 'People & Gods' },
  { id: 'animals-reptiles', label: 'Animals & Reptiles' },
  { id: 'crowns-scepters', label: 'Crowns & Scepters' },
  { id: 'body-parts', label: 'Body Parts' },
  { id: 'plants', label: 'Plants' },
  { id: 'sky-earth-water', label: 'Sky, Earth & Water' },
  { id: 'buildings-objects', label: 'Objects & Buildings' },
  { id: 'strokes-shapes', label: 'Numbers & Strokes' },
  { id: 'formulae-gods', label: 'Titles & Deities' },
];

export function FieldGuide() {
  const [tab, setTab] = useState<GuideTab>('pharaohs');
  const [direction, setDirection] = useState<ReadingDirection>('ltr');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ShapeFilter>('all');
  const [expandedPharaohId, setExpandedPharaohId] = useState<string | null>(
    LUXOR_PHARAOH_PAIRS[0]?.id ?? null
  );

  const isRtl = direction === 'rtl';
  const normalizedQuery = query.trim().toLowerCase();

  const filteredPharaohs = useMemo(() => {
    if (!normalizedQuery) return LUXOR_PHARAOH_PAIRS;
    return LUXOR_PHARAOH_PAIRS.filter((pair) => {
      const pre = pair.prenomenCardId
        ? CARD_BY_ID[pair.prenomenCardId]
        : undefined;
      const nom = CARD_BY_ID[pair.nomenCardId];
      const haystack = [
        pair.rulerName,
        pair.dynasty,
        pair.quickSpotterClue,
        ...pair.luxorSites,
        pre?.pronounce ?? '',
        pre?.transliteration ?? '',
        nom?.pronounce ?? '',
        nom?.transliteration ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const filteredSigns = useMemo(() => {
    if (category === 'formulae-gods') return [];
    return GLYPH_SIGNS.filter((sign) => {
      if (category !== 'all' && sign.category !== category) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [
        sign.gardinerCode,
        sign.transliteration,
        sign.pronounce,
        sign.meaning,
        sign.depiction,
        sign.mnemonic,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [category, normalizedQuery]);

  const filteredPhrases = useMemo(() => {
    if (category !== 'all' && category !== 'formulae-gods') return [];
    const combined = [...TIER4_FORMULA_CARDS, ...TIER5_GOD_CARDS];
    if (!normalizedQuery) {
      return category === 'formulae-gods' ? combined : [];
    }
    return combined.filter((card) => {
      const haystack = [
        card.meaning,
        card.pronounce,
        card.transliteration,
        card.literalBreakdown,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [category, normalizedQuery]);

  return (
    <div className="space-y-4">
      {/* Sticky On-Site Controls Header */}
      <div className="sticky top-14 z-20 -mx-3 border-b border-stone-300/70 bg-[#f7f1e3]/95 px-3 py-2.5 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border dark:border-stone-800 dark:bg-[#141210]/95">
        <div className="flex items-center justify-between gap-2">
          <div className="grid flex-1 grid-cols-2 gap-1.5 rounded-xl bg-stone-200/80 p-1 dark:bg-stone-900">
            <button
              type="button"
              onClick={() => setTab('pharaohs')}
              className={`flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                tab === 'pharaohs'
                  ? 'bg-white text-stone-950 shadow-xs dark:bg-stone-800 dark:text-white'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              <Crown className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              Pharaoh Spotter
            </button>
            <button
              type="button"
              onClick={() => setTab('signs')}
              className={`flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                tab === 'signs'
                  ? 'bg-white text-stone-950 shadow-xs dark:bg-stone-800 dark:text-white'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              <Search className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" />
              Sign Finder ({GLYPH_SIGNS.length})
            </button>
          </div>

          {/* 1-Tap Doorway Wall Mirror Toggle */}
          <button
            type="button"
            onClick={() => setDirection((d) => (d === 'ltr' ? 'rtl' : 'ltr'))}
            title="Flip signs to match left-facing or right-facing temple walls"
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition ${
              isRtl
                ? 'border-sky-700 bg-sky-900 text-white dark:border-sky-400 dark:bg-sky-700'
                : 'border-stone-300 bg-white text-stone-800 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100'
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            {isRtl ? '← Wall RTL' : 'Wall LTR →'}
          </button>
        </div>

        {/* Search Input */}
        <div className="relative mt-2.5">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            inputMode="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              tab === 'pharaohs'
                ? 'Search pharaoh, site (Karnak, Medinet Habu), scarab, adze...'
                : 'Search by shape (owl, beetle, crook), sound (ankh), or code (G17)...'
            }
            className="min-h-11 w-full rounded-xl border border-stone-300 bg-white pr-9 pl-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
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

        {tab === 'signs' && (
          <div className="no-scrollbar -mx-1 mt-2 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
            {CATEGORY_PILLS.map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setCategory(pill.id)}
                className={`min-h-9 shrink-0 rounded-full px-3 py-1 text-xs font-bold transition ${
                  category === pill.id
                    ? 'bg-amber-600 text-white'
                    : 'border border-stone-300 bg-white/85 text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TAB 1: LUXOR PHARAOH CARTOUCHE SPOTTER */}
      {tab === 'pharaohs' && (
        <div className="space-y-3">
          {filteredPharaohs.map((pair) => {
            const prenomen = pair.prenomenCardId
              ? CARD_BY_ID[pair.prenomenCardId]
              : undefined;
            const nomen = CARD_BY_ID[pair.nomenCardId];
            if (!nomen) return null;
            const expanded = expandedPharaohId === pair.id;
            const combinedSigns = [
              ...(prenomen?.componentSignIds ?? []),
              ...nomen.componentSignIds,
            ];

            return (
              <div
                key={pair.id}
                className="cv-auto rounded-2xl border border-stone-300/90 bg-white/95 p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900/95"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-stone-900 sm:text-lg dark:text-white">
                      {pair.rulerName}
                    </h3>
                    <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                      {pair.dynasty} · {pair.reign}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPharaohId(expanded ? null : pair.id)
                    }
                    className="inline-flex min-h-10 items-center gap-1 rounded-xl border border-stone-300 px-2.5 py-1.5 text-xs font-bold text-stone-700 dark:border-stone-700 dark:text-stone-300"
                  >
                    {expanded ? (
                      <>
                        Hide Signs <ChevronUp className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        Inspect Signs <ChevronDown className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {/* Side-by-side Throne & Birth Cartouches */}
                <div
                  className={`mt-3 grid grid-cols-1 gap-2.5 ${
                    prenomen ? 'sm:grid-cols-2' : ''
                  }`}
                >
                  {prenomen && (
                    <div className="flex flex-col items-center rounded-xl border border-amber-800/20 bg-[#f7f0df] p-3 dark:border-amber-400/15 dark:bg-stone-950">
                      <span className="mb-1.5 text-[11px] font-bold text-amber-900 uppercase dark:text-amber-300">
                        Throne Name (after Sedge & Bee 𓇓𓆤)
                      </span>
                      <QuadratRenderer
                        node={prenomen.layout}
                        direction={direction}
                        size="md"
                      />
                      <span className="mt-1.5 text-xs font-extrabold text-stone-900 dark:text-stone-100">
                        {prenomen.pronounce}
                      </span>
                      <span className="text-[11px] text-stone-600 dark:text-stone-400">
                        {prenomen.subtitle}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col items-center rounded-xl border border-sky-800/20 bg-[#f7f0df] p-3 dark:border-sky-400/15 dark:bg-stone-950">
                    <span className="mb-1.5 text-[11px] font-bold text-sky-900 uppercase dark:text-sky-300">
                      {prenomen
                        ? 'Birth Name (after Son of Ra 𓅭𓇳)'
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
                    <span className="text-[11px] text-stone-600 dark:text-stone-400">
                      {nomen.subtitle}
                    </span>
                  </div>
                </div>

                {/* 2-Second Spotter Clue */}
                <div className="mt-3 rounded-xl bg-amber-50/90 p-3 text-xs leading-relaxed text-stone-800 dark:bg-amber-950/30 dark:text-stone-200">
                  <strong className="text-amber-900 dark:text-amber-300">
                    2-Second Spotter Clue:{' '}
                  </strong>
                  {pair.quickSpotterClue}
                </div>

                <div className="mt-2 flex items-start gap-1.5 text-xs text-stone-600 dark:text-stone-400">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
                  <span>{pair.luxorSites.join(' · ')}</span>
                </div>

                {expanded && (
                  <div className="mt-3 space-y-2.5 border-t border-stone-200 pt-3 dark:border-stone-800">
                    {prenomen && (
                      <p className="text-xs text-stone-700 dark:text-stone-300">
                        <strong>Throne Cartouche:</strong>{' '}
                        {prenomen.literalBreakdown}
                      </p>
                    )}
                    <p className="text-xs text-stone-700 dark:text-stone-300">
                      <strong>Birth Cartouche:</strong> {nomen.literalBreakdown}
                    </p>
                    <SignInspector
                      signIds={combinedSigns}
                      direction={direction}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: VISUAL SIGN & FORMULA LOOKUP */}
      {tab === 'signs' && (
        <div className="space-y-4">
          {filteredPhrases.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold tracking-wider text-stone-500 uppercase">
                Royal Titles, Blessings & Deities ({filteredPhrases.length})
              </h3>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {filteredPhrases.map((card) => (
                  <div
                    key={card.id}
                    className="flex items-center gap-3 rounded-2xl border border-stone-300/85 bg-white/95 p-3 dark:border-stone-800 dark:bg-stone-900"
                  >
                    <div className="flex min-h-16 min-w-24 shrink-0 items-center justify-center rounded-xl bg-[#f7f0df] p-2 dark:bg-stone-950">
                      <QuadratRenderer
                        node={card.layout}
                        direction={direction}
                        size="sm"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-stone-900 dark:text-white">
                        {card.meaning}
                      </div>
                      <div className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
                        “{card.pronounce}” ({card.transliteration})
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[11px] text-stone-600 dark:text-stone-400">
                        {card.literalBreakdown}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredSigns.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold tracking-wider text-stone-500 uppercase">
                Individual Hieroglyphic Signs ({filteredSigns.length})
              </h3>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {filteredSigns.map((sign) => {
                  const mirror = isRtl && sign.asymmetrical;
                  return (
                    <div
                      key={sign.id}
                      className="cv-auto flex items-start gap-3 rounded-2xl border border-stone-300/85 bg-white/95 p-3 dark:border-stone-800 dark:bg-stone-900"
                    >
                      <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-[#f7f0df] dark:bg-stone-950">
                        <span
                          className={`font-hieroglyph sunken-glyph text-4xl leading-none ${
                            mirror ? 'glyph-mirror' : ''
                          }`}
                        >
                          {sign.unicode}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-stone-200 px-1.5 py-0.5 font-mono text-[11px] font-bold text-stone-800 dark:bg-stone-800 dark:text-stone-200">
                            {sign.gardinerCode}
                          </span>
                          <span className="font-mono text-xs font-extrabold text-amber-800 dark:text-amber-300">
                            {sign.transliteration} · “{sign.pronounce}”
                          </span>
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-stone-900 dark:text-stone-100">
                          {sign.meaning}
                        </div>
                        <div className="text-xs text-stone-600 dark:text-stone-400">
                          Shape: <strong>{sign.depiction}</strong>
                        </div>
                        <p className="mt-1 text-xs leading-snug text-stone-700 dark:text-stone-300">
                          {sign.mnemonic}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {filteredSigns.length === 0 && filteredPhrases.length === 0 && (
            <div className="rounded-2xl border border-stone-300/70 bg-white/80 p-8 text-center text-sm text-stone-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
              No hieroglyphs matched “{query}”. Try searching for a visual shape
              like <strong>bird</strong>, <strong>beetle</strong>,{' '}
              <strong>crook</strong>, or <strong>sun</strong>!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
