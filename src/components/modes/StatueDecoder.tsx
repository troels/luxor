import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import { LUXOR_INSCRIPTIONS } from '../../data/inscriptions';
import { extractSignIds } from '../../data/layoutHelpers';
import { shuffleArray } from '../../lib/quizEngine';
import type { MonumentInscription, ReadingDirection } from '../../types/hieroglyph';
import { GoldStarCelebration } from '../GoldStarCelebration';
import { QuadratRenderer } from '../hieroglyphs/QuadratRenderer';
import { SignInspector } from '../hieroglyphs/SignInspector';

interface StatueDecoderProps {
  completedInscriptions: string[];
  initialInscriptionId?: string;
  onCompleteInscription: (
    inscriptionId: string,
    meta?: { title: string; subtitle: string }
  ) => void;
  totalStars?: number;
  onOpenStars?: () => void;
}

const DIRECTION_OPTIONS: { value: ReadingDirection; label: string }[] = [
  { value: 'col-rtl', label: 'Column (RTL ←)' },
  { value: 'col-ltr', label: 'Column (LTR →)' },
  { value: 'rtl', label: 'Row (RTL ←)' },
  { value: 'ltr', label: 'Row (LTR →)' },
];

export function StatueDecoder({
  completedInscriptions,
  initialInscriptionId,
  onCompleteInscription,
  totalStars,
  onOpenStars,
}: StatueDecoderProps) {
  const [selectedId, setSelectedId] = useState<string>(
    initialInscriptionId &&
      LUXOR_INSCRIPTIONS.some((i) => i.id === initialInscriptionId)
      ? initialInscriptionId
      : LUXOR_INSCRIPTIONS[0]!.id
  );
  const inscription: MonumentInscription =
    LUXOR_INSCRIPTIONS.find((i) => i.id === selectedId) ??
    LUXOR_INSCRIPTIONS[0]!;

  const [direction, setDirection] = useState<ReadingDirection>(
    inscription.defaultDirection
  );
  const [phase, setPhase] = useState<'direction' | 'clauses' | 'complete'>(
    'direction'
  );
  const [dirGuess, setDirGuess] = useState<'ltr' | 'rtl' | null>(null);
  const [clauseIdx, setClauseIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [selectedSignId, setSelectedSignId] = useState<string | null>(null);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const isRtl = direction === 'rtl' || direction === 'col-rtl';
  const isColumn = direction === 'col-ltr' || direction === 'col-rtl';

  const currentClause = inscription.clauses[clauseIdx] ?? null;

  const shuffledClauseOptions = useMemo(() => {
    void shuffleSeed;
    if (!currentClause) return [];
    return shuffleArray(currentClause.options);
  }, [currentClause, shuffleSeed]);

  const allInscriptionSignIds = useMemo(
    () => inscription.clauses.flatMap((c) => extractSignIds(c.layout)),
    [inscription]
  );

  function selectMonument(next: MonumentInscription) {
    setSelectedId(next.id);
    setDirection(next.defaultDirection);
    setPhase('direction');
    setDirGuess(null);
    setClauseIdx(0);
    setPickedOption(null);
    setSelectedSignId(null);
    setShuffleSeed((s) => s + 1);
  }

  function changeDirection(nextDir: ReadingDirection) {
    setDirection(nextDir);
    setPhase('direction');
    setDirGuess(null);
    setClauseIdx(0);
    setPickedOption(null);
  }

  function handleDirectionAnswer(guess: 'ltr' | 'rtl') {
    if (dirGuess) return;
    setDirGuess(guess);
  }

  function handleAdvanceFromDirection() {
    setPhase('clauses');
    setClauseIdx(0);
    setPickedOption(null);
  }

  function handleClauseOptionPick(option: string) {
    if (pickedOption) return;
    setPickedOption(option);
  }

  function handleNextClause() {
    setPickedOption(null);
    if (clauseIdx + 1 < inscription.clauses.length) {
      setClauseIdx((i) => i + 1);
    } else {
      setPhase('complete');
      onCompleteInscription(inscription.id, {
        title: `${inscription.title} — ${inscription.monument}`,
        subtitle: inscription.site,
      });
    }
  }

  function handleReplayMonument() {
    // Flip direction on replay so user practices the opposite doorway side!
    const flipped: Record<ReadingDirection, ReadingDirection> = {
      'col-rtl': 'col-ltr',
      'col-ltr': 'col-rtl',
      rtl: 'ltr',
      ltr: 'rtl',
    };
    setDirection(flipped[direction]);
    setPhase('direction');
    setDirGuess(null);
    setClauseIdx(0);
    setPickedOption(null);
    setShuffleSeed((s) => s + 1);
  }

  const expectedHorizontalDir: 'ltr' | 'rtl' = isRtl ? 'rtl' : 'ltr';

  return (
    <div className="space-y-4">
      {/* Horizontal Swipeable Monument Selector */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <h2 className="text-sm font-bold text-stone-800 dark:text-stone-200">
            Select a Luxor Monument ({completedInscriptions.length}/
            {LUXOR_INSCRIPTIONS.length} Decoded)
          </h2>
        </div>
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {LUXOR_INSCRIPTIONS.map((item) => {
            const active = item.id === inscription.id;
            const done = completedInscriptions.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectMonument(item)}
                className={`flex min-h-12 shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-left transition ${
                  active
                    ? 'border-amber-700 bg-amber-600 text-white shadow-xs'
                    : 'border-stone-300 bg-white/85 text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200'
                }`}
              >
                {done && (
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-amber-100' : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  />
                )}
                <div>
                  <div className="text-xs font-bold">{item.title}</div>
                  <div
                    className={`text-[10px] ${
                      active ? 'text-amber-100' : 'text-stone-500 dark:text-stone-400'
                    }`}
                  >
                    {item.site.split('—')[0]?.trim()}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Monument Header & Orientation Controls */}
      <div className="rounded-2xl border border-stone-300/90 bg-white/95 p-4 dark:border-stone-800 dark:bg-stone-900/95">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {inscription.site}
            </div>
            <h1 className="text-lg font-extrabold text-stone-900 sm:text-xl dark:text-white">
              {inscription.monument}
            </h1>
          </div>

          {/* Carving Orientation Switcher */}
          <div className="no-scrollbar flex gap-1 overflow-x-auto">
            {DIRECTION_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => changeDirection(opt.value)}
                className={`min-h-9 shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  direction === opt.value
                    ? 'bg-sky-900 text-white dark:bg-sky-700'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Carved Stone Monument Layout + Active Decoding Panel */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Stone Slab (compact scrollable height on mobile so prompt & buttons fit on one screen) */}
          <div className="carved-stone flex max-h-60 flex-col items-center justify-start overflow-y-auto rounded-2xl border-2 border-amber-900/25 bg-[#efe4cc] p-3.5 shadow-inner lg:col-span-5 lg:max-h-none lg:justify-center lg:p-4 dark:border-amber-300/20 dark:bg-[#1c1814]">
            <span className="mb-2 text-[11px] font-bold tracking-wider text-amber-950/70 uppercase dark:text-amber-200/70">
              {isColumn ? 'Carved Vertical Pillar' : 'Carved Horizontal Architrave'}
            </span>

            <div
              className={`flex items-center justify-center gap-2.5 ${
                isColumn
                  ? 'flex-col'
                  : isRtl
                    ? 'flex-row-reverse flex-wrap'
                    : 'flex-row flex-wrap'
              }`}
            >
              {inscription.clauses.map((clause, idx) => {
                const isActiveClause =
                  phase === 'clauses' && idx === clauseIdx;
                const isDecodedClause =
                  phase === 'complete' ||
                  (phase === 'clauses' && idx < clauseIdx);

                return (
                  <div
                    key={clause.id}
                    className={`rounded-xl border p-2.5 transition-all ${
                      isActiveClause
                        ? 'border-amber-600 bg-amber-200/80 ring-2 ring-amber-500 dark:border-amber-400 dark:bg-amber-500/25'
                        : isDecodedClause
                          ? 'border-emerald-700/40 bg-emerald-100/55 dark:border-emerald-500/35 dark:bg-emerald-950/35'
                          : 'border-amber-900/15 bg-white/45 dark:border-stone-700 dark:bg-stone-900/60'
                    }`}
                  >
                    <QuadratRenderer
                      node={clause.layout}
                      direction={direction}
                      size="md"
                      selectedSignId={
                        phase === 'complete' ? selectedSignId : null
                      }
                      onSelectSign={
                        phase === 'complete' ? setSelectedSignId : undefined
                      }
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Decoding Steps */}
          <div className="flex flex-col justify-between lg:col-span-7">
            {/* PHASE 1: SPOT THE READING DIRECTION */}
            {phase === 'direction' && (
              <div className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50/80 p-4 dark:border-stone-800 dark:bg-stone-950/60">
                <div className="inline-flex items-center gap-1.5 rounded-md bg-sky-900/10 px-2.5 py-1 text-xs font-bold text-sky-900 dark:bg-sky-400/15 dark:text-sky-300">
                  <Compass className="h-4 w-4" />
                  Step 1: Spot the Reading Direction
                </div>

                <h3 className="text-base font-bold text-stone-900 dark:text-white">
                  Look at the birds, cobras, ducks, and seated gods on the stone.
                  Which direction do you read?
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400">
                  Golden rule in Luxor: <strong>Always read INTO the faces</strong>{' '}
                  of the figures (they look toward the beginning of the line!).
                  {isColumn &&
                    ' Vertical columns always read Top-to-Bottom, and within each row you read into the faces.'}
                </p>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled={Boolean(dirGuess)}
                    onClick={() => handleDirectionAnswer('ltr')}
                    className={`flex min-h-14 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition ${
                      dirGuess
                        ? expectedHorizontalDir === 'ltr'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                          : dirGuess === 'ltr'
                            ? 'border-rose-600 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                            : 'border-stone-200 opacity-50 dark:border-stone-800'
                        : 'border-stone-300 bg-white hover:border-amber-600 dark:border-stone-700 dark:bg-stone-900'
                    }`}
                  >
                    <span>Read Left → Right</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    disabled={Boolean(dirGuess)}
                    onClick={() => handleDirectionAnswer('rtl')}
                    className={`flex min-h-14 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition ${
                      dirGuess
                        ? expectedHorizontalDir === 'rtl'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                          : dirGuess === 'rtl'
                            ? 'border-rose-600 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                            : 'border-stone-200 opacity-50 dark:border-stone-800'
                        : 'border-stone-300 bg-white hover:border-amber-600 dark:border-stone-700 dark:bg-stone-900'
                    }`}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Read Right → Left</span>
                  </button>
                </div>

                {dirGuess && (
                  <div className="space-y-3 pt-1">
                    <div
                      className={`rounded-xl p-3 text-xs ${
                        dirGuess === expectedHorizontalDir
                          ? 'bg-emerald-100/80 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-200'
                          : 'bg-amber-100/85 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200'
                      }`}
                    >
                      {isRtl
                        ? 'The figures face RIGHT, so we meet their gaze by reading from RIGHT to LEFT! (Notice any cartouche knot bar sits on the trailing end.)'
                        : 'The figures face LEFT, so we meet their gaze by reading from LEFT to RIGHT!'}
                    </div>
                    <button
                      type="button"
                      onClick={handleAdvanceFromDirection}
                      className="min-h-12 w-full rounded-xl bg-amber-600 px-4 py-3 text-sm font-bold text-white hover:bg-amber-700"
                    >
                      Decode Clause 1 of {inscription.clauses.length} →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* PHASE 2: CLAUSE-BY-CLAUSE DECODING */}
            {phase === 'clauses' && currentClause && (
              <div className="space-y-3.5 rounded-2xl border border-stone-200 bg-stone-50/80 p-4 dark:border-stone-800 dark:bg-stone-950/60">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-amber-800 dark:text-amber-300">
                    Step 2 · Clause {clauseIdx + 1} of {inscription.clauses.length}
                  </span>
                  <span className="text-stone-500 dark:text-stone-400">
                    {isRtl ? 'Reading ← Right-to-Left' : 'Reading Left-to-Right →'}
                  </span>
                </div>

                {/* Zoomed Active Clause */}
                <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-amber-700/25 bg-[#f7f0df] p-3.5 dark:border-amber-400/20 dark:bg-stone-900">
                  <QuadratRenderer
                    node={currentClause.layout}
                    direction={direction}
                    size="lg"
                  />
                </div>

                <div className="space-y-2">
                  {shuffledClauseOptions.map((option) => {
                    const isPicked = pickedOption === option;
                    const isCorrect = option === currentClause.translation;
                    let cls =
                      'border-stone-300 bg-white hover:border-amber-600 dark:border-stone-700 dark:bg-stone-900';

                    if (pickedOption) {
                      if (isCorrect) {
                        cls =
                          'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100';
                      } else if (isPicked) {
                        cls =
                          'border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-100';
                      } else {
                        cls = 'border-stone-200 opacity-50 dark:border-stone-800';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={Boolean(pickedOption)}
                        onClick={() => handleClauseOptionPick(option)}
                        className={`flex min-h-12 w-full items-center rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition ${cls}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {pickedOption && (
                  <div className="space-y-3 pt-1">
                    <div className="rounded-xl bg-amber-50/95 p-3 text-xs text-stone-800 dark:bg-stone-900 dark:text-stone-200">
                      <div className="font-mono font-bold text-amber-900 dark:text-amber-300">
                        {currentClause.transliteration}
                      </div>
                      <p className="mt-1">{currentClause.grammarNote}</p>
                    </div>

                    <button
                      type="button"
                      onClick={handleNextClause}
                      className="min-h-12 w-full rounded-xl bg-sky-900 px-4 py-3 text-sm font-bold text-white hover:bg-sky-800 dark:bg-sky-700"
                    >
                      {clauseIdx + 1 < inscription.clauses.length
                        ? `Next Clause (${clauseIdx + 2}/${inscription.clauses.length}) →`
                        : 'Reveal Full Monument Translation →'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* PHASE 3: COMPLETE EPIGRAPHIC REVEAL */}
            {phase === 'complete' && (
              <div className="space-y-4 rounded-2xl border border-emerald-700/30 bg-emerald-50/40 p-4 dark:border-emerald-500/25 dark:bg-stone-950/70">
                <GoldStarCelebration
                  compact
                  label="Monument Gold Star Earned!"
                  totalStars={totalStars}
                  onOpenIndex={onOpenStars}
                />
                <div className="flex items-center justify-center gap-2 text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <h3 className="text-base font-extrabold">
                    Inscription Decoded!
                  </h3>
                </div>

                <div className="space-y-2 rounded-xl bg-white/90 p-3.5 dark:bg-stone-900">
                  {inscription.clauses.map((clause, i) => (
                    <div
                      key={clause.id}
                      className="flex flex-col border-b border-stone-200/70 pb-2 last:border-none last:pb-0 sm:flex-row sm:items-baseline sm:justify-between dark:border-stone-800"
                    >
                      <span className="text-sm font-bold text-stone-900 dark:text-stone-100">
                        {i + 1}. {clause.translation}
                      </span>
                      <span className="font-mono text-xs text-amber-800 dark:text-amber-300">
                        {clause.transliteration}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-amber-50/90 p-3 text-xs leading-relaxed text-stone-800 dark:bg-amber-950/30 dark:text-stone-200">
                  <strong className="text-amber-950 dark:text-amber-300">
                    On-Site Context in Luxor:{' '}
                  </strong>
                  {inscription.historicalContext}
                </div>

                <SignInspector
                  signIds={allInscriptionSignIds}
                  direction={direction}
                  activeSignId={selectedSignId}
                  onActiveSignChange={setSelectedSignId}
                />

                <button
                  type="button"
                  onClick={handleReplayMonument}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-3 text-sm font-bold text-white hover:bg-amber-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  Practice Mirrored Side of Doorway
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
