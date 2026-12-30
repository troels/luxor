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
import { LUXOR_INSCRIPTIONS } from './inscriptions';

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
    title: 'Core Monument Signs',
    shortTitle: 'Core Signs',
    description: '28 high-frequency biliterals, triliterals & determinatives (ankh, nefer, maat, kheper, waset...).',
    luxorPayoff: 'Recognize the building blocks inside almost every royal cartouche and statue relief.',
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
    title: 'Royal Titles & Statue Formulae',
    shortTitle: 'Titles & Blessings',
    description: '18 recurring phrases that frame cartouches ("King of Upper & Lower Egypt", "Son of Ra", "Given life like Ra forever").',
    luxorPayoff: 'Understand everything carved right before and right after a pharaoh\'s name on a statue.',
  },
  {
    tier: 5,
    title: 'Gods of Luxor & Egypt',
    shortTitle: 'Gods',
    description: '15 deities led by the Theban Triad (Amun-Ra, Mut, Khonsu) plus Osiris, Isis, Ptah, Hathor, Thoth & Sobek.',
    luxorPayoff: 'Identify which deity a temple shrine honors and read "Beloved of [God]" epithets.',
  },
  {
    tier: 6,
    title: 'Luxor Pharaoh Cartouches',
    shortTitle: 'Pharaohs',
    description: '22 Throne & Birth cartouches for 11 rulers across Luxor Temple, Karnak, Medinet Habu, Deir el-Bahari & Valley of the Kings.',
    luxorPayoff: 'Walk up to a colossus or obelisk and name the exact pharaoh who built—or usurped—it.',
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
  LUXOR_INSCRIPTIONS,
  LUXOR_PHARAOH_PAIRS,
};
