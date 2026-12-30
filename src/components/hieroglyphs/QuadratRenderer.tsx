import { GLYPH_SIGN_MAP } from '../../data/curriculum';
import type { QuadratNode, ReadingDirection } from '../../types/hieroglyph';
import { CartoucheFrame } from './CartoucheFrame';

interface QuadratRendererProps {
  node: QuadratNode;
  direction?: ReadingDirection;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  selectedSignId?: string | null;
  onSelectSign?: (signId: string) => void;
  className?: string;
}

const BASE_SIZE_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'text-2xl sm:text-3xl',
  md: 'text-3xl sm:text-4xl',
  lg: 'text-4xl sm:text-5xl',
  xl: 'text-6xl sm:text-7xl',
};

const STACKED_CHILD_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'text-lg sm:text-xl',
  md: 'text-xl sm:text-2xl',
  lg: 'text-2xl sm:text-3xl',
  xl: 'text-3xl sm:text-4xl',
};

export function QuadratRenderer({
  node,
  direction = 'ltr',
  size = 'lg',
  selectedSignId = null,
  onSelectSign,
  className = '',
}: QuadratRendererProps) {
  const isRtl = direction === 'rtl' || direction === 'col-rtl';
  const isColumn = direction === 'col-ltr' || direction === 'col-rtl';

  function renderNode(current: QuadratNode, depth: number, inVerticalStack: boolean) {
    if (current.type === 'glyph') {
      const sign = GLYPH_SIGN_MAP[current.signId];
      if (!sign) {
        return <span className="text-xs text-red-500">[{current.signId}]</span>;
      }

      const shouldMirror = isRtl && sign.asymmetrical;
      const isSelected = selectedSignId === sign.id;
      const fontSizeClass =
        current.scale === 'lg' && depth === 0
          ? BASE_SIZE_CLASSES[size === 'lg' ? 'xl' : size]
          : inVerticalStack
            ? STACKED_CHILD_CLASSES[size]
            : BASE_SIZE_CLASSES[size];

      const glyphEl = (
        <span
          data-sign-id={sign.id}
          data-mirrored={shouldMirror ? 'true' : 'false'}
          className={`font-hieroglyph sunken-glyph inline-block leading-none ${fontSizeClass} ${
            shouldMirror ? 'glyph-mirror' : ''
          }`}
        >
          {sign.unicode}
        </span>
      );

      if (onSelectSign) {
        return (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectSign(sign.id);
            }}
            aria-label={`Inspect sign ${sign.gardinerCode}: ${sign.meaning}`}
            className={`inline-flex items-center justify-center rounded-lg p-1 min-w-9 min-h-9 transition-colors ${
              isSelected
                ? 'bg-amber-300/70 ring-2 ring-amber-700 dark:bg-amber-500/30 dark:ring-amber-300'
                : 'hover:bg-amber-200/45 active:bg-amber-300/55 dark:hover:bg-amber-500/20'
            }`}
          >
            {glyphEl}
          </button>
        );
      }

      return (
        <span className="inline-flex items-center justify-center px-0.5">
          {glyphEl}
        </span>
      );
    }

    if (current.type === 'v') {
      return (
        <span className="inline-flex flex-col items-center justify-center gap-0.5 leading-none">
          {current.children.map((child, idx) => (
            <span key={idx} className="inline-flex items-center justify-center">
              {renderNode(child, depth + 1, true)}
            </span>
          ))}
        </span>
      );
    }

    if (current.type === 'h') {
      // At top level of a vertical column monument, sequential clauses/quadrats stack vertically
      if (isColumn && depth === 0) {
        return (
          <span className="inline-flex flex-col items-center justify-center gap-1.5">
            {current.children.map((child, idx) => (
              <span key={idx} className="inline-flex items-center justify-center">
                {renderNode(child, depth + 1, false)}
              </span>
            ))}
          </span>
        );
      }

      return (
        <span
          className={`inline-flex flex-wrap items-center justify-center gap-1 ${
            isRtl ? 'flex-row-reverse' : 'flex-row'
          }`}
        >
          {current.children.map((child, idx) => (
            <span key={idx} className="inline-flex items-center justify-center">
              {renderNode(child, depth + 1, inVerticalStack)}
            </span>
          ))}
        </span>
      );
    }

    // Cartouche node
    const cartoucheSize = size === 'sm' ? 'sm' : size === 'xl' ? 'lg' : 'md';
    return (
      <CartoucheFrame
        direction={direction}
        nameType={current.nameType}
        size={cartoucheSize}
      >
        {current.children.map((child, idx) => (
          <span key={idx} className="inline-flex items-center justify-center">
            {renderNode(child, depth + 1, false)}
          </span>
        ))}
      </CartoucheFrame>
    );
  }

  return (
    <div
      className={`inline-flex items-center justify-center max-w-full ${className}`}
      data-reading-direction={direction}
    >
      {renderNode(node, 0, false)}
    </div>
  );
}
