import type { CurriculumCard, PharaohPair } from '../types/hieroglyph';
import { cartouche, extractSignIds, g, h, v } from './layoutHelpers';

function makeCartoucheCard(
  card: Omit<CurriculumCard, 'tier' | 'kind' | 'componentSignIds'> & {
    componentSignIds?: string[];
  }
): CurriculumCard {
  return {
    ...card,
    tier: 6,
    kind: 'cartouche',
    componentSignIds: card.componentSignIds ?? extractSignIds(card.layout),
  };
}

// ============================================================================
// TIER 6 — LUXOR PHARAOH CARTOUCHES (Throne Names & Birth Names)
// ============================================================================
export const TIER6_CARTOUCHE_CARDS: CurriculumCard[] = [
  // 1. RAMESSES II
  makeCartoucheCard({
    id: 'cartouche-ramesses2-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('F12'), g('C10')),
      v(g('U21'), g('N35'), g('N5'))
    ),
    transliteration: 'wsr-mꜣꜥt-rꜥ stp-n-rꜥ',
    pronounce: 'Usermaatre Setepenre',
    meaning: 'Ramesses II (Throne Name)',
    subtitle: '"The Justice of Ra is Powerful, Chosen of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳, written first by honorific transposition!) + Jackal-neck User (𓄊 "powerful") + Goddess Maat (𓁦 "truth/justice") + Adze Setep (𓍉 "chosen") + Wave en (𓈖 "of") + Sun Ra (𓇳).',
    mnemonic:
      'Sun + Jackal-staff + Maat + ADZE TOOL (Chosen of Ra) = RAMESSES II! You will see this exact cartouche hundreds of times in Luxor.',
    luxorLocations: [
      'Luxor Temple First Pylon, Obelisk & Seated Colossi',
      'Karnak Great Hypostyle Hall',
      'The Ramesseum (West Bank)',
    ],
    spotterTip:
      '2-Second Rule vs. Ramesses III: Both start with Sun + Jackal + Maat, but Ramesses II ends with the Carpenter\'s Adze (𓍉𓈖𓇳 Setep-en-Re), while Ramesses III ends with Mery-Amun!',
  }),
  makeCartoucheCard({
    id: 'cartouche-ramesses2-nomen',
    layout: cartouche(
      'nomen',
      h(g('M17'), v(g('Y5'), g('N35')), g('N5')),
      g('U7'),
      h(g('F31'), g('S29'), g('M23'))
    ),
    transliteration: 'rꜥ-ms-sw mrj-jmn',
    pronounce: 'Ramesses Meryamun',
    meaning: 'Ramesses II (Birth Name)',
    subtitle: '"Ra is the One Who Bore Him, Beloved of Amun"',
    literalBreakdown:
      'Amun (𓇋𓏠𓈖) & Ra (𓇳) placed together at the top out of divine honor + Hoe Mery (𓌻 "beloved") + Fox-skins Mes (𓄟 "born") + Cloth s (𓋴) + Sedge sw (𓇓 "him").',
    mnemonic:
      'Amun & Ra at the top + Hoe ("beloved") + Three-tails Mes + s + Sedge ("Ra-mes-su, Mery-Amun") = RAMESSES II!',
    luxorLocations: [
      'Luxor Temple Courtyard & Colossi',
      'Karnak Hypostyle Hall',
      'Ramesseum fallen colossus ("Ozymandias")',
    ],
    spotterTip:
      'On monumental colossi, sculptors also love carving Amun (𓁩) and falcon-headed Ra (𓁛) as two seated gods facing each other at the top of the cartouche above 𓄟𓋴𓇓!',
  }),

  // 2. AMENHOTEP III
  makeCartoucheCard({
    id: 'cartouche-amenhotep3-prenomen',
    layout: cartouche('prenomen', g('N5'), g('C10'), g('V30')),
    transliteration: 'nb-mꜣꜥt-rꜥ',
    pronounce: 'Nebmaatre',
    meaning: 'Amenhotep III (Throne Name)',
    subtitle: '"Ra is the Lord of Truth (Maat)"',
    literalBreakdown:
      'Sun Ra (𓇳, written first out of honor) + Goddess Maat with feather (𓁦) + Basket Neb (𓎟 "Lord"). Read: Neb-Maat-Ra.',
    mnemonic:
      'Just THREE clean signs: Sun + Maat + Basket = NEB-MAAT-RA (Amenhotep III, builder of Luxor Temple\'s grand colonnade and the Colossi of Memnon)!',
    luxorLocations: [
      'Luxor Temple Grand Colonnade & Solar Court',
      'Colossi of Memnon (West Bank)',
      'Luxor Museum statues (Sobek dyad & sphinx)',
    ],
    spotterTip:
      'Don\'t confuse 3-sign Sun+Maat+Basket (Amenhotep III) with Sun+Scarab+3-Strokes+Basket (Neb-kheperu-Re = Tutankhamun)!',
  }),
  makeCartoucheCard({
    id: 'cartouche-amenhotep3-nomen',
    layout: cartouche(
      'nomen',
      h(g('M17'), v(g('Y5'), g('N35'))),
      v(g('R4'), h(g('X1'), g('Q3'))),
      h(g('S38'), g('R19'))
    ),
    transliteration: 'jmn-ḥtp ḥqꜣ-wꜣst',
    pronounce: 'Amenhotep Heqawaset',
    meaning: 'Amenhotep III (Birth Name)',
    subtitle: '"Amun is Satisfied, Ruler of Thebes (Luxor)"',
    literalBreakdown:
      'Amun (𓇋𓏠𓈖) + Offering Mat Hotep with t & p (𓊵𓏏𓊪) + Crook Heqa (𓋾 "Ruler") + Plumed Waset Scepter (𓋆 "Luxor/Thebes").',
    mnemonic:
      'Amun + Hotep + Crook & Luxor-scepter ("Ruler of Luxor") = AMENHOTEP III!',
    luxorLocations: [
      'Luxor Temple Inner Sanctuaries & Solar Court',
      'Luxor Museum Royal Cachette statues',
    ],
  }),

  // 3. HATSHEPSUT
  makeCartoucheCard({
    id: 'cartouche-hatshepsut-prenomen',
    layout: cartouche('prenomen', g('N5'), g('C10'), g('D28')),
    transliteration: 'mꜣꜥt-kꜣ-rꜥ',
    pronounce: 'Maatkare',
    meaning: 'Hatshepsut (Throne Name)',
    subtitle: '"Truth (Maat) is the Vital Soul (Ka) of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳, written first out of honor) + Goddess Maat (𓁦) + Upraised Ka Arms (𓂓 kꜣ). Read: Maat-Ka-Ra.',
    mnemonic:
      'Look up Karnak\'s tallest standing granite obelisk for those two UPRAISED ARMS (𓂓 Ka) beneath Sun + Maat = Queen HATSHEPSUT!',
    luxorLocations: [
      'Hatshepsut\'s Standing & Fallen Obelisks at Karnak',
      'Mortuary Temple of Hatshepsut at Deir el-Bahari',
      'Red Quartzite Chapel (Karnak Open-Air Museum)',
    ],
    spotterTip:
      '3-sign throne cartouche comparison: Sun+Maat+Basket (𓎟) = Amenhotep III; Sun+Maat+Upraised-Arms (𓂓) = Hatshepsut; Sun+Board(𓏠)+Maat = Seti I!',
  }),
  makeCartoucheCard({
    id: 'cartouche-hatshepsut-nomen',
    layout: cartouche(
      'nomen',
      h(g('M17'), v(g('Y5'), g('N35'))),
      h(g('W9'), g('X1')),
      h(g('F4'), g('A50')),
      h(g('X1'), g('Z2'))
    ),
    transliteration: 'ẖnmt-jmn ḥꜣt-špswt',
    pronounce: 'Khnemet-Amun Hatshepsut',
    meaning: 'Hatshepsut (Birth Name)',
    subtitle: '"United with Amun, Foremost of Noble Ladies"',
    literalBreakdown:
      'Amun (𓇋𓏠𓈖, honored first) + Stone Jug Khnemet (𓎸𓏏 "united with") + Lion Forepart Hat (𓄂 "foremost") + Seated Noble on Chair with plural (𓀻𓏏𓏥 "of noble ladies").',
    mnemonic:
      'Spot the LION FRONT + NOBLE ON CHAIR inside a cartouche = HAT-SHEPSUT ("Foremost of Noble Ladies")!',
    luxorLocations: ['Karnak Obelisks & Red Chapel', 'Deir el-Bahari Terraces'],
  }),

  // 4. THUTMOSE III
  makeCartoucheCard({
    id: 'cartouche-thutmose3-prenomen',
    layout: cartouche('prenomen', g('N5'), g('Y5'), g('L1')),
    transliteration: 'mn-ḫpr-rꜥ',
    pronounce: 'Menkheperre',
    meaning: 'Thutmose III (Throne Name)',
    subtitle: '"Lasting is the Manifestation of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳, written first) + Senet Game Board Men (𓏠 "lasting/enduring") + Scarab Beetle Kheper (𓆣 "manifestation").',
    mnemonic:
      'Sun + Game-Board + Scarab = MEN-KHEPER-RE (Thutmose III, Egypt\'s warrior pharaoh who built Karnak\'s Botanical Garden & Festival Hall)!',
    luxorLocations: [
      'Karnak Akhmenu Festival Hall & 6th/7th Pylons',
      'Karnak Sacred Lake Annals walls',
      'Luxor Museum green greywacke statue of Thutmose III',
    ],
    spotterTip:
      'Thutmose I has 4 signs (Sun + Great-column + Scarab + Ka-arms); Thutmose III has just 3 crisp signs: Sun + Senet-board + Scarab!',
  }),
  makeCartoucheCard({
    id: 'cartouche-thutmose3-nomen',
    layout: cartouche(
      'nomen',
      g('G26'),
      h(g('F31'), g('S29')),
      h(g('F35'), g('L1'), g('Z2'))
    ),
    transliteration: 'ḏḥwtj-ms nfr-ḫprw',
    pronounce: 'Djehutymes Neferkheperu',
    meaning: 'Thutmose III (Birth Name)',
    subtitle: '"Born of Thoth, Beautiful of Forms"',
    literalBreakdown:
      'Thoth Ibis on Standard (𓅝 ḏḥwtj) + Three Fox-skins Mes + s (𓄟𓋴 "born of") + Nefer + Scarab + Plural (𓄤𓆣𓏥 "beautiful of forms").',
    mnemonic:
      'Ibis + Birth-tails ("Thoth-mose") + Nefer-Scarab = THUTMOSE III!',
    luxorLocations: ['Karnak Central Sanctuary & Akhmenu', 'Deir el-Bahari'],
  }),
  makeCartoucheCard({
    id: 'cartouche-thutmose3-irenre',
    layout: cartouche(
      'prenomen',
      g('N5'),
      v(g('Y5'), g('N35')),
      g('L1'),
      v(g('D4'), g('N35')),
      g('N5')
    ),
    transliteration: 'mn-ḫpr-rꜥ jr-n-rꜥ',
    pronounce: 'Menkheperre Ir-en-Re',
    meaning: 'Thutmose III (Extended 7-Sign Cartouche — "Made by Ra")',
    subtitle: '"Lasting is the Manifestation of Ra, Made by Ra"',
    literalBreakdown:
      '7 signs with the Scarab dead center (#4 of 7): Sun Ra (𓇳) + Senet Board & Wave Men (𓏠/𓈖 "lasting") + Central Scarab Kheper (𓆣 "manifestation") + Eye Ir (𓁹 "made") + Wave en (𓈖 "by") + Sun Ra (𓇳).',
    mnemonic:
      'Count the 7 signs with the SCARAB (𓆣) right in the middle (#4 of 7): Sun + Board/Wave + SCARAB + Eye/Wave + Sun = MEN-KHEPER-RE IR-EN-RE ("Lasting is the Manifestation of Ra, Made by Ra")!',
    luxorLocations: [
      'Karnak 7th & 8th Pylon Obelisk Inscriptions',
      'Karnak Central Bark Chambers & 6th Pylon',
      'Deir el-Bahari Shrines',
    ],
    spotterTip:
      'Whenever royal sculptors needed Thutmose III\'s compact 3-sign Menkheperre (𓇳𓏠𓆣) to fill a tall monumental cartouche, they added Ir-en-Re (𓁹𓈖𓇳 "Made by Ra"), placing the Scarab right in the exact center of 7 glyphs!',
  }),

  // 5. TUTANKHAMUN
  makeCartoucheCard({
    id: 'cartouche-tutankhamun-prenomen',
    layout: cartouche('prenomen', g('N5'), g('L1'), g('Z2'), g('V30')),
    transliteration: 'nb-ḫprw-rꜥ',
    pronounce: 'Nebkheperure',
    meaning: 'Tutankhamun (Throne Name)',
    subtitle: '"Ra is the Lord of Manifestations"',
    literalBreakdown:
      'Sun Ra (𓇳, first) + Scarab Kheper (𓆣) + Three Plural Strokes (𓏥 = kheperu, "manifestations") + Basket Neb (𓎟 "Lord").',
    mnemonic:
      'Sun + Scarab + 3 Strokes + Basket = NEB-KHEPERU-RE (Tutankhamun\'s golden ring & Luxor Temple Opet relief cartouche)!',
    luxorLocations: [
      'Valley of the Kings Tomb KV62',
      'Luxor Temple Grand Colonnade Opet Festival walls (usurped over by Horemheb, with traces visible!)',
    ],
  }),
  makeCartoucheCard({
    id: 'cartouche-tutankhamun-nomen',
    layout: cartouche(
      'nomen',
      h(g('M17'), v(g('Y5'), g('N35'))),
      h(g('X1'), g('G43'), g('X1'), g('S34')),
      h(g('S38'), g('O28'), g('M26'))
    ),
    transliteration: 'twt-ꜥnḫ-jmn ḥqꜣ-jwnw-šmꜥw',
    pronounce: 'Tutankhamun Heqa-Iunu-Shemau',
    meaning: 'Tutankhamun (Birth Name)',
    subtitle: '"Living Image of Amun, Ruler of Southern Heliopolis (Luxor)"',
    literalBreakdown:
      'Amun (𓇋𓏠𓈖, placed at the top out of honor!) + Bread-Quail-Bread Tut (𓏏𓅱𓏏 "image") + Ankh (𓋹 "living") + Crook-Pillar-Southern-Sedge (𓋾𓉺𓇗 "Ruler of Southern Heliopolis [Luxor]").',
    mnemonic:
      'Amun sits at the top, followed by T-W-T + ANKH ("Tut-ankh-Amun") and "Ruler of Southern Pillar-City"!',
    luxorLocations: ['Valley of the Kings (KV62)', 'Karnak Sphinxes & Luxor Temple dyad statues'],
  }),

  // 6. SETI I
  makeCartoucheCard({
    id: 'cartouche-seti1-prenomen',
    layout: cartouche('prenomen', g('N5'), g('Y5'), g('C10')),
    transliteration: 'mn-mꜣꜥt-rꜥ',
    pronounce: 'Menmaatre',
    meaning: 'Seti I (Throne Name)',
    subtitle: '"Eternal / Established is the Justice of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Senet Game Board Men (𓏠 "established") + Seated Goddess Maat (𓁦 "justice/truth").',
    mnemonic:
      'Sun + Game-Board + Maat = MEN-MAAT-RE (Seti I, father of Ramesses II and creator of Karnak\'s delicate raised reliefs)!',
    luxorLocations: [
      'Karnak Great Hypostyle Hall (northern half & exterior battle walls)',
      'Valley of the Kings KV17 (longest & finest tomb)',
      'Mortuary Temple of Seti I at Qurna',
    ],
  }),
  makeCartoucheCard({
    id: 'cartouche-seti1-nomen',
    layout: cartouche(
      'nomen',
      h(v(g('Q3'), g('X1')), g('V28')),
      h(g('U7'), g('N35')),
      h(g('C7'), g('M17'), g('Z4'))
    ),
    transliteration: 'stj mr-n-ptḥ',
    pronounce: 'Seti Merenptah',
    meaning: 'Seti I (Birth Name)',
    subtitle: '"He of the God Seth, Beloved of Ptah"',
    literalBreakdown:
      'Ptah (𓊪𓏏𓎛, honored at top!) + Hoe & Wave Mer-en (𓌻𓈖 "beloved of") + Seated Seth God with reed & strokes (𓁣𓇋𓏭 Seti).',
    mnemonic:
      'Ptah at the top + "Beloved of" + Curved-snout Seth figure (or Osiris figure inside his tomb for pious respect!) = SETI I!',
    luxorLocations: ['Karnak Hypostyle Hall', 'Qurna Temple of Seti I', 'Tomb KV17'],
  }),

  // 7. RAMESSES III
  makeCartoucheCard({
    id: 'cartouche-ramesses3-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('F12'), g('C10')),
      h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
    ),
    transliteration: 'wsr-mꜣꜥt-rꜥ mrj-jmn',
    pronounce: 'Usermaatre Meryamun',
    meaning: 'Ramesses III (Throne Name)',
    subtitle: '"The Justice of Ra is Powerful, Beloved of Amun"',
    literalBreakdown:
      'Sun Ra (𓇳) + Jackal User (𓄊) + Maat (𓁦) + Amun (𓇋𓏠𓈖) + Hoe Mery (𓌻 "beloved").',
    mnemonic:
      'Starts like Ramesses II (Usermaatre), but ends with MERY-AMUN instead of Setepenre—and carved 15 cm deep into the walls of Medinet Habu!',
    luxorLocations: [
      'Medinet Habu (Mortuary Temple of Ramesses III — West Bank)',
      'Ramesses III Temple in Karnak First Courtyard',
      'Valley of the Kings KV11',
    ],
  }),
  makeCartoucheCard({
    id: 'cartouche-ramesses3-nomen',
    layout: cartouche(
      'nomen',
      g('N5'),
      h(g('F31'), g('S29'), g('M23')),
      h(g('S38'), g('O28'))
    ),
    transliteration: 'rꜥ-ms-sw ḥqꜣ-jwnw',
    pronounce: 'Ramesses Heqa-Iunu',
    meaning: 'Ramesses III (Birth Name)',
    subtitle: '"Ra Bore Him, Ruler of Heliopolis"',
    literalBreakdown:
      'Sun Ra (𓇳) + Birth-skins Mes + s + Sedge sw (𓄟𓋴𓇓) + Crook Heqa (𓋾 "Ruler") + Pillar Iunu (𓉺 "Heliopolis").',
    mnemonic:
      'Ramesses + CROOK & PILLAR (𓋾𓉺 Heqa-Iunu, instead of Mery-Amun) = RAMESSES III!',
    luxorLocations: ['Medinet Habu Pylons & Courtyards', 'Karnak Ramesses III Shrine'],
    spotterTip:
      'Ramesses II puts Mery-Amun in his 2nd cartouche; Ramesses III moves Mery-Amun to his 1st cartouche and puts Crook+Pillar (Heqa-Iunu) in his 2nd!',
  }),

  // 8. HOREMHEB
  makeCartoucheCard({
    id: 'cartouche-horemheb-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('D45'), g('L1'), g('Z2')),
      v(g('U21'), g('N35'), g('N5'))
    ),
    transliteration: 'ḏsr-ḫprw-rꜥ stp-n-rꜥ',
    pronounce: 'Djeserkheperure Setepenre',
    meaning: 'Horemheb (Throne Name)',
    subtitle: '"Holy are the Manifestations of Ra, Chosen of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Arm holding Sacred Wand Djeser (𓂦 "holy") + Scarab + Plural (𓆣𓏥 "manifestations") + Setep-en-Ra (𓍉𓈖𓇳 "chosen of Ra").',
    mnemonic:
      'Look for the BENT ARM WAVING A WAND (𓂦 Djeser) beside the Scarab = HOREMHEB (the general-turned-pharaoh who overwrote Tutankhamun\'s cartouches at Luxor Temple)!',
    luxorLocations: [
      'Karnak 2nd, 9th & 10th Pylons',
      'Luxor Temple Colonnade (carved directly over Tutankhamun\'s cartouches!)',
      'Valley of the Kings KV57',
    ],
  }),
  makeCartoucheCard({
    id: 'cartouche-horemheb-nomen',
    layout: cartouche(
      'nomen',
      h(g('M17'), v(g('Y5'), g('N35')), g('U7')),
      h(g('G5'), g('G17')),
      g('W3')
    ),
    transliteration: 'ḥr-m-ḥb mrj-jmn',
    pronounce: 'Horemheb Meryamun',
    meaning: 'Horemheb (Birth Name)',
    subtitle: '"Horus is in Festival, Beloved of Amun"',
    literalBreakdown:
      'Amun + Hoe (𓇋𓏠𓈖𓌻 "Beloved of Amun", honored first) + Falcon Horus (𓅃 ḥr) + Owl em (𓅓 "in") + Festival Bowl Heb (𓎱 "festival").',
    mnemonic:
      'Falcon (Horus) + Owl ("em") + Diamond Festival Basin ("heb") = HOR-EM-HEB!',
    luxorLocations: ['Karnak Southern Processional Avenue (9th & 10th Pylons)', 'Luxor Temple'],
  }),

  // 9. THUTMOSE I
  makeCartoucheCard({
    id: 'cartouche-thutmose1-prenomen',
    layout: cartouche('prenomen', g('N5'), h(g('O29'), g('L1')), g('D28')),
    transliteration: 'ꜥꜣ-ḫpr-kꜣ-rꜥ',
    pronounce: 'Aakheperkare',
    meaning: 'Thutmose I (Throne Name)',
    subtitle: '"Great is the Manifestation of the Soul (Ka) of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Great Column Aa (𓉻) + Scarab Kheper (𓆣) + Upraised Ka Arms (𓂓).',
    mnemonic:
      'Combines Thutmose\'s Scarab (𓆣) with his daughter Hatshepsut\'s Ka-arms (𓂓) plus Great (𓉻) = THUTMOSE I (his obelisk still stands beside hers in Karnak)!',
    luxorLocations: ['Standing Obelisk of Thutmose I at Karnak 4th Pylon'],
  }),
  makeCartoucheCard({
    id: 'cartouche-thutmose1-nomen',
    layout: cartouche(
      'nomen',
      g('G26'),
      h(g('F31'), g('S29')),
      h(g('N28'), g('W19'), g('N5'))
    ),
    transliteration: 'ḏḥwtj-ms ḫꜥ-mj-rꜥ',
    pronounce: 'Djehutymes Kha-mi-Ra',
    meaning: 'Thutmose I (Birth Name)',
    subtitle: '"Born of Thoth, Shining Like Ra"',
    literalBreakdown:
      'Thoth Ibis (𓅝) + Fox-skins Mes + s (𓄟𓋴 "born of") + Sunrise Mound Kha (𓈍 "appearing/shining") + Milk-jug Mi (𓏇 "like") + Sun Ra (𓇳).',
    mnemonic:
      'Thoth-mose + "Shining Like Ra" = THUTMOSE I!',
    luxorLocations: ['Karnak 4th & 5th Pylons & Standing Obelisk'],
  }),

  // 10. MERENPTAH
  makeCartoucheCard({
    id: 'cartouche-merenptah-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('G29'), g('N35')),
      h(g('U7'), g('R8'), g('R8'), g('R8'))
    ),
    transliteration: 'bꜣ-n-rꜥ mrj-nṯrw',
    pronounce: 'Baenre Merynetjeru',
    meaning: 'Merenptah (Throne Name)',
    subtitle: '"The Soul of Ra, Beloved of the Gods"',
    literalBreakdown:
      'Sun Ra (𓇳) + Stork Ba (𓅡 "soul") + Wave en (𓈖 "of") + Hoe Mery (𓌻 "beloved") + Three God Flags (𓊹𓊹𓊹 "of the gods").',
    mnemonic:
      'Stork Bird ("Ba") + Sun ("Soul of Ra") + Three Flags ("Beloved of the Gods") = MERENPTAH (13th son & successor of Ramesses II)!',
    luxorLocations: [
      'Karnak Cour de la Cachette Battle Wall',
      'Valley of the Kings KV8 (giant granite sarcophagus)',
      'Luxor Temple usurped statue bases',
    ],
  }),
  makeCartoucheCard({
    id: 'cartouche-merenptah-nomen',
    layout: cartouche(
      'nomen',
      h(v(g('Q3'), g('X1')), g('V28')),
      h(g('U7'), g('N35')),
      h(g('R4'), g('C10'))
    ),
    transliteration: 'mr-n-ptḥ ḥtp-ḥr-mꜣꜥt',
    pronounce: 'Merenptah Hotep-her-Maat',
    meaning: 'Merenptah (Birth Name)',
    subtitle: '"Beloved of Ptah, Joyous in Truth (Maat)"',
    literalBreakdown:
      'Ptah (𓊪𓏏𓎛, honored first) + Hoe & Wave Mer-en (𓌻𓈖 "beloved of") + Offering Mat Hotep (𓊵) + Goddess Maat (𓁦).',
    mnemonic:
      'P-T-Ḥ + Hoe-Wave ("Mer-en-Ptah") + Hotep-Maat = MERENPTAH!',
    luxorLocations: ['Valley of the Kings KV8', 'Karnak Cachette Wall', 'Mortuary Temple behind Colossi of Memnon'],
  }),

  // 11. ALEXANDER THE GREAT
  makeCartoucheCard({
    id: 'cartouche-alexander-prenomen',
    layout: cartouche(
      'prenomen',
      v(g('U21'), g('N35'), g('N5')),
      h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
    ),
    transliteration: 'stp-n-rꜥ mrj-jmn',
    pronounce: 'Setepenre Meryamun',
    meaning: 'Alexander the Great (Egyptian Throne Name)',
    subtitle: '"Chosen of Ra, Beloved of Amun"',
    literalBreakdown:
      'Carpenter\'s Adze + Wave + Sun (𓍉𓈖𓇳 "Chosen of Ra") + Amun + Hoe (𓇋𓏠𓈖𓌻 "Beloved of Amun").',
    mnemonic:
      'Alexander adopted traditional Egyptian titles—"Chosen of Ra, Beloved of Amun"—right beside his phonetic Greek name inside Luxor Temple!',
    luxorLocations: ['Bark Shrine of Alexander the Great (inner heart of Luxor Temple)'],
  }),
  makeCartoucheCard({
    id: 'cartouche-alexander-nomen',
    layout: cartouche(
      'nomen',
      h(g('G1'), g('E23')),
      h(g('V31'), g('S29')),
      h(g('M17'), g('N35')),
      v(g('D46'), g('D21'), g('S29'))
    ),
    transliteration: 'ꜣ-l-k-s-j-n-d-r-s',
    pronounce: 'Aleksindres (Alexander)',
    meaning: 'Alexander the Great (Birth Name — Spelled Alphabetically!)',
    subtitle: 'Sound it out letter by letter inside Luxor Temple!',
    literalBreakdown:
      'Vulture A (𓄿) + Lion L (𓃭) + Basket K (𓎡) + Cloth S (𓋴) + Reed I (𓇋) + Wave N (𓈖) + Hand D (𓂧) + Mouth R (𓂋) + Cloth S (𓋴)!',
    mnemonic:
      'Every Tier 1 alphabet sign pays off right here: A-L-K-S-I-N-D-R-S = ALEXANDER THE GREAT carved in pharaonic dress inside Luxor Temple!',
    luxorLocations: ['Bark Shrine of Alexander the Great (central chamber of Luxor Temple)'],
    spotterTip:
      'Whenever a cartouche starts with Vulture + Crouching Lion (𓄿𓃭 = A-L) or Stool + Loaf + Lion (𓊪𓏏𓃭 = P-T-O-L for Ptolemy at Karnak\'s Khonsu Gate!), it is a Macedonian/Greek ruler!',
  }),

  // 12. RAMESSES VI (KV9 — Valley of the Kings Masterpiece Ceiling!)
  makeCartoucheCard({
    id: 'cartouche-ramesses6-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('C10'), g('V30')),
      h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
    ),
    transliteration: 'nb-mꜣꜥt-rꜥ mrj-jmn',
    pronounce: 'Nebmaatre Meryamun',
    meaning: 'Ramesses VI (Throne Name — Tomb KV9)',
    subtitle: '"Ra is Lord of Truth, Beloved of Amun"',
    literalBreakdown:
      'Sun Ra (𓇳) + Goddess Maat (𓁦) + Basket Neb (𓎟) + Amun (𓇋𓏠𓈖) + Hoe Mery (𓌻 "beloved").',
    mnemonic:
      'Takes Amenhotep III\'s Nebmaatre and adds MERY-AMUN at the bottom = RAMESSES VI, owner of KV9\'s dazzling golden Sky-Goddess Nut ceiling in the Valley of the Kings!',
    luxorLocations: [
      'Valley of the Kings Tomb KV9 (Ramesses V & VI — central Valley)',
    ],
    spotterTip:
      'In KV9, look closely at the plaster: Ramesses VI carved Nebmaatre Meryamun right over his nephew Ramesses V\'s Usermaatre Sekheperenre!',
  }),
  makeCartoucheCard({
    id: 'cartouche-ramesses6-nomen',
    layout: cartouche(
      'nomen',
      h(g('N5'), g('F31'), g('S29'), g('M23')),
      h(g('M17'), v(g('Y5'), g('N35')), g('D2'), g('F23'), g('I9')),
      h(g('R8'), g('S38'), g('O28'))
    ),
    transliteration: 'rꜥ-ms-sw jmn-ḥr-ḫpš.f nṯr-ḥqꜣ-jwnw',
    pronounce: 'Ramesses Amun-her-khepeshef Netjer-heqa-Iunu',
    meaning: 'Ramesses VI (Birth Name — Tomb KV9)',
    subtitle: '"Ra Bore Him, Amun is Upon His Strong Arm, Divine Ruler of Heliopolis"',
    literalBreakdown:
      'Ramesses (𓇳𓄟𓋴𓇓) + Amun + Face her + Foreleg khepesh + Viper f (𓇋𓏠𓈖𓁷𓄗𓆑 "Amun is upon his strong sword-arm") + Flag-Crook-Pillar (𓊹𓋾𓉺 "God, Ruler of Heliopolis").',
    mnemonic:
      'Spot the Ox-Foreleg Sword-Arm (𓄗 khepesh) + God-Crook-Pillar inside a giant painted Ramesses cartouche = RAMESSES VI (KV9)!',
    luxorLocations: ['Valley of the Kings Tomb KV9 corridors & burial hall'],
  }),

  // 13. RAMESSES IV (KV2 — First Grand Open Tomb at Valley Entrance!)
  makeCartoucheCard({
    id: 'cartouche-ramesses4-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('S38'), g('C10')),
      h(g('U21'), g('N35'), g('M17'), v(g('Y5'), g('N35')))
    ),
    transliteration: 'ḥqꜣ-mꜣꜥt-rꜥ stp-n-jmn',
    pronounce: 'Heqamaatre Setepenamun',
    meaning: 'Ramesses IV (Throne Name — Tomb KV2)',
    subtitle: '"Ruler of Truth is Ra, Chosen of Amun"',
    literalBreakdown:
      'Sun Ra (𓇳) + Shepherd\'s Crook Heqa (𓋾 "Ruler") + Maat (𓁦) + Adze Setep + Wave en + Amun (𓍉𓈖𓇋𓏠𓈖 "Chosen of Amun").',
    mnemonic:
      'Spot the SHEPHERD\'S CROOK (𓋾 Heqa) + Maat right beneath the Sun Disk ("Heqa-maat-Re") = RAMESSES IV, whose wide open tomb KV2 greets you first at the Valley of the Kings entrance!',
    luxorLocations: [
      'Valley of the Kings Tomb KV2 (near main gate)',
      'Karnak Temple of Khonsu',
    ],
  }),
  makeCartoucheCard({
    id: 'cartouche-ramesses4-nomen',
    layout: cartouche(
      'nomen',
      h(g('M17'), v(g('Y5'), g('N35')), g('N5')),
      h(g('U7'), g('F31'), g('S29'), g('M23')),
      h(g('S38'), g('C10'))
    ),
    transliteration: 'rꜥ-ms-sw mrj-jmn ḥqꜣ-mꜣꜥt',
    pronounce: 'Ramesses Meryamun Heqamaat',
    meaning: 'Ramesses IV (Birth Name — Tomb KV2)',
    subtitle: '"Ra Bore Him, Beloved of Amun, Ruler of Truth"',
    literalBreakdown:
      'Amun & Ra honored at top + Hoe Mery + Birth-tails Mes-s-sw ("Ramesses Meryamun") + Crook & Maat (𓋾𓁦 "Ruler of Truth").',
    mnemonic:
      'Ramesses Meryamun + Crook & Maat (𓋾𓁦 Heqa-Maat) at the base = RAMESSES IV (KV2)!',
    luxorLocations: ['Valley of the Kings Tomb KV2 walls & giant rose-granite sarcophagus'],
  }),

  // 14. RAMESSES I (KV16 — Founder of the 19th Dynasty!)
  makeCartoucheCard({
    id: 'cartouche-ramesses1-prenomen',
    layout: cartouche('prenomen', g('N5'), g('Y5'), g('F9')),
    transliteration: 'mn-pḥtj-rꜥ',
    pronounce: 'Menpehtyre',
    meaning: 'Ramesses I (Throne Name — Tomb KV16)',
    subtitle: '"Established is the Strength of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Senet Game Board Men (𓏠 "established") + Fierce Leopard Head Pehty (𓄇 "strength/might").',
    mnemonic:
      '3 crisp signs: Sun + Game-Board + LEOPARD HEAD (𓄇) = MEN-PEHTY-RE (Ramesses I, grandfather of Ramesses II, in his vivid blue-grey KV16 burial chamber)!',
    luxorLocations: [
      'Valley of the Kings Tomb KV16 (beside Seti I KV17)',
      'Karnak Hypostyle Hall 2nd Pylon vestibule',
      'Qurna Temple of Seti I',
    ],
  }),
  makeCartoucheCard({
    id: 'cartouche-ramesses1-nomen',
    layout: cartouche('nomen', g('N5'), g('F31'), h(g('S29'), g('S29'))),
    transliteration: 'rꜥ-ms-sw',
    pronounce: 'Ramessu (Ramesses I)',
    meaning: 'Ramesses I (Birth Name — Tomb KV16)',
    subtitle: '"Ra is the One Who Bore Him"',
    literalBreakdown:
      'Sun Ra (𓇳) + Three Fox-skins Mes (𓄟 "born") + Two Folded Cloths s-s (𓋴𓋴).',
    mnemonic:
      'No extra epithets needed! When you see a clean, unadorned 4-sign cartouche of Sun + Birth-tails + Two S-cloths (𓇳𓄟𓋴𓋴), that is the original RAMESSES I!',
    luxorLocations: ['Valley of the Kings Tomb KV16 (painted walls around red granite sarcophagus)'],
  }),

  // 15. MENTUHOTEP II (11th Dynasty — Deir el-Bahari Unifier!)
  makeCartoucheCard({
    id: 'cartouche-mentuhotep2-prenomen',
    layout: cartouche('prenomen', g('N5'), g('V30'), h(g('P8'), g('X1'))),
    transliteration: 'nb-ḥpt-rꜥ',
    pronounce: 'Nebhepetre',
    meaning: 'Mentuhotep II (Throne Name)',
    subtitle: '"Pleased / Guided is the Lord Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Basket Neb (𓎟 "Lord") + Steering Oar hepet + Loaf t (𓊤𓏏 "rudder/course").',
    mnemonic:
      'Sun + Basket + Steering Oar = NEB-HEPET-RE (Mentuhotep II, the Theban founder of the Middle Kingdom whose terraced temple sits beside Hatshepsut\'s at Deir el-Bahari)!',
    luxorLocations: ['Mortuary Temple of Mentuhotep II at Deir el-Bahari'],
  }),
  makeCartoucheCard({
    id: 'cartouche-mentuhotep2-nomen',
    layout: cartouche(
      'nomen',
      h(v(g('Y5'), g('N35')), g('V13'), g('G43')),
      v(g('R4'), h(g('X1'), g('Q3')))
    ),
    transliteration: 'mnṯw-ḥtp',
    pronounce: 'Mentuhotep',
    meaning: 'Mentuhotep II (Birth Name)',
    subtitle: '"The War-God Montu is Satisfied"',
    literalBreakdown:
      'Montu (𓏠𓈖𓍿𓅱 mn-n-tj-w) + Offering Mat Hotep with t & p (𓊵𓏏𓊪 "is satisfied").',
    mnemonic:
      'Just like Amen-hotep ("Amun is satisfied"), MENTU-HOTEP honors Thebes\'s older falcon war god Montu!',
    luxorLocations: ['Deir el-Bahari (Bab el-Hosan)', 'Karnak Middle Kingdom blocks'],
  }),

  // 16. SENUSRET I (12th Dynasty — Karnak White Chapel!)
  makeCartoucheCard({
    id: 'cartouche-senusret1-prenomen',
    layout: cartouche('prenomen', g('N5'), g('L1'), g('D28')),
    transliteration: 'ḫpr-kꜣ-rꜥ',
    pronounce: 'Kheperkare',
    meaning: 'Senusret I / Sesostris I (Throne Name)',
    subtitle: '"The Ka-Soul of Ra Comes Into Being"',
    literalBreakdown:
      'Sun Ra (𓇳) + Scarab Beetle Kheper (𓆣) + Upraised Ka Arms (𓂓).',
    mnemonic:
      '3 ultra-crisp Middle Kingdom signs: Sun + Scarab + Ka-Arms = KHEPER-KA-RE, carved in jewel-like raised relief all over the White Chapel in Karnak\'s Open-Air Museum!',
    luxorLocations: ['White Chapel of Senusret I (Karnak Open-Air Museum)'],
  }),
  makeCartoucheCard({
    id: 'cartouche-senusret1-nomen',
    layout: cartouche('nomen', h(g('F12'), g('X1')), v(g('O34'), g('N35'))),
    transliteration: 'z-n-wsrt',
    pronounce: 'Senusret (Sesostris)',
    meaning: 'Senusret I (Birth Name)',
    subtitle: '"Man of the Powerful Goddess (Wosret)"',
    literalBreakdown:
      'Jackal-staff + t (𓄊𓏏 Wosret, honored first!) + Door-bolt z + Wave n (𓊃/𓈖 z-n = "man of").',
    mnemonic:
      'Jackal-staff + t + Door-bolt + Wave = SEN-USRET!',
    luxorLocations: ['White Chapel (Karnak Open-Air Museum)', 'Luxor Museum'],
  }),

  // 17. AHMOSE I (Founder of the 18th Dynasty!)
  makeCartoucheCard({
    id: 'cartouche-ahmose1-prenomen',
    layout: cartouche('prenomen', g('N5'), g('V30'), g('F9')),
    transliteration: 'nb-pḥtj-rꜥ',
    pronounce: 'Nebpehtyre',
    meaning: 'Ahmose I (Throne Name)',
    subtitle: '"Ra is the Lord of Strength"',
    literalBreakdown:
      'Sun Ra (𓇳) + Basket Neb (𓎟 "Lord") + Fierce Leopard Head Pehty (𓄇 "strength").',
    mnemonic:
      'Sun + Basket + LEOPARD HEAD = NEB-PEHTY-RE (Ahmose I, the Theban liberator who founded the New Kingdom! Compare Ramesses I: Board + Leopard = Menpehtyre).',
    luxorLocations: ['Karnak Tempest & Donation Stelae', 'Luxor Museum'],
  }),
  makeCartoucheCard({
    id: 'cartouche-ahmose1-nomen',
    layout: cartouche('nomen', g('N11'), h(g('F31'), g('S29'))),
    transliteration: 'jꜥḥ-ms',
    pronounce: 'Iahmes (Ahmose)',
    meaning: 'Ahmose I (Birth Name)',
    subtitle: '"Born of the Moon God (Iah)"',
    literalBreakdown:
      'Crescent Moon Iah (𓇹) + Three Fox-skins Mes + Cloth s (𓄟𓋴 "born of").',
    mnemonic:
      'CRESCENT MOON + Birth-tails = AH-MOSE ("Born of the Moon")—just like Ra-messes ("Born of Ra") and Thut-mose ("Born of Thoth")!',
    luxorLocations: ['Karnak 8th Pylon & Stelae', 'Luxor Museum'],
  }),

  // 18. QUEEN AHMOSE-NEFERTARI (Deified Patroness of the Theban Necropolis!)
  makeCartoucheCard({
    id: 'cartouche-ahmose-nefertari-nomen',
    layout: cartouche(
      'nomen',
      h(g('N11'), g('F31'), g('S29')),
      h(g('F35'), v(g('D21'), g('X1'))),
      h(g('M17'), g('D4'), g('B1'))
    ),
    transliteration: 'jꜥḥ-ms nfrt-jrj',
    pronounce: 'Ahmose-Nefertari',
    meaning: 'Queen Ahmose-Nefertari (Royal Cartouche)',
    subtitle: '"Born of the Moon, Beautiful Companion"',
    literalBreakdown:
      'Crescent Moon + Birth-tails (𓇹𓄟𓋴 Ahmose) + Nefer + r + t + Reed + Eye + Queen (𓄤𓂋𓏏𓇋𓁹𓁐 Nefertari).',
    mnemonic:
      'Moon-born (Ahmose) + Nefer-tari! Often painted with sacred black skin of resurrection in Deir el-Medina & Nobles\' tombs across Luxor\'s West Bank!',
    luxorLocations: ['Deir el-Medina Tombs', 'Tombs of the Nobles', 'Karnak'],
  }),

  // 19. AMENHOTEP I (Karnak Alabaster Chapel & Deir el-Medina Patron!)
  makeCartoucheCard({
    id: 'cartouche-amenhotep1-prenomen',
    layout: cartouche('prenomen', g('N5'), g('D45'), g('D28')),
    transliteration: 'ḏsr-kꜣ-rꜥ',
    pronounce: 'Djeserkare',
    meaning: 'Amenhotep I (Throne Name)',
    subtitle: '"Holy is the Ka-Soul of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Arm Brandishing Sacred Wand Djeser (𓂦 "holy") + Upraised Ka Arms (𓂓).',
    mnemonic:
      'Sun + Sacred Wand-Arm + Upraised Ka-Arms = DJESER-KA-RE (Amenhotep I, whose calcite bark shrine stands intact in Karnak\'s Open-Air Museum)!',
    luxorLocations: ['Alabaster Chapel of Amenhotep I (Karnak Open-Air Museum)', 'Deir el-Medina'],
  }),
  makeCartoucheCard({
    id: 'cartouche-amenhotep1-nomen',
    layout: cartouche(
      'nomen',
      h(g('M17'), v(g('Y5'), g('N35'))),
      v(g('R4'), h(g('X1'), g('Q3')))
    ),
    transliteration: 'jmn-ḥtp',
    pronounce: 'Amenhotep (I)',
    meaning: 'Amenhotep I (Birth Name)',
    subtitle: '"Amun is Satisfied"',
    literalBreakdown:
      'Amun (𓇋𓏠𓈖) + Offering Mat Hotep with t & p (𓊵𓏏𓊪)—clean and unadorned without later geographic epithets.',
    mnemonic:
      'Pure Amun + Hotep without "Heqa-Waset" or "Heqa-Iunu" = AMENHOTEP I, worshiped alongside his mother Ahmose-Nefertari by the Valley of the Kings workmen!',
    luxorLocations: ['Karnak Open-Air Museum', 'Deir el-Medina Tombs & Stelae'],
  }),

  // 20. THUTMOSE II (18th Dynasty — Karnak 4th Pylon!)
  makeCartoucheCard({
    id: 'cartouche-thutmose2-prenomen',
    layout: cartouche('prenomen', g('N5'), h(g('O29'), g('L1')), g('N35')),
    transliteration: 'ꜥꜣ-ḫpr-n-rꜥ',
    pronounce: 'Aakheperenre',
    meaning: 'Thutmose II (Throne Name)',
    subtitle: '"Great is the Form of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Great Column Aa (𓉻) + Scarab Kheper (𓆣) + Single Water Wave en (𓈖 "of").',
    mnemonic:
      'Spot the difference: Sun+Great+Scarab + KA-ARMS (𓂓) = Thutmose I; + WAVE (𓈖) = Thutmose II; + 3 STROKES (𓏥) = Amenhotep II!',
    luxorLocations: ['Karnak 4th Pylon & Open-Air Museum Festival Gate', 'Deir el-Bahari'],
  }),
  makeCartoucheCard({
    id: 'cartouche-thutmose2-nomen',
    layout: cartouche(
      'nomen',
      g('G26'),
      h(g('F31'), g('S29')),
      h(g('F35'), g('N28'))
    ),
    transliteration: 'ḏḥwtj-ms nfr-ḫꜥw',
    pronounce: 'Thutmose Neferkhau',
    meaning: 'Thutmose II (Birth Name)',
    subtitle: '"Born of Thoth, Beautiful of Crowns"',
    literalBreakdown:
      'Thoth Ibis (𓅝) + Birth-tails Mes + s (𓄟𓋴) + Nefer (𓄤) + Shining Sunrise Crown Kha (𓈍).',
    mnemonic:
      'Thutmose + Nefer-Kha ("Beautiful of Appearances/Crowns") = THUTMOSE II (husband of Hatshepsut and father of Thutmose III)!',
    luxorLocations: ['Karnak Open-Air Museum & 8th Pylon'],
  }),

  // 21. AMENHOTEP II (18th Dynasty — KV35 & Karnak!)
  makeCartoucheCard({
    id: 'cartouche-amenhotep2-prenomen',
    layout: cartouche('prenomen', g('N5'), h(g('O29'), g('L1')), g('Z2')),
    transliteration: 'ꜥꜣ-ḫprw-rꜥ',
    pronounce: 'Aakheperure',
    meaning: 'Amenhotep II (Throne Name — Tomb KV35)',
    subtitle: '"Great are the Manifestations of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Great Column Aa (𓉻) + Scarab Kheper (𓆣) + Three Plural Strokes (𓏥).',
    mnemonic:
      'Sun + Great Column + Scarab + 3 Plural Strokes = AA-KHEPERU-RE (Amenhotep II, athletic archer-king buried in KV35)!',
    luxorLocations: ['Karnak 8th Pylon & Festival Pavilion', 'Valley of the Kings KV35', 'Luxor Museum'],
  }),
  makeCartoucheCard({
    id: 'cartouche-amenhotep2-nomen',
    layout: cartouche(
      'nomen',
      h(g('M17'), v(g('Y5'), g('N35'))),
      v(g('R4'), h(g('X1'), g('Q3'))),
      h(g('R8'), g('S38'), g('O28'))
    ),
    transliteration: 'jmn-ḥtp nṯr-ḥqꜣ-jwnw',
    pronounce: 'Amenhotep Netjer-heqa-Iunu',
    meaning: 'Amenhotep II (Birth Name)',
    subtitle: '"Amun is Satisfied, Divine Ruler of Heliopolis"',
    literalBreakdown:
      'Amun (𓇋𓏠𓈖) + Hotep (𓊵𓏏𓊪) + God Flag + Crook + Pillar (𓊹𓋾𓉺 "God, Ruler of Heliopolis").',
    mnemonic:
      'Amenhotep II ends in God + Crook + Pillar (Heliopolis), whereas his son Amenhotep III ends in Crook + Plumed Waset Scepter (Luxor)!',
    luxorLocations: ['Karnak South Axis & Open-Air Museum', 'KV35'],
  }),

  // 22. THUTMOSE IV (18th Dynasty — KV43 & Karnak!)
  makeCartoucheCard({
    id: 'cartouche-thutmose4-prenomen',
    layout: cartouche('prenomen', g('N5'), g('Y5'), h(g('L1'), g('Z2'))),
    transliteration: 'mn-ḫprw-rꜥ',
    pronounce: 'Menkheperure',
    meaning: 'Thutmose IV (Throne Name — Tomb KV43)',
    subtitle: '"Lasting are the Manifestations of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Senet Game Board Men (𓏠) + Scarab Kheper (𓆣) + Three Plural Strokes (𓏥).',
    mnemonic:
      'Look closely for those THREE PLURAL STROKES (𓏥)! Without 3 strokes (Men-kheper-Re) = Thutmose III; WITH 3 strokes (Men-kheperu-Re) = his grandson THUTMOSE IV (Dream Stela king)!',
    luxorLocations: ['Sandstone Peristyle Court (Karnak Open-Air Museum)', 'Luxor Museum', 'KV43'],
  }),
  makeCartoucheCard({
    id: 'cartouche-thutmose4-nomen',
    layout: cartouche(
      'nomen',
      g('G26'),
      h(g('F31'), g('S29')),
      h(g('N28'), g('N28'), g('Z2'))
    ),
    transliteration: 'ḏḥwtj-ms ḫꜥ-ḫꜥw',
    pronounce: 'Thutmose Khakhau',
    meaning: 'Thutmose IV (Birth Name)',
    subtitle: '"Born of Thoth, Shining of Crowns"',
    literalBreakdown:
      'Thoth Ibis (𓅝) + Birth-tails Mes + s (𓄟𓋴) + Double Sunrise Crowns + Plural (𓈍𓈍𓏥 "Shining of Crowns").',
    mnemonic:
      'Thutmose + Double Rising-Sun Crowns = THUTMOSE IV!',
    luxorLocations: ['Karnak Open-Air Museum'],
  }),

  // 23. QUEEN TIYE (Great Royal Wife of Amenhotep III!)
  makeCartoucheCard({
    id: 'cartouche-tiye-nomen',
    layout: cartouche('nomen', g('X1'), g('U33'), h(g('M17'), g('M17')), g('B1')),
    transliteration: 'tjj',
    pronounce: 'Tiye',
    meaning: 'Queen Tiye (Great Royal Wife of Amenhotep III)',
    subtitle: 'Mother of Akhenaten & grandmother of Tutankhamun',
    literalBreakdown:
      'Bread Loaf t (𓏏) + Slender Pestle ti (𓍘) + Double Reed Leaves y (𓇋𓇋) + Seated Queen (𓁐).',
    mnemonic:
      'Short, regal phonetic cartouche: T + TI + Y = QUEEN TIYE, sculpted standing high beside Amenhotep III\'s legs on the Colossi of Memnon!',
    luxorLocations: ['Colossi of Memnon', 'Tomb of Kheruef (TT192)', 'Luxor Museum'],
  }),

  // 24. AKHENATEN (18th Dynasty — Luxor Museum Talatat Wall!)
  makeCartoucheCard({
    id: 'cartouche-akhenaten-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('F35'), g('L1'), g('Z2')),
      h(g('T21'), g('N35'), g('N5'))
    ),
    transliteration: 'nfr-ḫprw-rꜥ wꜥ-n-rꜥ',
    pronounce: 'Neferkheperure Waenre',
    meaning: 'Akhenaten / Amenhotep IV (Throne Name)',
    subtitle: '"Beautiful are the Forms of Ra, The Unique One of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Nefer + Scarab + Plural (𓄤𓆣𓏥) + Single-Barbed Harpoon Wa + Wave en + Sun Ra (𓌡𓈖𓇳 "Unique One of Ra").',
    mnemonic:
      'Spot the HARPOON (𓌡 Wa = "Unique One of Ra") below Nefer + Scarab = AKHENATEN on the painted talatat wall in the Luxor Museum!',
    luxorLocations: ['Luxor Museum Reconstructed Talatat Wall (from East Karnak)'],
  }),
  makeCartoucheCard({
    id: 'cartouche-akhenaten-nomen',
    layout: cartouche(
      'nomen',
      h(g('M17'), v(g('X1'), g('N35')), g('N5')),
      h(g('G25'), g('N35'))
    ),
    transliteration: 'ꜣḫ-n-jtn',
    pronounce: 'Akhenaten',
    meaning: 'Akhenaten (Adopted Name)',
    subtitle: '"Effective Spirit for the Aten"',
    literalBreakdown:
      'Aten (𓇋𓏏𓈖𓇳, honored first!) + Shaggy-Crested Ibis Akh (𓅜 "effective") + Wave en (𓈖 "for").',
    mnemonic:
      'Aten at the front + Crested Ibis Akh = AKH-EN-ATEN (replacing his outlawed birth name Amenhotep)!',
    luxorLocations: ['Luxor Museum Akhenaten Gallery', 'East Karnak Gempaaten blocks'],
  }),

  // 25. AY (18th Dynasty — KV62 Burial Wall & Tomb WV23!)
  makeCartoucheCard({
    id: 'cartouche-ay-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('L1'), g('L1'), g('Z2')),
      h(g('D4'), g('C10'))
    ),
    transliteration: 'ḫpr-ḫprw-rꜥ jr-mꜣꜥt',
    pronounce: 'Kheperkheperure Irmaat',
    meaning: 'Ay (Throne Name)',
    subtitle: '"Everlasting are the Manifestations of Ra, Who Does Maat"',
    literalBreakdown:
      'Sun Ra (𓇳) + Double Scarabs + Plural (𓆣𓆣𓏥) + Eye Ir ("who does") + Goddess Maat (𓁹𓁦).',
    mnemonic:
      'TWO SCARABS side by side + Eye & Maat = Pharaoh AY (shown wearing the leopard skin performing Tutankhamun\'s funeral rite on KV62\'s North Wall)!',
    luxorLocations: ['KV62 Tutankhamun Burial Wall', 'Western Valley Tomb WV23', 'Medinet Habu'],
  }),
  makeCartoucheCard({
    id: 'cartouche-ay-nomen',
    layout: cartouche(
      'nomen',
      h(g('R8'), v(g('M17'), g('X1'), g('I9'))),
      h(g('M17'), g('G1'), g('Z4'), g('A40'))
    ),
    transliteration: 'jt-nṯr ꜣj',
    pronounce: 'It-Netjer Ay',
    meaning: 'Ay (Birth Cartouche — "God\'s Father Ay")',
    subtitle: 'Kept his senior court title "God\'s Father" right inside his royal cartouche!',
    literalBreakdown:
      'God Flag + t + f (𓊹𓇋𓏏𓆑 jt-nṯr = "God\'s Father") + Reed + Vulture + Strokes (𓇋𓄿𓏭 Ay).',
    mnemonic:
      'The only pharaoh who put "God\'s Father" (𓊹𓏏𓆑) inside his birth cartouche before Vulture-Reed = AY!',
    luxorLocations: ['KV62 Tutankhamun Burial Wall', 'Western Valley WV23'],
  }),

  // 26. QUEEN NEFERTARI (19th Dynasty — QV66 & Luxor Temple Colossi!)
  makeCartoucheCard({
    id: 'cartouche-nefertari-nomen',
    layout: cartouche(
      'nomen',
      h(g('G14'), g('X1'), g('U7')),
      h(g('F35'), v(g('D21'), g('X1'))),
      h(g('M17'), g('D4'), g('Z4'), g('B1'))
    ),
    transliteration: 'nfrt-jrj mrjt-mwt',
    pronounce: 'Nefertari Meritmut',
    meaning: 'Queen Nefertari (Great Royal Wife of Ramesses II — QV66)',
    subtitle: '"Beautiful Companion, Beloved of Goddess Mut"',
    literalBreakdown:
      'Mother-Vulture Mut + Loaf + Hoe (𓅐𓏏𓌻 "Beloved of Mut", honored at the top!) + Nefer + r + t + Reed + Eye + Strokes + Queen (𓄤𓂋𓏏𓇋𓁹𓏭𓁐 Nefertari).',
    mnemonic:
      'Vulture Mut ("Beloved of Mut") at top + NEFER Lute (𓄤) = QUEEN NEFERTARI! Spot her beside Ramesses II\'s calves on Luxor Temple colossi and throughout her breathtaking tomb QV66!',
    luxorLocations: [
      'Valley of the Queens Tomb QV66',
      'Beside Ramesses II Colossi at Luxor Temple',
      'Ramesseum',
    ],
  }),

  // 27. SETI II (19th Dynasty — Karnak First Court Triple Shrine & KV15!)
  makeCartoucheCard({
    id: 'cartouche-seti2-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('F12'), g('L1'), g('Z2')),
      v(g('U21'), g('N35'), g('N5'))
    ),
    transliteration: 'wsr-ḫprw-rꜥ stp-n-rꜥ',
    pronounce: 'Userkheperure Setepenre',
    meaning: 'Seti II (Throne Name — Tomb KV15)',
    subtitle: '"Powerful are the Manifestations of Ra, Chosen of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Jackal-staff User (𓄊) + Scarab + Plural (𓆣𓏥) + Setep-en-Ra (𓍉𓈖𓇳).',
    mnemonic:
      'Swaps Maat in Ramesses II\'s cartouche for a SCARAB (User-KHEPERU-Re instead of User-MAAT-Re) = SETI II, builder of the sandstone Triple Bark Shrine right inside Karnak\'s entrance courtyard!',
    luxorLocations: ['Triple Bark Shrine of Seti II (Karnak First Court)', 'Valley of the Kings KV15'],
  }),
  makeCartoucheCard({
    id: 'cartouche-seti2-nomen',
    layout: cartouche(
      'nomen',
      h(g('M17'), v(g('Y5'), g('N35')), g('U7')),
      h(g('C7'), g('M17'), g('Z4'))
    ),
    transliteration: 'stj mr-n-jmn',
    pronounce: 'Seti Merenamun ( / Merenptah)',
    meaning: 'Seti II (Birth Name)',
    subtitle: '"He of Seth, Beloved of Amun / Ptah"',
    literalBreakdown:
      'Amun + Hoe (𓇋𓏠𓈖𓌻 "Beloved of Amun", or Ptah) + Seated Seth Deity with reed & strokes (𓁣𓇋𓏭 Seti).',
    mnemonic:
      'Pair this Seti cartouche with User-kheperu-Re (Jackal + Scarab) to distinguish Seti II from Seti I (Men-maat-Re)!',
    luxorLocations: ['Karnak First Courtyard Triple Shrine & Small Sphinxes', 'KV15'],
  }),

  // 28. FEMALE PHARAOH TAUSERT / TWOSRET (19th Dynasty — Open Tomb KV14!)
  makeCartoucheCard({
    id: 'cartouche-tausert-prenomen',
    layout: cartouche(
      'prenomen',
      h(g('G39'), g('X1'), g('N5')),
      h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
    ),
    transliteration: 'zꜣt-rꜥ mrjt-jmn',
    pronounce: 'Sitre Meryamun',
    meaning: 'Queen-Pharaoh Tausert / Twosret (Throne Name — KV14)',
    subtitle: '"Daughter of Ra, Beloved of Amun"',
    literalBreakdown:
      'Duck + Loaf t + Sun (𓅭𓏏𓇳 Sit-Ra = "Daughter of Ra") + Amun + Hoe (𓇋𓏠𓈖𓌻 "Beloved of Amun").',
    mnemonic:
      'Literally puts "DAUGHTER OF RA" (Duck + t + Sun) inside her throne cartouche = Female Pharaoh TAUSERT, builder of cavernous tomb KV14 in the Valley of the Kings!',
    luxorLocations: ['Valley of the Kings Tomb KV14 (one of the largest open tombs!)'],
  }),
  makeCartoucheCard({
    id: 'cartouche-tausert-nomen',
    layout: cartouche(
      'nomen',
      h(g('G14'), g('X1'), g('U21'), g('N35')),
      h(g('N16'), g('F12'), g('D21'), g('X1'))
    ),
    transliteration: 'tꜣ-wsrt stp-n-mwt',
    pronounce: 'Tausert Setepenmut',
    meaning: 'Queen-Pharaoh Tausert (Birth Name — KV14)',
    subtitle: '"The Powerful Lady, Chosen of Goddess Mut"',
    literalBreakdown:
      'Goddess Mut + Adze Setep + Wave en (𓅐𓏏𓍉𓈖 "Chosen of Mut") + Land ta + Jackal wsr + r + t (𓇾𓄊𓂋𓏏 Ta-Useret = "The Mighty Female One").',
    mnemonic:
      'Chosen of Vulture-Goddess MUT + Land & Jackal-staff (Ta-Useret) = TAUSERT!',
    luxorLocations: ['Valley of the Kings KV14'],
  }),

  // 29. RAMESSES V (20th Dynasty — Co-Owner of KV9!)
  makeCartoucheCard({
    id: 'cartouche-ramesses5-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('F12'), g('C10')),
      h(g('S29'), g('L1'), g('N35'), g('N5'))
    ),
    transliteration: 'wsr-mꜣꜥt-rꜥ sḫpr-n-rꜥ',
    pronounce: 'Usermaatre Sekheperenre',
    meaning: 'Ramesses V (Throne Name — Tomb KV9)',
    subtitle: '"Powerful is the Truth of Ra, Whom Ra Brought Into Being"',
    literalBreakdown:
      'Usermaatre (𓇳𓄊𓁦) + Cloth s + Scarab kheper + Wave en + Sun Ra (𓋴𓆣𓈖𓇳 "whom Ra created").',
    mnemonic:
      'In KV9\'s outer corridors, spot Usermaatre ending in Cloth + SCARAB (Se-kheper-en-Re) = RAMESSES V (before his uncle Ramesses VI took over the inner chambers)!',
    luxorLocations: ['Valley of the Kings Tomb KV9 (Ramesses V & VI)'],
  }),
  makeCartoucheCard({
    id: 'cartouche-ramesses5-nomen',
    layout: cartouche(
      'nomen',
      h(g('N5'), g('F31'), g('S29'), g('M23')),
      h(g('M17'), v(g('Y5'), g('N35')), g('D2'), g('F23'), g('I9'))
    ),
    transliteration: 'rꜥ-ms-sw jmn-ḥr-ḫpš.f',
    pronounce: 'Ramesses Amun-her-khepeshef',
    meaning: 'Ramesses V (Birth Name — Tomb KV9)',
    subtitle: '"Ra Bore Him, Amun is Upon His Strong Arm"',
    literalBreakdown:
      'Ramesses (𓇳𓄟𓋴𓇓) + Amun + Face her + Foreleg khepesh + Viper f (𓇋𓏠𓈖𓁷𓄗𓆑).',
    mnemonic:
      'Has Amun-her-khepeshef WITHOUT the "Netjer-heqa-Iunu" (God-Crook-Pillar) that Ramesses VI added!',
    luxorLocations: ['Valley of the Kings Tomb KV9'],
  }),

  // 30. RAMESSES IX (20th Dynasty — Open Tomb KV6 in Central Valley!)
  makeCartoucheCard({
    id: 'cartouche-ramesses9-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('F35'), g('D28')),
      v(g('U21'), g('N35'), g('N5'))
    ),
    transliteration: 'nfr-kꜣ-rꜥ stp-n-rꜥ',
    pronounce: 'Neferkare Setepenre',
    meaning: 'Ramesses IX (Throne Name — Tomb KV6)',
    subtitle: '"Beautiful is the Ka-Soul of Ra, Chosen of Ra"',
    literalBreakdown:
      'Sun Ra (𓇳) + Nefer Lute (𓄤) + Upraised Ka Arms (𓂓) + Setep-en-Ra (𓍉𓈖𓇳).',
    mnemonic:
      'Revives the ancient Old Kingdom name NEFER-KA-RE (Sun + Nefer + Ka-arms) + Chosen of Ra = RAMESSES IX, whose wide corridor tomb KV6 sits right across from KV62 in the Valley!',
    luxorLocations: ['Valley of the Kings Tomb KV6', 'Karnak 7th Pylon Eastern Wall'],
  }),
  makeCartoucheCard({
    id: 'cartouche-ramesses9-nomen',
    layout: cartouche(
      'nomen',
      h(g('M17'), v(g('Y5'), g('N35')), g('U7')),
      h(g('N5'), g('F31'), g('S29'), g('M23')),
      h(g('N28'), g('G17'), g('R19'))
    ),
    transliteration: 'rꜥ-ms-sw ḫꜥ-m-wꜣst mrr-jmn',
    pronounce: 'Ramesses Khaemwaset Mereramun',
    meaning: 'Ramesses IX (Birth Name — Tomb KV6)',
    subtitle: '"Ra Bore Him, Shining in Thebes (Luxor), Beloved of Amun"',
    literalBreakdown:
      'Beloved of Amun + Ramesses + Sunrise Kha + Owl em + Plumed Luxor Scepter Waset (𓈍𓅓𓋆 "Shining in Luxor/Thebes")!',
    mnemonic:
      'Look for Kha-em-WASET (Sunrise + Owl + Luxor Scepter = "Shining in Luxor") inside a Ramesses cartouche = RAMESSES IX (KV6)!',
    luxorLocations: ['Valley of the Kings Tomb KV6', 'Karnak'],
  }),

  // 31. TAHARQA (25th Dynasty Kushite Pharaoh — Karnak Giant Column!)
  makeCartoucheCard({
    id: 'cartouche-taharqa-prenomen',
    layout: cartouche(
      'prenomen',
      g('N5'),
      h(g('F35'), v(g('X1'), g('G17')), g('M9')),
      g('D43')
    ),
    transliteration: 'ḫwj-nfrtm-rꜥ',
    pronounce: 'Khuinefertemre',
    meaning: 'Taharqa (Throne Name)',
    subtitle: '"Nefertem and Ra Protect Him"',
    literalBreakdown:
      'Sun Ra (𓇳) + Nefertem with Lotus Blossom (𓄤𓏏𓅓𓆸) + Arm Wielding Royal Flail Khui (𓂤 "protects").',
    mnemonic:
      'Lotus-God Nefertem + Flail-Arm = TAHARQA, the great Nubian/Kushite pharaoh whose single 21-meter papyrus column towers over Karnak\'s First Courtyard!',
    luxorLocations: ['Kiosk of Taharqa (Karnak First Court)', 'Edifice of Taharqa by Karnak Sacred Lake'],
  }),
  makeCartoucheCard({
    id: 'cartouche-taharqa-nomen',
    layout: cartouche('nomen', g('X1'), g('O4'), g('D21'), g('N29')),
    transliteration: 't-h-r-q',
    pronounce: 'Taharqa',
    meaning: 'Taharqa (Birth Name — Spelled Phonetically!)',
    subtitle: '25th Dynasty King of Kush and Egypt',
    literalBreakdown:
      'Bread Loaf T (𓏏) + Courtyard H (𓉔) + Mouth R (𓂋) + Hill-Slope Q (𓈎)!',
    mnemonic:
      '4 simple Tier 1 alphabet letters: T-H-R-Q = TAHARQA! Walk right up to the giant lone column in Karnak\'s entrance court and sound it out!',
    luxorLocations: ['Karnak First Court Kiosk Column', 'Karnak Montu & Mut Temples'],
  }),

  // 32. PHILIP ARRHIDAEUS (Karnak Central Red Granite Bark Sanctuary!)
  makeCartoucheCard({
    id: 'cartouche-philip-prenomen',
    layout: cartouche(
      'prenomen',
      h(g('N5'), g('U21'), g('D28'), g('N35')),
      h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
    ),
    transliteration: 'stp-kꜣ-n-rꜥ mrj-jmn',
    pronounce: 'Setepkaenre Meryamun',
    meaning: 'Philip Arrhidaeus (Egyptian Throne Name)',
    subtitle: '"Chosen of the Ka of Ra, Beloved of Amun"',
    literalBreakdown:
      'Sun Ra + Adze Setep + Ka-arms + Wave en + Beloved of Amun.',
    mnemonic:
      'Half-brother and successor of Alexander the Great who rebuilt the polished pink-granite Sacred Boat Sanctuary at the very center of Karnak Temple!',
    luxorLocations: ['Red Granite Bark Sanctuary of Philip Arrhidaeus (Heart of Karnak)'],
  }),
  makeCartoucheCard({
    id: 'cartouche-philip-nomen',
    layout: cartouche(
      'nomen',
      h(g('Q3'), g('M17'), g('E23')),
      h(g('M17'), g('Q3'), g('G43'), g('S29'))
    ),
    transliteration: 'p-j-l-j-p-w-s',
    pronounce: 'Pilipos (Philip)',
    meaning: 'Philip Arrhidaeus (Birth Name — Spelled Alphabetically!)',
    subtitle: 'Sound out P-I-L-I-P-O-S at the center of Karnak!',
    literalBreakdown:
      'Stool P (𓊪) + Reed I (𓇋) + Lion L (𓃭) + Reed I (𓇋) + Stool P (𓊪) + Quail O/W (𓅱) + Cloth S (𓋴)!',
    mnemonic:
      'Stand before Karnak\'s central granite shrine and read the alphabet signs: P-I-L-I-P-O-S = PHILIP (Alexander\'s brother)!',
    luxorLocations: ['Central Granite Bark Sanctuary of Karnak Temple'],
  }),

  // 33. PTOLEMY (Karnak Monumental Khonsu Gate, Deir el-Medina & Upper Egypt!)
  makeCartoucheCard({
    id: 'cartouche-ptolemy-nomen',
    layout: cartouche(
      'nomen',
      h(v(g('Q3'), g('X1')), g('Z7'), g('E23')),
      h(g('Aa15'), g('M17'), g('Z4'), g('S29')),
      h(g('S34'), v(g('I10'), g('X1'), g('N17')), v(g('Q3'), g('X1')), g('V28'), g('U7'))
    ),
    transliteration: 'p-t-w-l-m-j-s ꜥnḫ-ḏt mrj-ptḥ',
    pronounce: 'Ptolemaios Ankh-djet Mery-Ptah',
    meaning: 'Ptolemy (Ptolemaic Royal Cartouche — Rosetta Stone Spelling!)',
    subtitle: '"Ptolemy, Living Forever, Beloved of Ptah"',
    literalBreakdown:
      'Stool P + Loaf T + Coil O/W + Lion L + Bar M + Reed-strokes Y + Cloth S (𓊪𓏏𓏲𓃭𓐝𓇋𓏭𓋴 = PTOLEMAIOS) + Ankh-Djet ("living forever") + Ptah-Hoe ("beloved of Ptah").',
    mnemonic:
      'The exact phonetic cartouche Champollion used to crack hieroglyphs on the Rosetta Stone! Read P-T-O-L-M-Y-S on Karnak\'s towering Khonsu Gateway (Bab el-Amara) & Deir el-Medina\'s Ptolemaic temple!',
    luxorLocations: [
      'Monumental Gateway of Ptolemy III (Bab el-Amara at Khonsu Temple, Karnak)',
      'Ptolemaic Temple of Hathor at Deir el-Medina',
      'Mut & Thoth Gates at Karnak & Medinet Habu',
    ],
  }),

  // 34. CLEOPATRA VII (Ptolemaic Queen — Dendera, Coptos & Theban Stelae!)
  makeCartoucheCard({
    id: 'cartouche-cleopatra-nomen',
    layout: cartouche(
      'nomen',
      h(g('N29'), g('E23'), g('M17'), g('Z7')),
      h(g('Q3'), g('G1'), v(g('D46'), g('D21'))),
      h(g('G1'), g('X1'))
    ),
    transliteration: 'q-l-j-w-p-ꜣ-d-r-ꜣ-t',
    pronounce: 'Qliopadrat (Cleopatra)',
    meaning: 'Cleopatra VII (Royal Cartouche — Spelled Alphabetically!)',
    subtitle: 'Famous phonetic cartouche paired with Ptolemy to decipher hieroglyphs',
    literalBreakdown:
      'Hill Q (𓈎) + Lion L (𓃭) + Reed I (𓇋) + Coil O (𓏲) + Stool P (𓊪) + Vulture A (𓄿) + Hand D + Mouth R (𓂧/𓂋) + Vulture A (𓄿) + Feminine Loaf T (𓏏)!',
    mnemonic:
      'Notice how Lion 𓃭 ("L"), Stool 𓊪 ("P"), and Vulture 𓄿 ("A") match Ptolemy & Alexander—spelling K-L-E-O-P-A-T-R-A letter by letter!',
    luxorLocations: ['Rear Exterior Wall of Dendera Temple (north of Luxor)', 'Karnak / Coptos Ptolemaic shrines'],
  }),
];

