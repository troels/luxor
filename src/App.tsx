import { lazy, Suspense, useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  Crown,
  Download,
  Flame,
  Gamepad2,
  Home,
  Landmark,
  Layers,
  Moon,
  Mountain,
  Settings,
  Smartphone,
  Star,
  Sun,
  Swords,
  Trash2,
  X,
} from 'lucide-react';
import {
  ALL_CURRICULUM_CARDS,
  CARD_BY_ID,
  TIER_METADATA,
} from './data/curriculum';
import {
  appendSessionStar,
  countEarnedGoldStars,
  getCompletedUnitTiers,
  upsertCollectibleStar,
} from './lib/goldStars';
import { getDueCards, getNextNewCards, scheduleCard } from './lib/srs';
import { usePwaInstall } from './lib/pwaInstall';
import {
  InstallAppBanner,
  InstallAppGuideModal,
} from './components/InstallAppBanner';
import {
  computeUpdatedStreak,
  createDefaultState,
  loadAppState,
  saveAppState,
} from './lib/storage';
import type { CurriculumCard, TierNumber } from './types/hieroglyph';
import type { PersistedAppState, ReviewRating } from './types/srs';
import { type AppRoute, Dashboard } from './components/Dashboard';
import type { StarJumpTarget } from './components/modes/GoldStarIndex';
import type { SrsSessionMode } from './components/modes/SrsSession';
import type { UnitNumber } from './components/modes/UnitOverview';

const loadArcadeMode = () =>
  import('./components/modes/ArcadeMode').then((m) => ({
    default: m.ArcadeMode,
  }));
const loadDrillSession = () =>
  import('./components/modes/DrillSession').then((m) => ({
    default: m.DrillSession,
  }));
const loadFieldGuide = () =>
  import('./components/modes/FieldGuide').then((m) => ({
    default: m.FieldGuide,
  }));
const loadGoldStarIndex = () =>
  import('./components/modes/GoldStarIndex').then((m) => ({
    default: m.GoldStarIndex,
  }));
const loadKarnakRoomsGame = () =>
  import('./components/modes/KarnakRoomsGame').then((m) => ({
    default: m.KarnakRoomsGame,
  }));
const loadNamesBySignFinder = () =>
  import('./components/modes/NamesBySignFinder').then((m) => ({
    default: m.NamesBySignFinder,
  }));
const loadSrsSession = () =>
  import('./components/modes/SrsSession').then((m) => ({
    default: m.SrsSession,
  }));
const loadStatueDecoder = () =>
  import('./components/modes/StatueDecoder').then((m) => ({
    default: m.StatueDecoder,
  }));
const loadUnitOverview = () =>
  import('./components/modes/UnitOverview').then((m) => ({
    default: m.UnitOverview,
  }));
const loadWestBankRoomsGame = () =>
  import('./components/modes/WestBankRoomsGame').then((m) => ({
    default: m.WestBankRoomsGame,
  }));

const ArcadeMode = lazy(loadArcadeMode);
const DrillSession = lazy(loadDrillSession);
const FieldGuide = lazy(loadFieldGuide);
const GoldStarIndex = lazy(loadGoldStarIndex);
const KarnakRoomsGame = lazy(loadKarnakRoomsGame);
const NamesBySignFinder = lazy(loadNamesBySignFinder);
const SrsSession = lazy(loadSrsSession);
const StatueDecoder = lazy(loadStatueDecoder);
const UnitOverview = lazy(loadUnitOverview);
const WestBankRoomsGame = lazy(loadWestBankRoomsGame);

function prefetchRouteChunk(target: AppRoute) {
  switch (target) {
    case 'study':
      void loadSrsSession();
      break;
    case 'drills':
      void loadDrillSession();
      break;
    case 'names':
      void loadNamesBySignFinder();
      break;
    case 'karnak':
      void loadKarnakRoomsGame();
      break;
    case 'westbank':
      void loadWestBankRoomsGame();
      break;
    case 'decoder':
      void loadStatueDecoder();
      break;
    case 'guide':
      void loadFieldGuide();
      break;
    case 'arcade':
      void loadArcadeMode();
      break;
    case 'unit':
      void loadUnitOverview();
      break;
    case 'stars':
      void loadGoldStarIndex();
      break;
    default:
      break;
  }
}

