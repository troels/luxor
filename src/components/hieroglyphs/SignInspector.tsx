import { useState } from 'react';
import { Compass } from 'lucide-react';
import { GLYPH_SIGN_MAP } from '../../data/curriculum';
import type { ReadingDirection } from '../../types/hieroglyph';

interface SignInspectorProps {
  signIds: string[];
  direction?: ReadingDirection;
  activeSignId?: string | null;
  onActiveSignChange?: (signId: string | null) => void;
}

export function SignInspector({
  signIds,
  direction = 'ltr',
  activeSignId,
  onActiveSignChange,
}: SignInspectorProps) {
  const uniqueIds = Array.from(new Set(signIds)).filter((id) => GLYPH_SIGN_MAP[id]);
  const [internalId, setInternalId] = useState<string | null>(uniqueIds[0] ?? null);

  const currentId =
    activeSignId !== undefined ? activeSignId : internalId;
  const effectiveId =
    currentId && uniqueIds.includes(currentId) ? currentId : (uniqueIds[0] ?? null);

  const setSelected = (id: string) => {
    setInternalId(id);
    onActiveSignChange?.(id);
  };

  if (uniqueIds.length === 0) {
    return null;
  }

  const isRtl = direction === 'rtl' || direction === 'col-rtl';
  const activeSign = effectiveId ? GLYPH_SIGN_MAP[effectiveId] : null;

  return (
    <div className="rounded-xl border border-amber-900/15 bg-amber-50/70 p-3 dark:border-amber-200/15 dark:bg-stone-900/80">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-wide text-amber-900/80 uppercase dark:text-amber-300/90">
          Tap Any Sign to Inspect ({uniqueIds.length})
        </span>
        {isRtl && (
          <span className="text-[11px] font-medium text-sky-800 dark:text-sky-300">
            Mirrored for Right→Left
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {uniqueIds.map((id) => {
          const sign = GLYPH_SIGN_MAP[id]!;
          const selected = sign.id === effectiveId;
          const mirror = isRtl && sign.asymmetrical;
          return (
            <button
              key={sign.id}
              type="button"
              onClick={() => setSelected(sign.id)}
              className={`inline-flex min-h-11 min-w-12 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left transition-all ${
                selected
                  ? 'border-amber-700 bg-amber-200/75 text-stone-950 shadow-xs dark:border-amber-400 dark:bg-amber-500/25 dark:text-white'
                  : 'border-stone-300/80 bg-white/80 text-stone-800 hover:border-amber-500 dark:border-stone-700 dark:bg-stone-800/80 dark:text-stone-200'
              }`}
            >
              <span
                className={`font-hieroglyph text-2xl leading-none ${
                  mirror ? 'glyph-mirror' : ''
                }`}
              >
                {sign.unicode}
              </span>
              <span className="text-xs font-mono font-semibold opacity-80">
                {sign.transliteration}
              </span>
            </button>
          );
        })}
      </div>

      {activeSign && (
        <div className="mt-2.5 rounded-lg border border-stone-200/90 bg-white/90 p-3 text-sm dark:border-stone-700/80 dark:bg-stone-950/70">
          <div className="flex items-start gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-amber-100/80 dark:bg-stone-800">
              <span
                className={`font-hieroglyph text-4xl leading-none ${
                  isRtl && activeSign.asymmetrical ? 'glyph-mirror' : ''
                }`}
              >
                {activeSign.unicode}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-md bg-stone-200/90 px-1.5 py-0.5 font-mono text-xs font-semibold text-stone-800 dark:bg-stone-800 dark:text-stone-200">
                  {activeSign.gardinerCode}
                </span>
                <span className="font-mono text-xs font-bold text-amber-800 dark:text-amber-300">
                  {activeSign.transliteration} ({activeSign.pronounce})
                </span>
              </div>
              <p className="mt-0.5 font-semibold text-stone-900 dark:text-stone-100">
                {activeSign.meaning}
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Depicts: <span className="font-medium">{activeSign.depiction}</span>
              </p>
            </div>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
            <span className="font-semibold text-amber-800 dark:text-amber-300">
              Memory hook:{' '}
            </span>
            {activeSign.mnemonic}
          </p>

          {activeSign.asymmetrical && (
            <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-sky-800 dark:text-sky-300">
              <Compass className="h-3.5 w-3.5 shrink-0" />
              Directional figure — on a real statue, always read INTO its face/front!
            </p>
          )}
        </div>
      )}
    </div>
  );
}
