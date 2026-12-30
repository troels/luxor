import type { ReactNode } from 'react';
import type { ReadingDirection } from '../../types/hieroglyph';

interface CartoucheFrameProps {
  direction: ReadingDirection;
  nameType: 'prenomen' | 'nomen';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function CartoucheFrame({
  direction,
  nameType,
  size = 'md',
  children,
}: CartoucheFrameProps) {
  const isColumn = direction === 'col-ltr' || direction === 'col-rtl';
  const isRtl = direction === 'rtl' || direction === 'col-rtl';

  const padClasses =
    size === 'sm'
      ? isColumn
        ? 'px-2.5 py-3 gap-1'
        : 'px-3.5 py-1.5 gap-1.5'
      : size === 'lg'
        ? isColumn
          ? 'px-4 py-5 gap-2'
          : 'px-6 py-3 gap-2.5'
        : isColumn
          ? 'px-3.5 py-4 gap-1.5'
          : 'px-5 py-2.5 gap-2';

  const ringAccent =
    nameType === 'prenomen'
      ? 'border-amber-700/80 bg-amber-50/85 dark:border-amber-400/75 dark:bg-amber-950/35'
      : 'border-sky-800/80 bg-sky-50/75 dark:border-sky-400/75 dark:bg-sky-950/35';

  const knotBarColor =
    nameType === 'prenomen'
      ? 'bg-amber-700/85 dark:bg-amber-400/80'
      : 'bg-sky-800/85 dark:bg-sky-400/80';

  if (isColumn) {
    return (
      <div
        data-testid="cartouche-frame"
        data-cartouche-orientation="column"
        data-knot-side="bottom"
        className="inline-flex flex-col items-center"
      >
        <div
          className={`inline-flex flex-col items-center justify-center rounded-full border-[3px] shadow-inner ${ringAccent} ${padClasses}`}
        >
          {children}
        </div>
        <div className="flex flex-col items-center -mt-0.5">
          <div className={`h-1.5 w-3.5 rounded-xs ${knotBarColor}`} />
          <div className={`h-1 w-10 rounded-full ${knotBarColor}`} />
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="cartouche-frame"
      data-cartouche-orientation="horizontal"
      data-knot-side={isRtl ? 'left' : 'right'}
      className={`inline-flex items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div
        className={`inline-flex items-center justify-center rounded-full border-[3px] shadow-inner ${ringAccent} ${padClasses} ${
          isRtl ? 'flex-row-reverse' : 'flex-row'
        }`}
      >
        {children}
      </div>
      <div
        className={`flex items-center ${
          isRtl ? 'flex-row-reverse -mr-0.5' : 'flex-row -ml-0.5'
        }`}
      >
        <div className={`w-1.5 h-3.5 rounded-xs ${knotBarColor}`} />
        <div
          className={`w-1 rounded-full ${
            size === 'sm' ? 'h-8' : size === 'lg' ? 'h-14' : 'h-11'
          } ${knotBarColor}`}
        />
      </div>
    </div>
  );
}