const VALID_ROUTES: AppRoute[] = [
  'home',
  'study',
  'drills',
  'names',
  'karnak',
  'westbank',
  'decoder',
  'arcade',
  'guide',
  'unit',
  'stars',
];

function parseHashLocation(): { route: AppRoute; unit: UnitNumber } {
  if (typeof window === 'undefined') return { route: 'home', unit: 1 };
  const cleaned = window.location.hash.replace(/^#\/?/, '').split('?')[0]?.trim() ?? '';

  const unitMatch = /^unit\/([1-7])$/.exec(cleaned);
  if (unitMatch) {
    return {
      route: 'unit',
      unit: Number(unitMatch[1]) as UnitNumber,
    };
  }

  if (cleaned && VALID_ROUTES.includes(cleaned as AppRoute)) {
    return { route: cleaned as AppRoute, unit: 1 };
  }
  return { route: 'home', unit: 1 };
}

export function App() {
  const [state, setState] = useState<PersistedAppState>(() => loadAppState());
  const [route, setRoute] = useState<AppRoute>(() => parseHashLocation().route);
  const [activeUnit, setActiveUnit] = useState<UnitNumber>(
    () => parseHashLocation().unit
  );

  // Study / Drill / Decoder launch context
  const [studyMode, setStudyMode] = useState<SrsSessionMode>('review');
  const [studyCards, setStudyCards] = useState<CurriculumCard[]>([]);
  const [studySessionKey, setStudySessionKey] = useState(0);
  const [drillTier, setDrillTier] = useState<TierNumber | undefined>(undefined);
  const [decoderInscriptionId, setDecoderInscriptionId] = useState<
    string | undefined
  >(undefined);
  const [decoderKey, setDecoderKey] = useState(0);
  const [karnakSentenceId, setKarnakSentenceId] = useState<string | undefined>(
    undefined
  );
  const [karnakKey, setKarnakKey] = useState(0);
  const [westBankSentenceId, setWestBankSentenceId] = useState<
    string | undefined
  >(undefined);
  const [westBankKey, setWestBankKey] = useState(0);

  // Settings modal & PWA phone install controller
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const pwa = usePwaInstall();

  // Sync persisted state to localStorage
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Sync dark mode class on <html> and mobile browser theme-color
  useEffect(() => {
    const root = document.documentElement;
    const isDark = state.settings.theme === 'dark';
    root.classList.toggle('dark', isDark);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#141210' : '#f7f1e3');
    }
  }, [state.settings.theme]);

  // Sync browser hash navigation (Back / Forward / Direct URL)
  useEffect(() => {
    function handleHashChange() {
      const parsed = parseHashLocation();
      setRoute(parsed.route);
      if (parsed.route === 'unit') {
        setActiveUnit(parsed.unit);
      }
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  function navigate(next: AppRoute) {
    setRoute(next);
    const targetHash =
      next === 'home'
        ? '#/'
        : next === 'unit'
          ? `#/unit/${activeUnit}`
          : `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  function openUnit(unit: UnitNumber) {
    setActiveUnit(unit);
    setRoute('unit');
    const targetHash = `#/unit/${unit}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  function openInscriptionInDecoder(inscriptionId: string) {
    setDecoderInscriptionId(inscriptionId);
    setDecoderKey((k) => k + 1);
    navigate('decoder');
  }

  function handleJumpFromStarIndex(target: StarJumpTarget) {
    switch (target.kind) {
      case 'lesson':
        startLessonSession();
        break;
      case 'review':
        if (getDueCards(ALL_CURRICULUM_CARDS, state.progress).length > 0) {
          startReviewSession();
        } else {
          startLessonSession();
        }
        break;
      case 'drill':
        startDrillSession();
        break;
      case 'arcade':
        navigate('arcade');
        break;
      case 'unit':
        openUnit(target.unit ?? 1);
        break;
      case 'decoder':
        if (target.inscriptionId) {
          openInscriptionInDecoder(target.inscriptionId);
        } else {
          navigate('decoder');
        }
        break;
      case 'karnak':
        setKarnakSentenceId(target.karnakSentenceId);
        setKarnakKey((k) => k + 1);
        navigate('karnak');
        break;
      case 'westbank':
        setWestBankSentenceId(target.westBankSentenceId);
        setWestBankKey((k) => k + 1);
        navigate('westbank');
        break;
    }
  }

  function startReviewSession() {
    const due = getDueCards(ALL_CURRICULUM_CARDS, state.progress);
    setStudyMode('review');
    setStudyCards(due);
    setStudySessionKey((k) => k + 1);
    navigate('study');
  }

  function startLessonSession(targetTier?: TierNumber) {
    const batch = getNextNewCards(
      ALL_CURRICULUM_CARDS,
      state.progress,
      state.settings.unlockAllTiers,
      state.settings.newCardsPerLesson,
      targetTier
    );
    setStudyMode('lesson');
    setStudyCards(batch);
    setStudySessionKey((k) => k + 1);
    navigate('study');
  }

  function startDrillSession(targetTier?: TierNumber) {
    setDrillTier(targetTier);
    navigate('drills');
  }

  // If user opens #/study directly via URL reload, populate active queue automatically
  useEffect(() => {
    if (route === 'study' && studyCards.length === 0) {
      const due = getDueCards(ALL_CURRICULUM_CARDS, state.progress);
      if (due.length > 0) {
        setStudyMode('review');
        setStudyCards(due);
      } else {
        const fresh = getNextNewCards(
          ALL_CURRICULUM_CARDS,
          state.progress,
          state.settings.unlockAllTiers,
          state.settings.newCardsPerLesson
        );
        setStudyMode('lesson');
        setStudyCards(fresh);
      }
    }
  }, [route]);

  function handleRateCard(cardId: string, rating: ReviewRating) {
    setState((prev) => {
      const updatedCard = scheduleCard(prev.progress[cardId], cardId, rating);
      const nextProgress = {
        ...prev.progress,
        [cardId]: updatedCard,
      };
      const streakInfo = computeUpdatedStreak(
        prev.dailyStreak,
        prev.lastStudyDate
      );

      let nextEarnedStars = prev.earnedStars;
      const card = CARD_BY_ID[cardId];
      if (card) {
        const wasDone = getCompletedUnitTiers(prev.progress).includes(
          card.tier
        );
        const nowDone = getCompletedUnitTiers(nextProgress).includes(card.tier);
        if (!wasDone && nowDone) {
          const meta = TIER_METADATA.find((t) => t.tier === card.tier);
          nextEarnedStars = upsertCollectibleStar(nextEarnedStars, {
            id: `unit:${card.tier}`,
            category: 'unit',
            title: `Unit ${card.tier} Complete: ${meta?.title ?? ''}`,
            subtitle: meta?.luxorPayoff ?? 'All unit cards passed!',
          });
        }
      }

      return {
        ...prev,
        progress: nextProgress,
        earnedStars: nextEarnedStars,
        totalReviews: prev.totalReviews + 1,
        ...streakInfo,
      };
    });
  }

  function handleCompleteSrsSession(info: {
    mode: SrsSessionMode;
    cardsCount: number;
    tier?: TierNumber;
  }) {
    setState((prev) => ({
      ...prev,
      earnedStars: appendSessionStar(prev.earnedStars, {
        category: info.mode,
        title:
          info.mode === 'lesson'
            ? `Guided Lesson Graduated${info.tier ? ` (Unit ${info.tier})` : ''}`
            : 'Daily SRS Review Session Complete',
        subtitle:
          info.mode === 'lesson'
            ? `Unlocked & verified ${info.cardsCount} new Luxor hieroglyph card${info.cardsCount === 1 ? '' : 's'}`
            : `Reviewed ${info.cardsCount} spaced-repetition card${info.cardsCount === 1 ? '' : 's'}`,
      }),
    }));
  }

  function handleCompleteDrill(info: {
    score: number;
    total: number;
    tier?: TierNumber;
  }) {
    setState((prev) => ({
      ...prev,
      earnedStars: appendSessionStar(prev.earnedStars, {
        category: 'drill',
        title:
          info.score === info.total
            ? `Flawless Mixed Drill (${info.score}/${info.total})`
            : `Mixed Drill Completed (${info.score}/${info.total})`,
        subtitle: info.tier
          ? `Unit ${info.tier} Passed-Lesson Drill`
          : 'All Passed Lessons Mixed Drill',
      }),
    }));
  }

  function handleCompleteInscription(
    inscriptionId: string,
    meta?: { title: string; subtitle: string }
  ) {
    setState((prev) => {
      const exists = prev.completedInscriptions.includes(inscriptionId);
      const streakInfo = computeUpdatedStreak(
        prev.dailyStreak,
        prev.lastStudyDate
      );
      return {
        ...prev,
        completedInscriptions: exists
          ? prev.completedInscriptions
          : [...prev.completedInscriptions, inscriptionId],
        earnedStars: upsertCollectibleStar(prev.earnedStars, {
          id: `decoder:${inscriptionId}`,
          category: 'decoder',
          title: meta?.title ?? `Luxor Monument Decoded (${inscriptionId})`,
          subtitle: meta?.subtitle ?? 'Luxor Statue & Obelisk Decoder',
        }),
        ...streakInfo,
      };
    });
  }

  function handleCompleteKarnakSentence(
    sentenceId: string,
    meta?: { title: string; subtitle: string }
  ) {
    setState((prev) => {
      const exists = prev.completedKarnakSentences.includes(sentenceId);
      const streakInfo = computeUpdatedStreak(
        prev.dailyStreak,
        prev.lastStudyDate
      );
      return {
        ...prev,
        completedKarnakSentences: exists
          ? prev.completedKarnakSentences
          : [...prev.completedKarnakSentences, sentenceId],
        earnedStars: upsertCollectibleStar(prev.earnedStars, {
          id: `karnak:${sentenceId}`,
          category: 'karnak',
          title: meta?.title ?? `Karnak Wall Translated (${sentenceId})`,
          subtitle: meta?.subtitle ?? 'Karnak Temple Precinct',
        }),
        ...streakInfo,
      };
    });
  }

  function handleCompleteWestBankSentence(
    sentenceId: string,
    meta?: { title: string; subtitle: string }
  ) {
    setState((prev) => {
      const exists = prev.completedWestBankSentences.includes(sentenceId);
      const streakInfo = computeUpdatedStreak(
        prev.dailyStreak,
        prev.lastStudyDate
      );
      return {
        ...prev,
        completedWestBankSentences: exists
          ? prev.completedWestBankSentences
          : [...prev.completedWestBankSentences, sentenceId],
        earnedStars: upsertCollectibleStar(prev.earnedStars, {
          id: `westbank:${sentenceId}`,
          category: 'westbank',
          title: meta?.title ?? `West Bank Room Translated (${sentenceId})`,
          subtitle: meta?.subtitle ?? 'Luxor West Bank Temples & Tombs',
        }),
        ...streakInfo,
      };
    });
  }

  function handleArcadeResult(variant: 'blitz' | 'survival', value: number) {
    setState((prev) => {
      const streakInfo = computeUpdatedStreak(
        prev.dailyStreak,
        prev.lastStudyDate
      );
      const isRecord =
        variant === 'blitz'
          ? value > prev.arcade.bestBlitzScore && value > 0
          : value > prev.arcade.bestSurvivalStreak && value > 0;
      return {
        ...prev,
        arcade: {
          bestBlitzScore:
            variant === 'blitz'
              ? Math.max(prev.arcade.bestBlitzScore, value)
              : prev.arcade.bestBlitzScore,
          bestSurvivalStreak:
            variant === 'survival'
              ? Math.max(prev.arcade.bestSurvivalStreak, value)
              : prev.arcade.bestSurvivalStreak,
          gamesPlayed: prev.arcade.gamesPlayed + 1,
        },
        earnedStars: appendSessionStar(prev.earnedStars, {
          category: 'arcade',
          title:
            variant === 'blitz'
              ? `60s Temple Blitz · ${value} pts`
              : `3-Life Survival · ${value} Streak`,
          subtitle: isRecord
            ? 'New Personal Best in Luxor Temple Arcade!'
            : 'Luxor Temple Sight-Reading Arcade',
        }),
        ...streakInfo,
      };
    });
  }

  function toggleTheme() {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme: prev.settings.theme === 'dark' ? 'light' : 'dark',
      },
    }));
  }

  function toggleUnlockAll() {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        unlockAllTiers: !prev.settings.unlockAllTiers,
      },
    }));
  }

  function handleResetAllProgress() {
    setState((prev) => createDefaultState(prev.settings));
    setConfirmReset(false);
    setSettingsOpen(false);
    navigate('home');
  }

  const dueCount = getDueCards(ALL_CURRICULUM_CARDS, state.progress).length;
  const totalGoldStars = countEarnedGoldStars(state);

  const navItems: {
    id: AppRoute;
    label: string;
    icon: typeof Home;
    badge?: number;
  }[] = [
    { id: 'home', label: 'Home', icon: Home },
    {
      id: 'study',
      label: 'Study',
      icon: Layers,
      badge: dueCount > 0 ? dueCount : undefined,
    },
    { id: 'drills', label: 'Drills', icon: Swords },
    { id: 'names', label: 'Names', icon: Crown },
    { id: 'karnak', label: 'Karnak', icon: Landmark },
    { id: 'westbank', label: 'West Bank', icon: Mountain },
    { id: 'decoder', label: 'Decoder', icon: Compass },
    { id: 'guide', label: 'Guide', icon: BookOpen },
  ];

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-30 h-14 border-b border-amber-900/15 bg-[#f7f1e3]/95 backdrop-blur-md dark:border-stone-800 dark:bg-[#141210]/95">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-3 sm:px-5">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2 rounded-xl py-1 pr-2 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-900 font-hieroglyph text-2xl text-amber-300 shadow-xs dark:bg-amber-500/20">
              𓋹
            </span>
            <div>
              <div className="text-sm font-extrabold leading-tight tracking-tight text-stone-900 dark:text-white">
                Medew Neter
              </div>
              <div className="text-[10px] font-semibold text-amber-800 dark:text-amber-400">
                Luxor Hieroglyphs
              </div>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onPointerEnter={() => prefetchRouteChunk(item.id)}
                  onClick={() => {
                    if (item.id === 'study') {
                      if (dueCount > 0) startReviewSession();
                      else startLessonSession();
                    } else {
                      if (item.id === 'drills') setDrillTier(undefined);
                      navigate(item.id);
                    }
                  }}
                  className={`relative inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-amber-600 text-white'
                      : 'text-stone-700 hover:bg-amber-900/10 dark:text-stone-300 dark:hover:bg-stone-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                  {item.badge !== undefined && (
                    <span
                      className={`ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
                        active
                          ? 'bg-white text-amber-800'
                          : 'bg-sky-800 text-white dark:bg-amber-400 dark:text-stone-950'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => navigate('arcade')}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                route === 'arcade'
                  ? 'bg-rose-700 text-white'
                  : 'text-stone-700 hover:bg-amber-900/10 dark:text-stone-300 dark:hover:bg-stone-800'
              }`}
            >
              <Gamepad2 className="h-4 w-4" />
              Arcade
            </button>
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onPointerEnter={() => prefetchRouteChunk('stars')}
              onClick={() => navigate('stars')}
              title="Open Earned Gold Stars Index"
              aria-label={`Open Gold Star Index (${totalGoldStars} earned)`}
              className={`inline-flex h-8 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-extrabold transition ${
                route === 'stars'
                  ? 'border-amber-600 bg-amber-500 text-stone-950 shadow-2xs'
                  : 'border-amber-500/45 bg-amber-100/90 text-amber-950 hover:border-amber-600 dark:border-amber-400/35 dark:bg-amber-500/15 dark:text-amber-200'
              }`}
            >
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-600 dark:text-amber-300" />
              <span>{totalGoldStars}</span>
            </button>

            <div
              title="Daily study streak"
              className="inline-flex items-center gap-1 rounded-full bg-amber-900/10 px-2.5 py-1 text-xs font-extrabold text-amber-950 dark:bg-stone-800 dark:text-amber-300"
            >
              <Flame className="h-3.5 w-3.5 text-orange-500" />
              {state.dailyStreak}
            </div>

            {!pwa.isStandalone && pwa.canNativePrompt && (
              <button
                type="button"
                onClick={() => void pwa.triggerInstall()}
                title="Install as Phone App"
                aria-label="Install app on phone"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-900 text-amber-300 shadow-2xs transition hover:bg-sky-800 dark:bg-sky-800"
              >
                <Download className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => navigate('arcade')}
              aria-label="Open Arcade mode"
              className={`flex md:hidden h-10 w-10 items-center justify-center rounded-xl transition ${
                route === 'arcade'
                  ? 'bg-rose-700 text-white'
                  : 'text-stone-700 hover:bg-stone-200/70 dark:text-stone-300 dark:hover:bg-stone-800'
              }`}
            >
              <Gamepad2 className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle daylight / night theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-stone-700 hover:bg-stone-200/70 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              {state.settings.theme === 'dark' ? (
                <Sun className="h-5 w-5 text-amber-400" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setConfirmReset(false);
                setSettingsOpen(true);
              }}
              aria-label="Open settings"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-stone-700 hover:bg-stone-200/70 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container (padded cleanly above mobile bottom thumb nav) */}
      <main className="pb-mobile-nav mx-auto w-full max-w-5xl flex-1 px-3 pt-4 sm:px-5 sm:pt-6">
        {pwa.shouldOfferBanner && (
          <InstallAppBanner
            platform={pwa.platform}
            canNativePrompt={pwa.canNativePrompt}
            onInstall={() => void pwa.triggerInstall()}
            onDismiss={pwa.dismissBanner}
          />
        )}

        {route === 'home' && (
          <Dashboard
            state={state}
            onStartReview={startReviewSession}
            onStartLesson={startLessonSession}
            onStartDrill={startDrillSession}
            onOpenUnit={openUnit}
            onNavigate={navigate}
            onToggleUnlockAll={toggleUnlockAll}
          />
        )}

        <Suspense
          fallback={
            <div className="rounded-2xl border border-amber-900/15 bg-white/80 p-6 text-center text-sm font-bold text-stone-700 dark:border-stone-800 dark:bg-stone-900/80 dark:text-stone-300">
              Loading Luxor hall…
            </div>
          }
        >
          {route === 'unit' && (
            <UnitOverview
              unit={activeUnit}
              progressMap={state.progress}
              completedInscriptions={state.completedInscriptions}
              unlockAllTiers={state.settings.unlockAllTiers}
              newCardsPerLesson={state.settings.newCardsPerLesson}
              onSelectUnit={openUnit}
              onStartUnitLesson={(tier) => startLessonSession(tier)}
              onStartUnitDrill={(tier) => startDrillSession(tier)}
              onOpenInscriptionInDecoder={openInscriptionInDecoder}
              onToggleUnlockAll={toggleUnlockAll}
              onBack={() => navigate('home')}
            />
          )}

          {route === 'study' && (
            <SrsSession
              key={studySessionKey}
              mode={studyMode}
              initialCards={studyCards}
              progressMap={state.progress}
              onRateCard={handleRateCard}
              onCompleteSession={handleCompleteSrsSession}
              totalStars={totalGoldStars}
              onOpenStars={() => navigate('stars')}
              onExit={() => navigate('home')}
            />
          )}

          {route === 'drills' && (
            <DrillSession
              progressMap={state.progress}
              initialTier={drillTier}
              onStartLesson={() => startLessonSession()}
              onCompleteDrill={handleCompleteDrill}
              totalStars={totalGoldStars}
              onOpenStars={() => navigate('stars')}
            />
          )}

          {route === 'names' && <NamesBySignFinder />}

          {route === 'karnak' && (
            <KarnakRoomsGame
              key={karnakKey}
              completedSentences={state.completedKarnakSentences}
              initialSentenceId={karnakSentenceId}
              onCompleteSentence={handleCompleteKarnakSentence}
              totalStars={totalGoldStars}
              onOpenStars={() => navigate('stars')}
            />
          )}

          {route === 'westbank' && (
            <WestBankRoomsGame
              key={westBankKey}
              completedSentences={state.completedWestBankSentences}
              initialSentenceId={westBankSentenceId}
              onCompleteSentence={handleCompleteWestBankSentence}
              totalStars={totalGoldStars}
              onOpenStars={() => navigate('stars')}
            />
          )}

          {route === 'decoder' && (
            <StatueDecoder
              key={decoderKey}
              completedInscriptions={state.completedInscriptions}
              initialInscriptionId={decoderInscriptionId}
              onCompleteInscription={handleCompleteInscription}
              totalStars={totalGoldStars}
              onOpenStars={() => navigate('stars')}
            />
          )}

          {route === 'arcade' && (
            <ArcadeMode
              progressMap={state.progress}
              arcadeStats={state.arcade}
              onRecordResult={handleArcadeResult}
              totalStars={totalGoldStars}
              onOpenStars={() => navigate('stars')}
            />
          )}

          {route === 'stars' && (
            <GoldStarIndex
              state={state}
              onJump={handleJumpFromStarIndex}
              onBack={() => navigate('home')}
            />
          )}

          {route === 'guide' && <FieldGuide />}
        </Suspense>
      </main>

      {/* Fixed Mobile Bottom Thumb-Zone Navigation Bar (< 768px) */}
      <nav
        aria-label="Mobile navigation"
        className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-amber-900/15 bg-[#f7f1e3]/95 backdrop-blur-md md:hidden dark:border-stone-800 dark:bg-[#141210]/95"
      >
        <div className="grid grid-cols-8 px-0 pt-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onTouchStart={() => prefetchRouteChunk(item.id)}
                onClick={() => {
                  if (item.id === 'study') {
                    if (dueCount > 0) startReviewSession();
                    else startLessonSession();
                  } else {
                    navigate(item.id);
                  }
                }}
                className={`relative flex min-h-13 flex-col items-center justify-center rounded-xl py-1 transition ${
                  active
                    ? 'font-extrabold text-amber-800 dark:text-amber-300'
                    : 'font-medium text-stone-600 dark:text-stone-400'
                }`}
              >
                <div className="relative">
                  <Icon className="h-5 w-5" />
                  {item.badge !== undefined && (
                    <span className="absolute -top-1.5 -right-3 flex h-4 min-w-4 items-center justify-center rounded-full bg-sky-800 px-1 text-[10px] font-extrabold text-white dark:bg-amber-400 dark:text-stone-950">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="mt-0.5 whitespace-nowrap text-[8.5px] leading-none tracking-tight sm:text-[11px]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile-Friendly Settings Sheet / Modal */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 sm:items-center"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-stone-300 bg-[#faf5e8] p-5 shadow-xl dark:border-stone-800 dark:bg-stone-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold">Study Settings</h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close settings"
                className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-stone-200/70 dark:hover:bg-stone-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {/* New Cards Per Lesson */}
              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                  New Cards Per Guided Lesson
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {[3, 5, 10].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          settings: {
                            ...prev.settings,
                            newCardsPerLesson: count,
                          },
                        }))
                      }
                      className={`min-h-11 rounded-xl border text-sm font-bold ${
                        state.settings.newCardsPerLesson === count
                          ? 'border-amber-600 bg-amber-600 text-white'
                          : 'border-stone-300 bg-white dark:border-stone-700 dark:bg-stone-800'
                      }`}
                    >
                      {count} cards
                    </button>
                  ))}
                </div>
              </div>

              {/* Unlock All Tiers */}
              <div className="flex items-center justify-between rounded-xl border border-stone-300/80 bg-white/80 p-3.5 dark:border-stone-800 dark:bg-stone-950/60">
                <div>
                  <div className="text-sm font-bold">Unlock All 7 Tiers</div>
                  <div className="text-xs text-stone-600 dark:text-stone-400">
                    Jump straight to Pharaoh Cartouches anytime
                  </div>
                </div>
                <button
                  type="button"
                  onClick={toggleUnlockAll}
                  className={`min-h-10 rounded-xl px-3.5 py-1.5 text-xs font-extrabold ${
                    state.settings.unlockAllTiers
                      ? 'bg-amber-600 text-white'
                      : 'bg-stone-200 text-stone-800 dark:bg-stone-800 dark:text-stone-200'
                  }`}
                >
                  {state.settings.unlockAllTiers ? 'Unlocked' : 'Guided (60%)'}
                </button>
              </div>

              {/* Install as Offline Phone App */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-sky-800/25 bg-sky-50/75 p-3.5 dark:border-sky-500/25 dark:bg-sky-950/35">
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-stone-900 dark:text-white">
                    <Smartphone className="h-4 w-4 text-sky-800 dark:text-sky-300" />
                    Phone App (Offline Mode)
                  </div>
                  <div className="text-xs text-stone-600 dark:text-stone-400">
                    {pwa.isStandalone
                      ? 'Installed on Home Screen & cached for Luxor tombs'
                      : 'Install on your phone for fullscreen offline use'}
                  </div>
                </div>
                {pwa.isStandalone ? (
                  <span className="shrink-0 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-extrabold text-white">
                    ✓ Installed
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSettingsOpen(false);
                      void pwa.triggerInstall();
                    }}
                    className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl bg-sky-900 px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-sky-800 dark:bg-sky-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Install App
                  </button>
                )}
              </div>

              {/* Storage Info & Reset */}
              <div className="border-t border-stone-300/70 pt-3 dark:border-stone-800">
                <p className="text-xs text-stone-600 dark:text-stone-400">
                  Progress is saved automatically in this browser’s LocalStorage (
                  {state.totalReviews} total card reviews).
                </p>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50/70 px-4 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
                  >
                    <Trash2 className="h-4 w-4" />
                    Reset LocalStorage Progress
                  </button>
                ) : (
                  <div className="mt-3 space-y-2 rounded-xl border border-rose-400 bg-rose-50 p-3 dark:border-rose-800 dark:bg-rose-950/60">
                    <p className="text-xs font-bold text-rose-900 dark:text-rose-200">
                      Erase all SRS schedules, streaks, and high scores?
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleResetAllProgress}
                        className="min-h-10 flex-1 rounded-lg bg-rose-700 px-3 py-1.5 text-xs font-bold text-white"
                      >
                        Yes, Erase All
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="min-h-10 flex-1 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-stone-800 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      <InstallAppGuideModal
        open={pwa.guideOpen}
        platform={pwa.platform}
        onClose={() => pwa.setGuideOpen(false)}
      />
    </div>
  );
}

export default App;
