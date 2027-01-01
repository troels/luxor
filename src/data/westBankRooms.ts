import type { WestBankMonument } from '../types/hieroglyph';
import { cartouche, g, h, v } from './layoutHelpers';
import { VALLEY_OF_THE_KINGS_TOMBS } from './valleyOfTheKingsRooms';
import { VALLEY_OF_THE_QUEENS_TOMBS } from './valleyOfTheQueensRooms';

/**
 * Complete Room-by-Room Luxor West Bank Temples & Tombs Sentence Corpus (Imentet Waset).
 * Combines:
 *  - 7 West Bank Mortuary Temples & Palaces (21 rooms)
 *  - All 18 Decorated Valley of the Kings Royal Tombs — East & West Valleys (54 rooms)
 *  - All 8 Decorated Valley of the Queens Royal Consort & Princely Tombs (24 rooms)
 *  - 2 Deir el-Medina Artisans & Sheikh Abd el-Qurna Nobles Complexes (6 rooms)
 * Total: 35 West Bank Monuments · 105 Distinct Rooms · 105 Word-by-Word Wall Sentences.
 */
const WEST_BANK_TEMPLES: (Omit<WestBankMonument, 'siteNumber'> & {
  siteNumber?: number;
})[] = [
  // ==========================================================================
  // SITE 1 — TEMPLE OF HATSHEPSUT AT DEIR EL-BAHARI (Djeser-Djeseru)
  // ==========================================================================
  {
    id: 'wb-hatshepsut-temple',
    siteNumber: 1,
    name: 'Temple of Hatshepsut (Deir el-Bahari)',
    egyptianName: 'Ḏsr-Ḏsrw ("Holy of Holies")',
    category: 'mortuary-temple',
    area: 'Deir el-Bahari Amphitheater Cliffs',
    rulers: 'Queen-Pharaoh Hatshepsut (18th Dynasty)',
    overview:
      'Set dramatically against vertical golden limestone cliffs directly opposite Karnak across the Nile, Hatshepsut’s three-terraced temple leads from painted colonnades of her Red Sea expedition and divine birth up into a cliff-cut sanctuary.',
    rooms: [
      {
        id: 'hat-punt-colonnade',
        roomOrder: 1,
        name: 'Middle Terrace — Punt Expedition Colonnade',
        egyptianName: 'Rwd n Pwnt ("Southern Portico of the Land of Punt")',
        atmosphere:
          'Ascending the central ramp to the left-hand (southern) colonnade, you see painted reliefs of sleek Egyptian sailing ships loading live potted myrrh trees, ebony, gold, and exotic Red Sea fish from the Land of Punt.',
        sentences: [
          {
            id: 'wb-hat-punt-1',
            title: 'Loading the Sailing Ships of Punt with Live Myrrh Trees',
            exactSpot: 'Middle Terrace, Southern Colonnade — center wall above the five-ship Red Sea fleet',
            defaultDirection: 'ltr',
            fullTranslation:
              'Loading the ships very heavily with marvels of the Land of Punt: live myrrh-incense trees and fine gold for Amun-Ra!',
            historicalNote:
              'Around 1470 BCE, Hatshepsut sent five 21-meter ships down the Red Sea to Punt (modern Eritrea/Somalia); the 31 live myrrh trees brought back in baskets were planted along the forecourt ramps of Deir el-Bahari.',
            words: [
              {
                id: 'w1',
                layout: h(g('D40'), g('P1'), g('Z2')),
                transliteration: 'ꜣṯp ꜥḥꜥw',
                pronounce: 'atjep ahau',
                meaning: 'Loading the sailing ships',
                partOfSpeech: 'Infinitive + Object',
                breakdown: 'Strong Arm ꜣṯp (𓂡 "loading heavily") + Sailing Ship & Plural Strokes ꜥḥꜥw (𓊛𓏥 "ships / fleet")!',
                options: [
                  'Loading the sailing ships',
                  'Smiting the rebel chariots',
                  'Closing the granite coffin',
                  'Plowing the wheat fields',
                ],
              },
              {
                id: 'w2',
                layout: h(g('G36'), g('D21'), g('X1'), g('G36'), g('D21'), g('X1')),
                transliteration: 'wrt wrt',
                pronounce: 'weret weret',
                meaning: 'very heavily (exceedingly)',
                partOfSpeech: 'Intensifier Adverb',
                breakdown: 'Doubled Swallow Bird wrt wrt (𓅨𓂋𓏏𓅨𓂋𓏏 "greatly, greatly" = "very heavily")!',
                options: [
                  'very heavily (exceedingly)',
                  'secretly at midnight',
                  'without any oars',
                  'in the first month',
                ],
              },
              {
                id: 'w3',
                layout: h(g('G17'), g('F35'), g('Z2'), g('N35'), v(g('Q3'), g('G43'), g('N35'), g('X1')), g('N25')),
                transliteration: 'm bjꜣwt n pwnt',
                pronounce: 'em biaut en Punt',
                meaning: 'with marvels of the Land of Punt:',
                partOfSpeech: 'Prepositional Phrase',
                breakdown: 'Owl m ("with") + Marvels (𓄤𓏥) + Wave n ("of") + Stool P + Quail W + Wave N + Loaf T + Three Foreign Hills (𓊪𓅱𓈖𓏏𓈉 = Punt)!',
                options: [
                  'with marvels of the Land of Punt:',
                  'with captive chiefs of Hatti:',
                  'with bricks from the delta:',
                  'with scrolls from the tomb:',
                ],
              },
              {
                id: 'w4',
                layout: h(g('M1'), g('Z2'), g('R7'), g('S34')),
                transliteration: 'ꜥntjw ꜥnḫ',
                pronounce: 'antiu ankh',
                meaning: 'live fragrant myrrh-incense trees',
                partOfSpeech: 'Botanical Treasure',
                breakdown: 'Leafy Trees + Plural (𓆭𓏥) + Fragrant Smoking Incense Bowl (𓊸 ꜥntjw/snṯr) + Ankh (𓋹 "living", i.e. live rooted trees)!',
                options: [
                  'live fragrant myrrh-incense trees',
                  'hundreds of bronze war helmets',
                  'four alabaster canopic jars',
                  'blocks of black basalt stone',
                ],
              },
              {
                id: 'w5',
                layout: h(g('S12'), g('F35'), g('N35'), g('M17'), v(g('Y5'), g('N35')), g('N5')),
                transliteration: 'nbw nfr n jmn-rꜥ',
                pronounce: 'nebu nefer en Amun-Ra',
                meaning: 'and fine gold for Amun-Ra!',
                partOfSpeech: 'Tribute + Deity',
                breakdown: 'Beaded Gold Collar nbw (𓋞 "gold") + Nefer (𓄤 "fine/pure") + Wave n ("for") + Amun-Ra (𓇋𓏠𓈖𓇳)!',
                options: [
                  'and fine gold for Amun-Ra!',
                  'and cold water for Sobek!',
                  'and arrows for Goddess Neith!',
                  'and barley for the horses!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'hat-birth-hathor',
        roomOrder: 2,
        name: 'Middle Terrace — Divine Birth & Hathor Chapel',
        egyptianName: 'Ḥwt-Ḥr Nbt-Ḏsrw ("Chapel of Cow-Goddess Hathor")',
        atmosphere:
          'Explore the northern Birth Colonnade and the southern Hathor Shrine, whose column capitals are carved with the gentle cow-eared face of Hathor nursing young Pharaoh Hatshepsut.',
        sentences: [
          {
            id: 'wb-hat-hathor-1',
            title: 'Hathor Nursing Queen-Pharaoh Hatshepsut',
            exactSpot: 'Inner pillared vestibule of the Hathor Chapel (south wing of Middle Terrace)',
            defaultDirection: 'rtl',
            fullTranslation:
              'Words spoken by Hathor, Lady of the Western Cliffs: "My beloved daughter Maatkare (Hatshepsut), I nurse you with all life and dominion!"',
            historicalNote:
              'Hathor was worshiped at Deir el-Bahari as the sacred cow emerging directly from the golden western mountain overhang to welcome both living kings and the dead.',
            words: [
              {
                id: 'w1',
                layout: h(g('I10'), g('S43'), v(g('M17'), g('N35')), g('O10'), g('X1')),
                transliteration: 'ḏd-mdw jn ḥwt-ḥr',
                pronounce: 'djed-medu in Hathor',
                meaning: 'Words spoken by Goddess Hathor,',
                partOfSpeech: 'Divine Speech Heading',
                breakdown: 'Words spoken by (𓆓𓌃𓇋𓈖) + Falcon inside Mansion Enclosure + Loaf t (𓉡𓏏 Ḥwt-Ḥr = "House of Horus", Hathor)!',
                options: [
                  'Words spoken by Goddess Hathor,',
                  'Words spoken by Anubis the Jackal,',
                  'Words spoken by Ptah of Memphis,',
                  'Words spoken by Montu of War,',
                ],
              },
              {
                id: 'w2',
                layout: h(v(g('V30'), g('X1')), g('R14')),
                transliteration: 'nbt jmntt',
                pronounce: 'nebet Imentet',
                meaning: 'Lady of the West (Western Cliffs):',
                partOfSpeech: 'Theban Cliff Title',
                breakdown: 'Basket + feminine Loaf t (𓎟𓏏 nbt = "Lady") + Feather-crowned West Standard jmntt (𓋿 "The West")!',
                options: [
                  'Lady of the West (Western Cliffs):',
                  'Ruler of the Northern Delta:',
                  'Scribe of the Royal Granary:',
                  'Commander of the Bowmen:',
                ],
              },
              {
                id: 'w3',
                layout: h(v(g('G39'), g('X1')), g('A1'), v(g('U7'), g('X1')), cartouche('prenomen', g('N5'), g('C10'), g('D28'))),
                transliteration: 'zꜣt.j mrjt mꜣꜥt-kꜣ-rꜥ',
                pronounce: 'sat-i merit Maatkare',
                meaning: '"My beloved daughter Maatkare (Hatshepsut),',
                partOfSpeech: 'Vocative + Cartouche',
                breakdown: 'Duck + t + Speaker (𓅭𓏏𓀀 "my daughter") + Hoe + t (𓌻𓏏 "beloved") + Sun + Maat + Ka-Arms (𓇳𓁦𓂓 Maatkare = Hatshepsut)!',
                options: [
                  '"My beloved daughter Maatkare (Hatshepsut),',
                  '"My fierce foe from Retjenu,',
                  '"O High Priest of Heliopolis,',
                  '"O Sailor of the Red Sea,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('S29'), g('N35'), g('W19'), g('A1'), v(g('X1'), g('N35'))),
                transliteration: 'snq(.j) ṯn',
                pronounce: 'seneq-i tjen',
                meaning: 'I nourish / nurse you',
                partOfSpeech: 'Verb + Pronoun',
                breakdown: 'Causative s + Wave n + Milk-Jug (𓋴𓈖𓏇 "nurse with divine milk") + Speaker .j ("I") + you!',
                options: [
                  'I nourish / nurse you',
                  'I weigh your silver',
                  'I sail your war-boat',
                  'I count your years',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('S34'), g('S40'), g('V30')),
                transliteration: 'm ꜥnḫ wꜣs nb',
                pronounce: 'em ankh was neb',
                meaning: 'with all life and dominion!"',
                partOfSpeech: 'Divine Blessing',
                breakdown: 'Owl m ("with") + Ankh (𓋹 "life") + Was Scepter (𓌀 "dominion/power") + Basket nb (𓎟 "all")!',
                options: [
                  'with all life and dominion!"',
                  'beneath the desert sand!"',
                  'until the moon sets!"',
                  'across the bitter lake!"',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'hat-upper-sanctuary',
        roomOrder: 3,
        name: 'Upper Terrace — Rock-Cut Sanctuary of Amun-Ra',
        egyptianName: 'Ḏsr-Ḏsrw n Jmn ("Inner Holy of Holies")',
        atmosphere:
          'Passing through the pink-granite portal at the rear of the Upper Terrace court, you step straight into the mountain itself—where Hatshepsut’s innermost bark sanctuary was hewn deep into the living cliff directly aligned with Karnak.',
        sentences: [
          {
            id: 'wb-hat-sanctuary-1',
            title: 'Granite Portal of the Rock-Cut Holy of Holies',
            exactSpot: 'Red granite doorway framing the central axial sanctuary on the Upper Terrace',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Dual King Maatkare (Hatshepsut): she made "Holy of Holies" (Djeser-Djeseru) for her father Amun, shining on the horizon forever!',
            historicalNote:
              'Once a year during the Beautiful Festival of the Valley, Amun-Ra’s sacred barque crossed the Nile from Karnak and climbed all three ramps to rest overnight inside this cliffside chamber.',
            words: [
              {
                id: 'w1',
                layout: h(v(g('M23'), g('X1')), v(g('L2'), g('X1')), cartouche('prenomen', g('N5'), g('C10'), g('D28'))),
                transliteration: 'nsw-bjtj mꜣꜥt-kꜣ-rꜥ',
                pronounce: 'nesu-bity Maatkare',
                meaning: 'The Dual King Maatkare (Hatshepsut):',
                partOfSpeech: 'Title + Throne Cartouche',
                breakdown: 'Sedge & Bee (𓇓𓏏𓆤𓏏 "King of Upper & Lower Egypt") + Maatkare (𓇳𓁦𓂓)—Hatshepsut claimed full masculine pharaonic titles!',
                options: [
                  'The Dual King Maatkare (Hatshepsut):',
                  'The Boy Pharaoh Tutankhamun:',
                  'The Vizier of Upper Egypt:',
                  'The Moon God Khonsu:',
                ],
              },
              {
                id: 'w2',
                layout: v(g('D4'), g('N35'), g('S29')),
                transliteration: 'jr.n.s',
                pronounce: 'ir-en-es',
                meaning: 'she made',
                partOfSpeech: 'Past Verb + Feminine Pronoun',
                breakdown: 'Eye jr (𓁹 "make") + past Wave .n (𓈖) + Folded Cloth .s (𓋴 "SHE"—spot feminine .s instead of masculine viper .f!)!',
                options: [
                  'she made',
                  'they feared',
                  'we sailed',
                  'it fell',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D45'), g('D45'), g('D45'), g('O1')),
                transliteration: 'ḏsr-ḏsrw',
                pronounce: 'Djeser-Djeseru',
                meaning: '"Holy of Holies" (Djeser-Djeseru)',
                partOfSpeech: 'Temple Name',
                breakdown: 'Three Sacred Wand-Arms ḏsr-ḏsrw (𓂦𓂦𓂦 "Sublime of Sublimes / Holy of Holies") + Temple Plan (𓉐)!',
                options: [
                  '"Holy of Holies" (Djeser-Djeseru)',
                  '"Field of Reeds" (Sekhet-Aaru)',
                  '"House of Life" (Per-Ankh)',
                  '"White Walls" (Memphis)',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N35'), v(g('M17'), g('X1'), g('S29')), g('M17'), v(g('Y5'), g('N35'))),
                transliteration: 'n jt.s jmn',
                pronounce: 'en it-es Amun',
                meaning: 'for her father Amun,',
                partOfSpeech: 'Recipient',
                breakdown: 'Wave n ("for") + jt.s (𓇋𓏏𓋴 "her father") + Amun (𓇋𓏠𓈖).',
                options: [
                  'for her father Amun,',
                  'against the Sea Peoples,',
                  'beside the crocodile pool,',
                  'for ten silver rings,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('N28'), g('G17'), g('N27'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'ḫꜥ m ꜣḫt ḏt',
                pronounce: 'kha em akhet djet',
                meaning: 'shining on the horizon forever!',
                partOfSpeech: 'Solar Closing',
                breakdown: 'Sunrise ḫꜥ (𓈍 "shining") + Owl m ("on") + Horizon Mountains ꜣḫt (𓈌) + Cobra-t-land ḏt (𓆓𓏏𓇿 "forever")!',
                options: [
                  'shining on the horizon forever!',
                  'hidden beneath the mudbrick!',
                  'sailing toward the Delta!',
                  'counting the winter grain!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // SITE 2 — MEDINET HABU (Mortuary Temple of Ramesses III)
  // ==========================================================================
  {
    id: 'wb-medinet-habu',
    siteNumber: 2,
    name: 'Medinet Habu — Temple of Ramesses III',
    egyptianName: 'Ḫnmt-Nḥḥ ("United with Eternity")',
    category: 'mortuary-temple',
    area: 'Southern West Bank · Medinet Habu',
    rulers: 'Ramesses III (20th Dynasty)',
    overview:
      'The best-preserved mortuary temple in Luxor—famous for hieroglyphs carved up to 15 cm deep into sandstone so no successor could ever usurp them, dramatic Sea Peoples naval battle reliefs, and vivid blue-and-gold painted ceilings.',
    rooms: [
      {
        id: 'mh-sea-peoples-wall',
        roomOrder: 1,
        name: 'Exterior North Wall — Sea Peoples Naval Battle',
        egyptianName: 'Sbꜣ n Nḫtw ("Wall of Naval Victories")',
        atmosphere:
          'Walk along the towering northern exterior wall outside the First Pylon to witness chaos carved in stone: capsized horned-helmet Sea Peoples ships entangled under a hail of arrows from Ramesses III!',
        sentences: [
          {
            id: 'wb-mh-sea-1',
            title: 'Ramesses III Defeating the Ships of the Sea Peoples',
            exactSpot: 'Exterior North Wall of Medinet Habu — above the Nile Delta naval battle scene',
            defaultDirection: 'rtl',
            fullTranslation:
              'Usermaatre-Meryamun (Ramesses III), the Mighty Bull, smiting the foreign lands who came in their ships; Amun grants victory to his sword-arm!',
            historicalNote:
              'In Year 8 (c. 1177 BCE), Bronze Age empires across the Mediterranean collapsed, yet Ramesses III ambushed and defeated the invading Sea Peoples fleet in the Nile Delta mouths.',
            words: [
              {
                id: 'w1',
                layout: cartouche(
                  'prenomen',
                  g('N5'),
                  h(g('F12'), g('C10')),
                  h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
                ),
                transliteration: 'wsr-mꜣꜥt-rꜥ mrj-jmn',
                pronounce: 'Usermaatre Meryamun',
                meaning: 'Usermaatre-Meryamun (Ramesses III),',
                partOfSpeech: 'Throne Cartouche',
                breakdown: 'Sun Ra + Jackal wsr + Maat + Amun & Hoe mrj-jmn ("Beloved of Amun", distinguishing Ramesses III from Ramesses II’s Adze)!',
                options: [
                  'Usermaatre-Meryamun (Ramesses III),',
                  'Nebpehtyre (Ahmose I),',
                  'Kheperkare (Senusret I),',
                  'Maatkare (Hatshepsut),',
                ],
              },
              {
                id: 'w2',
                layout: h(g('E1'), v(g('N35'), g('Aa1'), g('X1'), g('D40'))),
                transliteration: 'kꜣ-nḫt',
                pronounce: 'ka-nekhet',
                meaning: 'the Mighty Bull,',
                partOfSpeech: 'Warrior Epithet',
                breakdown: 'Bull kꜣ (𓃒) + n-ḫ-t + Strong Arm (𓈖𓐍𓏏𓂡 "mighty/victorious").',
                options: [
                  'the Mighty Bull,',
                  'the Humble Scribe,',
                  'the Silent Priest,',
                  'the Golden Lotus,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('A24'), g('N25'), g('Z2')),
                transliteration: 'ḥwj ḫꜣswt',
                pronounce: 'hui khasut',
                meaning: 'smiting the foreign lands',
                partOfSpeech: 'Participle + Object',
                breakdown: 'Smiting Man ḥwj (𓀜 "smiting") + Three Foreign Hills & Plural Strokes ḫꜣswt (𓈉𓏥 "foreign countries").',
                options: [
                  'smiting the foreign lands',
                  'planting the lotus pool',
                  'opening the silver shrine',
                  'reading the starry sky',
                ],
              },
              {
                id: 'w4',
                layout: h(g('M17'), g('M17'), g('D54'), g('G17'), g('P1'), g('Z2')),
                transliteration: 'jjw m dpt.sn',
                pronounce: 'iiu em depet-sen',
                meaning: 'who came in their sailing ships;',
                partOfSpeech: 'Relative Clause',
                breakdown: 'Reeds + Walking Legs jjw (𓇋𓇋𓂻 "who came") + Owl m ("in") + Sailing Ship + Plural (𓊛𓏥 "ships")!',
                options: [
                  'who came in their sailing ships;',
                  'who slept inside the tomb;',
                  'who baked bread for the feast;',
                  'who wove fine white linen;',
                ],
              },
              {
                id: 'w5',
                layout: h(g('X8'), g('M17'), v(g('Y5'), g('N35')), g('A24'), g('N35'), g('F23'), g('I9')),
                transliteration: 'dj jmn nḫt n ḫpš.f',
                pronounce: 'di Amun nekhet en khepesh-ef',
                meaning: 'Amun grants victory to his strong sword-arm!',
                partOfSpeech: 'Victory Clause',
                breakdown: 'Gives dj (𓏙) + Amun (𓇋𓏠𓈖) + Victory (𓀜) + Wave n ("to") + Foreleg Sword-Arm & Viper ḫpš.f (𓄗𓆑 "his strong arm")!',
                options: [
                  'Amun grants victory to his strong sword-arm!',
                  'Thoth counts the cattle in the field!',
                  'Nut arches across the ceiling!',
                  'Sobek swims in the southern river!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mh-second-festival-court',
        roomOrder: 2,
        name: 'Second Courtyard — Painted Sokar & Min Festival Portico',
        egyptianName: 'Wsḫt n Ḥbw ("Great Court of Festivals")',
        atmosphere:
          'Step into the Second Courtyard, where towering Osiride pillars and vivid original turquoise, red, and yellow ceiling paint frame panoramic processions of the harvest fertility god Min and falcon god Sokar!',
        sentences: [
          {
            id: 'wb-mh-festival-1',
            title: 'Festival Procession of Ramesses III & Fertility-God Min',
            exactSpot: 'Upper register of the north & east portico walls in the Second Courtyard',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Son of Ra, Ramesses-Ruler-of-Heliopolis, celebrating the great festival of Min-Amun in joy of heart, given millions of years!',
            historicalNote:
              'Notice how deep the cartouches are cut into these portico columns—you can sink your whole fingers into the hieroglyphs, and the sheltered soffits overhead still glow with 3,180-year-old Egyptian blue!',
            words: [
              {
                id: 'w1',
                layout: h(
                  g('G39'),
                  g('N5'),
                  cartouche(
                    'nomen',
                    g('N5'),
                    h(g('F31'), g('S29'), g('M23')),
                    h(g('S38'), g('O28'))
                  )
                ),
                transliteration: 'zꜣ-rꜥ rꜥ-ms-sw ḥqꜣ-jwnw',
                pronounce: 'Sa-Ra Ramesses Heqa-Iunu',
                meaning: 'The Son of Ra, Ramesses (Ruler of Heliopolis),',
                partOfSpeech: 'Title + Birth Cartouche',
                breakdown: 'Son of Ra (𓅭𓇳) + Ra-mes-su + Crook & Pillar ḥqꜣ-jwnw (𓋾𓉺 "Ruler of Heliopolis" = Ramesses III’s signature 2nd cartouche)!',
                options: [
                  'The Son of Ra, Ramesses (Ruler of Heliopolis),',
                  'The Son of Ra, Taharqa of Kush,',
                  'The Daughter of Ra, Hatshepsut,',
                  'The Son of Ra, Alexander,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D4'), g('W3'), g('O29')),
                transliteration: 'jrj ḥb ꜥꜣ',
                pronounce: 'iri heb aa',
                meaning: 'celebrating the great festival',
                partOfSpeech: 'Participle + Object',
                breakdown: 'Eye jrj (𓁹 "performing/celebrating") + Alabaster Festival Basin ḥb (𓎱 "festival") + Great Column ꜥꜣ (𓉻 "great").',
                options: [
                  'celebrating the great festival',
                  'digging the tomb corridor',
                  'sailing against the storm',
                  'breaking the clay seals',
                ],
              },
              {
                id: 'w3',
                layout: h(g('N35'), g('R22'), g('M17'), v(g('Y5'), g('N35'))),
                transliteration: 'n mnw-jmn',
                pronounce: 'en Min-Amun',
                meaning: 'of Fertility-God Min-Amun',
                partOfSpeech: 'Deity Genitive',
                breakdown: 'Wave n ("of") + Thunderbolt Emblem of God Min (𓋉 mnw) + Amun (𓇋𓏠𓈖) = Min-Amun, lord of harvest renewal!',
                options: [
                  'of Fertility-God Min-Amun',
                  'of Crocodile-God Sobek',
                  'of Scorpion-Goddess Selket',
                  'of Jackal-God Anubis',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), v(g('F40'), g('X1')), g('F34')),
                transliteration: 'm ꜣwt-jb',
                pronounce: 'em aut-ib',
                meaning: 'in joy of heart,',
                partOfSpeech: 'Idiom',
                breakdown: 'Owl m ("in") + Spine ꜣwt + Heart jb (𓄫𓏏𓄣 "expansion of heart" = joy)!',
                options: [
                  'in joy of heart,',
                  'in fear of darkness,',
                  'with empty hands,',
                  'on the desert road,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('X8'), g('C11'), g('G17'), v(g('M4'), g('X1'), g('Z2'))),
                transliteration: 'dj ḥḥ m rnpwt',
                pronounce: 'di heh em renput',
                meaning: 'given millions of years!',
                partOfSpeech: 'Royal Blessing',
                breakdown: 'Gift-Cone dj (𓏙 "given") + Million-God Heh ḥḥ (𓁨 "millions") + Owl m ("of") + Notched Year-Branches rnpwt (𓆳𓏏𓏥 "years")!',
                options: [
                  'given millions of years!',
                  'found fallen into ruin!',
                  'under three cubits of sand!',
                  'beside the western marsh!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mh-treasury-rooms',
        roomOrder: 3,
        name: 'Inner Hypostyle Hall & Royal Treasury Chambers',
        egyptianName: 'Pr-Ḥḏ n Ḫnmt-Nḥḥ ("Silver-House Treasury of United-with-Eternity")',
        atmosphere:
          'Off the southern flank of the inner Hypostyle Hall open the intact stone Treasury Rooms, where wall reliefs show heaped cones of gold, sacks of precious stones, and incense jars weighed for Amun-Ra.',
        sentences: [
          {
            id: 'wb-mh-treasury-1',
            title: 'Presenting Gold and Incense in the Temple Treasury',
            exactSpot: 'South wall of the Treasury Suite off the First Hypostyle Hall',
            defaultDirection: 'ltr',
            fullTranslation:
              'Presenting fine gold, silver, and fragrant incense to his father Amun-Ra in the Mansion "United with Eternity"!',
            historicalNote:
              'Ancient Egyptians had no word for "silver" separate from gold—they literally called silver "white gold" (ḥḏ, written with the white mace 𓌉 over the gold collar 𓋞)!',
            words: [
              {
                id: 'w1',
                layout: h(g('D39'), g('S12'), g('F35')),
                transliteration: 'ḥnk nbw nfr',
                pronounce: 'henek nebu nefer',
                meaning: 'Presenting fine gold,',
                partOfSpeech: 'Offering Caption',
                breakdown: 'Offering Bowl-Arm ḥnk (𓂠 "presenting") + Beaded Gold Collar nbw (𓋞 "gold") + Nefer (𓄤 "fine/pure").',
                options: [
                  'Presenting fine gold,',
                  'Smiting rebel chiefs,',
                  'Plowing black soil,',
                  'Sailing night boats,',
                ],
              },
              {
                id: 'w2',
                layout: h(v(g('T3'), g('S12')), g('R7')),
                transliteration: 'ḥḏ snṯr',
                pronounce: 'hedj senetjer',
                meaning: 'silver ("white gold"), and fragrant incense',
                partOfSpeech: 'Compound Offerings',
                breakdown: 'White Mace over Gold Collar ḥḏ (𓌉/𓋞 "white gold" = SILVER!) + Smoking Censer Bowl snṯr (𓊸 "incense")!',
                options: [
                  'silver ("white gold"), and fragrant incense',
                  'chariots, bows, and bronze shields',
                  'onions, garlic, and river fish',
                  'mudbricks, straw, and reed mats',
                ],
              },
              {
                id: 'w3',
                layout: h(g('N35'), v(g('M17'), g('X1'), g('I9')), g('M17'), v(g('Y5'), g('N35')), g('N5')),
                transliteration: 'n jt.f jmn-rꜥ',
                pronounce: 'en it-ef Amun-Ra',
                meaning: 'to his father Amun-Ra',
                partOfSpeech: 'Recipient',
                breakdown: 'Wave n ("to") + jt.f (𓇋𓏏𓆑 "his father") + Amun-Ra (𓇋𓏠𓈖𓇳).',
                options: [
                  'to his father Amun-Ra',
                  'from the Prince of Hatti',
                  'against the desert wind',
                  'beside the potter’s wheel',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('O1'), g('W9'), g('X1')),
                transliteration: 'm ḥwt ẖnmt',
                pronounce: 'em hut Khenemet',
                meaning: 'in the Mansion "United with',
                partOfSpeech: 'Temple Name (Part 1)',
                breakdown: 'Owl m ("in") + Mansion Plan ḥwt (𓉐) + Stone Jug + Loaf ẖnmt (𓎸𓏏 "United with...")!',
                options: [
                  'in the Mansion "United with',
                  'outside the Gate "Feared by',
                  'beneath the Ship "Sailing to',
                  'behind the Wall "Broken in',
                ],
              },
              {
                id: 'w5',
                layout: v(g('N35'), g('V28'), g('N5'), g('V28')),
                transliteration: 'nḥḥ',
                pronounce: 'Neheh',
                meaning: 'Eternity" (Medinet Habu)!',
                partOfSpeech: 'Temple Name (Part 2)',
                breakdown: 'Wave n + Double Twisted Flax ḥ-ḥ flanking the Sun Disk (𓈖𓎛𓇳𓎛 nḥḥ = "Solar Eternity") -> Khenemet-Neheh, the ancient name of Medinet Habu!',
                options: [
                  'Eternity" (Medinet Habu)!',
                  'Silence" (El-Qurn)!',
                  'Papyrus" (The Delta)!',
                  'Sand" (The Sahara)!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // SITE 3 — THE RAMESSEUM (Mortuary Temple of Ramesses II)
  // ==========================================================================
  {
    id: 'wb-ramesseum',
    siteNumber: 3,
    name: 'The Ramesseum — Temple of Ramesses II',
    egyptianName: 'Ḥwt n Wsr-Mꜣꜥt-Rꜥ ("Mansion of Millions of Years of Ramesses II")',
    category: 'mortuary-temple',
    area: 'Central West Bank Cultivation Edge',
    rulers: 'Ramesses II (19th Dynasty)',
    overview:
      'Immortalized by Shelley’s poem "Ozymandias", Ramesses II’s grand West Bank temple houses the 1,000-ton fallen pink-granite colossus, sweeping Battle of Kadesh reliefs, and an astronomical columned hall.',
    rooms: [
      {
        id: 'ram-fallen-colossus',
        roomOrder: 1,
        name: 'Second Court — Fallen Colossus ("Ozymandias")',
        egyptianName: 'Wbꜣ n Twt ꜥꜣ ("Court of the Colossal Statue")',
        atmosphere:
          'Standing beside the 2.2-meter-wide granite shoulder and polished royal cartouches of Ramesses II’s toppled 19-meter colossus, you can still read his deeply incised upper-arm and throne-base inscriptions.',
        sentences: [
          {
            id: 'wb-ram-ozymandias-1',
            title: 'Granite Colossus Inscription of "Ozymandias" (Usermaatre)',
            exactSpot: 'Polished upper arm & granite throne blocks of the fallen colossus',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Dual King Usermaatre-Setepenre (Ramesses II), beloved of Amun-Ra: his monument of granite stone endures like the sky forever!',
            historicalNote:
              'Greek travelers heard Ramesses II’s throne name "User-maat-Re" and transcribed it as "Ozymandias"—inspiring Percy Bysshe Shelley’s famous sonnet ("Look on my Works, ye Mighty, and despair!").',
            words: [
              {
                id: 'w1',
                layout: h(
                  v(g('M23'), g('X1')),
                  v(g('L2'), g('X1')),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('F12'), g('C10')),
                    v(g('U21'), g('N35'), g('N5'))
                  )
                ),
                transliteration: 'nsw-bjtj wsr-mꜣꜥt-rꜥ stp-n-rꜥ',
                pronounce: 'nesu-bity Usermaatre Setepenre',
                meaning: 'The Dual King Usermaatre-Setepenre ("Ozymandias" / Ramesses II),',
                partOfSpeech: 'Title + Throne Cartouche',
                breakdown: 'Dual King (𓇓𓏏𓆤𓏏) + User-Maat-Re ("Ozymandias"!) + Adze Setep-en-Re (𓍉𓈖𓇳 "Chosen of Ra")!',
                options: [
                  'The Dual King Usermaatre-Setepenre ("Ozymandias" / Ramesses II),',
                  'The Dual King Nebkheperure (Tutankhamun),',
                  'The Dual King Djeserkare (Amenhotep I),',
                  'The Dual King Menpehtyre (Ramesses I),',
                ],
              },
              {
                id: 'w2',
                layout: h(g('U7'), g('M17'), v(g('Y5'), g('N35')), g('N5')),
                transliteration: 'mrj jmn-rꜥ',
                pronounce: 'mery Amun-Ra',
                meaning: 'beloved of Amun-Ra:',
                partOfSpeech: 'Epithet',
                breakdown: 'Hoe mrj (𓌻 "beloved of") + Amun-Ra (𓇋𓏠𓈖𓇳).',
                options: [
                  'beloved of Amun-Ra:',
                  'watcher of the oasis:',
                  'scribe of the silver:',
                  'enemy of the sun:',
                ],
              },
              {
                id: 'w3',
                layout: h(v(g('Y5'), g('N35'), g('W24'), g('Z2')), g('I9'), g('N35'), g('O39')),
                transliteration: 'mnw.f n jnr',
                pronounce: 'menu-ef en iner',
                meaning: 'his monument of granite stone',
                partOfSpeech: 'Subject Phrase',
                breakdown: 'Senet Board + n + Pot + Plural mnw (𓏠𓈖𓏌𓏥 "monument") + Viper .f ("his") + Wave n ("of") + Dressed Stone Block jnr (𓊌 "stone/granite")!',
                options: [
                  'his monument of granite stone',
                  'his basket of summer figs',
                  'his quiver of feathered arrows',
                  'his boat of woven papyrus',
                ],
              },
              {
                id: 'w4',
                layout: h(v(g('Y5'), g('N35')), g('W19'), g('N1')),
                transliteration: 'mn mj pt',
                pronounce: 'men mi pet',
                meaning: 'endures firm like the sky',
                partOfSpeech: 'Predicate + Simile',
                breakdown: 'Senet Board + Wave mn (𓏠𓈖 "endures/remains firm") + Milk-Jug mj (𓏇 "like") + Sky Vault pt (𓇯 "heaven / the sky")!',
                options: [
                  'endures firm like the sky',
                  'melts away in the river',
                  'sails north to the islands',
                  'hides behind the reed hut',
                ],
              },
              {
                id: 'w5',
                layout: v(g('I10'), h(g('X1'), g('N17'))),
                transliteration: 'ḏt',
                pronounce: 'djet',
                meaning: 'forever!',
                partOfSpeech: 'Eternity Seal',
                breakdown: 'Cobra dj + Loaf t + Flat Land (𓆓𓏏𓇿 ḏt = "forever").',
                options: [
                  'forever!',
                  'briefly!',
                  'quietly!',
                  'alone!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'ram-kadesh-pylon',
        roomOrder: 2,
        name: 'First & Second Pylons — Battle of Kadesh Reliefs',
        egyptianName: 'Sbꜣ n Qdš ("Tower Wall of the Victory at Kadesh")',
        atmosphere:
          'Across the inner faces of the Ramesseum’s sandstone pylons, Ramesses II charges full-gallop toward the moated fortress of Kadesh on the Orontes River, scattering Hittite chariots.',
        sentences: [
          {
            id: 'wb-ram-kadesh-1',
            title: 'Ramesses II Charging Valiantly at the Battle of Kadesh',
            exactSpot: 'Eastern face of the Second Pylon — beside the Orontes River fortress relief',
            defaultDirection: 'rtl',
            fullTranslation:
              'His Majesty Ramesses-Meryamun stood valiant alone, smiting the chiefs of Hatti while Amun gave strength to his arm!',
            historicalNote:
              'Ambushed by 2,500 Hittite chariots at Kadesh (1274 BCE), Ramesses II rallied his personal guard in six counter-charges—and had this heroic narrative carved across Karnak, Luxor Temple, Abu Simbel, and here at the Ramesseum.',
            words: [
              {
                id: 'w1',
                layout: h(
                  v(g('U36'), g('I9')),
                  cartouche(
                    'nomen',
                    h(g('M17'), v(g('Y5'), g('N35')), g('N5')),
                    g('U7'),
                    h(g('F31'), g('S29'), g('M23'))
                  )
                ),
                transliteration: 'ḥm.f rꜥ-ms-sw mrj-jmn',
                pronounce: 'hem-ef Ramesses Meryamun',
                meaning: 'His Majesty Ramesses, Beloved of Amun,',
                partOfSpeech: 'Subject + Cartouche',
                breakdown: 'Fuller’s Club + Viper ḥm.f (𓍛𓆑 "His Majesty") + Ramesses Meryamun cartouche!',
                options: [
                  'His Majesty Ramesses, Beloved of Amun,',
                  'The Royal Artisan Sennedjem,',
                  'The Moon God Khonsu,',
                  'The Queen Mother Tiye,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D40'), g('T21'), g('Z1')),
                transliteration: 'qn wꜥw',
                pronounce: 'qen wau',
                meaning: 'stood valiant all alone,',
                partOfSpeech: 'Predicate + Adverb',
                breakdown: 'Strong Armed Forearm qn (𓂡 "brave/valiant") + Single-Barbed Harpoon & Single Stroke wꜥw (𓌡𓏤 "one / alone")!',
                options: [
                  'stood valiant all alone,',
                  'slept peacefully till noon,',
                  'measured the barley harvest,',
                  'poured cool water and wine,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('A24'), g('G36'), g('Z2'), g('N35'), v(g('Aa1'), g('X1')), g('N25')),
                transliteration: 'ḥwj wrw n ḫtꜣ',
                pronounce: 'hui weru en Kheta',
                meaning: 'smiting the great chiefs of Hatti (the Hittites)',
                partOfSpeech: 'Participle + Enemy',
                breakdown: 'Smiting Man (𓀜) + Swallow + Plural wrw (𓅨𓏥 "chiefs") + Wave n ("of") + Sieve ḫ + Loaf t + Three Foreign Hills (𓐍𓏏𓈉 Kheta = the Hittite Empire)!',
                options: [
                  'smiting the great chiefs of Hatti (the Hittites)',
                  'welcoming the sailors of Punt',
                  'adoring the stars of Goddess Nut',
                  'carving the limestone of Turah',
                ],
              },
              {
                id: 'w4',
                layout: h(g('M17'), v(g('Y5'), g('N35')), g('X8'), g('F9')),
                transliteration: 'jmn dj pḥtj',
                pronounce: 'Amun di pehty',
                meaning: 'while Amun gave fierce strength',
                partOfSpeech: 'Circumstantial Clause',
                breakdown: 'Amun (𓇋𓏠𓈖) + Gift-Cone dj (𓏙 "giving") + Fierce Leopard Head pḥtj (𓄇 "physical might / leopard-strength")!',
                options: [
                  'while Amun gave fierce strength',
                  'while the river dried to dust',
                  'while scribes closed their rolls',
                  'while owls nested in the roof',
                ],
              },
              {
                id: 'w5',
                layout: h(g('N35'), g('D36'), g('I9')),
                transliteration: 'n ꜥ.f',
                pronounce: 'en a-ef',
                meaning: 'to his fighting arm!',
                partOfSpeech: 'Dative + Body Part',
                breakdown: 'Wave n (𓈖 "to") + Forearm ꜥ (𓂝 "arm/hand") + Viper .f (𓆑 "his").',
                options: [
                  'to his fighting arm!',
                  'in the southern lake!',
                  'under the wooden plow!',
                  'for seven hundred days!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'ram-hypostyle-persea',
        roomOrder: 3,
        name: 'Hypostyle Hall — Sacred Persea Tree & Astronomical Ceiling',
        egyptianName: 'Wsḫt n Jšd ("Columned Hall & Sacred Tree of Annals")',
        atmosphere:
          'Inside the Ramesseum’s 48-column Hypostyle Hall, look at the rear western wall where Ibis-headed Thoth and Goddess Seshat inscribe Ramesses II’s cartouches directly onto the leaves of the sacred Ished (Persea) Tree!',
        sentences: [
          {
            id: 'wb-ram-persea-1',
            title: 'Thoth Writing Ramesses II’s Name on the Sacred Tree of Life',
            exactSpot: 'Rear west wall of the Ramesseum Hypostyle Hall, beside the sanctuary doorway',
            defaultDirection: 'ltr',
            fullTranslation:
              'Words spoken by Thoth, Lord of Hieroglyphs: "I write your name upon the sacred Persea tree for millions of years, living forever!"',
            historicalNote:
              'Above this hall spans the oldest preserved 12-month astronomical calendar ceiling in Egypt, mapping Sirius (Sopdet) and the constellations over Ramesses II’s eternal reign.',
            words: [
              {
                id: 'w1',
                layout: h(g('I10'), g('S43'), v(g('M17'), g('N35')), g('G26'), g('A40')),
                transliteration: 'ḏd-mdw jn ḏḥwtj',
                pronounce: 'djed-medu in Djehuty',
                meaning: 'Words spoken by Thoth,',
                partOfSpeech: 'Divine Speech',
                breakdown: 'Words spoken by (𓆓𓌃𓇋𓈖) + Sacred Ibis on Standard + Seated God (𓅝𓀭 Djehuty = Thoth)!',
                options: [
                  'Words spoken by Thoth,',
                  'Words spoken by Sobek,',
                  'Words spoken by Seth,',
                  'Words spoken by Bes,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('V30'), g('S43'), g('R8')),
                transliteration: 'nb mdw-nṯr',
                pronounce: 'neb medu-netjer',
                meaning: 'Lord of Hieroglyphs ("God’s Words"):',
                partOfSpeech: 'Thoth Title',
                breakdown: 'Basket nb (𓎟 "Lord") + Walking Staff mdw (𓌃 "words") + Temple Flag nṯr (𓊹 "of God") = Medew Neter, hieroglyphs!',
                options: [
                  'Lord of Hieroglyphs ("God’s Words"):',
                  'Overseer of the War Horses:',
                  'Guardian of the Red Desert:',
                  'Captain of the River Barge:',
                ],
              },
              {
                id: 'w3',
                layout: h(g('Y3'), g('A1'), v(g('D21'), g('N35')), g('V31')),
                transliteration: 'zẖꜣ(.j) rn.k',
                pronounce: 'zekha-i ren-ek',
                meaning: '"I write your royal name',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Scribe’s Palette + Speaker zẖꜣ.j (𓏟𓀀 "I write/inscribe") + Mouth & Wave rn (𓂋𓈖 "name") + Basket .k (𓎡 "your")!',
                options: [
                  '"I write your royal name',
                  '"I close your wooden door',
                  '"I steer your cargo boat',
                  '"I harvest your flax crop',
                ],
              },
              {
                id: 'w4',
                layout: h(g('D2'), g('M1'), g('D45')),
                transliteration: 'ḥr jšd ḏsr',
                pronounce: 'her ished djeser',
                meaning: 'upon the sacred Persea tree',
                partOfSpeech: 'Locative Phrase',
                breakdown: 'Face ḥr (𓁷 "upon") + Leafy Tree jšd (𓆭 "Persea tree of life") + Sacred Wand-Arm ḏsr (𓂦 "sacred/holy")!',
                options: [
                  'upon the sacred Persea tree',
                  'inside the copper cooking pot',
                  'under the chariot wheel',
                  'across the foreign border',
                ],
              },
              {
                id: 'w5',
                layout: h(g('N35'), g('C11'), g('G17'), v(g('M4'), g('Z2')), g('S34'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'n ḥḥ m rnpwt ꜥnḫ ḏt',
                pronounce: 'en heh em renput ankh djet',
                meaning: 'for millions of years, living forever!"',
                partOfSpeech: 'Eternal Blessing',
                breakdown: 'Wave n ("for") + Million-God Heh (𓁨) + Years (𓆳𓏥) + Ankh (𓋹 "living") + Cobra-t-land ḏt (𓆓𓏏𓇿 "forever")!',
                options: [
                  'for millions of years, living forever!"',
                  'until the candles burn out tonight!"',
                  'in return for three measures of oil!"',
                  'while the desert wind blows!"',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // SITE 4 — COLOSSI OF MEMNON & TEMPLE OF SETI I AT QURNA
  // ==========================================================================
  {
    id: 'wb-memnon-qurna',
    siteNumber: 4,
    name: 'Colossi of Memnon & Temple of Seti I (Qurna)',
    egyptianName: 'Kom el-Hettan & Ḥwt-Mn-Mꜣꜥt-Rꜥ ("First & Northernmost Mansions")',
    category: 'mortuary-temple',
    area: 'West Bank Entrance Plain & Sheikh Abd el-Qurna',
    rulers: 'Amenhotep III & Queen Tiye (18th Dyn.) · Seti I & Ramesses I (19th Dyn.)',
    overview:
      'Greeting every traveler arriving on the West Bank stand Amenhotep III’s twin 18-meter quartzite Colossi of Memnon, while at the northern gateway to the Valley road stands Seti I’s serene Qurna Temple.',
    rooms: [
      {
        id: 'mq-colossi-memnon',
        roomOrder: 1,
        name: 'Colossi of Memnon — Throne Sides of Amenhotep III & Queen Tiye',
        egyptianName: 'Twtj ꜥꜣwj n Nb-Mꜣꜥt-Rꜥ ("Twin Quartzite Giants")',
        atmosphere:
          'Walk up to the massive carved throne sides of the 720-ton Colossi of Memnon: Queen Tiye stands beside Amenhotep III’s calf while Nile gods Hapi bind the lily and papyrus plants of Upper and Lower Egypt!',
        sentences: [
          {
            id: 'wb-mq-memnon-1',
            title: 'Throne Relief of Amenhotep III, Queen Tiye & Sema-Tawy',
            exactSpot: 'Carved side panels & leg pillars of the northern and southern Colossi of Memnon',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Good God Nebmaatre (Amenhotep III), Ruler of Thebes, beside Great Royal Wife Tiye, uniting the Two Lands in peace forever!',
            historicalNote:
              'These twin monoliths once guarded the First Pylon of Amenhotep III’s immense Kom el-Hettan temple—larger even than Karnak’s Amun precinct!',
            words: [
              {
                id: 'w1',
                layout: h(g('R8'), g('F35'), cartouche('prenomen', g('N5'), g('C10'), g('V30'))),
                transliteration: 'nṯr-nfr nb-mꜣꜥt-rꜥ',
                pronounce: 'netjer-nefer Nebmaatre',
                meaning: 'The Good God Nebmaatre (Amenhotep III),',
                partOfSpeech: 'Title + Cartouche',
                breakdown: 'Good God (𓊹𓄤) + Sun + Maat + Basket (𓇳𓁦𓎟 Nebmaatre = Amenhotep III)!',
                options: [
                  'The Good God Nebmaatre (Amenhotep III),',
                  'The Good God Menpehtyre (Ramesses I),',
                  'The Good God Userkheperure (Seti II),',
                  'The Good God Khuinefertemre (Taharqa),',
                ],
              },
              {
                id: 'w2',
                layout: h(g('S38'), g('R19')),
                transliteration: 'ḥqꜣ-wꜣst',
                pronounce: 'heqa-Waset',
                meaning: 'Ruler of Thebes (Luxor),',
                partOfSpeech: 'Royal Epithet',
                breakdown: 'Crook ḥqꜣ (𓋾 "Ruler") + Plumed Waset Scepter (𓋆 "Thebes/Luxor").',
                options: [
                  'Ruler of Thebes (Luxor),',
                  'Captain of Archers,',
                  'Priest of Embalming,',
                  'Lord of Syria,',
                ],
              },
              {
                id: 'w3',
                layout: h(
                  v(g('N41'), g('X1')),
                  g('M23'),
                  g('G36'),
                  cartouche('nomen', g('X1'), g('U33'), h(g('M17'), g('M17')), g('B1'))
                ),
                transliteration: 'ḥmt-nsw wrt tjj',
                pronounce: 'hemet-nesu weret Tiye',
                meaning: 'with Great Royal Wife Queen Tiye,',
                partOfSpeech: 'Queen Title + Cartouche',
                breakdown: 'Well + t + Sedge + Swallow ḥmt-nsw wrt (𓈟𓏏𓇓𓅨 "Great King’s Wife") + phonetic T-TI-Y + Queen (𓏏𓍘𓇋𓇋𓁐 = Queen Tiye)!',
                options: [
                  'with Great Royal Wife Queen Tiye,',
                  'with Vizier Ramose of Thebes,',
                  'with General Horemheb,',
                  'with High Priest Pinudjem,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('F36'), v(g('N16'), g('N16'))),
                transliteration: 'zmꜣ-tꜣwj',
                pronounce: 'sema-tawy',
                meaning: 'uniting the Two Lands (Upper & Lower Egypt)',
                partOfSpeech: 'Throne Motif',
                breakdown: 'Lung-and-Windpipe Emblem zmꜣ (𓄥 "unite") + Two Flat Land Strips tꜣwj (𓇿/𓇿 "the Two Lands")—carved gigantic across both throne flanks!',
                options: [
                  'uniting the Two Lands (Upper & Lower Egypt)',
                  'crossing the Red Sea waves',
                  'weighing gold in the balance',
                  'hunting wild bulls in the reeds',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), v(g('R4'), h(g('X1'), g('Q3'))), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'm ḥtp ḏt',
                pronounce: 'em hotep djet',
                meaning: 'in peace forever!',
                partOfSpeech: 'Closing Blessing',
                breakdown: 'Owl m ("in") + Hotep Mat (𓊵𓏏𓊪 "peace") + Cobra-t-land ḏt (𓆓𓏏𓇿 "forever").',
                options: [
                  'in peace forever!',
                  'in winter storms!',
                  'for two days only!',
                  'without any stone!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mq-qurna-portico',
        roomOrder: 2,
        name: 'Qurna Temple of Seti I — Papyrus-Bud Portico & Hypostyle Hall',
        egyptianName: 'ꜣḫ-Stj ("Beneficial is Seti in the Realm of Amun")',
        atmosphere:
          'Beneath the bundled papyrus-bud columns of Seti I’s Qurna Temple at the turnoff to the Valley of the Kings, delicate raised reliefs show Seti I and young Ramesses II dedicating the temple.',
        sentences: [
          {
            id: 'wb-mq-qurna-1',
            title: 'Seti I’s Qurna Temple Dedication to Amun & Ramesses I',
            exactSpot: 'Central doorway lintel leading from the colonnade into the Hypostyle Hall',
            defaultDirection: 'ltr',
            fullTranslation:
              'Menmaatre (Seti I): he built this Mansion of Millions of Years in Western Thebes for Amun-Ra and for his father Menpehtyre (Ramesses I)!',
            historicalNote:
              'Because Ramesses I reigned less than two years before dying, his devoted son Seti I built a special memorial sanctuary for him right inside this Qurna mortuary temple.',
            words: [
              {
                id: 'w1',
                layout: cartouche('prenomen', g('N5'), g('Y5'), g('C10')),
                transliteration: 'mn-mꜣꜥt-rꜥ',
                pronounce: 'Menmaatre',
                meaning: 'Menmaatre (Seti I):',
                partOfSpeech: 'Throne Cartouche',
                breakdown: 'Sun Ra (𓇳) + Senet Board mn (𓏠) + Maat (𓁦) = Seti I.',
                options: [
                  'Menmaatre (Seti I):',
                  'Aakheperure (Amenhotep II):',
                  'Nebkheperure (Tutankhamun):',
                  'Kheperkheperure (Ay):',
                ],
              },
              {
                id: 'w2',
                layout: h(g('A35'), v(g('D46'), g('N35'), g('I9')), g('O1'), g('C11'), g('G17'), v(g('M4'), g('Z2'))),
                transliteration: 'qd.n.f ḥwt n ḥḥ m rnpwt',
                pronounce: 'qed-en-ef hut en heh em renput',
                meaning: 'he built this Mansion of Millions of Years',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Wall-Builder qd.n.f (𓀨𓂧𓈖𓆑 "he built") + Mansion (𓉐) + Million-God Heh & Year-Branches (𓁨𓅓𓆳𓏥 "of Millions of Years")!',
                options: [
                  'he built this Mansion of Millions of Years',
                  'he sailed five ships to Syria',
                  'he plowed the marsh of papyrus',
                  'he hid gold beneath the floor',
                ],
              },
              {
                id: 'w3',
                layout: h(g('G17'), g('R14'), g('R19')),
                transliteration: 'm jmntt wꜣst',
                pronounce: 'em Imentet Waset',
                meaning: 'in Western Thebes (Luxor’s West Bank)',
                partOfSpeech: 'Geographic Location',
                breakdown: 'Owl m ("in") + West Standard jmntt (𓋿 "The West") + Plumed Waset Scepter (𓋆 "Thebes") = Luxor’s West Bank!',
                options: [
                  'in Western Thebes (Luxor’s West Bank)',
                  'in the Harbor of Alexandria',
                  'on the Island of Elephantine',
                  'in the Mines of Sinai',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N35'), g('M17'), v(g('Y5'), g('N35')), g('N5')),
                transliteration: 'n jmn-rꜥ',
                pronounce: 'en Amun-Ra',
                meaning: 'for Amun-Ra',
                partOfSpeech: 'Primary Recipient',
                breakdown: 'Wave n ("for") + Amun-Ra (𓇋𓏠𓈖𓇳).',
                options: [
                  'for Amun-Ra',
                  'against Apophis',
                  'without mortar',
                  'by moonlight',
                ],
              },
              {
                id: 'w5',
                layout: h(
                  g('N35'),
                  v(g('M17'), g('X1'), g('I9')),
                  cartouche('prenomen', g('N5'), g('Y5'), g('F9'))
                ),
                transliteration: 'n jt.f mn-pḥtj-rꜥ',
                pronounce: 'en it-ef Menpehtyre',
                meaning: 'and for his father Menpehtyre (Ramesses I)!',
                partOfSpeech: 'Filial Dedication',
                breakdown: 'Wave n ("for") + jt.f (𓇋𓏏𓆑 "his father") + Sun + Senet Board + Leopard Head (𓇳𓏠𓄇 Menpehtyre = Ramesses I)!',
                options: [
                  'and for his father Menpehtyre (Ramesses I)!',
                  'and for Queen Cleopatra VII!',
                  'and for King Ptolemy III!',
                  'and for Pharaoh Akhenaten!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mq-ramesses1-chapel',
        roomOrder: 3,
        name: 'Qurna South Wing — Memorial Chapel of Deceased Ramesses I',
        egyptianName: 'Ḥwt-Kꜣ n Mn-Pḥtj-Rꜥ ("Ka-Soul Chapel of Ramesses I")',
        atmosphere:
          'Step into the quiet side sanctuary at the south end of Qurna Temple, where false doors and offering tables feed the eternal Ka-spirit of deceased Ramesses I.',
        sentences: [
          {
            id: 'wb-mq-ramesses1-1',
            title: 'Royal Offering Prayer for the Ka-Soul of Ramesses I',
            exactSpot: 'False-door stela at the rear wall of the Chapel of Ramesses I',
            defaultDirection: 'rtl',
            fullTranslation:
              'An offering which the King gives to Osiris, Lord of Eternity, for the Ka-soul of the Dual King Menpehtyre (Ramesses I), True of Voice!',
            historicalNote:
              'Every funerary chapel on Luxor’s West Bank centers on this classic Hetep-di-nesu formula—channeling divine offerings through Osiris directly to the deceased person’s Ka-spirit (𓂓).',
            words: [
              {
                id: 'w1',
                layout: h(g('M23'), g('X8'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'ḥtp-dj-nsw',
                pronounce: 'hetep-di-nesu',
                meaning: 'An offering which the King gives',
                partOfSpeech: 'Funerary Offering Formula',
                breakdown: 'Sedge King nsw (𓇓, honored first) + Gift-Cone dj (𓏙 "gives") + Offering Mat ḥtp (𓊵𓏏𓊪 "an offering")!',
                options: [
                  'An offering which the King gives',
                  'A command to march to Megiddo',
                  'A list of foreign tribute ships',
                  'A boundary stone of the field',
                ],
              },
              {
                id: 'w2',
                layout: h(g('Q1'), g('D4'), g('A40'), g('V30'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'wsjr nb-ḏt',
                pronounce: 'Wesir neb-djet',
                meaning: 'to Osiris, Lord of Eternity,',
                partOfSpeech: 'Deity + Epithet',
                breakdown: 'Stepped Throne + Eye + God (𓊨𓁹𓀭 Osiris) + Basket nb (𓎟 "Lord") + Cobra-t-land ḏt (𓆓𓏏𓇿 "of Eternity")!',
                options: [
                  'to Osiris, Lord of Eternity,',
                  'to Montu, Falcon of Battle,',
                  'to Khnum on his Potter’s Wheel,',
                  'to Sobek of the Riverbank,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('N35'), g('D28'), g('N35')),
                transliteration: 'n kꜣ n',
                pronounce: 'en ka en',
                meaning: 'for the Ka-soul of',
                partOfSpeech: 'Spirit Beneficiary',
                breakdown: 'Wave n ("for") + Two Upraised Arms kꜣ (𓂓 "the vital Ka-spirit") + Wave n ("of")!',
                options: [
                  'for the Ka-soul of',
                  'against the army of',
                  'under the chariot of',
                  'without the knowledge of',
                ],
              },
              {
                id: 'w4',
                layout: h(
                  v(g('M23'), g('X1')),
                  v(g('L2'), g('X1')),
                  cartouche('prenomen', g('N5'), g('Y5'), g('F9'))
                ),
                transliteration: 'nsw-bjtj mn-pḥtj-rꜥ',
                pronounce: 'nesu-bity Menpehtyre',
                meaning: 'the Dual King Menpehtyre (Ramesses I),',
                partOfSpeech: 'Title + Cartouche',
                breakdown: 'Dual King (𓇓𓏏𓆤𓏏) + Sun + Board + Leopard Head (𓇳𓏠𓄇 Menpehtyre = Ramesses I)!',
                options: [
                  'the Dual King Menpehtyre (Ramesses I),',
                  'the Dual King Setepkaenre (Philip),',
                  'the Queen Nefertari of QV66,',
                  'the Artisan Sennedjem of TT1,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('Aa11'), g('P8')),
                transliteration: 'mꜣꜥ-ḫrw',
                pronounce: 'maa-kheru',
                meaning: 'True of Voice (Justified in the Afterlife)!',
                partOfSpeech: 'Deceased Epithet',
                breakdown: 'Beveled Plinth of Truth mꜣꜥ (𓐙 "true") + Steering Oar ḫrw (𓊤 "voice") = "True of Voice", meaning judged righteous before Osiris!',
                options: [
                  'True of Voice (Justified in the Afterlife)!',
                  'Commander of Ten Ships!',
                  'Overseer of the Cattle!',
                  'Living in Memphis!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // TEMPLE 5 — TEMPLES OF MENTUHOTEP II & THUTMOSE III AT DEIR EL-BAHARI
  // ==========================================================================
  {
    id: 'wb-mentuhotep-thutmose3-bahari',
    name: 'Temples of Mentuhotep II & Thutmose III (Deir el-Bahari)',
    egyptianName: 'ꜣḫ-Swt & Ḏsr-ꜣḫt ("Glorious of Places & Holy of Horizon")',
    category: 'mortuary-temple',
    area: 'Deir el-Bahari Southern & Central Cliffs (Beside Hatshepsut)',
    rulers: 'Mentuhotep II (11th Dyn. Reunifier) & Thutmose III (18th Dyn.)',
    overview:
      'Standing right beside Hatshepsut’s ramps at Deir el-Bahari are two essential temples many visitors overlook: Middle Kingdom founder Mentuhotep II’s 4,050-year-old terraced temple (which inspired Hatshepsut’s design!) and Thutmose III’s high cliff-ledge sanctuary Djeser-Akhet!',
    rooms: [
      {
        id: 'bahari-mentuhotep-court',
        roomOrder: 1,
        name: 'Mentuhotep II Terraced Colonnade — Unification of the Two Lands',
        egyptianName: 'ꜣḫ-Swt Nb-Ḥpt-Rꜥ ("Glorious Are the Places of Mentuhotep II")',
        atmosphere:
          'Directly south of Hatshepsut’s lower ramp rise the octagonal sandstone pillars of 11th-Dynasty Theban pharaoh Mentuhotep II—who reunited Upper and Lower Egypt around 2040 BCE and founded Deir el-Bahari as Luxor’s sacred western bay!',
        sentences: [
          {
            id: 'wb-bahari-mentuhotep-1',
            title: 'Mentuhotep II Uniting the Two Lands for Montu-Ra & Amun',
            exactSpot: 'Lower colonnade & hypostyle sanctuary blocks of Mentuhotep II at Deir el-Bahari',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Dual King Nebhepetre, Mentuhotep ("Montu Is Content"), unites the Two Lands in peace for Montu-Ra and Amun!',
            historicalNote:
              'Mentuhotep II spelled "hepet" inside his throne name Nebhepetre with the curved steering-oar (`𓊤`)—symbolizing the king steering reunited Egypt calmly down the Nile!',
            words: [
              {
                id: 'w1',
                layout: h(
                  v(g('M23'), g('X1')),
                  v(g('L2'), g('X1')),
                  cartouche('prenomen', g('N5'), g('V30'), g('P8'))
                ),
                transliteration: 'nsw-bjtj nb-ḥpt-rꜥ',
                pronounce: 'nesu-bity Nebhepetre',
                meaning: 'The Dual King Nebhepetre ("Ra Is Lord of the Steering Oar"),',
                partOfSpeech: 'Title + Throne Cartouche',
                breakdown: 'Dual King + Sun Ra (𓇳) + Basket nb (𓎟) + Steering Oar ḥpt (𓊤) = Mentuhotep II!',
                options: [
                  'The Dual King Nebhepetre ("Ra Is Lord of the Steering Oar"),',
                  'The Dual King Kaisaros (Emperor Augustus),',
                  'The Dual King Userkhaure (Setnakhte),',
                  'The Dual King Wahibre (Psamtik I),',
                ],
              },
              {
                id: 'w2',
                layout: cartouche(
                  'nomen',
                  h(v(g('Y5'), g('N35')), g('G43'), g('G7')),
                  v(g('R4'), h(g('X1'), g('Q3')))
                ),
                transliteration: 'mnṯw-ḥtp',
                pronounce: 'Mentuhotep',
                meaning: 'Mentuhotep ("War-God Montu Is Content"),',
                partOfSpeech: 'Birth Cartouche',
                breakdown: 'M-N-W + Falcon on Standard Montu (𓏠𓈖𓅱𓅆) + Offering Mat ḥtp (𓊵𓏏𓊪 "is content")!',
                options: [
                  'Mentuhotep ("War-God Montu Is Content"),',
                  'Qliopadrat (Cleopatra VII),',
                  'Sennedjem of Deir el-Medina,',
                  'Tyti of QV52,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('F36'), v(g('N16'), g('N16'))),
                transliteration: 'zmꜣ-tꜣwj',
                pronounce: 'sema-tawy',
                meaning: 'unites the Two Lands (Upper & Lower Egypt)',
                partOfSpeech: 'Reunification Verb + Object',
                breakdown: 'Windpipe-and-Lungs zmꜣ (𓄥 "unites") + Two Land Bars tꜣwj (𓇿/𓇿 "the Two Lands")!',
                options: [
                  'unites the Two Lands (Upper & Lower Egypt)',
                  'abandons the river barges at night',
                  'breaks the clay seals of the barn',
                  'sells the linen cloaks for copper',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'm ḥtp',
                pronounce: 'em hotep',
                meaning: 'in peace',
                partOfSpeech: 'Adverbial',
                breakdown: 'Owl m ("in") + Hotep Mat (𓊵𓏏𓊪 "peace").',
                options: ['in peace', 'in chains', 'in hunger', 'in exile'],
              },
              {
                id: 'w5',
                layout: h(g('N35'), v(g('Y5'), g('N35')), g('G5'), g('N5'), g('M17'), v(g('Y5'), g('N35'))),
                transliteration: 'n mnṯw-rꜥ jmn',
                pronounce: 'en Montu-Ra Amun',
                meaning: 'for Theban Falcon-God Montu-Ra and Amun!',
                partOfSpeech: 'Theban Deities',
                breakdown: 'Wave n ("for") + Montu-Ra (𓏠𓈖𓅃𓇳) + Amun (𓇋𓏠𓈖)!',
                options: [
                  'for Theban Falcon-God Montu-Ra and Amun!',
                  'against the Merchants of Byblos!',
                  'inside the Mudbrick Donkey Stable!',
                  'for three measures of sour beer!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'bahari-bab-el-hosan',
        roomOrder: 2,
        name: 'Bab el-Hosan Subterranean Cenotaph ("Gate of the Horseman")',
        egyptianName: 'ꜥt-Štꜣt n Twt-Wsjr ("Underground Cenotaph of the Black Statue")',
        atmosphere:
          'In 1900, young Howard Carter’s horse stumbled into a hidden pit in Mentuhotep II’s forecourt ("Bab el-Hosan"), uncovering a 150-meter subterranean tunnel holding Mentuhotep II’s dramatic black-skinned sandstone Osiride statue wrapped in fine linen!',
        sentences: [
          {
            id: 'wb-bahari-hosan-2',
            title: 'Osiride Jubilee Statue Blessing of Mentuhotep II',
            exactSpot: 'Subterranean chamber of Bab el-Hosan & inner rock-cut royal shaft of Mentuhotep II',
            defaultDirection: 'rtl',
            fullTranslation:
              'Live the Osiris-King Nebhepetre (Mentuhotep II), celebrating Sed-Jubilees in Western Thebes forever!',
            historicalNote:
              'Mentuhotep II’s black-skinned painted statue from this shaft—wearing the Red Crown and white Sed-festival cloak—is today one of the iconic masterpieces of the Egyptian Museum in Cairo.',
            words: [
              {
                id: 'w1',
                layout: h(g('S34'), g('Q1'), g('D4'), g('M23')),
                transliteration: 'ꜥnḫ wsjr-nsw',
                pronounce: 'ankh Wesir-nesu',
                meaning: 'Live the Osiris-King,',
                partOfSpeech: 'Royal Acclamation',
                breakdown: 'Ankh ("Live!") + Throne-Eye-Sedge wsjr-nsw (𓊨𓁹𓇓 "the Osiris-King").',
                options: [
                  'Live the Osiris-King,',
                  'Halt the Foreign Spy,',
                  'Row the Cargo Boat,',
                  'Close the Brick Kiln,',
                ],
              },
              {
                id: 'w2',
                layout: cartouche('prenomen', g('N5'), g('V30'), g('P8')),
                transliteration: 'nb-ḥpt-rꜥ',
                pronounce: 'Nebhepetre',
                meaning: 'Nebhepetre (Mentuhotep II),',
                partOfSpeech: 'Throne Cartouche',
                breakdown: 'Sun + Basket + Steering Oar = Nebhepetre!',
                options: [
                  'Nebhepetre (Mentuhotep II),',
                  'Autokrator Kaisaros,',
                  'Qliopadrat (Cleopatra),',
                  'Queen Tyti of QV52,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D4'), g('W3'), g('Z2'), g('O29')),
                transliteration: 'jrj ḥbw-sd ꜥšꜣw',
                pronounce: 'iri hebu-sed ashau',
                meaning: 'celebrating great Sed-Renewal Jubilees',
                partOfSpeech: 'Participle + Festival',
                breakdown: 'Eye jrj (𓁹 "celebrating") + Alabaster Festival Bowls & Great Column (𓎱𓏥𓉻 "great royal jubilees")!',
                options: [
                  'celebrating great Sed-Renewal Jubilees',
                  'digging narrow ditches in the salt marsh',
                  'paying silver taxes at the harbor gate',
                  'hiding broken spears under the sand',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('R14'), g('R19')),
                transliteration: 'm jmntt wꜣst',
                pronounce: 'em Imentet Waset',
                meaning: 'in Western Thebes (Luxor’s West Bank)',
                partOfSpeech: 'Location',
                breakdown: 'Owl m ("in") + West Standard (𓋿) + Waset Scepter (𓋆).',
                options: [
                  'in Western Thebes (Luxor’s West Bank)',
                  'in the Cedar Forest of Lebanon',
                  'on the Island of Cyprus',
                  'inside the Prison Tower',
                ],
              },
              {
                id: 'w5',
                layout: v(g('I10'), h(g('X1'), g('N17'))),
                transliteration: 'ḏt',
                pronounce: 'djet',
                meaning: 'forever!',
                partOfSpeech: 'Eternity',
                breakdown: 'Cobra-t-land ḏt (𓆓𓏏𓇿).',
                options: ['forever!', 'briefly!', 'once!', 'at noon!'],
              },
            ],
          },
        ],
      },
      {
        id: 'bahari-djeser-akhet',
        roomOrder: 3,
        name: 'Thutmose III’s High Cliff Sanctuary — Djeser-Akhet ("Holy of Horizon")',
        egyptianName: 'Ḏsr-ꜣḫt n Mn-Ḫpr-Rꜥ ("High Ledge Temple Between the Two Ramps")',
        atmosphere:
          'Wedged on a dramatic high rock platform right between Mentuhotep II’s and Hatshepsut’s temples stands Thutmose III’s late-reign temple Djeser-Akhet—built as the culminating resting station for Amun-Ra’s barque during the Beautiful Festival of the Valley!',
        sentences: [
          {
            id: 'wb-bahari-djeserakhet-3',
            title: 'Thutmose III Dedicating Djeser-Akhet ("Holy of Horizon") to Amun & Hathor',
            exactSpot: 'Polychrome raised-relief sanctuary blocks of Djeser-Akhet (Deir el-Bahari / Luxor Museum)',
            defaultDirection: 'ltr',
            fullTranslation:
              'Menkheperre (Thutmose III): he built "Holy of Horizon" (Djeser-Akhet) as a resting place for Amun-Ra and Hathor!',
            historicalNote:
              'Polish archaeologists reconstructed thousands of vivid painted reliefs from Djeser-Akhet—including the famous Hathor Cow shrine discovered right beneath its cliff overhang!',
            words: [
              {
                id: 'w1',
                layout: cartouche('prenomen', g('N5'), g('Y5'), g('L1')),
                transliteration: 'mn-ḫpr-rꜥ',
                pronounce: 'Menkheperre',
                meaning: 'Menkheperre (Thutmose III):',
                partOfSpeech: 'Throne Cartouche',
                breakdown: 'Sun + Senet Board + Scarab (𓇳𓏠𓆣 = Thutmose III).',
                options: [
                  'Menkheperre (Thutmose III):',
                  'Wahibre (Psamtik I):',
                  'Qliopadrat (Cleopatra):',
                  'Kaisaros (Augustus):',
                ],
              },
              {
                id: 'w2',
                layout: h(g('A35'), v(g('D46'), g('N35'), g('I9')), g('D45'), g('N27'), g('O1')),
                transliteration: 'qd.n.f ḏsr-ꜣḫt',
                pronounce: 'qed-en-ef Djeser-Akhet',
                meaning: 'he built "Holy of Horizon" (Djeser-Akhet)',
                partOfSpeech: 'Verb + Temple Name',
                breakdown: 'Builder qd.n.f (𓀨𓂧𓈖𓆑 "he built") + Sacred Wand-Arm ḏsr (𓂦 "Holy") + Horizon Mountain ꜣḫt (𓈌 "of Horizon") + Temple (𓉐)!',
                options: [
                  'he built "Holy of Horizon" (Djeser-Akhet)',
                  'he sank five cargo boats in the marsh',
                  'he taxed ten villages of weavers',
                  'he closed the road to the oasis',
                ],
              },
              {
                id: 'w3',
                layout: h(g('G17'), v(g('Q1'), g('X1')), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'm st-ḥtp',
                pronounce: 'em set-hotep',
                meaning: 'as a sacred resting station',
                partOfSpeech: 'Role Phrase',
                breakdown: 'Owl m ("as") + Throne-place st (𓊨𓏏 "place") + Hotep (𓊵𓏏𓊪 "of resting") for Amun’s festival barque!',
                options: [
                  'as a sacred resting station',
                  'as a bronze chariot stable',
                  'as a mudbrick grain silo',
                  'as a copper smelting kiln',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N35'), g('M17'), v(g('Y5'), g('N35')), g('N5')),
                transliteration: 'n jmn-rꜥ',
                pronounce: 'en Amun-Ra',
                meaning: 'for Amun-Ra',
                partOfSpeech: 'Recipient 1',
                breakdown: 'Wave n ("for") + Amun-Ra (𓇋𓏠𓈖𓇳).',
                options: ['for Amun-Ra', 'against Apep', 'without roof', 'for copper'],
              },
              {
                id: 'w5',
                layout: h(g('O10'), v(g('V30'), g('X1')), g('R14')),
                transliteration: 'ḥwt-ḥr nbt-jmntt',
                pronounce: 'Hathor nebet-Imentet',
                meaning: 'and Hathor, Lady of the West!',
                partOfSpeech: 'Recipient 2',
                breakdown: 'Hathor (𓉡) + Lady of the West (𓎟𓏏𓋿).',
                options: [
                  'and Hathor, Lady of the West!',
                  'and the Captain of Horses!',
                  'and the Rebel of Kadesh!',
                  'and the Brewer of Beer!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // TEMPLE 6 — TEMPLE OF MERENPTAH ("VICTORY STELA") & MALKATA PALACE
  // ==========================================================================
  {
    id: 'wb-merenptah-malkata',
    name: 'Temple of Merenptah ("Victory Stela Court") & Malkata Palace',
    egyptianName: 'Ḥwt-Bꜣ-n-Rꜥ & Pr-Ḥꜥj ("Victory Stela Court & Palace of Rejoicing")',
    category: 'mortuary-temple',
    area: 'Central & Southern West Bank Plain (Between Ramesseum & Medinet Habu)',
    rulers: 'Merenptah (19th Dyn.) & Amenhotep III (18th Dyn.)',
    overview:
      'Just south of the Ramesseum lies Merenptah’s open-air museum temple—where Flinders Petrie uncovered the famous black-granite Year 5 Victory Stela in 1896—while south of Medinet Habu sprawls Amenhotep III’s painted festival palace of Malkata!',
    rooms: [
      {
        id: 'merenptah-victory-court',
        roomOrder: 1,
        name: 'Merenptah Temple First Court — Discovery Spot of the Victory Stela',
        egyptianName: 'Wbꜣ n Wḏ-Nḫt ("Courtyard of the Black Granite Victory Stela")',
        atmosphere:
          'Standing in Merenptah’s First Peristyle Court (with an on-site replica marking where Petrie unearthed the 3.1-meter black-granite stela!), read Merenptah’s hymn celebrating peace across Egypt after repelling the Year 5 Libyan and Mediterranean coalition!',
        sentences: [
          {
            id: 'wb-merenptah-stela-1',
            title: 'Merenptah’s Year 5 Victory Hymn Over Libya & Canaan',
            exactSpot: 'First Courtyard stela emplacement of Merenptah’s Mortuary Temple',
            defaultDirection: 'ltr',
            fullTranslation:
              'Baenre-Meryamun (Merenptah) has pacified every foreign land; all lands are united in peace under his sandals!',
            historicalNote:
              'Carved onto the reverse of a black-granite stela of Amenhotep III in 1208 BCE, the final stanza of Merenptah’s Victory Stela contains the oldest known hieroglyphic mention of "Israel" alongside Canaan, Ashkelon, Gezer, and Yanoam.',
            words: [
              {
                id: 'w1',
                layout: cartouche(
                  'prenomen',
                  g('N5'),
                  h(g('G29'), g('N35')),
                  h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
                ),
                transliteration: 'bꜣ-n-rꜥ mrj-jmn',
                pronounce: 'Baenre Meryamun',
                meaning: 'Baenre-Meryamun (Pharaoh Merenptah)',
                partOfSpeech: 'Throne Cartouche',
                breakdown: 'Sun + Ba-Stork + Wave ("Soul of Ra") + Beloved of Amun = Merenptah!',
                options: [
                  'Baenre-Meryamun (Pharaoh Merenptah)',
                  'Maatkare (Queen Hatshepsut)',
                  'Qliopadrat (Cleopatra VII)',
                  'Nebhepetre (Mentuhotep II)',
                ],
              },
              {
                id: 'w2',
                layout: h(g('S29'), v(g('R4'), h(g('X1'), g('Q3'))), g('N25'), g('V30')),
                transliteration: 'sḥtp ḫꜣst nbt',
                pronounce: 'sehotep khaset nebet',
                meaning: 'has pacified every foreign land;',
                partOfSpeech: 'Causative Verb + Object',
                breakdown: 'Causative s + Hotep sḥtp (𓋴𓊵𓏏𓊪 "made peaceful / pacified") + Foreign Hill & Basket ḫꜣst nbt (𓈉𓎟 "every foreign country")!',
                options: [
                  'has pacified every foreign land;',
                  'has flooded every barley granary;',
                  'has forgotten every sacred scroll;',
                  'has sold every cedar warship;',
                ],
              },
              {
                id: 'w3',
                layout: h(v(g('N16'), g('N16')), g('Z2'), g('V30'), g('F36')),
                transliteration: 'tꜣw nbw zmꜣ',
                pronounce: 'tau nebu sema',
                meaning: 'all lands are united',
                partOfSpeech: 'Subject + Stative',
                breakdown: 'Lands + Basket tꜣw nbw (𓇿𓇿𓏥𓎟 "all lands") + Unite Lung-Sign zmꜣ (𓄥 "united")!',
                options: [
                  'all lands are united',
                  'all jars are broken',
                  'all roads are blocked',
                  'all oars are lost',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'm ḥtp',
                pronounce: 'em hotep',
                meaning: 'in peace',
                partOfSpeech: 'Adverbial',
                breakdown: 'Owl m ("in") + Hotep Mat (𓊵𓏏𓊪 "peace").',
                options: ['in peace', 'in terror', 'in debt', 'in thirst'],
              },
              {
                id: 'w5',
                layout: h(g('W17'), g('S34'), g('S34'), g('I9')),
                transliteration: 'ẖr ṯbwtj.f',
                pronounce: 'kher tjebuty-ef',
                meaning: 'beneath his royal sandals!',
                partOfSpeech: 'Classic Royal Idiom',
                breakdown: 'Under (𓏃) + Two Sandal-Straps & Viper ṯbwtj.f (𓋹𓋹𓆑—the Ankh originally depicted a tied sandal-strap, sharing consonant values in royal sandal wordplay!)!',
                options: [
                  'beneath his royal sandals!',
                  'inside the baker’s oven!',
                  'aboard a fishing reed-skiff!',
                  'behind the donkey stall!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'merenptah-jackal-avenue',
        roomOrder: 2,
        name: 'Jackal-Sphinx Gallery & Colored Limestone Blocks of Amenhotep III',
        egyptianName: 'Wsḫt n Jnpw-Wpwꜣwt ("Gallery of the Giant Jackal Statues")',
        atmosphere:
          'Walk through Merenptah’s Swiss-restored open-air block galleries to admire colossal sandstone jackal-sphinxes protecting the king between their paws and brilliantly painted recycled limestone reliefs from Amenhotep III’s neighboring Kom el-Hettan temple!',
        sentences: [
          {
            id: 'wb-merenptah-jackal-2',
            title: 'Wepwawet Jackal-Sphinx Protecting King Merenptah',
            exactSpot: 'Sandstone jackal-headed sphinx pedestals in Merenptah’s Mortuary Temple',
            defaultDirection: 'ltr',
            fullTranslation:
              'Wepwawet, Opener of the Ways, protects his beloved son Merenptah, Hotep-her-Maat, given life like Ra!',
            historicalNote:
              'By burying Amenhotep III’s painted limestone blocks face-down inside his temple foundations, Merenptah accidentally preserved their fresh 18th-Dynasty blues and golds for modern visitors!',
            words: [
              {
                id: 'w1',
                layout: h(g('F13'), g('N31'), g('Z2'), g('E15')),
                transliteration: 'wp-wꜣwt',
                pronounce: 'Wepwawet',
                meaning: 'Jackal-God Wepwawet ("Opener of the Ways")',
                partOfSpeech: 'Deity Subject',
                breakdown: 'Spreading Ox-Horns wp (𓄋 "Opener") + Roads & Plural wꜣwt (𓈐𓏥 "of the Ways") + Jackal (𓃢)!',
                options: [
                  'Jackal-God Wepwawet ("Opener of the Ways")',
                  'Serpent Apep of the Night Storm',
                  'The Merchant of Red Sea Copper',
                  'The Overseer of the Linen Loom',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D43'), g('G39'), g('I9'), g('U7')),
                transliteration: 'ḫwj zꜣ.f mrj',
                pronounce: 'khui sa-ef mery',
                meaning: 'protects his beloved son,',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Protects ḫwj (𓂤) + Duck-Viper zꜣ.f (𓅭𓆑 "his son") + Hoe mrj ("beloved").',
                options: [
                  'protects his beloved son,',
                  'pursues the rebel horseman,',
                  'taxes the river ferryman,',
                  'breaks the potter’s wheel,',
                ],
              },
              {
                id: 'w3',
                layout: cartouche(
                  'nomen',
                  h(v(g('Q3'), g('X1')), g('V28')),
                  h(g('U7'), g('N35')),
                  h(g('R4'), g('C10'))
                ),
                transliteration: 'mr-n-ptḥ ḥtp-ḥr-mꜣꜥt',
                pronounce: 'Merenptah Hotep-her-Maat',
                meaning: 'Merenptah, "Joyous Upon Truth",',
                partOfSpeech: 'Birth Cartouche',
                breakdown: 'Ptah + Beloved + Hotep & Maat = Merenptah!',
                options: [
                  'Merenptah, "Joyous Upon Truth",',
                  'Qliopadrat (Cleopatra VII),',
                  'Autokrator Kaisaros,',
                  'Sennedjem of TT1,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('X8'), g('S34')),
                transliteration: 'dj ꜥnḫ',
                pronounce: 'di ankh',
                meaning: 'given eternal life',
                partOfSpeech: 'Blessing',
                breakdown: 'Gift-Cone dj (𓏙 "given") + Ankh (𓋹 "life").',
                options: ['given eternal life', 'without any water', 'in heavy chains', 'for five loaves'],
              },
              {
                id: 'w5',
                layout: h(g('W19'), g('N5')),
                transliteration: 'mj rꜥ',
                pronounce: 'mi Ra',
                meaning: 'like Ra!',
                partOfSpeech: 'Solar Simile',
                breakdown: 'Milk-Jug mj (𓏇 "like") + Sun Ra (𓇳).',
                options: ['like Ra!', 'at market!', 'by land!', 'once!'],
              },
            ],
          },
        ],
      },
      {
        id: 'malkata-palace-festival',
        roomOrder: 3,
        name: 'Malkata Royal Palace of Amenhotep III — "House of Rejoicing" (Per-Hay)',
        egyptianName: 'Pr-Ḥꜥj n Nb-Mꜣꜥt-Rꜥ ("Dazzling Aten-Splendor Festival Palace")',
        atmosphere:
          'South of Medinet Habu beside the huge artificial harbor basin of Birket Habu stretch the mudbrick halls, throne rooms, and Amun temple of Malkata—built by Amenhotep III and Queen Tiye with painted floors of lotus ponds, swimming ducks, and leaping calves!',
        sentences: [
          {
            id: 'wb-malkata-palace-3',
            title: 'Stamped Mudbrick & Jar Inscription of Malkata ("House of Rejoicing")',
            exactSpot: 'Royal Audience Hall & stamped mudbricks / wine jars of Malkata Palace',
            defaultDirection: 'ltr',
            fullTranslation:
              'Nebmaatre (Amenhotep III) in his palace "House of Rejoicing" (Per-Hay), celebrating his Sed-Jubilees with Queen Tiye!',
            historicalNote:
              'Hundreds of mudbricks at Malkata are still stamped with Nebmaatre’s cartouche and the palace’s joyful ancient name `Per-Hay` ("House of Rejoicing"), built for his three lavish Sed-Festivals in Years 30, 34, and 37!',
            words: [
              {
                id: 'w1',
                layout: cartouche('prenomen', g('N5'), g('C10'), g('V30')),
                transliteration: 'nb-mꜣꜥt-rꜥ',
                pronounce: 'Nebmaatre',
                meaning: 'Nebmaatre (Amenhotep III)',
                partOfSpeech: 'Throne Cartouche',
                breakdown: 'Sun + Maat + Basket (𓇳𓁦𓎟 = Amenhotep III).',
                options: [
                  'Nebmaatre (Amenhotep III)',
                  'Userkhaure (Setnakhte)',
                  'Kaisaros (Augustus)',
                  'Shabaka of Kush',
                ],
              },
              {
                id: 'w2',
                layout: h(g('G17'), g('O1'), g('A30'), g('F40')),
                transliteration: 'm pr-ḥꜥj',
                pronounce: 'em Per-Hay',
                meaning: 'in "The House of Rejoicing" (Malkata Palace),',
                partOfSpeech: 'Palace Name',
                breakdown: 'Owl m ("in") + House pr (𓉐) + Jubilation/Joy ḥꜥj (𓀢𓄫 "House of Rejoicing", the ancient name of Malkata)!',
                options: [
                  'in "The House of Rejoicing" (Malkata Palace),',
                  'inside the Dark Granite Quarry,',
                  'on the Syrian Chariot Battlefield,',
                  'beneath the Prison Watchtower,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D4'), g('W3'), g('Z2'), g('I9')),
                transliteration: 'jrj ḥbw-sd.f',
                pronounce: 'iri hebu-sed-ef',
                meaning: 'celebrating his royal Sed-Jubilees',
                partOfSpeech: 'Participle + Object',
                breakdown: 'Celebrating jrj (𓁹) + Festival Bowls & Viper ḥbw-sd.f (𓎱𓏥𓆑 "his jubilee festivals").',
                options: [
                  'celebrating his royal Sed-Jubilees',
                  'counting his broken clay pots',
                  'fleeing his northern enemies',
                  'closing his harbor canal',
                ],
              },
              {
                id: 'w4',
                layout: h(
                  v(g('V28'), g('N35'), g('D36')),
                  v(g('N41'), g('X1')),
                  g('M23'),
                  g('G36'),
                  cartouche('nomen', g('X1'), g('U33'), h(g('M17'), g('M17')), g('B1'))
                ),
                transliteration: 'ḥnꜥ ḥmt-nsw wrt tjj',
                pronounce: 'hena hemet-nesu weret Tiye',
                meaning: 'together with Great Royal Wife Queen Tiye',
                partOfSpeech: 'Companion Queen',
                breakdown: 'Together with ḥnꜥ (𓎛𓈖𓂝) + Great Royal Wife + Queen Tiye cartouche!',
                options: [
                  'together with Great Royal Wife Queen Tiye',
                  'against the Rebel Chief of Libya',
                  'under the guard of ten soldiers',
                  'without wine, bread, or music',
                ],
              },
              {
                id: 'w5',
                layout: h(g('S34'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'ꜥnḫ ḏt',
                pronounce: 'ankh djet',
                meaning: 'living forever!',
                partOfSpeech: 'Blessing',
                breakdown: 'Ankh (𓋹 "living") + Forever ḏt (𓆓𓏏𓇿).',
                options: ['living forever!', 'in winter!', 'for copper!', 'once!'],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // TEMPLE 7 — PTOLEMAIC TEMPLE OF DEIR EL-MEDINA & ROMAN ISIS TEMPLE (SHELWIT)
  // ==========================================================================
  {
    id: 'wb-ptolemaic-roman-westbank',
    name: 'Ptolemaic Hathor Temple (Deir el-Medina) & Roman Isis Temple (Deir el-Shelwit)',
    egyptianName: 'Ḥwt-Ḥr-Mꜣꜥt & Pr-ꜣst ("Greco-Roman Jewels of the West Bank")',
    category: 'mortuary-temple',
    area: 'Deir el-Medina Enclosure & Southern Desert Edge (Deir el-Shelwit)',
    rulers: 'Ptolemy IV–XII & Roman Emperors Augustus to Antoninus Pius',
    overview:
      'Completing 2,200 years of sacred building on Luxor’s West Bank: inside Deir el-Medina’s mudbrick wall stands an intact jewel-box Ptolemaic temple to Hathor, Maat, and deified sages Imhotep & Amenhotep Son of Hapu, while further south rises the Roman Isis Temple of Deir el-Shelwit!',
    rooms: [
      {
        id: 'dem-ptolemaic-judgment',
        roomOrder: 1,
        name: 'Deir el-Medina Ptolemaic Temple — Last Weighing-of-the-Heart Wall',
        egyptianName: 'Wsḫt n Mꜣꜥtj ("Southern Chapel Wall of the Final Judgment")',
        atmosphere:
          'Inside the cool sandstone pronaos of Deir el-Medina’s Ptolemaic temple (whose later Coptic monastery "Deir" gave the workmen’s village its Arabic name!), the left chapel wall preserves the most complete late temple relief of Anubis and Horus weighing the heart on Maat’s scale before Thoth and Osiris!',
        sentences: [
          {
            id: 'wb-dem-ptolemaic-1',
            title: 'Ptolemy IV & Weighing of the Heart Before Osiris & Maat',
            exactSpot: 'Left (southern) sanctuary wall inside the Ptolemaic Hathor & Maat Temple at Deir el-Medina',
            defaultDirection: 'ltr',
            fullTranslation:
              'King Ptolemy (IV) dedicates this temple to Hathor and Maat, while Thoth records the righteous heart upon the balance scale!',
            historicalNote:
              'Also look at the south wall’s ornate carved stone window leading to the roof staircase—one of the finest surviving architectural windows from ancient Egypt!',
            words: [
              {
                id: 'w1',
                layout: h(
                  g('M23'),
                  cartouche(
                    'nomen',
                    h(g('Q3'), g('X1')),
                    g('G43'),
                    g('E23'),
                    h(g('G17'), g('M17'), g('M17'), g('S29'))
                  )
                ),
                transliteration: 'nsw ptwlmjs',
                pronounce: 'nesu Ptwolmis (Ptolemy)',
                meaning: 'King Ptolemy (Ptwolmis)',
                partOfSpeech: 'King + Cartouche',
                breakdown: 'Sedge King (𓇓) + phonetic P-T-W-L-M-Y-S with Recumbent Lion L (𓊪𓏏𓅱𓃭𓅓𓇋𓇋𓋴)!',
                options: [
                  'King Ptolemy (Ptwolmis)',
                  'Artisan Sennedjem of TT1',
                  'Mayor Sennefer of TT96',
                  'Pharaoh Kamose',
                ],
              },
              {
                id: 'w2',
                layout: h(g('A35'), g('O1'), g('N35')),
                transliteration: 'qd ḥwt-nṯr n',
                pronounce: 'qed hut-netjer en',
                meaning: 'builds and dedicates this temple to',
                partOfSpeech: 'Verb + Object + Prep.',
                breakdown: 'Wall-Builder qd (𓀨) + Temple Plan (𓉐) + Wave n ("to").',
                options: [
                  'builds and dedicates this temple to',
                  'abandons and closes this road to',
                  'sells and ships this barley to',
                  'breaks and hides this oar from',
                ],
              },
              {
                id: 'w3',
                layout: h(g('O10'), g('C10')),
                transliteration: 'ḥwt-ḥr mꜣꜥt',
                pronounce: 'Hathor Maat',
                meaning: 'Goddesses Hathor and Maat (Truth),',
                partOfSpeech: 'Twin Temple Goddesses',
                breakdown: 'Falcon-in-Mansion Hathor (𓉡) + Feather-Crowned Goddess Maat (𓁦)—joint mistresses of Deir el-Medina!',
                options: [
                  'Goddesses Hathor and Maat (Truth),',
                  'Serpent Apep and the Storm,',
                  'Charioteers of Hatti and Kush,',
                  'Merchants of Oil and Wine,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G26'), g('Y3'), g('F34'), g('Aa11')),
                transliteration: 'ḏḥwtj zẖꜣ jb mꜣꜥ',
                pronounce: 'Djehuty zekha ib maa',
                meaning: 'while Ibis-God Thoth records the righteous heart',
                partOfSpeech: 'Judgment Clause',
                breakdown: 'Ibis Thoth (𓅝) + Scribe’s Palette zẖꜣ (𓏟 "records") + Heart jb (𓄣) + Truth Plinth mꜣꜥ (𓐙 "righteous")!',
                options: [
                  'while Ibis-God Thoth records the righteous heart',
                  'while bakers knead bread in the kitchen',
                  'while oxen pull sledges in the quarry',
                  'while sailors mend nets on the bank',
                ],
              },
              {
                id: 'w5',
                layout: h(g('D2'), g('U38')),
                transliteration: 'ḥr mḫꜣt',
                pronounce: 'her mekhat',
                meaning: 'upon the Judgment Balance Scale!',
                partOfSpeech: 'Locative',
                breakdown: 'Face ḥr (𓁷 "upon") + Upright Balance Scale mḫꜣt (𓍝)!',
                options: [
                  'upon the Judgment Balance Scale!',
                  'inside the Donkey Stable!',
                  'aboard the Cargo Ship!',
                  'under the Mudbrick Kiln!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'dem-imhotep-amenhotep-sanctuary',
        roomOrder: 2,
        name: 'Deir el-Medina Triple Sanctuary — Deified Sages Imhotep & Amenhotep Son of Hapu',
        egyptianName: 'ꜥt n Jj-m-Ḥtp Jmn-Ḥtp ("Healing Shrine of the Two Deified Architects")',
        atmosphere:
          'Facing the central pillars and triple naos of Deir el-Medina’s temple stand Egypt’s two greatest human geniuses worshiped side by side as healing gods: Step-Pyramid architect Imhotep and Luxor architect Amenhotep, Son of Hapu!',
        sentences: [
          {
            id: 'wb-dem-sages-2',
            title: 'Healing Invocation to Deified Architects Imhotep & Amenhotep Son of Hapu',
            exactSpot: 'Pillars & sanctuary jambs of the Ptolemaic Temple at Deir el-Medina',
            defaultDirection: 'rtl',
            fullTranslation:
              'Imhotep, Son of Ptah, and Wise Scribe Amenhotep (Son of Hapu) grant life and health to everyone who prays here!',
            historicalNote:
              'Pilgrims climbed up to Deir el-Medina and Hatshepsut’s upper terrace in Ptolemaic times specifically to sleep overnight and receive healing dreams from Imhotep and Amenhotep Son of Hapu!',
            words: [
              {
                id: 'w1',
                layout: h(g('M18'), g('G17'), v(g('R4'), h(g('X1'), g('Q3'))), g('G39'), v(g('Q3'), g('X1')), g('V28')),
                transliteration: 'jj-m-ḥtp zꜣ-ptḥ',
                pronounce: 'Iy-em-hotep sa-Ptah',
                meaning: 'Deified Architect Imhotep ("He Who Comes in Peace"), Son of Ptah,',
                partOfSpeech: 'Deified Sage 1',
                breakdown: 'Come-Owl-Hotep Imhotep (𓇍𓅓𓊵𓏏𓊪) + Duck Son of Ptah (𓅭𓊪𓏏𓎛)!',
                options: [
                  'Deified Architect Imhotep ("He Who Comes in Peace"), Son of Ptah,',
                  'Serpent Apep of the Dark Underworld,',
                  'The Hittite Chariot Commander at Kadesh,',
                  'The Captive Chief of the Sea Peoples,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('Y3'), g('M17'), v(g('Y5'), g('N35')), v(g('R4'), h(g('X1'), g('Q3'))), g('A40')),
                transliteration: 'zẖꜣw jmn-ḥtp zꜣ-ḥꜣpw',
                pronounce: 'zekhau Amenhotep sa-Hapu',
                meaning: 'and Wise Royal Scribe Amenhotep (Son of Hapu)',
                partOfSpeech: 'Deified Sage 2',
                breakdown: 'Scribe’s Palette (𓏟) + Amun-Hotep + Deified Sage (𓇋𓏠𓈖𓊵𓏏𓊪𓀭 = Amenhotep III’s master architect of Luxor & Memnon)!',
                options: [
                  'and Wise Royal Scribe Amenhotep (Son of Hapu)',
                  'and the Harbor Tax Collector',
                  'and the Rebel of Retjenu',
                  'and the Quarry Guard',
                ],
              },
              {
                id: 'w3',
                layout: h(g('X8'), g('S34'), g('S29'), g('N35'), g('D58')),
                transliteration: 'dj ꜥnḫ snb',
                pronounce: 'di ankh seneb',
                meaning: 'grant vibrant life and bodily health',
                partOfSpeech: 'Verb + Healing Gifts',
                breakdown: 'Give dj (𓏙) + Ankh (𓋹 "life") + S-N-B snb (𓋴𓈖𓃀 "health")!',
                options: [
                  'grant vibrant life and bodily health',
                  'demand heavy tribute of copper axes',
                  'shatter wooden shields and spears',
                  'close the canal sluices at dusk',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N35'), g('A1'), g('V30'), g('A30')),
                transliteration: 'n z nb dwꜣ',
                pronounce: 'en sa neb dua',
                meaning: 'to every person who prays and adores',
                partOfSpeech: 'Beneficiary',
                breakdown: 'Wave n ("to") + Person & Basket z nb (𓀀𓎟 "every person") + Worshipper dwꜣ (𓀢 "who prays")!',
                options: [
                  'to every person who prays and adores',
                  'to no traveler upon the desert road',
                  'against the fishermen of the marsh',
                  'for ten donkeys of barley straw',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), v(g('Q1'), g('X1')), g('C10')),
                transliteration: 'm st-mꜣꜥt',
                pronounce: 'em Set-Maat',
                meaning: 'in the Place of Truth (Deir el-Medina)!',
                partOfSpeech: 'Location',
                breakdown: 'Owl m ("in") + Throne-t & Maat St-Mꜣꜥt (𓊨𓏏𓁦 "Place of Truth", Deir el-Medina)!',
                options: [
                  'in the Place of Truth (Deir el-Medina)!',
                  'aboard the Syrian Merchant Fleet!',
                  'in the Mines of Turquoise!',
                  'under the Northern Sea!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'shelwit-roman-isis',
        roomOrder: 3,
        name: 'Roman Temple of Isis at Deir el-Shelwit — Propylon & Isis Sanctuary',
        egyptianName: 'Pr-ꜣst Nbt-Ḏw-Jmntt ("Roman Sanctuary of Isis of the Western Mountain")',
        atmosphere:
          'Four kilometers south of Medinet Habu stands the quiet sandstone Roman Temple of Deir el-Shelwit—the last pharaonic-style temple built on Luxor’s West Bank—where Roman emperors from Augustus to Hadrian and Antoninus Pius wear Egyptian crowns to honor Goddess Isis!',
        sentences: [
          {
            id: 'wb-shelwit-isis-3',
            title: 'Roman Pharaoh Kaisaros Offering to Isis at Deir el-Shelwit',
            exactSpot: 'Sandstone Propylon gateway & central Isis Naos of Deir el-Shelwit',
            defaultDirection: 'ltr',
            fullTranslation:
              'Autokrator Kaisaros (Emperor Augustus) makes offerings to Isis the Great, Mother of the God, Lady of Western Thebes!',
            historicalNote:
              'Even under Roman rule in the 1st and 2nd centuries CE, Theban priests continued carving pure hieroglyphic temple reliefs on Luxor’s West Bank—spelling Latin imperial titles phonetically inside royal cartouches!',
            words: [
              {
                id: 'w1',
                layout: h(
                  cartouche('prenomen', g('G1'), g('G43'), g('X1'), g('V31'), g('D21'), g('X1'), g('D21')),
                  cartouche('nomen', g('V31'), g('M17'), g('S29'), g('D21'), g('S29'))
                ),
                transliteration: 'ꜣwtkrtr kjsrs',
                pronounce: 'Autokrator Kaisaros',
                meaning: 'Emperor (Autokrator) Caesar Augustus',
                partOfSpeech: 'Roman Imperial Cartouches',
                breakdown: 'Phonetic A-W-T-K-R-T-R ("Autokrator / Emperor") + K-Y-S-R-S ("Kaisaros / Caesar")!',
                options: [
                  'Emperor (Autokrator) Caesar Augustus',
                  'Middle Kingdom King Mentuhotep II',
                  'Artisan Sennedjem of TT1',
                  'Vizier Rekhmire of TT100',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D4'), v(g('R4'), h(g('X1'), g('Q3'))), g('Z2')),
                transliteration: 'jrj ḥtpwt',
                pronounce: 'iri heteput',
                meaning: 'presents sacred temple offerings',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Eye jrj (𓁹 "makes/presents") + Offering Mat & Plural ḥtpwt (𓊵𓏏𓊪𓏥 "offerings").',
                options: [
                  'presents sacred temple offerings',
                  'breaks heavy granite blocks',
                  'plows muddy barley fields',
                  'sails small papyrus skiffs',
                ],
              },
              {
                id: 'w3',
                layout: h(g('N35'), v(g('Q1'), g('X1')), g('B1'), g('G36'), g('X1')),
                transliteration: 'n ꜣst wrt',
                pronounce: 'en Aset weret',
                meaning: 'to Goddess Isis the Great,',
                partOfSpeech: 'Deity + Epithet',
                breakdown: 'Wave n ("to") + Throne-t-Goddess Isis (𓊨𓏏𓁐) + Swallow-t wrt (𓅨𓏏 "the Great").',
                options: [
                  'to Goddess Isis the Great,',
                  'to Serpent Apep of Chaos,',
                  'to the Watchman of the Gate,',
                  'to the Brewer of Barley,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G14'), g('X1'), g('R8')),
                transliteration: 'mwt-nṯr',
                pronounce: 'mut-netjer',
                meaning: 'Mother of the God (Horus),',
                partOfSpeech: 'Isis Title',
                breakdown: 'Vulture + Loaf t mwt (𓅐𓏏 "Mother") + Temple God-Flag nṯr (𓊹 "of the God").',
                options: [
                  'Mother of the God (Horus),',
                  'Captain of the War Fleet,',
                  'Scribe of the Granary,',
                  'Overseer of Donkeys,',
                ],
              },
              {
                id: 'w5',
                layout: h(v(g('V30'), g('X1')), g('R14'), g('R19')),
                transliteration: 'nbt jmntt wꜣst',
                pronounce: 'nebet Imentet Waset',
                meaning: 'Lady of Western Thebes!',
                partOfSpeech: 'West Bank Title',
                breakdown: 'Basket-t nbt (𓎟𓏏 "Lady") + West Standard jmntt (𓋿) + Waset Scepter (𓋆 "Thebes/Luxor")!',
                options: [
                  'Lady of Western Thebes!',
                  'in the Harbor of Rome!',
                  'under three cubits of sand!',
                  'without any stone!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

const WEST_BANK_NOBLE_TOMBS: Omit<WestBankMonument, 'siteNumber'>[] = [
  // ==========================================================================
  // NOBLES 1 — DEIR EL-MEDINA & TOMBS OF THE NOBLES (TT1, TT359 & TT96)
  // ==========================================================================
  {
    id: 'wb-deir-el-medina-nobles',
    name: 'Deir el-Medina Artisans & Mayor Sennefer (TT1, TT359 & TT96)',
    egyptianName: 'St-Mꜣꜥt ("The Village of Truth & Vineyard Tomb")',
    category: 'artisan-noble-tomb',
    area: 'Deir el-Medina Valley & Qurna Hillside',
    rulers: 'Artisan Sennedjem (TT1), Foreman Inherkhau (TT359) & Mayor Sennefer (TT96)',
    overview:
      'Outside the royal valleys lie the intimate vaulted family tombs of the artists who carved the Valley of the Kings (Deir el-Medina) and the vineyard-ceilinged rock tombs of Thebes’s mayors and viziers!',
    rooms: [
      {
        id: 'dem-tt1-sennedjem',
        roomOrder: 1,
        name: 'Deir el-Medina Tomb TT1 — Sennedjem’s Golden Field of Reeds',
        egyptianName: 'Sḫt-Jꜣrw ("Vaulted Chamber of the Blessed Field of Reeds")',
        atmosphere:
          'Duck through the low doorway into royal artisan Sennedjem’s vivid golden vaulted burial chamber: on the east wall, Sennedjem and his wife Iyneferti plow and reap shoulder-high golden grain surrounded by canals and fruit trees!',
        sentences: [
          {
            id: 'wb-dem-sennedjem-1',
            title: 'Sennedjem Plowing and Harvesting the Field of Reeds (Aaru)',
            exactSpot: 'East lunette wall inside the vaulted burial chamber of Tomb TT1 (Deir el-Medina)',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Servant in the Place of Truth, Sennedjem, True of Voice, plows and harvests in the Field of Reeds with his beloved wife forever!',
            historicalNote:
              'The workmen who carved the Valley of the Kings called themselves simply "Servants in the Place of Truth" (sḏm-ꜥš m St-Mꜣꜥt)—and painted their own small tombs in their spare time with radiant domestic warmth!',
            words: [
              {
                id: 'w1',
                layout: h(g('A1'), g('G17'), v(g('Q1'), g('X1')), g('C10')),
                transliteration: 'sḏm-ꜥš m st-mꜣꜥt',
                pronounce: 'sedjem-ash em Set-Maat',
                meaning: 'The Servant (Artisan) in the Place of Truth,',
                partOfSpeech: 'Deir el-Medina Title',
                breakdown: 'Servant (𓀀) + Owl m ("in") + Throne-t & Maat St-Mꜣꜥt (𓊨𓏏𓁦 "The Place of Truth" — signature title of every Valley of the Kings tomb builder)!',
                options: [
                  'The Servant (Artisan) in the Place of Truth,',
                  'The Hittite King of Kadesh,',
                  'The Admiral of the Red Sea,',
                  'The Captive Chief of Kush,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('T22'), g('N35'), g('F35'), g('Aa11'), g('P8')),
                transliteration: 'sn-nḏm mꜣꜥ-ḫrw',
                pronounce: 'Sennedjem maa-kheru',
                meaning: 'Sennedjem ("Sweet Brother"), True of Voice,',
                partOfSpeech: 'Artisan Name + Epithet',
                breakdown: 'Twin-Barbed Arrowhead sn (𓌢𓈖 "Brother") + Sweet/Pleasant nḏm (𓄤) + Plinth & Oar mꜣꜥ-ḫrw (𓐙𓊤 "True of Voice")!',
                options: [
                  'Sennedjem ("Sweet Brother"), True of Voice,',
                  'Taharqa, Lord of the Two Lands,',
                  'Ptolemy, Living Forever,',
                  'Cleopatra, Queen of Kings,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('U13'), g('U1'), g('M2')),
                transliteration: 'skꜣ ꜣsḫ',
                pronounce: 'seka asekh',
                meaning: 'plows and harvests golden grain',
                partOfSpeech: 'Compound Verbs',
                breakdown: 'Wooden Ard-Plow skꜣ (𓍁 "plows") + Curved Harvesting Sickle & Grain ꜣsḫ (𓌳𓆰 "reaps/harvests")!',
                options: [
                  'plows and harvests golden grain',
                  'smites and binds foreign rebels',
                  'quarries and hauls pink granite',
                  'steers and anchors warships',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('M2'), g('X1'), g('M17'), g('M17'), g('N36')),
                transliteration: 'm sḫt-jꜣrw',
                pronounce: 'em Sekhet-Iaru',
                meaning: 'in the Field of Reeds (Egyptian Paradise)',
                partOfSpeech: 'Afterlife Paradise',
                breakdown: 'Owl m ("in") + Field sḫt (𓆰𓏏) + Reeds & Irrigated Canal jꜣrw (𓇋𓇋𓈘 = Sekhet-Aaru, the fertile paradise of Osiris)!',
                options: [
                  'in the Field of Reeds (Egyptian Paradise)',
                  'in the Dry Salt Desert',
                  'on the Syrian Battlefield',
                  'inside the Prison Tower',
                ],
              },
              {
                id: 'w5',
                layout: h(v(g('V28'), g('N35'), g('D36')), v(g('N41'), g('X1')), g('I9'), g('U7'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'ḥnꜥ ḥmt.f mrjt ḏt',
                pronounce: 'hena hemet-ef merit djet',
                meaning: 'with his beloved wife forever!',
                partOfSpeech: 'Companion + Eternity',
                breakdown: 'Together with ḥnꜥ (𓎛𓈖𓂝) + Wife & Viper ḥmt.f (𓈟𓏏𓆑 "his wife", Iyneferti) + Hoe mrjt ("beloved") + Eternity ḏt (𓆓𓏏𓇿)!',
                options: [
                  'with his beloved wife forever!',
                  'alone without any food!',
                  'for three winter weeks!',
                  'under a heavy tax burden!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'dem-tt359-inherkhau',
        roomOrder: 2,
        name: 'Deir el-Medina Tomb TT359 — Foreman Inherkhau & Deified Royal Patrons',
        egyptianName: 'ꜥt n Jn-Ḥr-Ḫꜥw ("Painted Vault of Foreman Inherkhau")',
        atmosphere:
          'Steps away in Tomb TT359, Chief Workman Inherkhau kneels before the beloved deified patron saints of the Deir el-Medina village: King Amenhotep I and his mother Queen Ahmose-Nefertari (painted with sacred black skin of fertile resurrection)!',
        sentences: [
          {
            id: 'wb-dem-inherkhau-1',
            title: 'Adoring Village Patrons Amenhotep I & Ahmose-Nefertari',
            exactSpot: 'Vaulted lower burial chamber of Foreman Inherkhau (Tomb TT359, Deir el-Medina)',
            defaultDirection: 'rtl',
            fullTranslation:
              'Giving praise to Djeserkare (Amenhotep I) and Queen Ahmose-Nefertari, Lords of the West, that they may grant a good burial in peace!',
            historicalNote:
              'Amenhotep I and his mother Ahmose-Nefertari founded the royal tomb-builders’ community around 1515 BCE and were worshiped as local oracle gods at Deir el-Medina for 400 years!',
            words: [
              {
                id: 'w1',
                layout: h(g('X8'), g('A30'), g('N35')),
                transliteration: 'rdjt jꜣw n',
                pronounce: 'redit iau en',
                meaning: 'Giving praise and adoration to',
                partOfSpeech: 'Prayer Heading',
                breakdown: 'Gift-Cone rdjt (𓏙 "giving") + Worshipper with Raised Hands jꜣw (𓀢 "praise") + Wave n ("to")!',
                options: [
                  'Giving praise and adoration to',
                  'Declaring fierce war against',
                  'Collecting barley taxes from',
                  'Closing the canal sluice to',
                ],
              },
              {
                id: 'w2',
                layout: cartouche('prenomen', g('N5'), g('D45'), g('D28')),
                transliteration: 'ḏsr-kꜣ-rꜥ',
                pronounce: 'Djeserkare',
                meaning: 'Djeserkare (deified King Amenhotep I)',
                partOfSpeech: 'Patron King Cartouche',
                breakdown: 'Sun Ra (𓇳) + Sacred Wand-Arm ḏsr (𓂦 "holy") + Upraised Ka-Arms kꜣ (𓂓) = Amenhotep I!',
                options: [
                  'Djeserkare (deified King Amenhotep I)',
                  'Nebmaatre (Amenhotep III)',
                  'Usermaatre (Ramesses II)',
                  'Baenre (Merenptah)',
                ],
              },
              {
                id: 'w3',
                layout: cartouche(
                  'nomen',
                  h(g('N11'), g('F31'), g('S29')),
                  h(g('F35'), v(g('D21'), g('X1'))),
                  h(g('M17'), g('D4'), g('B1'))
                ),
                transliteration: 'jꜥḥ-ms nfrt-jrj',
                pronounce: 'Ahmose-Nefertari',
                meaning: 'and Queen Ahmose-Nefertari,',
                partOfSpeech: 'Patron Queen Cartouche',
                breakdown: 'Crescent Moon + Birth-tails (𓇹𓄟𓋴 Ahmose, "Moon-born") + Nefer-tari + Queen (𓄤𓂋𓏏𓇋𓁹𓁐)!',
                options: [
                  'and Queen Ahmose-Nefertari,',
                  'and Queen Cleopatra VII,',
                  'and King Philip Arrhidaeus,',
                  'and General Horemheb,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('V30'), g('Z2'), g('R14')),
                transliteration: 'nbw jmntt',
                pronounce: 'nebu Imentet',
                meaning: 'Lords of the West,',
                partOfSpeech: 'Plural Epithet',
                breakdown: 'Basket + Plural Strokes nbw (𓎟𓏥 "Lords") + West Standard jmntt (𓋿 "of the West").',
                options: [
                  'Lords of the West,',
                  'Sailors of Punt,',
                  'Chiefs of Syria,',
                  'Miners of Gold,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('X8'), g('S29'), g('N35'), g('Q6'), g('F35'), g('G17'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'dj.sn qrst nfrt m ḥtp',
                pronounce: 'di-sen qereset neferet em hotep',
                meaning: 'that they may grant a good burial in peace!',
                partOfSpeech: 'Blessing Clause',
                breakdown: 'Give + .sn (𓏙𓋴𓈖 "that they give") + Sarcophagus Coffin qrst (𓊭 "burial") + Nefer (𓄤 "good") + m ḥtp ("in peace")!',
                options: [
                  'that they may grant a good burial in peace!',
                  'that they may flood the harbor tomorrow!',
                  'that they may march north with spears!',
                  'that they may double the grain tax!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'nobles-tt96-sennefer',
        roomOrder: 3,
        name: 'Tombs of the Nobles (TT96 Sennefer "Vineyard Tomb" & TT55 Ramose)',
        egyptianName: 'ꜥt n Ḥꜣtj-ꜥ n Wꜣst ("Vineyard Hall of the Mayor of Thebes")',
        atmosphere:
          'Climb 40 steep steps down into Mayor Sennefer’s TT96 on Qurna hill, where the wavy rock-cut ceiling is painted as a lush pergola of purple grape clusters hanging overhead while funerary banquet stelae line the pillars!',
        sentences: [
          {
            id: 'wb-nobles-sennefer-1',
            title: 'Thousand-Fold Banquet Offering for Mayor Sennefer of Thebes',
            exactSpot: 'Four square pillars beneath the painted grapevine ceiling in Tomb TT96',
            defaultDirection: 'ltr',
            fullTranslation:
              'An offering which the King gives to Osiris: a thousand of bread and beer, oxen and fowl, for the Mayor of Thebes (Luxor), True of Voice!',
            historicalNote:
              'Sennefer served as Mayor of Thebes and Overseer of the Gardens of Amun under Amenhotep II—so he turned his entire burial ceiling into an eternal shaded grape arbor!',
            words: [
              {
                id: 'w1',
                layout: h(g('M23'), g('X8'), v(g('R4'), h(g('X1'), g('Q3'))), g('Q1'), g('D4'), g('A40')),
                transliteration: 'ḥtp-dj-nsw wsjr',
                pronounce: 'hetep-di-nesu Wesir',
                meaning: 'An offering which the King gives to Osiris:',
                partOfSpeech: 'Offering Heading',
                breakdown: 'King-gives-an-offering (𓇓𓏙𓊵𓏏𓊪) + Throne-Eye-God Osiris (𓊨𓁹𓀭)!',
                options: [
                  'An offering which the King gives to Osiris:',
                  'A battle order from the Chariot General:',
                  'A quarry tally from the Eastern Hills:',
                  'A voyage log across the Red Sea:',
                ],
              },
              {
                id: 'w2',
                layout: h(g('M12'), g('G17'), g('X1'), g('W22')),
                transliteration: 'ḫꜣ m t ḥnqt',
                pronounce: 'kha em ta henqet',
                meaning: 'a thousand of bread and beer,',
                partOfSpeech: 'Banquet Menu (Part 1)',
                breakdown: '1,000-Lotus ḫꜣ (𓆼 "a thousand") + Owl m ("of") + Bread Loaf t (𓏏 "bread") + Beer Jar ḥnqt (𓏊 "beer")!',
                options: [
                  'a thousand of bread and beer,',
                  'a hundred bronze helmets,',
                  'ten cedar steering oars,',
                  'two granite obelisks,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('M12'), g('G17'), g('E1'), g('H1')),
                transliteration: 'ḫꜣ m kꜣw ꜣpdw',
                pronounce: 'kha em kau apedu',
                meaning: 'a thousand of oxen and roast fowl,',
                partOfSpeech: 'Banquet Menu (Part 2)',
                breakdown: '1,000-Lotus ḫꜣ (𓆼 "a thousand") + Owl m ("of") + Bull kꜣw (𓃒 "beef/oxen") + Duck Head ꜣpdw (𓅿 "fowl")!',
                options: [
                  'a thousand of oxen and roast fowl,',
                  'five ships of dark ebony wood,',
                  'seven scrolls of astronomy,',
                  'three chests of war arrows,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N35'), g('F4'), g('D36'), g('N35'), g('R19'), g('O49')),
                transliteration: 'n ḥꜣtj-ꜥ n wꜣst',
                pronounce: 'en haty-a en Waset',
                meaning: 'for the Mayor of Thebes (Luxor),',
                partOfSpeech: 'Noble Civic Title',
                breakdown: 'Wave n ("for") + Lion Forepart & Forearm ḥꜣtj-ꜥ (𓄂𓂝 "Foremost of Arm" = Mayor / Count!) + Wave n ("of") + Waset Scepter & City (𓋆𓊖 "Thebes/Luxor")!',
                options: [
                  'for the Mayor of Thebes (Luxor),',
                  'for the Rebel Chief of Libya,',
                  'for the Ferryman of Memphis,',
                  'for the Miner of Turquoise,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('T22'), g('F35'), g('Aa11'), g('P8')),
                transliteration: 'sn-nfr mꜣꜥ-ḫrw',
                pronounce: 'Sennefer maa-kheru',
                meaning: 'Sennefer, True of Voice!',
                partOfSpeech: 'Mayor Name + Epithet',
                breakdown: 'Twin-Barbed Arrowhead sn (𓌢 "Brother") + Nefer (𓄤 "Good/Beautiful" -> Sennefer) + Plinth & Oar mꜣꜥ-ḫrw (𓐙𓊤 "True of Voice")!',
                options: [
                  'Sennefer, True of Voice!',
                  'Taharqa, Living Forever!',
                  'Alexander, Son of Ra!',
                  'Cleopatra, Lady of Crowns!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // NOBLES 2 — SHEIKH ABD EL-QURNA MASTERPIECE TRIO: TT52 NAKHT, TT69 MENNA & TT100 REKHMIRE
  // ==========================================================================
  {
    id: 'wb-qurna-nobles-nakht-menna-rekhmire',
    name: 'Qurna Nobles’ Tombs — Nakht (TT52), Menna (TT69) & Vizier Rekhmire (TT100)',
    egyptianName: 'TT52 · TT69 · TT100 ("Music, Tilapia Marshes & World Tribute on Qurna Hill")',
    category: 'artisan-noble-tomb',
    area: 'Sheikh Abd el-Qurna Hillside (Open Nobles’ Ticket)',
    rulers: 'Astronomer Nakht, Field-Scribe Menna & Vizier Rekhmire (18th Dynasty)',
    overview:
      'Clustered on sunny Sheikh Abd el-Qurna hill are the three most famous painted daily-life tombs in all Egypt: Astronomer Nakht’s musician trio and fish-eating tabby cat (TT52), Scribe Menna’s papyrus fishing and grain harvest (TT69), and Vizier Rekhmire’s soaring hall of Minoan, Nubian, and Syrian tribute (TT100)!',
    rooms: [
      {
        id: 'qurna-tt52-nakht',
        roomOrder: 1,
        name: 'Tomb TT52 (Nakht) — Banquet Trio of Musicians & Blind Harpist',
        egyptianName: 'TT52 · Wsḫt n Wnwtj Nḫt ("Banquet Chapel of Astronomer of Amun Nakht")',
        atmosphere:
          'Step into the tiny, jewel-bright transverse hall of Nakht, Astronomer and Hour-Priest of Amun: three graceful female musicians play the harp (`𓏢`), double flute, and lute while a blind male harpist sings and a striped cat devours a fish under Nakht and Tawi’s banquet chair!',
        sentences: [
          {
            id: 'wb-nobles-nakht-1',
            title: 'Harpist’s Banquet Song for Astronomer of Amun Nakht (TT52)',
            exactSpot: 'South wing of the transverse painted chapel of Tomb TT52 (Sheikh Abd el-Qurna)',
            defaultDirection: 'ltr',
            fullTranslation:
              'Make a joyful holiday, O Hour-Priest of Amun Nakht, listening to harp music with your beloved wife Tawi!',
            historicalNote:
              'Egyptian tomb banquet songs ("Songs of the Harper") urged the living and dead alike to "celebrate the beautiful day (`jr hrw nfr`), put myrrh on your head, and rejoice in love"!',
            words: [
              {
                id: 'w1',
                layout: h(g('D4'), v(g('N5'), g('Z1')), g('F35')),
                transliteration: 'jr hrw nfr',
                pronounce: 'ir heru nefer',
                meaning: 'Make a joyful holiday ("celebrate a beautiful day"),',
                partOfSpeech: 'Famous Banquet Idiom',
                breakdown: 'Eye jr (𓁹 "Make!") + Sun-Stroke hrw (𓇳/𓏤 "day") + Nefer (𓄤 "beautiful/festive") = Egypt’s classic toast `ir heru nefer`!',
                options: [
                  'Make a joyful holiday ("celebrate a beautiful day"),',
                  'Close the heavy granite quarry gate,',
                  'March across the dry desert gravel,',
                  'Pay double silver taxes at noon,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('N14'), g('N35'), g('M17'), v(g('Y5'), g('N35'))),
                transliteration: 'wnwtj n jmn',
                pronounce: 'wenuty en Amun',
                meaning: 'O Astronomer (Hour-Watcher) of Amun,',
                partOfSpeech: 'Priestly Title',
                breakdown: 'Star wnwtj (𓇼 "Hour-Priest / Star-Observer", tracking temple festival hours at Karnak!) + Wave n ("of") + Amun (𓇋𓏠𓈖)!',
                options: [
                  'O Astronomer (Hour-Watcher) of Amun,',
                  'O Captive Charioteer of Hatti,',
                  'O Prisoner of the Harbor Watch,',
                  'O Miner of Red Desert Salt,',
                ],
              },
              {
                id: 'w3',
                layout: h(v(g('N35'), g('Aa1'), g('X1')), g('D40'), g('A50')),
                transliteration: 'nḫt',
                pronounce: 'Nakht',
                meaning: 'Nakht ("The Strong One"),',
                partOfSpeech: 'Tomb Owner Name',
                breakdown: 'Wave N + Sieve Ḫ + Loaf T + Strong Arm + Seated Noble (𓈖𓐍𓏏𓂡𓀻 = Nakht)!',
                options: [
                  'Nakht ("The Strong One"),',
                  'Qliopadrat (Cleopatra VII),',
                  'Autokrator Kaisaros,',
                  'Taharqa of Kush,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('Y7'), g('F35'), g('Z2')),
                transliteration: 'ḥr sḏm bnt nfrt',
                pronounce: 'her sedjem benet neferet',
                meaning: 'delighting in sweet harp music and song',
                partOfSpeech: 'Musical Phrase',
                breakdown: 'Arched Harp bnt (𓏢 "harp") + Nefer & Plural (𓄤𓏥 "beautiful music")!',
                options: [
                  'delighting in sweet harp music and song',
                  'hauling limestone blocks up a ramp',
                  'forging bronze helmets in smoke',
                  'counting empty sacks of straw',
                ],
              },
              {
                id: 'w5',
                layout: h(v(g('V28'), g('N35'), g('D36')), v(g('N41'), g('X1')), g('V31'), g('U7')),
                transliteration: 'ḥnꜥ ḥmt.k mrjt',
                pronounce: 'hena hemet-ek merit',
                meaning: 'together with your beloved wife (Songstress Tawi)!',
                partOfSpeech: 'Companion',
                breakdown: 'Together with ḥnꜥ (𓎛𓈖𓂝) + Wife & Basket .k (𓈟𓏏𓎡 "your wife") + Hoe mrjt ("beloved")!',
                options: [
                  'together with your beloved wife (Songstress Tawi)!',
                  'alone inside a locked watchtower!',
                  'against the chariots of Syria!',
                  'without bread, beer, or wine!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'qurna-tt69-menna',
        roomOrder: 2,
        name: 'Tomb TT69 (Menna) — Spearing Twin Tilapia Fish & Measuring the Harvest',
        egyptianName: 'TT69 · Sḫt-Wꜣḏt n Zẖꜣw Mnnꜣ ("Tilapia Marsh & Harvest Hall of Menna")',
        atmosphere:
          'Walk into Field-Scribe Menna’s lively T-shaped chapel (TT69): on the left walls scribes measure golden wheat fields with knotted ropes while farmers winnow grain; on the right inner wall Menna glides through a crocodile-and-lotus marsh spearing twin Nile tilapia fish (`𓆛𓆛`)!',
        sentences: [
          {
            id: 'wb-nobles-menna-2',
            title: 'Field-Scribe Menna Spearing Twin Nile Tilapia Fish in the Marsh',
            exactSpot: 'Inner axial corridor wall & agricultural hall of Tomb TT69 (Sheikh Abd el-Qurna)',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Scribe of the Fields of the Lord of the Two Lands, Menna, spears Nile tilapia fish in the lotus marsh in joy!',
            historicalNote:
              'Look at the twin tilapia fish (`𓆛`) on Menna’s spear: female Nile tilapia hold their fertilized eggs inside their mouths until tiny live fry swim right out—making the tilapia Egypt’s supreme symbol of miraculous rebirth!',
            words: [
              {
                id: 'w1',
                layout: h(g('Y3'), g('M2'), g('Z2'), g('N35'), v(g('V30'), g('N16'), g('N16'))),
                transliteration: 'zẖꜣw-ꜣḥwt n nb-tꜣwj',
                pronounce: 'zekhau-ahut en neb-tawy',
                meaning: 'The Scribe of the Fields of the Lord of the Two Lands,',
                partOfSpeech: 'Official Title',
                breakdown: 'Scribe’s Palette zẖꜣw (𓏟) + Field Plants ꜣḥwt (𓆰𓏥 "agricultural fields") + of the Lord of the Two Lands (𓈖𓎟𓇿𓇿, the Pharaoh)!',
                options: [
                  'The Scribe of the Fields of the Lord of the Two Lands,',
                  'The Rebel Charioteer of the Land of Kheta,',
                  'The Sea Peoples Raider of the Delta,',
                  'The Foreign Envoy of Babylon,',
                ],
              },
              {
                id: 'w2',
                layout: h(v(g('Y5'), g('N35')), g('N35'), g('G1'), g('A50')),
                transliteration: 'mnnꜣ',
                pronounce: 'Menna',
                meaning: 'Menna,',
                partOfSpeech: 'Tomb Owner Name',
                breakdown: 'Senet Board MN + Wave N + Vulture A + Seated Noble (𓏠𓈖𓈖𓄿𓀻 = Menna)!',
                options: [
                  'Menna,',
                  'Cleopatra,',
                  'Augustus,',
                  'Taharqa,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('T21'), g('K1'), g('K1')),
                transliteration: 'stj jntj',
                pronounce: 'seti inety',
                meaning: 'spears twin Nile tilapia fish (symbols of rebirth)',
                partOfSpeech: 'Verb + Quarry',
                breakdown: 'Harpoon stj (𓌡 "spears") + Two Nile Tilapia Fish jntj (𓆛𓆛 "two bulti / tilapia fish")!',
                options: [
                  'spears twin Nile tilapia fish (symbols of rebirth)',
                  'forges heavy bronze chariot axles',
                  'quarries blocks of black granite',
                  'locks chests of temple silver',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('M8'), g('M9')),
                transliteration: 'm šꜣ n zšnw',
                pronounce: 'em sha en zeshenu',
                meaning: 'in the blooming lotus marsh',
                partOfSpeech: 'Marsh Setting',
                breakdown: 'Owl m ("in") + Lotus Pool šꜣ (𓆷) + Lotus Blossom zšnw (𓆸)!',
                options: [
                  'in the blooming lotus marsh',
                  'inside the dusty brick kiln',
                  'atop the dry desert cliff',
                  'behind the iron fortress door',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), v(g('F40'), g('X1')), g('F34')),
                transliteration: 'm ꜣwt-jb',
                pronounce: 'em aut-ib',
                meaning: 'in joy of heart!',
                partOfSpeech: 'Idiom',
                breakdown: 'Owl m ("in") + Spine & Heart ꜣwt-jb (𓄫𓏏𓄣 "joy of heart").',
                options: ['in joy of heart!', 'in bitter sorrow!', 'under heavy tax!', 'in chains!'],
              },
            ],
          },
        ],
      },
      {
        id: 'qurna-tt100-rekhmire',
        roomOrder: 3,
        name: 'Tomb TT100 (Vizier Rekhmire) — Soaring Hall of Foreign Tribute & Royal Craftsmen',
        egyptianName: 'TT100 · Wsḫt-Qꜣt n Ṯꜣtj Rḫ-Mj-Rꜥ ("8-Meter Rising Hall of the Prime Minister")',
        atmosphere:
          'Step into TT100’s awe-inspiring axial corridor whose ceiling climbs steadily to 8 meters high! Every inch is packed with encyclopedic scenes of Prime Minister Rekhmire receiving giraffes, ivory, and Minoan silver vases from Punt, Nubia, Crete (Keftiu), and Syria, plus brickmakers, bronze-casters, and temple sculptors at work!',
        sentences: [
          {
            id: 'wb-nobles-rekhmire-3',
            title: 'Vizier Rekhmire Receiving Tribute of All Lands for Thutmose III',
            exactSpot: 'Transverse hall & rising axial gallery of Tomb TT100 (Sheikh Abd el-Qurna)',
            defaultDirection: 'ltr',
            fullTranslation:
              'Mayor of the City and Vizier Rekhmire ("Wise Like Ra") receives the tribute of every foreign land for Menkheperre (Thutmose III)!',
            historicalNote:
              'Rekhmire’s transverse hall also preserves the complete hieroglyphic text of "The Duties of the Vizier"—Egypt’s constitutional charter commanding the Prime Minister to judge rich and poor impartially according to Maat!',
            words: [
              {
                id: 'w1',
                layout: h(g('M17'), g('G17'), g('D21'), g('O49'), g('A50')),
                transliteration: 'jmj-r-njwt ṯꜣtj',
                pronounce: 'imy-ra-niut tjaty',
                meaning: 'The Governor of the City (Thebes) and Vizier (Prime Minister),',
                partOfSpeech: 'Supreme Civil Title',
                breakdown: 'Overseer jmj-r (𓇋𓅓𓂋) + City Crossroads njwt (𓊖 "The City", nickname of Thebes!) + Vizier Noble ṯꜣtj (𓀻)!',
                options: [
                  'The Governor of the City (Thebes) and Vizier (Prime Minister),',
                  'The Ferryman of the Western Canal,',
                  'The Apprentice Baker of the Kitchen,',
                  'The Captive Archer of Retjenu,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D21'), g('Aa1'), g('Y1'), g('W19'), g('N5')),
                transliteration: 'rḫ-mj-rꜥ',
                pronounce: 'Rekh-mi-Ra',
                meaning: 'Rekhmire ("He Who Knows Like Ra"),',
                partOfSpeech: 'Vizier’s Meaningful Name',
                breakdown: 'Mouth r + Sieve ḫ + Scroll rḫ (𓂋𓐍𓏛 "Knows / Wise") + Milk-Jug mj (𓏇 "like") + Sun Disk Ra (𓇳) = Rekh-mi-Ra!',
                options: [
                  'Rekhmire ("He Who Knows Like Ra"),',
                  'Qliopadrat (Cleopatra VII),',
                  'Autokrator Kaisaros,',
                  'Queen Tyti of QV52,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('S29'), g('D36'), g('W24'), g('Z2'), g('S12')),
                transliteration: 'šzp jnw nbw',
                pronounce: 'shesep inu nebu',
                meaning: 'receives the precious tribute and gold',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Receives + Tribute Pots jnw (𓏌𓏥 "diplomatic gifts / tribute") + Gold Collar nbw (𓋞 "gold")!',
                options: [
                  'receives the precious tribute and gold',
                  'abandons the wooden plow and oxen',
                  'shatters the clay jars in the street',
                  'hides inside the dark reed hut',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N35'), g('N25'), g('V30')),
                transliteration: 'n ḫꜣst nbt',
                pronounce: 'en khaset nebet',
                meaning: 'of every foreign land (Keftiu/Crete, Punt, Kush & Syria)',
                partOfSpeech: 'Genitive',
                breakdown: 'Wave n ("of") + Three Foreign Hills ḫꜣst (𓈉) + Basket nbt (𓎟 "every")!',
                options: [
                  'of every foreign land (Keftiu/Crete, Punt, Kush & Syria)',
                  'of a single small vegetable garden',
                  'of the empty desert salt pan',
                  'of the broken brick oven',
                ],
              },
              {
                id: 'w5',
                layout: h(g('N35'), cartouche('prenomen', g('N5'), g('Y5'), g('L1'))),
                transliteration: 'n mn-ḫpr-rꜥ',
                pronounce: 'en Menkheperre',
                meaning: 'for Pharaoh Menkheperre (Thutmose III)!',
                partOfSpeech: 'Royal Sovereign',
                breakdown: 'Wave n ("for") + Sun-Board-Scarab Menkheperre (𓇳𓏠𓆣 = Thutmose III)!',
                options: [
                  'for Pharaoh Menkheperre (Thutmose III)!',
                  'for Emperor Augustus of Rome!',
                  'for Queen Cleopatra VII!',
                  'against the Temple of Amun!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const WEST_BANK_MONUMENTS: WestBankMonument[] = [
  ...WEST_BANK_TEMPLES,
  ...VALLEY_OF_THE_KINGS_TOMBS,
  ...VALLEY_OF_THE_QUEENS_TOMBS,
  ...WEST_BANK_NOBLE_TOMBS,
].map((monument, idx) => ({
  ...monument,
  siteNumber: idx + 1,
}));

export const ALL_WEST_BANK_ROOMS = WEST_BANK_MONUMENTS.flatMap((monument) =>
  monument.rooms.map((room) => ({
    ...room,
    monumentId: monument.id,
    monumentName: monument.name,
    siteNumber: monument.siteNumber,
    category: monument.category,
  }))
);

export const ALL_WEST_BANK_SENTENCES = WEST_BANK_MONUMENTS.flatMap((monument) =>
  monument.rooms.flatMap((room) =>
    room.sentences.map((sentence) => ({
      ...sentence,
      roomId: room.id,
      roomName: room.name,
      roomOrder: room.roomOrder,
      monumentId: monument.id,
      monumentName: monument.name,
      siteNumber: monument.siteNumber,
    }))
  )
);
