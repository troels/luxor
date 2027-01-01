import type { CSSProperties } from 'react';

interface GoldStarCelebrationProps {
  /** Short celebratory ribbon label shown beneath the star */
  label?: string;
  /** Compact size for inline two-column completion panels */
  compact?: boolean;
  /** Optional live total of earned Gold Stars */
  totalStars?: number;
  /** Optional callback to open the Gold Star Index directly */
  onOpenIndex?: () => void;
}

const SPARKLE_PARTICLES: {
  angleDeg: number;
  distancePx: number;
  delayMs: number;
  scale: number;
  glyph?: boolean;
}[] = [
  { angleDeg: 0, distancePx: 66, delayMs: 40, scale: 1 },
  { angleDeg: 32, distancePx: 56, delayMs: 110, scale: 0.75, glyph: true },
  { angleDeg: 62, distancePx: 68, delayMs: 70, scale: 0.9 },
  { angleDeg: 95, distancePx: 58, delayMs: 150, scale: 0.7 },
  { angleDeg: 126, distancePx: 66, delayMs: 60, scale: 0.95, glyph: true },
  { angleDeg: 155, distancePx: 60, delayMs: 130, scale: 0.8 },
  { angleDeg: 185, distancePx: 68, delayMs: 50, scale: 1 },
  { angleDeg: 215, distancePx: 56, delayMs: 120, scale: 0.75, glyph: true },
  { angleDeg: 246, distancePx: 66, delayMs: 85, scale: 0.9 },
  { angleDeg: 278, distancePx: 58, delayMs: 160, scale: 0.75 },
  { angleDeg: 308, distancePx: 66, delayMs: 65, scale: 0.95, glyph: true },
  { angleDeg: 336, distancePx: 58, delayMs: 140, scale: 0.8 },
];

/**
 * Animated 3D beveled Egyptian Gold Star celebration (inspired by the golden
 * five-pointed star ceilings of Seti I's KV17 & Queen Nefertari's QV66).
 * Renders whenever the user completes any lesson, review, drill, room, monument, or arcade run.
 */