export const LUXOR_PHARAOH_PAIRS: PharaohPair[] = [
  {
    id: 'ramesses-2',
    rulerName: 'Ramesses II (Ramesses the Great)',
    dynasty: '19th Dynasty',
    reign: '1279–1213 BCE',
    prenomenCardId: 'cartouche-ramesses2-prenomen',
    nomenCardId: 'cartouche-ramesses2-nomen',
    luxorSites: ['Luxor Temple Pylon & Colossi', 'Karnak Hypostyle Hall', 'Ramesseum'],
    quickSpotterClue:
      'First cartouche has Jackal-staff (wsr) + Maat AND ends with Carpenter\'s Adze (stp-n-rꜥ). Second cartouche has Birth-tails (ms) + Beloved of Amun.',
  },
  {
    id: 'amenhotep-3',
    rulerName: 'Amenhotep III',
    dynasty: '18th Dynasty',
    reign: '1390–1352 BCE',
    prenomenCardId: 'cartouche-amenhotep3-prenomen',
    nomenCardId: 'cartouche-amenhotep3-nomen',
    luxorSites: ['Luxor Temple Colonnade & Solar Court', 'Colossi of Memnon', 'Luxor Museum'],
    quickSpotterClue:
      'Super compact 3-sign Throne Cartouche: Sun (𓇳) + Maat (𓁦) + Basket (𓎟). Birth Cartouche ends with Crook + Plumed Luxor Scepter ("Ruler of Thebes").',
  },
  {
    id: 'hatshepsut',
    rulerName: 'Hatshepsut',
    dynasty: '18th Dynasty',
    reign: '1479–1458 BCE',
    prenomenCardId: 'cartouche-hatshepsut-prenomen',
    nomenCardId: 'cartouche-hatshepsut-nomen',
    luxorSites: ['Karnak Towering Obelisk & Red Chapel', 'Deir el-Bahari Mortuary Temple'],
    quickSpotterClue:
      '3-sign Throne Cartouche ends with two UPRAISED ARMS (𓂓 Ka): Maat-Ka-Re. Birth Cartouche features Lion Forepart (𓄂) + Seated Noble (𓀻).',
  },
  {
    id: 'thutmose-3',
    rulerName: 'Thutmose III',
    dynasty: '18th Dynasty',
    reign: '1479–1425 BCE',
    prenomenCardId: 'cartouche-thutmose3-prenomen',
    nomenCardId: 'cartouche-thutmose3-nomen',
    luxorSites: ['Karnak Festival Hall (Akhmenu) & 6th/7th Pylons', 'Luxor Museum'],
    quickSpotterClue:
      '3-sign Throne Cartouche: Sun (𓇳) + Senet Board (𓏠) + Scarab (𓆣) = Men-kheper-Re. Birth Cartouche starts with the Curved-Beak Ibis of Thoth (𓅝).',
  },
  {
    id: 'thutmose-3-irenre',
    rulerName: 'Thutmose III (7-Sign Ir-en-Re Cartouche)',
    role: 'Extended Throne Cartouche',
    dynasty: '18th Dynasty',
    reign: '1479–1425 BCE',
    nomenCardId: 'cartouche-thutmose3-irenre',
    luxorSites: ['Karnak Obelisks & 6th/7th Pylon Columns', 'Deir el-Bahari'],
    quickSpotterClue:
      '7 symmetrical signs with the Scarab (𓆣) at #4 right in the middle: Sun (𓇳) + Board/Wave (𓏠𓈖) + SCARAB (𓆣) + Eye/Wave (𓁹𓈖) + Sun (𓇳) = "Menkheperre, Made by Ra"!',
  },
  {
    id: 'tutankhamun',
    rulerName: 'Tutankhamun',
    dynasty: '18th Dynasty',
    reign: '1332–1323 BCE',
    prenomenCardId: 'cartouche-tutankhamun-prenomen',
    nomenCardId: 'cartouche-tutankhamun-nomen',
    luxorSites: ['Valley of the Kings KV62', 'Luxor Temple Opet Walls & Dyad Statues'],
    quickSpotterClue:
      'Throne Cartouche has Sun + Scarab + 3 Plural Strokes + Basket (Neb-kheperu-Re). Birth Cartouche has Amun at top + T-W-T + Ankh (𓋹)!',
  },
  {
    id: 'seti-1',
    rulerName: 'Seti I',
    dynasty: '19th Dynasty',
    reign: '1290–1279 BCE',
    prenomenCardId: 'cartouche-seti1-prenomen',
    nomenCardId: 'cartouche-seti1-nomen',
    luxorSites: ['Karnak Hypostyle Hall (North)', 'Valley of the Kings KV17', 'Qurna Temple'],
    quickSpotterClue:
      '3-sign Throne Cartouche: Sun (𓇳) + Senet Board (𓏠) + Maat (𓁦) = Men-maat-Re. Birth Cartouche starts with P-T-Ḥ ("Beloved of Ptah") + Seth figure.',
  },
  {
    id: 'ramesses-3',
    rulerName: 'Ramesses III',
    dynasty: '20th Dynasty',
    reign: '1186–1155 BCE',
    prenomenCardId: 'cartouche-ramesses3-prenomen',
    nomenCardId: 'cartouche-ramesses3-nomen',
    luxorSites: ['Medinet Habu (deeply carved reliefs!)', 'Karnak First Court Temple', 'KV11'],
    quickSpotterClue:
      'Unlike Ramesses II, his 1st cartouche ends in Mery-Amun (no adze!) and his 2nd cartouche ends in Crook + Pillar (𓋾𓉺 Heqa-Iunu, "Ruler of Heliopolis").',
  },
  {
    id: 'horemheb',
    rulerName: 'Horemheb',
    dynasty: '18th Dynasty',
    reign: '1319–1292 BCE',
    prenomenCardId: 'cartouche-horemheb-prenomen',
    nomenCardId: 'cartouche-horemheb-nomen',
    luxorSites: ['Karnak 2nd, 9th & 10th Pylons', 'Luxor Temple Colonnade', 'KV57'],
    quickSpotterClue:
      'Throne Cartouche has the Arm Waving a Sacred Wand (𓂦 Djeser) beside the Scarab. Birth Cartouche has Horus Falcon (𓅃) + Owl (𓅓) + Festival Bowl (𓎱).',
  },
  {
    id: 'thutmose-1',
    rulerName: 'Thutmose I',
    dynasty: '18th Dynasty',
    reign: '1504–1492 BCE',
    prenomenCardId: 'cartouche-thutmose1-prenomen',
    nomenCardId: 'cartouche-thutmose1-nomen',
    luxorSites: ['Standing Obelisk at Karnak 4th Pylon'],
    quickSpotterClue:
      '4-sign Throne Cartouche: Sun + Great Column (𓉻) + Scarab (𓆣) + Upraised Ka Arms (𓂓) = Aa-kheper-ka-Re.',
  },
  {
    id: 'merenptah',
    rulerName: 'Merenptah',
    dynasty: '19th Dynasty',
    reign: '1213–1203 BCE',
    prenomenCardId: 'cartouche-merenptah-prenomen',
    nomenCardId: 'cartouche-merenptah-nomen',
    luxorSites: ['Karnak Cachette Wall', 'Valley of the Kings KV8', 'Luxor Temple bases'],
    quickSpotterClue:
      'Throne Cartouche features the tall Ba Stork Bird (𓅡 "Soul of Ra") + Three God Flags (𓊹𓊹𓊹). Birth Cartouche spells P-T-Ḥ + Beloved (Mer-en-Ptah).',
  },
  {
    id: 'alexander',
    rulerName: 'Alexander the Great',
    dynasty: 'Macedonian Dynasty',
    reign: '332–323 BCE',
    prenomenCardId: 'cartouche-alexander-prenomen',
    nomenCardId: 'cartouche-alexander-nomen',
    luxorSites: ['Alexander\'s Granite Bark Shrine inside Luxor Temple'],
    quickSpotterClue:
      'Birth Cartouche begins with Vulture (A) + Crouching Lion (L) + Basket (K) + Cloth (S) — spelling A-L-K-S-I-N-D-R-S phonetically!',
  },
  {
    id: 'ramesses-6',
    rulerName: 'Ramesses VI (Tomb KV9)',
    dynasty: '20th Dynasty',
    reign: '1145–1137 BCE',
    prenomenCardId: 'cartouche-ramesses6-prenomen',
    nomenCardId: 'cartouche-ramesses6-nomen',
    luxorSites: ['Valley of the Kings KV9 (Astronomical Ceiling of Nut)'],
    quickSpotterClue:
      'Throne Cartouche combines Neb-maat-Re (Sun + Maat + Basket) with Mery-Amun. Birth Cartouche includes the Ox-Foreleg Sword-Arm (𓄗 khepesh) + God-Crook-Pillar.',
  },
  {
    id: 'ramesses-4',
    rulerName: 'Ramesses IV (Tomb KV2)',
    dynasty: '20th Dynasty',
    reign: '1155–1149 BCE',
    prenomenCardId: 'cartouche-ramesses4-prenomen',
    nomenCardId: 'cartouche-ramesses4-nomen',
    luxorSites: ['Valley of the Kings KV2 (First Tomb by Main Entrance)', 'Karnak Khonsu Temple'],
    quickSpotterClue:
      'Spot the Shepherd\'s Crook (𓋾 Heqa) + Maat right under the Sun Disk ("Heqa-maat-Re, Chosen of Amun")!',
  },
  {
    id: 'ramesses-1',
    rulerName: 'Ramesses I (Tomb KV16)',
    dynasty: '19th Dynasty',
    reign: '1292–1290 BCE',
    prenomenCardId: 'cartouche-ramesses1-prenomen',
    nomenCardId: 'cartouche-ramesses1-nomen',
    luxorSites: ['Valley of the Kings KV16', 'Karnak 2nd Pylon', 'Qurna Seti I Temple'],
    quickSpotterClue:
      '3-sign Throne Cartouche ends with a Leopard Head (𓄇): Sun + Senet Board + Leopard Head = Men-pehty-Re. Birth Cartouche is a pure 4-sign Ra-mes-s-s!',
  },
  {
    id: 'nefertari',
    rulerName: 'Queen Nefertari (Tomb QV66)',
    role: 'Great Royal Wife',
    dynasty: '19th Dynasty',
    reign: '1279–1255 BCE',
    nomenCardId: 'cartouche-nefertari-nomen',
    luxorSites: ['Valley of the Queens QV66', 'Luxor Temple Ramesses II Colossi', 'Ramesseum'],
    quickSpotterClue:
      'Single royal cartouche starting with Vulture Mut + Hoe ("Beloved of Mut") above the Nefer Lute (𓄤) + Mouth + Eye!',
  },
  {
    id: 'senusret-1',
    rulerName: 'Senusret I / Sesostris I',
    dynasty: '12th Dynasty (Middle Kingdom)',
    reign: '1971–1926 BCE',
    prenomenCardId: 'cartouche-senusret1-prenomen',
    nomenCardId: 'cartouche-senusret1-nomen',
    luxorSites: ['White Chapel of Senusret I (Karnak Open-Air Museum)', 'Luxor Museum'],
    quickSpotterClue:
      '3-sign Throne Cartouche: Sun (𓇳) + Scarab (𓆣) + Upraised Ka-Arms (𓂓) = Kheper-ka-Re.',
  },
  {
    id: 'mentuhotep-2',
    rulerName: 'Mentuhotep II',
    dynasty: '11th Dynasty (Middle Kingdom)',
    reign: '2055–2004 BCE',
    prenomenCardId: 'cartouche-mentuhotep2-prenomen',
    nomenCardId: 'cartouche-mentuhotep2-nomen',
    luxorSites: ['Mortuary Temple next to Hatshepsut at Deir el-Bahari'],
    quickSpotterClue:
      'Throne Cartouche has Sun + Basket + Steering Oar (𓊤 Neb-hepet-Re). Birth Cartouche spells Montu + Hotep!',
  },
  {
    id: 'ahmose-1',
    rulerName: 'Ahmose I',
    dynasty: '18th Dynasty',
    reign: '1550–1525 BCE',
    prenomenCardId: 'cartouche-ahmose1-prenomen',
    nomenCardId: 'cartouche-ahmose1-nomen',
    luxorSites: ['Karnak Stelae & 8th Pylon', 'Luxor Museum'],
    quickSpotterClue:
      'Birth Cartouche starts with the Crescent Moon (𓇹) + Birth-tails (𓄟) = Ah-mose ("Born of the Moon"). Throne Cartouche has Sun + Basket + Leopard Head (𓄇).',
  },
  {
    id: 'ahmose-nefertari',
    rulerName: 'Queen Ahmose-Nefertari',
    role: 'Great Royal Wife',
    dynasty: '18th Dynasty',
    reign: '1550–1505 BCE',
    nomenCardId: 'cartouche-ahmose-nefertari-nomen',
    luxorSites: ['Deir el-Medina Tombs', 'Tombs of the Nobles', 'Karnak'],
    quickSpotterClue:
      'Combines Crescent Moon + Birth-tails (Ahmose) with Nefer + Eye + Queen (Nefertari) inside one cartouche!',
  },
  {
    id: 'amenhotep-1',
    rulerName: 'Amenhotep I',
    dynasty: '18th Dynasty',
    reign: '1525–1504 BCE',
    prenomenCardId: 'cartouche-amenhotep1-prenomen',
    nomenCardId: 'cartouche-amenhotep1-nomen',
    luxorSites: ['Alabaster Bark Chapel (Karnak Open-Air Museum)', 'Deir el-Medina'],
    quickSpotterClue:
      '3-sign Throne Cartouche: Sun + Sacred Wand-Arm (𓂦) + Upraised Ka-Arms (𓂓) = Djeser-ka-Re.',
  },
  {
    id: 'thutmose-2',
    rulerName: 'Thutmose II',
    dynasty: '18th Dynasty',
    reign: '1492–1479 BCE',
    prenomenCardId: 'cartouche-thutmose2-prenomen',
    nomenCardId: 'cartouche-thutmose2-nomen',
    luxorSites: ['Karnak 4th Pylon & Open-Air Museum', 'Deir el-Bahari'],
    quickSpotterClue:
      'Throne Cartouche has Sun + Great Column (𓉻) + Scarab + single Water Wave (𓈖) = Aa-kheper-en-Re.',
  },
  {
    id: 'amenhotep-2',
    rulerName: 'Amenhotep II (Tomb KV35)',
    dynasty: '18th Dynasty',
    reign: '1427–1400 BCE',
    prenomenCardId: 'cartouche-amenhotep2-prenomen',
    nomenCardId: 'cartouche-amenhotep2-nomen',
    luxorSites: ['Karnak 8th Pylon & Festival Pavilion', 'Valley of the Kings KV35', 'Luxor Museum'],
    quickSpotterClue:
      'Throne Cartouche has Sun + Great Column (𓉻) + Scarab + 3 Plural Strokes (𓏥) = Aa-kheperu-Re.',
  },
  {
    id: 'thutmose-4',
    rulerName: 'Thutmose IV (Tomb KV43)',
    dynasty: '18th Dynasty',
    reign: '1400–1390 BCE',
    prenomenCardId: 'cartouche-thutmose4-prenomen',
    nomenCardId: 'cartouche-thutmose4-nomen',
    luxorSites: ['Karnak Open-Air Museum Sandstone Court', 'Luxor Museum', 'KV43'],
    quickSpotterClue:
      'Looks just like Thutmose III (Sun + Senet Board + Scarab), PLUS 3 Plural Strokes (𓏥) = Men-kheperu-Re!',
  },
  {
    id: 'tiye',
    rulerName: 'Queen Tiye',
    role: 'Great Royal Wife',
    dynasty: '18th Dynasty',
    reign: '1390–1352 BCE',
    nomenCardId: 'cartouche-tiye-nomen',
    luxorSites: ['Colossi of Memnon', 'Luxor Museum', 'Tomb TT192'],
    quickSpotterClue:
      'Compact phonetic cartouche beside Amenhotep III: Bread Loaf t + Slender Pestle ti (𓍘) + Double Reeds (𓇋𓇋) + Queen!',
  },
  {
    id: 'akhenaten',
    rulerName: 'Akhenaten (Amenhotep IV)',
    dynasty: '18th Dynasty (Amarna)',
    reign: '1352–1336 BCE',
    prenomenCardId: 'cartouche-akhenaten-prenomen',
    nomenCardId: 'cartouche-akhenaten-nomen',
    luxorSites: ['Luxor Museum Painted Talatat Wall', 'East Karnak'],
    quickSpotterClue:
      'Throne Cartouche ends with the Harpoon (𓌡 Wa-en-Re = "Unique One of Ra"). Second Cartouche features Aten + Crested Ibis (𓅜 Akh-en-Aten).',
  },
  {
    id: 'ay',
    rulerName: 'Ay (Tomb WV23)',
    dynasty: '18th Dynasty',
    reign: '1323–1319 BCE',
    prenomenCardId: 'cartouche-ay-prenomen',
    nomenCardId: 'cartouche-ay-nomen',
    luxorSites: ['KV62 Tutankhamun Burial Wall', 'Western Valley WV23', 'Medinet Habu'],
    quickSpotterClue:
      'Throne Cartouche has TWO Scarabs (𓆣𓆣). Second Cartouche uniquely starts with "God\'s Father" (𓊹𓏏𓆑 It-Netjer)!',
  },
  {
    id: 'seti-2',
    rulerName: 'Seti II (Tomb KV15)',
    dynasty: '19th Dynasty',
    reign: '1200–1194 BCE',
    prenomenCardId: 'cartouche-seti2-prenomen',
    nomenCardId: 'cartouche-seti2-nomen',
    luxorSites: ['Karnak First Court Triple Bark Shrine', 'Valley of the Kings KV15'],
    quickSpotterClue:
      'Throne Cartouche pairs Jackal-staff User (𓄊) with a SCARAB (𓆣) instead of Maat: User-kheperu-Re!',
  },
  {
    id: 'tausert',
    rulerName: 'Tausert / Twosret (Tomb KV14)',
    role: 'Female Pharaoh',
    dynasty: '19th Dynasty',
    reign: '1191–1189 BCE',
    prenomenCardId: 'cartouche-tausert-prenomen',
    nomenCardId: 'cartouche-tausert-nomen',
    luxorSites: ['Valley of the Kings KV14'],
    quickSpotterClue:
      'Throne Cartouche starts with Duck + Loaf + Sun ("Daughter of Ra"). Birth Cartouche features Vulture Mut + Land & Jackal-staff!',
  },
  {
    id: 'ramesses-5',
    rulerName: 'Ramesses V (Tomb KV9)',
    dynasty: '20th Dynasty',
    reign: '1149–1145 BCE',
    prenomenCardId: 'cartouche-ramesses5-prenomen',
    nomenCardId: 'cartouche-ramesses5-nomen',
    luxorSites: ['Valley of the Kings KV9 (Outer Corridors)'],
    quickSpotterClue:
      'Usermaatre Throne Cartouche ends in Cloth s + Scarab + Wave + Sun (𓋴𓆣𓈖𓇳 Se-kheper-en-Re).',
  },
  {
    id: 'ramesses-9',
    rulerName: 'Ramesses IX (Tomb KV6)',
    dynasty: '20th Dynasty',
    reign: '1129–1111 BCE',
    prenomenCardId: 'cartouche-ramesses9-prenomen',
    nomenCardId: 'cartouche-ramesses9-nomen',
    luxorSites: ['Valley of the Kings KV6', 'Karnak 7th Pylon Wall'],
    quickSpotterClue:
      'Throne Cartouche has Nefer (𓄤) + Upraised Ka-Arms (𓂓): Nefer-ka-Re. Birth Cartouche includes Plumed Luxor Scepter (𓋆 Kha-em-Waset)!',
  },
  {
    id: 'taharqa',
    rulerName: 'Taharqa',
    dynasty: '25th Dynasty (Kushite)',
    reign: '690–664 BCE',
    prenomenCardId: 'cartouche-taharqa-prenomen',
    nomenCardId: 'cartouche-taharqa-nomen',
    luxorSites: ['Giant Kiosk Column in Karnak First Court', 'Karnak Sacred Lake Edifice'],
    quickSpotterClue:
      'Birth Cartouche is 4 pure phonetic signs: Bread T (𓏏) + Courtyard H (𓉔) + Mouth R (𓂋) + Hill Q (𓈎) = T-H-R-Q!',
  },
  {
    id: 'philip-arrhidaeus',
    rulerName: 'Philip Arrhidaeus',
    dynasty: 'Macedonian Dynasty',
    reign: '323–317 BCE',
    prenomenCardId: 'cartouche-philip-prenomen',
    nomenCardId: 'cartouche-philip-nomen',
    luxorSites: ['Central Red Granite Bark Sanctuary of Karnak'],
    quickSpotterClue:
      'Birth Cartouche spells P-I-L-I-P-O-S phonetically starting with Stool P (𓊪) + Reed I (𓇋) + Lion L (𓃭)!',
  },
  {
    id: 'ptolemy',
    rulerName: 'Ptolemy (Ptolemy III & Dynasty)',
    dynasty: 'Ptolemaic Dynasty',
    reign: '305–30 BCE',
    nomenCardId: 'cartouche-ptolemy-nomen',
    luxorSites: ['Karnak Khonsu Monumental Gate (Bab el-Amara)', 'Deir el-Medina Temple'],
    quickSpotterClue:
      'Starts with Stool P (𓊪) + Loaf T (𓏏) + Coil O (𓏲) + Lion L (𓃭) = P-T-O-L-M-Y-S (the Rosetta Stone key)!',
  },
  {
    id: 'cleopatra-7',
    rulerName: 'Cleopatra VII',
    role: 'Female Pharaoh',
    dynasty: 'Ptolemaic Dynasty',
    reign: '51–30 BCE',
    nomenCardId: 'cartouche-cleopatra-nomen',
    luxorSites: ['Dendera Temple Rear Wall (north of Luxor)', 'Coptos / Thebaid'],
    quickSpotterClue:
      'Starts with Hill Q/K (𓈎) + Crouching Lion L (𓃭) + Reed I + Coil O + Stool P + Vulture A = K-L-E-O-P-A-T-R-A!',
  },
];
