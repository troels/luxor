import {
  CheckCircle2,
  Download,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import type { MobilePlatform } from '../lib/pwaInstall';

interface InstallAppBannerProps {
  platform: MobilePlatform;
  canNativePrompt: boolean;
  onInstall: () => void;
  onDismiss: () => void;
}

export function InstallAppBanner({
  platform,
  canNativePrompt,
  onInstall,
  onDismiss,
}: InstallAppBannerProps) {
  return (
    <section
      data-testid="pwa-install-banner"
      aria-label="Install app on your phone"
      className="mb-4 rounded-2xl border border-sky-800/30 bg-gradient-to-r from-sky-950 via-sky-900 to-amber-950 p-3.5 text-white shadow-sm sm:p-4 dark:border-amber-400/30"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/45 bg-sky-950 font-hieroglyph text-3xl text-amber-300 shadow-xs">
            𓋹
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-amber-200 uppercase">
                <WifiOff className="h-3 w-3" />
                Offline Tomb Ready
              </span>
            </div>
            <h2 className="mt-1 text-sm font-extrabold leading-snug text-white sm:text-base">
              Install Medew Neter as an App on Your Phone
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-sky-100/90">
              Launch fullscreen from your Home Screen and read Karnak, Kings
              Valley, and Queens Valley walls 100% offline underground.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onInstall}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-stone-950 shadow-xs transition hover:bg-amber-300 active:scale-[0.99] sm:flex-initial"
          >
            {canNativePrompt ? (
              <Download className="h-4 w-4 shrink-0" />
            ) : (
              <Smartphone className="h-4 w-4 shrink-0" />
            )}
            <span>
              {platform === 'ios' && !canNativePrompt
                ? 'Install on iPhone'
                : 'Install App'}
            </span>
          </button>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss install offer"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-sky-100 transition hover:bg-white/20"
          >
            Later
          </button>
        </div>
      </div>
    </section>
  );
}

interface InstallAppGuideModalProps {
  open: boolean;
  platform: MobilePlatform;
  onClose: () => void;
}

export function InstallAppGuideModal({
  open,
  platform,
  onClose,
}: InstallAppGuideModalProps) {
  if (!open) return null;

  const isIos = platform === 'ios';

  return (
    <div
      data-testid="pwa-install-guide-modal"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pwa-guide-heading"
        className="w-full max-w-md rounded-2xl border border-amber-700/35 bg-[#faf5e8] p-5 shadow-xl dark:border-stone-700 dark:bg-stone-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-900 font-hieroglyph text-2xl text-amber-300">
              𓋹
            </div>
            <div>
              <h2
                id="pwa-guide-heading"
                className="text-base font-extrabold text-stone-900 dark:text-white"
              >
                {isIos
                  ? 'Add Luxor Glyphs to iPhone Home Screen'
                  : 'Install Luxor Glyphs on Your Phone'}
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Fullscreen app · Works 100% offline in Luxor tombs
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close install guide"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-stone-600 hover:bg-stone-200/70 dark:text-stone-300 dark:hover:bg-stone-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isIos ? (
          <ol className="mt-4 space-y-2.5 text-xs text-stone-800 dark:text-stone-200">
            <li className="flex items-center gap-3 rounded-xl border border-stone-300/80 bg-white/90 p-3 dark:border-stone-800 dark:bg-stone-950/75">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-300">
                <Share className="h-4 w-4" />
              </span>
              <div>
                <strong>1. Tap the Share button</strong> in Safari’s toolbar at
                the bottom (or top) of your screen.
              </div>
            </li>

            <li className="flex items-center gap-3 rounded-xl border border-stone-300/80 bg-white/90 p-3 dark:border-stone-800 dark:bg-stone-950/75">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                <PlusSquare className="h-4 w-4" />
              </span>
              <div>
                <strong>2. Tap “Add to Home Screen”</strong> from the share
                sheet menu.
              </div>
            </li>

            <li className="flex items-center gap-3 rounded-xl border border-stone-300/80 bg-white/90 p-3 dark:border-stone-800 dark:bg-stone-950/75">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div>
                <strong>3. Tap “Add”</strong> in the top-right corner to install{' '}
                <strong>Luxor Glyphs</strong> as a standalone offline app!
              </div>
            </li>
          </ol>
        ) : (
          <ol className="mt-4 space-y-2.5 text-xs text-stone-800 dark:text-stone-200">
            <li className="flex items-center gap-3 rounded-xl border border-stone-300/80 bg-white/90 p-3 dark:border-stone-800 dark:bg-stone-950/75">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-300">
                <MoreVertical className="h-4 w-4" />
              </span>
              <div>
                <strong>1. Tap your browser menu (⋮)</strong> in the corner of
                Chrome, Edge, Samsung Internet, or Firefox.
              </div>
            </li>

            <li className="flex items-center gap-3 rounded-xl border border-stone-300/80 bg-white/90 p-3 dark:border-stone-800 dark:bg-stone-950/75">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                <Download className="h-4 w-4" />
              </span>
              <div>
                <strong>2. Tap “Install app”</strong> (or{' '}
                <strong>“Add to Home screen”</strong>).
              </div>
            </li>

            <li className="flex items-center gap-3 rounded-xl border border-stone-300/80 bg-white/90 p-3 dark:border-stone-800 dark:bg-stone-950/75">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div>
                <strong>3. Confirm “Install”</strong> — all 105 West Bank rooms,
                Karnak walls, and cartouches are cached offline on your phone!
              </div>
            </li>
          </ol>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-4 min-h-11 w-full rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-extrabold text-white hover:bg-amber-700"
        >
          Got It
        </button>
      </div>
    </div>
  );
}