export function GoldStarCelebration({
  label = 'Gold Star Earned!',
  compact = false,
  totalStars,
  onOpenIndex,
}: GoldStarCelebrationProps) {
  return (
    <div
      data-testid="gold-star-celebration"
      role="img"
      aria-label={label}
      className="flex flex-col items-center justify-center select-none"
    >
      <div
        className={`relative flex items-center justify-center ${
          compact ? 'h-28 w-28' : 'h-34 w-34 sm:h-38 sm:w-38'
        }`}
      >
        {/* Warm Radial Lapis-and-Gold Glow Halo */}
        <div className="gold-star-halo pointer-events-none absolute inset-2 rounded-full bg-radial from-amber-300/60 via-amber-400/20 to-transparent blur-md dark:from-amber-400/45 dark:via-sky-500/15" />

        {/* Expanding Golden Ripple Shockwave */}
        <div className="gold-star-ring pointer-events-none absolute h-20 w-20 rounded-full border-2 border-amber-400/80 dark:border-amber-300/75" />

        {/* Slow-Rotating Conic Solar Rays */}
        <svg
          viewBox="0 0 160 160"
          aria-hidden="true"
          className="gold-star-rays pointer-events-none absolute inset-0 h-full w-full opacity-75"
        >
          <defs>
            <radialGradient id="luxor-ray-fade" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.65" />
              <stop offset="65%" stopColor="#f59e0b" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>
          {Array.from({ length: 12 }).map((_, idx) => (
            <polygon
              key={idx}
              points="80,80 74,10 86,10"
              fill="url(#luxor-ray-fade)"
              transform={`rotate(${idx * 30} 80 80)`}
            />
          ))}
        </svg>

        {/* Bursting Golden Sparkles & Hieroglyphic 𓇼 (sbꜣ "Star") Particles */}
        {SPARKLE_PARTICLES.map((p, idx) => {
          const rad = (p.angleDeg * Math.PI) / 180;
          const dist = compact ? p.distancePx * 0.82 : p.distancePx;
          const tx = Math.round(Math.cos(rad) * dist);
          const ty = Math.round(Math.sin(rad) * dist);

          return (
            <span
              key={idx}
              aria-hidden="true"
              style={
                {
                  '--tx': `${tx}px`,
                  '--ty': `${ty}px`,
                  '--s': p.scale,
                  animationDelay: `${p.delayMs}ms`,
                } as CSSProperties
              }
              className="gold-star-particle pointer-events-none absolute text-amber-500 drop-shadow-[0_1px_2px_rgba(146,64,14,0.45)] dark:text-amber-300"
            >
              {p.glyph ? (
                <span className="font-hieroglyph text-sm leading-none">𓇼</span>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 fill-current"
                >
                  <path d="M12 1.5l2.6 6.8 6.9 2.7-6.9 2.7-2.6 6.8-2.6-6.8-6.9-2.7 6.9-2.7z" />
                </svg>
              )}
            </span>
          );
        })}

        {/* Faceted 3D Beveled Golden Star Medallion */}
        <svg
          viewBox="0 0 120 120"
          aria-hidden="true"
          className={`gold-star-pop relative z-10 drop-shadow-[0_8px_16px_rgba(180,83,9,0.42)] ${
            compact ? 'h-20 w-20' : 'h-24 w-24 sm:h-26 sm:w-26'
          }`}
        >
          <defs>
            <linearGradient
              id="gold-star-bright"
              x1="15%"
              y1="10%"
              x2="85%"
              y2="90%"
            >
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="38%" stopColor="#fde047" />
              <stop offset="78%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <linearGradient
              id="gold-star-shadow"
              x1="20%"
              y1="15%"
              x2="90%"
              y2="95%"
            >
              <stop offset="0%" stopColor="#facc15" />
              <stop offset="55%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
            <radialGradient id="gold-star-core" cx="45%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#fef08a" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Lapis Lazuli Tomb-Ceiling Medallion Rim Behind the Star */}
          <circle
            cx="60"
            cy="62"
            r="38"
            fill="#0c4a6e"
            fillOpacity="0.16"
            stroke="#fbbf24"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />

          {/* Outer Main 5-Pointed Gold Star */}
          <polygon
            points="60,8 73.5,41.5 109.5,44 81.8,67.2 90.6,102.2 60,83 29.4,102.2 38.2,67.2 10.5,44 46.5,41.5"
            fill="url(#gold-star-bright)"
            stroke="#92400e"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* 5 Shaded 3D Ridge Facets Radiating from Center (60, 59) */}
          <polygon
            points="60,59 60,8 73.5,41.5"
            fill="url(#gold-star-shadow)"
            opacity="0.72"
          />
          <polygon
            points="60,59 109.5,44 81.8,67.2"
            fill="url(#gold-star-shadow)"
            opacity="0.78"
          />
          <polygon
            points="60,59 90.6,102.2 60,83"
            fill="url(#gold-star-shadow)"
            opacity="0.82"
          />
          <polygon
            points="60,59 29.4,102.2 38.2,67.2"
            fill="url(#gold-star-shadow)"
            opacity="0.55"
          />
          <polygon
            points="60,59 10.5,44 46.5,41.5"
            fill="url(#gold-star-shadow)"
            opacity="0.48"
          />

          {/* Bright Specular Highlight Facets */}
          <polygon
            points="60,59 46.5,41.5 60,8"
            fill="#fef9c3"
            opacity="0.72"
          />
          <polygon
            points="60,59 73.5,41.5 109.5,44"
            fill="#fef08a"
            opacity="0.48"
          />

          {/* Crisp Inner Golden Bevel Line & Gleaming Heart */}
          <circle cx="60" cy="59" r="18" fill="url(#gold-star-core)" />
          <polygon
            points="60,15 71.2,43.2 101.5,45.5 78.2,65 85.5,94.5 60,78.5 34.5,94.5 41.8,65 18.5,45.5 48.8,43.2"
            fill="none"
            stroke="#fef9c3"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Golden Egyptian Star Ribbon Pill */}
      <div className="mt-0.5 inline-flex items-center gap-1.5 rounded-full border border-amber-500/50 bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 px-3 py-1 text-[11px] font-extrabold tracking-wide text-amber-950 shadow-2xs dark:border-amber-400/40 dark:from-amber-950/80 dark:via-amber-900/60 dark:to-amber-950/80 dark:text-amber-200">
        <span className="font-hieroglyph text-sm leading-none text-amber-600 dark:text-amber-300">
          𓇼
        </span>
        <span>{label}</span>
        <span className="font-hieroglyph text-sm leading-none text-amber-600 dark:text-amber-300">
          𓋞
        </span>
      </div>

      {onOpenIndex && (
        <button
          type="button"
          onClick={onOpenIndex}
          className="mt-1.5 inline-flex min-h-9 items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-extrabold text-amber-800 underline decoration-amber-500/60 underline-offset-2 hover:text-amber-950 dark:text-amber-300 dark:hover:text-amber-100"
        >
          View Gold Star Index
          {typeof totalStars === 'number' ? ` (★ ${totalStars})` : ''} →
        </button>
      )}
    </div>
  );
}
