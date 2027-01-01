export type ReadingDirection = 'ltr' | 'rtl' | 'col-ltr' | 'col-rtl';

export type VisualCategory =
  | 'people-gods'
  | 'birds'
  | 'animals-reptiles'
  | 'body-parts'
  | 'plants'
  | 'sky-earth-water'
  | 'buildings-objects'
  | 'crowns-scepters'
  | 'strokes-shapes';

export interface GlyphSign {
  id: string;                 // Canonical Gardiner ID, e.g. "G17" or "S34"
  gardinerCode: string;       // Official Gardiner code, e.g. "G17"
  unicode: string;            // Verified U+13xxx character, e.g. "𓅓"
  transliteration: string;    // e.g. "m"
  pronounce: string;          // Reader-friendly sound, e.g. "m" or "ankh"
  meaning: string;            // Primary sound or meaning
  depiction: string;          // Literal visual object ("Barn owl")
  mnemonic: string;           // Memory hook connecting picture -> sound/meaning
  category: VisualCategory;
  asymmetrical: boolean;      // True if sign flips horizontally in RTL inscriptions
  tier: 1 | 2 | 3;
  includeInSrsDeck?: boolean; // Defaults to true; false for specialist signs taught via gods/cartouches
  notes?: string;
}

/**
 * Recursive quadrat layout node for authentic stacked monument typography.
 * Supports single glyphs, side-by-side pairings, vertical stacks, and royal cartouches.
 */
export type QuadratNode =
  | { type: 'glyph'; signId: string; scale?: 'sm' | 'md' | 'lg' }
  | { type: 'h'; children: QuadratNode[] }
  | { type: 'v'; children: QuadratNode[] }
  | { type: 'cartouche'; nameType: 'prenomen' | 'nomen'; children: QuadratNode[] };

export type CardKind = 'sign' | 'number' | 'formula' | 'god' | 'cartouche';

export type TierNumber = 1 | 2 | 3 | 4 | 5 | 6;

export interface CurriculumCard {
  id: string;
  tier: TierNumber;
  kind: CardKind;
  layout: QuadratNode;
  componentSignIds: string[]; // Constituent sign IDs in reading/visual breakdown order
  transliteration: string;
  pronounce: string;
  meaning: string;            // Primary answer shown on flashcards and quizzes
  subtitle?: string;          // e.g. "Ramesses II — Throne Name (Prenomen)"
  literalBreakdown: string;   // Sign-by-sign explanation (including honorific transposition)
  mnemonic: string;
  luxorLocations?: string[];  // Specific Luxor temples/statues where you will see this
  spotterTip?: string;        // Field clue to distinguish from lookalike signs/cartouches
}

export interface PharaohPair {
  id: string;
  rulerName: string;
  role?:
    | 'Pharaoh'
    | 'Female Pharaoh'
    | 'Great Royal Wife'
    | "King's Mother & Wife"
    | 'Extended Throne Cartouche'
    | 'High Priest-King'
    | "God's Wife of Amun"
    | 'Roman Emperor';
  dynasty: string;
  reign: string;
  prenomenCardId?: string;    // Throne Name (nsw-bjtj); omitted for consorts with a single cartouche
  nomenCardId: string;        // Birth / Personal Royal Cartouche
  luxorSites: string[];
  quickSpotterClue: string;
}

export interface MonumentClause {
  id: string;
  layout: QuadratNode;
  transliteration: string;
  translation: string;
  grammarNote: string;
  options: string[];          // 4 choices (including exact `translation`) for step-by-step decoding
}

export interface MonumentInscription {
  id: string;
  title: string;
  monument: string;           // e.g. "Seated Colossus of Ramesses II"
  site: string;               // e.g. "Luxor Temple, First Pylon"
  defaultDirection: ReadingDirection;
  historicalContext: string;
  clauses: MonumentClause[];
}

export interface KarnakWordToken {
  id: string;
  layout: QuadratNode;
  transliteration: string;
  pronounce: string;
  meaning: string;            // Word/unit English translation assembled into the sentence
  partOfSpeech: string;       // e.g. "Verb + Pronoun", "Royal Cartouche", "Preposition + Noun"
  breakdown: string;          // Sign-by-sign explanation shown after solving or inspecting
  options: string[];          // 4 choices (including exact `meaning`)
}

export interface KarnakSentence {
  id: string;
  title: string;
  exactSpot: string;          // Where to stand inside this Karnak room to see the text
  defaultDirection: 'ltr' | 'rtl';
  fullTranslation: string;
  historicalNote: string;
  words: KarnakWordToken[];
}

export type KarnakAxisZone = 'main-axis' | 'north-wing' | 'south-wing';

export interface KarnakRoom {
  id: string;
  roomNumber: number;
  name: string;
  egyptianName: string;
  zone: string;
  axis: KarnakAxisZone;
  pharaohs: string;
  atmosphere: string;
  sentences: KarnakSentence[];
}

export type WestBankSiteCategory =
  | 'mortuary-temple'
  | 'kings-valley'
  | 'queens-valley'
  | 'artisan-noble-tomb';

export interface WestBankRoom {
  id: string;
  roomOrder: number;
  name: string;
  egyptianName: string;
  atmosphere: string;
  sentences: KarnakSentence[];
}

export interface WestBankMonument {
  id: string;
  siteNumber: number;
  name: string;
  egyptianName: string;
  category: WestBankSiteCategory;
  area: string;
  rulers: string;
  overview: string;
  rooms: WestBankRoom[];
}

export interface TierMetadata {
  tier: TierNumber;
  title: string;
  shortTitle: string;
  description: string;
  luxorPayoff: string;
}
