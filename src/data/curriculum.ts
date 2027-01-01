import type {
  CurriculumCard,
  GlyphSign,
  TierMetadata,
  TierNumber,
} from '../types/hieroglyph';
import { g } from './layoutHelpers';
import { LUXOR_PHARAOH_PAIRS, TIER6_CARTOUCHE_CARDS } from './pharaohs';
import { GLYPH_SIGN_MAP, GLYPH_SIGNS } from './signs';
import { TIER4_FORMULA_CARDS, TIER5_GOD_CARDS } from './titlesAndGods';

/** Static counts so Dashboard renders without eagerly loading 130 kB of Karnak & Decoder ASTs */
export const INSCRIPTION_COUNT = 12;
export const KARNAK_SENTENCE_COUNT = 21;
export const WEST_BANK_SENTENCE_COUNT = 30;

export const TIER_METADATA: TierMetadata[] = [
  {
    tier: 1,
    title: 'Uniliteral Alphabet',
    shortTitle: 'Alphabet',
    description: '28 core single-consonant phonetic signs & reading-direction animal cues.',
    luxorPayoff: 'Sound out names (including Alexander\'s shrine in Luxor Temple!) and spot reading direction.',
  },
  {
    tier: 2,
    title: 'Core Monument & Tomb Signs',
    shortTitle: 'Core Signs',
    description: '43 high-frequency temple & Valley of the Kings signs (ankh, nefer, maat, duat, wedjat, solar barque...).',
    luxorPayoff: 'Recognize the building blocks inside royal cartouches, temple walls, and underground burial chambers.',
  },
  {
    tier: 3,
    title: 'Monumental Numbers',
    shortTitle: 'Numbers',
    description: 'Powers of 10 from 1 to 1,000,000 ("Millions of Years").',
    luxorPayoff: 'Read regnal dates, lotus offering counts (1,000s), and Karnak / Medinet Habu tallies.',
  },
  {
    tier: 4,
    title: 'Royal Titles, Phrases & Sayings',
    shortTitle: 'Phrases & Sayings',
    description: '42 recurring temple & tomb sayings ("Life, Prosperity, Health!", "Words spoken by...", "May his name endure forever!", "Coming Forth by Day").',
    luxorPayoff: 'Decode blessings, greetings, offering menus, and divine speeches all around the royal cartouches.',
  },
  {
    tier: 5,
    title: 'Gods of Luxor & the Underworld',
    shortTitle: 'Gods',
    description: '40 deities from Karnak\'s Theban Triad to Valley of the Kings guardians (Amun-Ra, Osiris, Nut, Sekhmet, Min, Khnum, Meretseger...).',
    luxorPayoff: 'Identify every deity on temple walls, tomb corridors, sarcophagi, and starry ceilings.',
  },
  {
    tier: 6,
    title: 'Luxor & Valley of the Kings Cartouches',
    shortTitle: 'Pharaohs',
    description: '63 Royal Cartouches for 34 Pharaohs & Great Royal Wives from Mentuhotep II & Hatshepsut to Ramesses II, Nefertari, Taharqa & Cleopatra.',
    luxorPayoff: 'Walk into any temple or royal tomb in Luxor and read the exact ruler\'s name on the wall.',
  },
];

function signToCard(sign: GlyphSign): CurriculumCard {
  return {
    id: `sign-${sign.id}`,
    tier: sign.tier,
    kind: sign.tier === 3 ? 'number' : 'sign',
    layout: g(sign.id, 'lg'),
    componentSignIds: [sign.id],
    transliteration: sign.transliteration,
    pronounce: sign.pronounce,
    meaning: sign.meaning,
    subtitle: `Gardiner ${sign.gardinerCode} · ${sign.depiction}`,
    literalBreakdown: `Depicts: ${sign.depiction}.${
      sign.asymmetrical
        ? ' Directional sign: read INTO the front/face of this figure!'
        : ' Symmetrical sign: looks the same in Left-to-Right and Right-to-Left inscriptions.'
    }`,
    mnemonic: sign.mnemonic,
    spotterTip: sign.notes,
  };
}

const SIGN_CARDS: CurriculumCard[] = GLYPH_SIGNS.filter(
  (sign) => sign.includeInSrsDeck !== false
).map(signToCard);

export const ALL_CURRICULUM_CARDS: CurriculumCard[] = [
  ...SIGN_CARDS,
  ...TIER4_FORMULA_CARDS,
  ...TIER5_GOD_CARDS,
  ...TIER6_CARTOUCHE_CARDS,
];

export const CARD_BY_ID: Record<string, CurriculumCard> = Object.fromEntries(
  ALL_CURRICULUM_CARDS.map((card) => [card.id, card])
);

export const CARDS_BY_TIER: Record<TierNumber, CurriculumCard[]> = {
  1: ALL_CURRICULUM_CARDS.filter((c) => c.tier === 1),
  2: ALL_CURRICULUM_CARDS.filter((c) => c.tier === 2),
  3: ALL_CURRICULUM_CARDS.filter((c) => c.tier === 3),
  4: ALL_CURRICULUM_CARDS.filter((c) => c.tier === 4),
  5: ALL_CURRICULUM_CARDS.filter((c) => c.tier === 5),
  6: ALL_CURRICULUM_CARDS.filter((c) => c.tier === 6),
};

export {
  GLYPH_SIGN_MAP,
  GLYPH_SIGNS,
  LUXOR_PHARAOH_PAIRS,
};
