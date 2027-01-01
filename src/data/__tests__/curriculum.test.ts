import { describe, expect, it } from 'vitest';
import {
  ALL_CURRICULUM_CARDS,
  CARD_BY_ID,
  GLYPH_SIGN_MAP,
  GLYPH_SIGNS,
  INSCRIPTION_COUNT,
  KARNAK_SENTENCE_COUNT,
  LUXOR_PHARAOH_PAIRS,
  WEST_BANK_SENTENCE_COUNT,
} from '../curriculum';
import { LUXOR_INSCRIPTIONS } from '../inscriptions';
import { ALL_KARNAK_SENTENCES, KARNAK_ROOMS } from '../karnakRooms';
import {
  ALL_WEST_BANK_ROOMS,
  ALL_WEST_BANK_SENTENCES,
  WEST_BANK_MONUMENTS,
} from '../westBankRooms';
import { extractSignIds } from '../layoutHelpers';

describe('Egyptological Curriculum & Unicode Integrity', () => {
  it('maps every GlyphSign to a single verified Unicode Egyptian Hieroglyph (U+13000..U+1342F)', () => {
    const seenIds = new Set<string>();

    for (const sign of GLYPH_SIGNS) {
      expect(seenIds.has(sign.id)).toBe(false);
      seenIds.add(sign.id);

      expect(sign.gardinerCode).toMatch(/^[A-Za-z]+\d+[A-Za-z]?$/);
      const chars = Array.from(sign.unicode);
      expect(chars).toHaveLength(1);

      const cp = chars[0]!.codePointAt(0)!;
      expect(cp).toBeGreaterThanOrEqual(0x13000);
      expect(cp).toBeLessThanOrEqual(0x1342f);
      expect(sign.meaning.length).toBeGreaterThan(0);
      expect(sign.mnemonic.length).toBeGreaterThan(10);
    }
  });

  it('has valid sign references across all curriculum cards across Tiers 1-6', () => {
    expect(ALL_CURRICULUM_CARDS.length).toBeGreaterThanOrEqual(110);
    const seenCardIds = new Set<string>();

    for (const card of ALL_CURRICULUM_CARDS) {
      expect(seenCardIds.has(card.id)).toBe(false);
      seenCardIds.add(card.id);

      const layoutIds = extractSignIds(card.layout);
      expect(layoutIds.length).toBeGreaterThan(0);

      for (const signId of layoutIds) {
        expect(
          GLYPH_SIGN_MAP[signId],
          `Card ${card.id} references unknown signId "${signId}"`
        ).toBeDefined();
      }

      for (const signId of card.componentSignIds) {
        expect(
          GLYPH_SIGN_MAP[signId],
          `Card ${card.id} componentSignIds references unknown "${signId}"`
        ).toBeDefined();
      }
    }
  });

  it('links all 53 Luxor Pharaohs, Consorts & Priest-Kings to valid cartouche cards', () => {
    expect(LUXOR_PHARAOH_PAIRS).toHaveLength(53);
    for (const pair of LUXOR_PHARAOH_PAIRS) {
      if (pair.prenomenCardId) {
        const prenomen = CARD_BY_ID[pair.prenomenCardId];
        expect(prenomen).toBeDefined();
        expect(prenomen?.kind).toBe('cartouche');
      }
      const nomen = CARD_BY_ID[pair.nomenCardId];
      expect(nomen).toBeDefined();
      expect(nomen?.kind).toBe('cartouche');
      expect(pair.luxorSites.length).toBeGreaterThan(0);
    }
  });

  it('validates all Tier 7 Luxor monument decoder inscriptions and clause options', () => {
    expect(LUXOR_INSCRIPTIONS.length).toBeGreaterThanOrEqual(8);
    expect(INSCRIPTION_COUNT).toBe(LUXOR_INSCRIPTIONS.length);

    for (const insc of LUXOR_INSCRIPTIONS) {
      expect(insc.clauses.length).toBeGreaterThanOrEqual(4);
      for (const clause of insc.clauses) {
        const signIds = extractSignIds(clause.layout);
        expect(signIds.length).toBeGreaterThan(0);
        for (const id of signIds) {
          expect(
            GLYPH_SIGN_MAP[id],
            `Inscription ${insc.id} clause ${clause.id} references unknown sign "${id}"`
          ).toBeDefined();
        }

        expect(clause.options).toHaveLength(4);
        expect(new Set(clause.options).size).toBe(4);
        expect(clause.options).toContain(clause.translation);
      }
    }
  });

  it('validates all 10 Karnak Temple Rooms and word-by-word sentence options', () => {
    expect(KARNAK_ROOMS).toHaveLength(10);
    expect(ALL_KARNAK_SENTENCES.length).toBeGreaterThanOrEqual(20);
    expect(KARNAK_SENTENCE_COUNT).toBe(ALL_KARNAK_SENTENCES.length);

    const seenSentenceIds = new Set<string>();
    for (const room of KARNAK_ROOMS) {
      expect(room.sentences.length).toBeGreaterThanOrEqual(2);

      for (const sentence of room.sentences) {
        expect(seenSentenceIds.has(sentence.id)).toBe(false);
        seenSentenceIds.add(sentence.id);
        expect(sentence.words.length).toBeGreaterThanOrEqual(5);

        for (const word of sentence.words) {
          const signIds = extractSignIds(word.layout);
          expect(signIds.length).toBeGreaterThan(0);
          for (const id of signIds) {
            expect(
              GLYPH_SIGN_MAP[id],
              `Karnak room ${room.id} sentence ${sentence.id} word ${word.id} references unknown sign "${id}"`
            ).toBeDefined();
          }

          expect(word.options).toHaveLength(4);
          expect(new Set(word.options).size).toBe(4);
          expect(word.options).toContain(word.meaning);
        }
      }
    }
  });

  it('validates all 35 Luxor West Bank Temples, Kings Valley, Queens Valley & Nobles Graves (105 rooms)', () => {
    expect(WEST_BANK_MONUMENTS).toHaveLength(35);
    expect(ALL_WEST_BANK_ROOMS).toHaveLength(105);
    expect(ALL_WEST_BANK_SENTENCES).toHaveLength(105);
    expect(WEST_BANK_SENTENCE_COUNT).toBe(ALL_WEST_BANK_SENTENCES.length);

    expect(
      WEST_BANK_MONUMENTS.filter((m) => m.category === 'kings-valley')
    ).toHaveLength(18);
    expect(
      WEST_BANK_MONUMENTS.filter((m) => m.category === 'queens-valley')
    ).toHaveLength(8);
    expect(
      WEST_BANK_MONUMENTS.filter((m) => m.category === 'mortuary-temple')
    ).toHaveLength(7);
    expect(
      WEST_BANK_MONUMENTS.filter((m) => m.category === 'artisan-noble-tomb')
    ).toHaveLength(2);

    const seenMonumentIds = new Set<string>();
    const seenSentenceIds = new Set<string>();
    for (const monument of WEST_BANK_MONUMENTS) {
      expect(seenMonumentIds.has(monument.id)).toBe(false);
      seenMonumentIds.add(monument.id);
      expect(monument.rooms).toHaveLength(3);

      for (const room of monument.rooms) {
        expect(room.sentences.length).toBeGreaterThanOrEqual(1);

        for (const sentence of room.sentences) {
          expect(seenSentenceIds.has(sentence.id)).toBe(false);
          seenSentenceIds.add(sentence.id);
          expect(sentence.words.length).toBeGreaterThanOrEqual(5);

          for (const word of sentence.words) {
            const signIds = extractSignIds(word.layout);
            expect(signIds.length).toBeGreaterThan(0);
            for (const id of signIds) {
              expect(
                GLYPH_SIGN_MAP[id],
                `West Bank site ${monument.id} room ${room.id} word ${word.id} references unknown sign "${id}"`
              ).toBeDefined();
            }

            expect(word.options).toHaveLength(4);
            expect(new Set(word.options).size).toBe(4);
            expect(word.options).toContain(word.meaning);
          }
        }
      }
    }
  });
});
