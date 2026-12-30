import type { MonumentInscription } from '../types/hieroglyph';
import { cartouche, g, h, v } from './layoutHelpers';

/**
 * Tier 7 — Multi-clause inscriptions modeled on real statues, obelisks, and temple walls in Luxor.
 * Used in the interactive Statue & Cartouche Decoder (supports LTR, mirrored RTL, and vertical columns).
 */
export const LUXOR_INSCRIPTIONS: MonumentInscription[] = [
  {
    id: 'luxor-colossus-ramesses2',
    title: 'Throne Pillar of Ramesses II',
    monument: 'Seated Granite Colossus of Ramesses II',
    site: 'Luxor Temple — First Pylon Entrance',
    defaultDirection: 'col-rtl',
    historicalContext:
      'Flanking the grand gateway of Luxor Temple sit massive black-and-rose granite colossi of Ramesses II. Notice how the statue to your left faces inward toward the doorway—so its hieroglyphs face RIGHT, meaning you read top-to-bottom and right-to-left!',
    clauses: [
      {
        id: 'c1',
        layout: h(v(g('M23'), g('X1')), v(g('L2'), g('X1'))),
        transliteration: 'nsw-bjtj',
        translation: 'The King of Upper and Lower Egypt',
        grammarNote: 'Sedge (South) & Bee (North) announce that the next cartouche is a Throne Name.',
        options: [
          'The King of Upper and Lower Egypt',
          'Son of Ra, Lord of Crowns',
          'An offering which the King gives',
          'Beloved of Amun-Ra, King of the Gods',
        ],
      },
      {
        id: 'c2',
        layout: v(g('V30'), g('N16'), g('N16')),
        transliteration: 'nb-tꜣwj',
        translation: 'Lord of the Two Lands',
        grammarNote: 'Basket nb stacked over two flat land bars (tꜣwj).',
        options: [
          'Lord of the Two Lands',
          'Ruler of Thebes (Luxor)',
          'The Good God of Karnak',
          'True of Voice in the West',
        ],
      },
      {
        id: 'c3',
        layout: cartouche(
          'prenomen',
          g('N5'),
          h(g('F12'), g('C10')),
          v(g('U21'), g('N35'), g('N5'))
        ),
        transliteration: 'wsr-mꜣꜥt-rꜥ stp-n-rꜥ',
        translation: 'Usermaatre Setepenre (Ramesses II)',
        grammarNote: 'Sun Ra honored first + User (jackal) + Maat + Setep-en-Ra (adze + wave + sun).',
        options: [
          'Usermaatre Setepenre (Ramesses II)',
          'Usermaatre Meryamun (Ramesses III)',
          'Nebmaatre (Amenhotep III)',
          'Menmaatre (Seti I)',
        ],
      },
      {
        id: 'c4',
        layout: h(g('G39'), g('N5')),
        transliteration: 'zꜣ-rꜥ',
        translation: 'Son of Ra',
        grammarNote: 'Duck + Sun introduces the pharaoh\'s Birth Cartouche.',
        options: [
          'Son of Ra',
          'Chosen of Ra',
          'Like Ra forever',
          'Soul of Ra',
        ],
      },
      {
        id: 'c5',
        layout: cartouche(
          'nomen',
          h(g('M17'), v(g('Y5'), g('N35')), g('N5')),
          g('U7'),
          h(g('F31'), g('S29'), g('M23'))
        ),
        transliteration: 'rꜥ-ms-sw mrj-jmn',
        translation: 'Ramesses, Beloved of Amun',
        grammarNote: 'Amun & Ra honored at the top, followed by Hoe (beloved) and Mes-s-sw (born of him).',
        options: [
          'Ramesses, Beloved of Amun',
          'Tutankhamun, Ruler of Luxor',
          'Ramesses, Ruler of Heliopolis',
          'Horemheb, Beloved of Amun',
        ],
      },
      {
        id: 'c6',
        layout: h(g('X8'), g('S34'), g('W19'), g('N5'), v(g('I10'), h(g('X1'), g('N17')))),
        transliteration: 'dj ꜥnḫ mj rꜥ ḏt',
        translation: 'Given life, like Ra, forever!',
        grammarNote: 'Gift-cone + Ankh ("given life") + Milk-jug + Sun ("like Ra") + Cobra-t-land ("forever").',
        options: [
          'Given life, like Ra, forever!',
          'He made this monument for eternity',
          'True of voice before Osiris',
          'Millions of years of festivals',
        ],
      },
    ],
  },
  {
    id: 'karnak-obelisk-hatshepsut',
    title: 'Granite Obelisk of Hatshepsut',
    monument: '29.5-Meter Rose Granite Obelisk of Hatshepsut',
    site: 'Karnak Temple — Between 4th and 5th Pylons',
    defaultDirection: 'col-ltr',
    historicalContext:
      'Carved from a single block of Aswan pink granite in just seven months, Hatshepsut\'s towering obelisk proclaims her divine legitimacy as female King of Upper and Lower Egypt and devotion to her father Amun-Ra.',
    clauses: [
      {
        id: 'c1',
        layout: h(g('R8'), g('F35')),
        transliteration: 'nṯr-nfr',
        translation: 'The Good God',
        grammarNote: 'Temple Flag + Nefer designates the reigning monarch.',
        options: [
          'The Good God',
          'The Great God',
          'King of the Gods',
          'Foremost of Noble Ladies',
        ],
      },
      {
        id: 'c2',
        layout: cartouche('prenomen', g('N5'), g('C10'), g('D28')),
        transliteration: 'mꜣꜥt-kꜣ-rꜥ',
        translation: 'Maatkare (Hatshepsut\'s Throne Name)',
        grammarNote: 'Sun Ra + Goddess Maat + Upraised Ka-arms ("Truth is the Vital Soul of Ra").',
        options: [
          'Maatkare (Hatshepsut\'s Throne Name)',
          'Nebmaatre (Amenhotep III\'s Throne Name)',
          'Menkheperre (Thutmose III\'s Throne Name)',
          'Aakheperkare (Thutmose I\'s Throne Name)',
        ],
      },
      {
        id: 'c3',
        layout: h(v(g('G39'), g('X1')), g('N5')),
        transliteration: 'zꜣt-rꜥ',
        translation: 'Daughter of Ra',
        grammarNote: 'Notice the feminine bread loaf 𓏏 tucked under the duck: zꜣt-rꜥ = "Daughter of Ra"!',
        options: [
          'Daughter of Ra',
          'Chosen of Ra',
          'Mother of the Gods',
          'Lord of the Two Lands',
        ],
      },
      {
        id: 'c4',
        layout: cartouche(
          'nomen',
          h(g('M17'), v(g('Y5'), g('N35'))),
          h(g('W9'), g('X1')),
          h(g('F4'), g('A50')),
          h(g('X1'), g('Z2'))
        ),
        transliteration: 'ẖnmt-jmn ḥꜣt-špswt',
        translation: 'United with Amun, Hatshepsut',
        grammarNote: 'Amun honored first + Jug khnemet + Lion forepart hat + Seated noble shepsut.',
        options: [
          'United with Amun, Hatshepsut',
          'Amenhotep, Ruler of Thebes',
          'Thutmose, Beautiful of Forms',
          'Nefertari, Beloved of Mut',
        ],
      },
      {
        id: 'c5',
        layout: h(g('M17'), v(g('Y5'), g('N35')), g('N5'), g('M23'), g('R8'), g('R8'), g('R8'), g('U7')),
        transliteration: 'mrj jmn-rꜥ nsw-nṯrw',
        translation: 'Beloved of Amun-Ra, King of the Gods',
        grammarNote: 'Amun-Ra + Sedge + Three Flags ("King of the Gods") + Hoe ("beloved").',
        options: [
          'Beloved of Amun-Ra, King of the Gods',
          'An offering to Osiris, Lord of Abydos',
          'He built Karnak, Most Select of Places',
          'Given all stability and dominion',
        ],
      },
    ],
  },
  {
    id: 'luxor-museum-sobek-amenhotep3',
    title: 'Calcite Dyad of Sobek & Amenhotep III',
    monument: 'Alabaster Statue of Crocodile God Sobek Blessing Amenhotep III',
    site: 'Luxor Museum — Ground Floor Masterpiece Gallery',
    defaultDirection: 'col-ltr',
    historicalContext:
      'One of the crown jewels of the Luxor Museum: the crocodile-headed god Sobek extends an ankh to a youthful Amenhotep III. Read the crisp hieroglyphs carved between them!',
    clauses: [
      {
        id: 'c1',
        layout: h(g('V30'), g('N28'), g('Z2')),
        transliteration: 'nb-ḫꜥw',
        translation: 'Lord of Crowns (Appearances)',
        grammarNote: 'Basket nb + Rising Sun kha + Plural strokes.',
        options: [
          'Lord of Crowns (Appearances)',
          'Lord of the Two Lands',
          'King of Upper and Lower Egypt',
          'Millions of Years',
        ],
      },
      {
        id: 'c2',
        layout: cartouche('prenomen', g('N5'), g('C10'), g('V30')),
        transliteration: 'nb-mꜣꜥt-rꜥ',
        translation: 'Nebmaatre ("Ra is Lord of Truth" — Amenhotep III)',
        grammarNote: 'Sun Ra + Goddess Maat + Basket Neb.',
        options: [
          'Nebmaatre ("Ra is Lord of Truth" — Amenhotep III)',
          'Nebkheperure (Tutankhamun)',
          'Maatkare (Hatshepsut)',
          'Menmaatre (Seti I)',
        ],
      },
      {
        id: 'c3',
        layout: cartouche(
          'nomen',
          h(g('M17'), v(g('Y5'), g('N35'))),
          v(g('R4'), h(g('X1'), g('Q3'))),
          h(g('S38'), g('R19'))
        ),
        transliteration: 'jmn-ḥtp ḥqꜣ-wꜣst',
        translation: 'Amenhotep, Ruler of Thebes (Luxor)',
        grammarNote: 'Amun + Hotep + Crook (heqa) + Plumed Waset Scepter (Luxor).',
        options: [
          'Amenhotep, Ruler of Thebes (Luxor)',
          'Tutankhamun, Ruler of Southern Heliopolis',
          'Ramesses, Ruler of Heliopolis',
          'Seti, Beloved of Ptah',
        ],
      },
      {
        id: 'c4',
        layout: h(g('S29'), g('D58'), g('V31'), g('I3'), g('U7')),
        transliteration: 'mrj sbk',
        translation: 'Beloved of Sobek',
        grammarNote: 'S-B-K + Crocodile (Sobek, honored first) + Hoe (mery = "beloved").',
        options: [
          'Beloved of Sobek',
          'Beloved of Anubis',
          'Beloved of Khonsu',
          'Beloved of Montu',
        ],
      },
      {
        id: 'c5',
        layout: h(g('X8'), g('S34'), g('R11'), g('S40'), g('V30')),
        transliteration: 'dj ꜥnḫ ḏd wꜣs nb',
        translation: 'Given all life, stability, and dominion',
        grammarNote: 'Give-cone + Ankh + Djed pillar + Was scepter + Basket ("all").',
        options: [
          'Given all life, stability, and dominion',
          'Like Ra in the horizon forever',
          'True of voice in the Great House',
          'King of Upper and Lower Egypt',
        ],
      },
    ],
  },
  {
    id: 'luxor-shrine-alexander',
    title: 'Bark Sanctuary of Alexander the Great',
    monument: 'Granite Bark Shrine Relief of Pharaoh Alexander',
    site: 'Luxor Temple — Inner Sanctuary Chambers',
    defaultDirection: 'ltr',
    historicalContext:
      'Deep inside Luxor Temple, Alexander the Great rebuilt Amenhotep III\'s sacred boat shrine and had himself carved in full Egyptian pharaonic regalia offering to Amun-Ra, with his Greek name spelled out in phonetic hieroglyphs.',
    clauses: [
      {
        id: 'c1',
        layout: h(v(g('M23'), g('X1')), v(g('L2'), g('X1'))),
        transliteration: 'nsw-bjtj',
        translation: 'King of Upper and Lower Egypt',
        grammarNote: 'Traditional dual kingship title adopted by Alexander upon entering Egypt in 332 BCE.',
        options: [
          'King of Upper and Lower Egypt',
          'Son of Ra',
          'Ruler of Foreign Lands',
          'The Great God',
        ],
      },
      {
        id: 'c2',
        layout: cartouche(
          'prenomen',
          v(g('U21'), g('N35'), g('N5')),
          h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
        ),
        transliteration: 'stp-n-rꜥ mrj-jmn',
        translation: 'Chosen of Ra, Beloved of Amun',
        grammarNote: 'Adze-wave-sun (Chosen of Ra) + Amun-hoe (Beloved of Amun).',
        options: [
          'Chosen of Ra, Beloved of Amun',
          'Powerful is the Truth of Ra',
          'Soul of Ra, Beloved of the Gods',
          'Lasting is the Manifestation of Ra',
        ],
      },
      {
        id: 'c3',
        layout: h(g('G39'), g('N5')),
        transliteration: 'zꜣ-rꜥ',
        translation: 'Son of Ra',
        grammarNote: 'Duck + Sun — Alexander visited Siwa Oasis to be hailed as divine son of Zeus-Amun/Ra!',
        options: [
          'Son of Ra',
          'Lord of the Two Lands',
          'Given Life',
          'Priest of Amun',
        ],
      },
      {
        id: 'c4',
        layout: cartouche(
          'nomen',
          h(g('G1'), g('E23')),
          h(g('V31'), g('S29')),
          h(g('M17'), g('N35')),
          v(g('D46'), g('D21'), g('S29'))
        ),
        transliteration: 'ꜣ-l-k-s-j-n-d-r-s',
        translation: 'Aleksandros (Alexander the Great)',
        grammarNote: 'Pure phonetic alphabet: Vulture (A) + Lion (L) + Basket (K) + Cloth (S) + Reed (I) + Wave (N) + Hand (D) + Mouth (R) + Cloth (S)!',
        options: [
          'Aleksandros (Alexander the Great)',
          'Ptolemaios (Ptolemy I)',
          'Amenhotep, Ruler of Luxor',
          'Horemheb, Horus in Festival',
        ],
      },
    ],
  },
  {
    id: 'karnak-akhmenu-thutmose3',
    title: 'Festival Hall Architrave of Thutmose III',
    monument: 'Sandstone Dedication Band in the Akhmenu',
    site: 'Karnak Temple — Eastern Festival Hall of Thutmose III',
    defaultDirection: 'rtl',
    historicalContext:
      'Along the tent-pole sandstone beams of Karnak\'s Akhmenu ("Most Glorious of Monuments"), long horizontal dedication bands record who built the hall and for which temple—often reading right-to-left!',
    clauses: [
      {
        id: 'c1',
        layout: cartouche('prenomen', g('N5'), g('Y5'), g('L1')),
        transliteration: 'mn-ḫpr-rꜥ',
        translation: 'Menkheperre (Thutmose III)',
        grammarNote: 'Sun Ra + Senet Board men + Scarab kheper.',
        options: [
          'Menkheperre (Thutmose III)',
          'Menmaatre (Seti I)',
          'Nebkheperure (Tutankhamun)',
          'Aakheperkare (Thutmose I)',
        ],
      },
      {
        id: 'c2',
        layout: h(v(g('D4'), g('N35'), g('I9')), g('G17'), v(g('Y5'), g('N35'), g('Z2'))),
        transliteration: 'jr.n.f m mnw.f',
        translation: 'He made (it) as his monument',
        grammarNote: 'Eye + n + viper ("he made") + Owl ("as") + Board + n + plural ("monument").',
        options: [
          'He made (it) as his monument',
          'An offering which the king gives',
          'Given all life and dominion',
          'In Regnal Year 23 of his majesty',
        ],
      },
      {
        id: 'c3',
        layout: h(g('N35'), g('M17'), v(g('Y5'), g('N35')), g('N5')),
        transliteration: 'n jmn-rꜥ',
        translation: 'For Amun-Ra',
        grammarNote: 'Wave n ("for / to") + Amun-Ra.',
        options: [
          'For Amun-Ra',
          'For Ptah of Memphis',
          'For Osiris, Lord of Eternity',
          'For Hathor of the West',
        ],
      },
      {
        id: 'c4',
        layout: h(g('G17'), g('M17'), v(g('Q3'), g('X1')), h(g('Q1'), g('Z2')), g('O49')),
        transliteration: 'm jpt-swt',
        translation: 'In Karnak ("Most Select of Places")',
        grammarNote: 'Owl m ("in") + Ipet-Sut (Karnak\'s ancient hieroglyphic name ending in thrones + city crossroads 𓊨𓏥𓊖)!',
        options: [
          'In Karnak ("Most Select of Places")',
          'In Heliopolis of the North',
          'In the Valley of the Kings',
          'In the Palace of Millions of Years',
        ],
      },
    ],
  },
  {
    id: 'medinet-habu-ramesses3',
    title: 'First Pylon Triumphal Frieze of Ramesses III',
    monument: 'Deeply Carved Sunk-Relief Pylon Inscription',
    site: 'Medinet Habu — West Bank of Luxor',
    defaultDirection: 'col-rtl',
    historicalContext:
      'Ramesses III ordered his stonecutters at Medinet Habu to carve his cartouches so deeply into the sandstone (so no future pharaoh could easily erase and usurp them!) that you can fit your whole hand inside the grooves.',
    clauses: [
      {
        id: 'c1',
        layout: h(v(g('M4'), g('X1')), g('O50'), g('Z1'), g('Z1'), g('Z1'), g('Z1'), g('Z1'), g('Z1'), g('Z1'), g('Z1')),
        transliteration: 'ḥꜣt-sp 8',
        translation: 'Regnal Year 8',
        grammarNote: 'Notched palm rib + threshing circle + 8 tally strokes = Year 8 (year of the famous Sea Peoples battle!).',
        options: [
          'Regnal Year 8',
          'Regnal Year 80',
          '8,000 Offerings',
          '800 Captives',
        ],
      },
      {
        id: 'c2',
        layout: cartouche(
          'prenomen',
          g('N5'),
          h(g('F12'), g('C10')),
          h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
        ),
        transliteration: 'wsr-mꜣꜥt-rꜥ mrj-jmn',
        translation: 'Usermaatre Meryamun (Ramesses III Throne Name)',
        grammarNote: 'Ends in Mery-Amun (no carpenter\'s adze!), confirming Ramesses III rather than Ramesses II.',
        options: [
          'Usermaatre Meryamun (Ramesses III Throne Name)',
          'Usermaatre Setepenre (Ramesses II Throne Name)',
          'Djeserkheperure Setepenre (Horemheb)',
          'Baenre Merynetjeru (Merenptah)',
        ],
      },
      {
        id: 'c3',
        layout: cartouche(
          'nomen',
          g('N5'),
          h(g('F31'), g('S29'), g('M23')),
          h(g('S38'), g('O28'))
        ),
        transliteration: 'rꜥ-ms-sw ḥqꜣ-jwnw',
        translation: 'Ramesses, Ruler of Heliopolis (Ramesses III)',
        grammarNote: 'Crook + Pillar (Heqa-Iunu) inside the second cartouche clinches the identification of Ramesses III!',
        options: [
          'Ramesses, Ruler of Heliopolis (Ramesses III)',
          'Ramesses, Beloved of Amun (Ramesses II)',
          'Thutmose, Shining Like Ra (Thutmose I)',
          'Amenhotep, Ruler of Thebes (Amenhotep III)',
        ],
      },
      {
        id: 'c4',
        layout: h(g('C11'), g('M4'), g('Z2')),
        transliteration: 'ḥḥ n rnpwt',
        translation: 'Millions of years (of rule)',
        grammarNote: 'Kneeling god Heh with raised arms (1,000,000) + Notched palm branch (years) + Plural.',
        options: [
          'Millions of years (of rule)',
          'One thousand lotus offerings',
          'Lord of the Two Horizons',
          'True of Voice in Thebes',
        ],
      },
    ],
  },
  {
    id: 'theban-tomb-offering-stela',
    title: 'Noble\'s Funerary Offering Formula',
    monument: 'Limestone Votive Stela & Seated Noble Statue',
    site: 'Tombs of the Nobles (Sheikh Abd el-Qurna) & Luxor Museum',
    defaultDirection: 'rtl',
    historicalContext:
      'Every non-royal tomb and private statue in Luxor opens with the "Hotep-di-nesu" offering prayer, magically sustaining the deceased with thousands of offerings for eternity whenever a visitor reads it aloud!',
    clauses: [
      {
        id: 'c1',
        layout: h(g('M23'), v(g('R4'), h(g('X1'), g('Q3'))), g('X8')),
        transliteration: 'ḥtp-dj-nsw',
        translation: 'An offering which the King gives',
        grammarNote: 'King sedge written first out of honor + Hotep mat + Di gift-cone.',
        options: [
          'An offering which the King gives',
          'The King of Upper and Lower Egypt',
          'He built this as his monument',
          'Beloved of the King of the Gods',
        ],
      },
      {
        id: 'c2',
        layout: h(g('Q1'), g('D4'), g('A40'), g('R8'), g('O29')),
        transliteration: 'wsjr nṯr-ꜥꜣ',
        translation: '(To) Osiris, the Great God',
        grammarNote: 'Throne + Eye + God (Osiris) + Flag + Great Column (the Great God).',
        options: [
          '(To) Osiris, the Great God',
          '(To) Isis, Queen of Magic',
          '(To) Ptah, Lord of Truth',
          '(To) Thoth, Lord of Hieroglyphs',
        ],
      },
      {
        id: 'c3',
        layout: h(g('M12'), g('X1'), g('M12'), g('S34')),
        transliteration: 'ḫꜣ m t ḫꜣ m ꜥnḫ',
        translation: 'A thousand of bread and a thousand of life/blessings',
        grammarNote: 'Lotus plant = 1,000 (kha)! Repeated before bread loaves, beer jars, oxen, fowl, and blessings.',
        options: [
          'A thousand of bread and a thousand of life/blessings',
          'Ten thousand gold collars of Karnak',
          'One hundred years of peace',
          'One million soldiers of Upper Egypt',
        ],
      },
      {
        id: 'c4',
        layout: h(v(g('Aa15'), g('D36')), g('P8')),
        transliteration: 'mꜣꜥ-ḫrw',
        translation: 'True of Voice (justified in the afterlife)',
        grammarNote: 'Plinth + Arm (maa = true) + Steering Oar (kheru = voice), following the tomb owner\'s name.',
        options: [
          'True of Voice (justified in the afterlife)',
          'Ruler of Southern Heliopolis',
          'Chosen of Ra forever',
          'Lord of Shining Crowns',
        ],
      },
    ],
  },
  {
    id: 'luxor-colonnade-tut-horemheb',
    title: 'Opet Procession Wall (Tutankhamun / Horemheb)',
    monument: 'Carved Sandstone Relief in the Processional Colonnade',
    site: 'Luxor Temple — Grand Colonnade of Amenhotep III & Tutankhamun',
    defaultDirection: 'ltr',
    historicalContext:
      'Walk along Luxor Temple\'s towering central colonnade and look closely at the cartouches on the Opet Festival barge scenes: Tutankhamun carved these exquisite reliefs, and Horemheb later chiseled his own name directly over young Tut\'s!',
    clauses: [
      {
        id: 'c1',
        layout: h(g('R8'), g('F35'), v(g('V30'), g('N16'), g('N16'))),
        transliteration: 'nṯr-nfr nb-tꜣwj',
        translation: 'The Good God, Lord of the Two Lands',
        grammarNote: 'Flag + Nefer ("The Good God") + Basket over dual Land strips ("Lord of the Two Lands").',
        options: [
          'The Good God, Lord of the Two Lands',
          'The Great God, King of the Gods',
          'Son of Ra, Lord of Crowns',
          'Anubis, Guardian of the Necropolis',
        ],
      },
      {
        id: 'c2',
        layout: cartouche('prenomen', g('N5'), g('L1'), g('Z2'), g('V30')),
        transliteration: 'nb-ḫprw-rꜥ',
        translation: 'Nebkheperure (Tutankhamun\'s original Throne Name)',
        grammarNote: 'Sun Ra + Scarab + 3 Plural Strokes + Basket Neb — still visible underneath where Horemheb recarved Djeserkheperure!',
        options: [
          'Nebkheperure (Tutankhamun\'s original Throne Name)',
          'Menkheperre (Thutmose III)',
          'Maatkare (Hatshepsut)',
          'Baenre (Merenptah)',
        ],
      },
      {
        id: 'c3',
        layout: h(g('G17'), g('W3'), g('O29'), g('N35'), g('M17'), v(g('Y5'), g('N35'))),
        transliteration: 'm ḥb ꜥꜣ n jmn',
        translation: 'In the Great Festival of Amun (Opet Festival)',
        grammarNote: 'Owl m ("in") + Festival basin heb + Great column aa + Wave n ("of") + Amun!',
        options: [
          'In the Great Festival of Amun (Opet Festival)',
          'In the Valley of the Kings tomb',
          'Chosen of Ptah and Hathor',
          'Regnal Year 10 of his majesty',
        ],
      },
      {
        id: 'c4',
        layout: h(g('X8'), g('S34'), g('W19'), g('N5')),
        transliteration: 'dj ꜥnḫ mj rꜥ',
        translation: 'Given life like Ra',
        grammarNote: 'Gift-cone + Ankh + Milk-jug + Sun Ra.',
        options: [
          'Given life like Ra',
          'Beloved of Mut and Khonsu',
          'True of Voice',
          'King of Upper and Lower Egypt',
        ],
      },
    ],
  },
];
