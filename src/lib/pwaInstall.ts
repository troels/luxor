import { useCallback, useEffect, useState } from 'react';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
}

declare global {
  interface Window {
    __deferredPwaPrompt?: BeforeInstallPromptEvent | null;
  }
}

export type MobilePlatform = 'ios' | 'android' | 'other';

export const PWA_DISMISS_KEY = 'anki-hieroglyphics:pwa-dismissed-v1';

export function detectMobilePlatform(): MobilePlatform {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) {
    return 'ios';
  }
  if (
    typeof navigator.platform === 'string' &&
    navigator.platform === 'MacIntel' &&
    navigator.maxTouchPoints > 1
  ) {
    return 'ios';
  }
  if (/Android/i.test(ua)) {
    return 'android';
  }
  return 'other';
}

export function isRunningStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const standaloneMedia =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone = Boolean(
    (window.navigator as Navigator & { standalone?: boolean }).standalone
  );
  return standaloneMedia || iosStandalone;
}

function readDismissedFlag(): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    return window.localStorage.getItem(PWA_DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(() =>
      typeof window !== 'undefined' ? (window.__deferredPwaPrompt ?? null) : null
    );
  const [isStandalone, setIsStandalone] = useState<boolean>(() =>
    isRunningStandalone()
  );
  const [platform] = useState<MobilePlatform>(() => detectMobilePlatform());
  const [dismissed, setDismissed] = useState<boolean>(() =>
    readDismissedFlag()
  );
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    function syncEarlyCapturedPrompt() {
      if (window.__deferredPwaPrompt) {
        setDeferredPrompt(window.__deferredPwaPrompt);
      }
    }

    function handleBeforeInstallPrompt(e: Event) {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      window.__deferredPwaPrompt = promptEvent;
      setDeferredPrompt(promptEvent);
    }

    function handleAppInstalled() {
      window.__deferredPwaPrompt = null;
      setDeferredPrompt(null);
      setIsStandalone(true);
      setGuideOpen(false);
    }

    syncEarlyCapturedPrompt();
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('luxor:pwa-prompt-ready', syncEarlyCapturedPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt
      );
      window.removeEventListener(
        'luxor:pwa-prompt-ready',
        syncEarlyCapturedPrompt
      );
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const triggerInstall = useCallback(async (): Promise<
    'accepted' | 'dismissed' | 'guide'
  > => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          window.__deferredPwaPrompt = null;
          setDeferredPrompt(null);
        }
        return choice.outcome;
      } catch {
        setGuideOpen(true);
        return 'guide';
      }
    }
    setGuideOpen(true);
    return 'guide';
  }, [deferredPrompt]);

  const dismissBanner = useCallback(() => {
    setDismissed(true);
    try {
      window.localStorage?.setItem(PWA_DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const canNativePrompt = deferredPrompt !== null;
  const shouldOfferBanner =
    !isStandalone &&
    !dismissed &&
    (canNativePrompt || platform === 'ios' || platform === 'android');

  return {
    isStandalone,
    canNativePrompt,
    platform,
    shouldOfferBanner,
    guideOpen,
    setGuideOpen,
    triggerInstall,
    dismissBanner,
  };
}
