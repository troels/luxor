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
];
