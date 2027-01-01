import type { WestBankMonument } from '../types/hieroglyph';
import { cartouche, g, h, v } from './layoutHelpers';

/**
 * Room-by-Room Luxor West Bank Temples & Tombs Sentence Corpus (Imentet Waset).
 * Covers 10 major West Bank mortuary temples and royal/queen/artisan/noble graves,
 * walking room by room (3 rooms per monument = 30 distinct rooms & complete wall sentences).
 */
export const WEST_BANK_MONUMENTS: WestBankMonument[] = [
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
  // SITE 5 — TOMB KV62: TUTANKHAMUN (Valley of the Kings)
  // ==========================================================================
  {
    id: 'wb-kv62-tutankhamun',
    siteNumber: 5,
    name: 'Tomb KV62 — King Tutankhamun',
    egyptianName: 'Ḥwt-Nbw n Twt-ꜥnḫ-Jmn ("House of Gold in the Great Valley")',
    category: 'royal-tomb',
    area: 'Valley of the Kings · Central Floor',
    rulers: 'Tutankhamun & Successor Ay (18th Dynasty)',
    overview:
      'Discovered intact by Howard Carter in 1922, KV62 leads down 16 steps through an Antechamber sealed by Anubis into the vivid yellow-gold Burial Chamber where Tutankhamun’s mummy still rests in his quartzite sarcophagus.',
    rooms: [
      {
        id: 'kv62-antechamber',
        roomOrder: 1,
        name: 'Sealed Doorway & Antechamber',
        egyptianName: 'ꜥrrwt ḫtmt ("The Royal Necropolis Seal Gate")',
        atmosphere:
          'At the bottom of the 16 limestone steps, unbroken plaster necropolis seals stamped with Anubis over nine bound captives guarded the doorway into the Antechamber piled high with golden chariots and lion couches.',
        sentences: [
          {
            id: 'wb-kv62-seal-1',
            title: 'Necropolis Jackal Seal & Tomb Protection of Tutankhamun',
            exactSpot: 'Plastered doorway between the entrance corridor, Antechamber, and Burial Chamber',
            defaultDirection: 'ltr',
            fullTranslation:
              'Anubis, upon his mountain, guards the tomb of the Dual King Nebkheperure (Tutankhamun) in the Great West forever!',
            historicalNote:
              'When Carter saw the intact Jackal-over-Nine-Captives necropolis seal on this doorway on November 24, 1922, he knew a royal burial behind it had survived 3,245 years untouched.',
            words: [
              {
                id: 'w1',
                layout: h(g('M17'), v(g('N35'), g('Q3')), g('G43'), g('E15')),
                transliteration: 'jnpw',
                pronounce: 'Anpu (Anubis)',
                meaning: 'Anubis, Jackal Guardian of the Dead,',
                partOfSpeech: 'Deity Subject',
                breakdown: 'Reed j + Wave n + Stool p + Quail w + Recumbent Black Jackal on Shrine (𓇋𓈖𓊪𓅱𓃢 = Anpu / Anubis)!',
                options: [
                  'Anubis, Jackal Guardian of the Dead,',
                  'Sobek, Crocodile of the River,',
                  'Khonsu, Traveler of the Moon,',
                  'Min, Lord of the Harvest,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D2'), g('N29'), g('I9')),
                transliteration: 'tpj-ḏw.f',
                pronounce: 'tepy-dju-ef',
                meaning: '"He Who is Upon His Mountain" (watching the Valley),',
                partOfSpeech: 'Anubis Epithet',
                breakdown: 'Head/Upon tp (𓁷) + Desert Slope/Mountain ḏw (𓈎) + Viper .f (𓆑 "his")—Anubis crouches atop the Valley of the Kings cliffs!',
                options: [
                  '"He Who is Upon His Mountain" (watching the Valley),',
                  '"He Who Sails to the Sea Islands",',
                  '"He Who Measures the Wheat Field",',
                  '"He Who Forges Bronze Swords",',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D43'), g('O1'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'ḫwj pr-ḏt',
                pronounce: 'khui per-djet',
                meaning: 'protects the House of Eternity (tomb)',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Arm Wielding Sacred Flail ḫwj (𓂤 "protects/shields") + House pr + Eternity ḏt (𓉐𓆓𓏏𓇿 pr-ḏt = "House of Eternity", i.e. the tomb)!',
                options: [
                  'protects the House of Eternity (tomb)',
                  'floods the canal of the garden',
                  'opens the market of the harbor',
                  'breaks the oars of the boat',
                ],
              },
              {
                id: 'w4',
                layout: h(
                  g('N35'),
                  v(g('M23'), g('X1')),
                  v(g('L2'), g('X1')),
                  cartouche('prenomen', g('N5'), g('L1'), g('Z2'), g('V30'))
                ),
                transliteration: 'n nsw-bjtj nb-ḫprw-rꜥ',
                pronounce: 'en nesu-bity Nebkheperure',
                meaning: 'of the Dual King Nebkheperure (Tutankhamun)',
                partOfSpeech: 'Genitive + Cartouche',
                breakdown: 'Wave n ("of") + Dual King + Sun + Scarab + 3 Strokes + Basket (𓇳𓆣𓏥𓎟 Nebkheperure = Tutankhamun)!',
                options: [
                  'of the Dual King Nebkheperure (Tutankhamun)',
                  'of the Dual King Kheperkare (Senusret I)',
                  'of the Dual King Menmaatre (Seti I)',
                  'of the Dual King Baenre (Merenptah)',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('R14'), g('O29'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'm jmntt ꜥꜣt ḏt',
                pronounce: 'em Imentet aat djet',
                meaning: 'in the Great West forever!',
                partOfSpeech: 'Locative + Eternity',
                breakdown: 'Owl m ("in") + West Standard jmntt (𓋿) + Great Column ꜥꜣ (𓉻) + Eternity ḏt (𓆓𓏏𓇿)!',
                options: [
                  'in the Great West forever!',
                  'in the Eastern Quarry today!',
                  'on the Syrian Road twice!',
                  'aboard the Punt Fleet now!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv62-north-wall-ay',
        roomOrder: 2,
        name: 'Golden Burial Chamber — North Wall ("Opening of the Mouth")',
        egyptianName: 'Pr-Nbw ("The House of Gold — North Wall")',
        atmosphere:
          'Stepping down into the vivid yellow-painted Burial Chamber around Tutankhamun’s red-quartzite sarcophagus, look right at the North Wall: leopard-skin-clad Pharaoh Ay touches an adze to the mummy’s lips!',
        sentences: [
          {
            id: 'wb-kv62-mouth-1',
            title: 'Pharaoh Ay Performing the "Opening of the Mouth" on Tutankhamun',
            exactSpot: 'Right side of the North Wall inside KV62’s Golden Burial Chamber',
            defaultDirection: 'rtl',
            fullTranslation:
              'The Dual King Kheperkheperure (Ay) performs the Opening of the Mouth for the Osiris-King Tutankhamun, True of Voice, that he may live forever!',
            historicalNote:
              'By painting himself wearing a priestly leopard skin AND the blue royal Khepresh war crown while performing Tutankhamun’s funeral rite, elderly courtier Ay legitimized his succession to Egypt’s throne!',
            words: [
              {
                id: 'w1',
                layout: h(
                  v(g('M23'), g('X1')),
                  v(g('L2'), g('X1')),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('L1'), g('L1'), g('Z2')),
                    h(g('D4'), g('C10'))
                  )
                ),
                transliteration: 'nsw-bjtj ḫpr-ḫprw-rꜥ jr-mꜣꜥt',
                pronounce: 'nesu-bity Kheperkheperure Irmaat',
                meaning: 'The Dual King Kheperkheperure (Pharaoh Ay)',
                partOfSpeech: 'Title + Double-Scarab Cartouche',
                breakdown: 'Dual King + Sun + TWO Scarabs & Plural + Eye & Maat (𓇳𓆣𓆣𓏥𓁹𓁦 = Pharaoh Ay)!',
                options: [
                  'The Dual King Kheperkheperure (Pharaoh Ay)',
                  'The Dual King Nebhepetre (Mentuhotep II)',
                  'The Dual King Usermaatre (Ramesses II)',
                  'The Dual King Taharqa of Kush',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D4'), v(g('F13'), g('X1')), g('D21')),
                transliteration: 'jrj wpt-r',
                pronounce: 'iri wepet-ro',
                meaning: 'performs the "Opening of the Mouth"',
                partOfSpeech: 'Ritual Ceremony',
                breakdown: 'Eye jrj (𓁹 "performing") + Spreading Ox-Horns + t wpt (𓄋𓏏 "Opening") + Human Mouth r (𓂋 "of the Mouth")—restoring breath, sight, and speech to the mummy!',
                options: [
                  'performs the "Opening of the Mouth"',
                  'launches the fleet of cedar ships',
                  'measures the boundary of the farm',
                  'forges the chariot wheels of bronze',
                ],
              },
              {
                id: 'w3',
                layout: h(
                  g('N35'),
                  g('Q1'),
                  g('D4'),
                  g('M23'),
                  cartouche(
                    'nomen',
                    h(g('M17'), v(g('Y5'), g('N35'))),
                    h(g('X1'), g('G43'), g('X1'), g('S34')),
                    h(g('S38'), g('O28'), g('M26'))
                  )
                ),
                transliteration: 'n wsjr-nsw twt-ꜥnḫ-jmn',
                pronounce: 'en Wesir-nesu Tutankhamun',
                meaning: 'for the Osiris-King Tutankhamun,',
                partOfSpeech: 'Deceased King + Cartouche',
                breakdown: 'Wave n ("for") + Throne-Eye-Sedge wsjr-nsw (𓊨𓁹𓇓 "the Osiris-King") + Tutankhamun’s birth cartouche!',
                options: [
                  'for the Osiris-King Tutankhamun,',
                  'for the Living Queen Cleopatra,',
                  'for the Hittite Prince of Kadesh,',
                  'for the Sailor of Elephantine,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('Aa11'), g('P8')),
                transliteration: 'mꜣꜥ-ḫrw',
                pronounce: 'maa-kheru',
                meaning: 'True of Voice,',
                partOfSpeech: 'Funerary Epithet',
                breakdown: 'Plinth mꜣꜥ (𓐙 "true") + Oar ḫrw (𓊤 "voice").',
                options: [
                  'True of Voice,',
                  'Swift of Foot,',
                  'Fierce of Bow,',
                  'Rich in Cattle,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('S34'), g('I9'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'ꜥnḫ.f ḏt',
                pronounce: 'ankh-ef djet',
                meaning: 'so that he may live forever!',
                partOfSpeech: 'Purpose Clause',
                breakdown: 'Ankh (𓋹 "live") + Viper .f (𓆑 "he") + Cobra-t-land ḏt (𓆓𓏏𓇿 "forever")!',
                options: [
                  'so that he may live forever!',
                  'before the marketplace closes!',
                  'until the harvest is gathered!',
                  'inside the northern granary!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv62-west-south-walls',
        roomOrder: 3,
        name: 'Golden Burial Chamber — West & South Walls (Amduat & Hathor)',
        egyptianName: 'Sbꜣ n Dwꜣt ("Portal of the 12 Night Baboons & Hathor")',
        atmosphere:
          'Turn toward the West and South walls of KV62’s burial chamber: twelve seated baboons guard the 1st Hour of the night while Hathor holds an Ankh directly to Tutankhamun’s nostrils as Anubis stands behind him!',
        sentences: [
          {
            id: 'wb-kv62-hathor-1',
            title: 'Hathor & Anubis Welcoming Tutankhamun into the Duat',
            exactSpot: 'South Wall & left side of North Wall inside KV62’s Burial Chamber',
            defaultDirection: 'ltr',
            fullTranslation:
              'Words spoken by Hathor, Lady of the West: "Welcome in peace into the Duat, O Son of Ra Tutankhamun, living like Ra every day!"',
            historicalNote:
              'Notice the scarab boat of Khepri painted on the West Wall directly above the 12 baboons—promising that young Tutankhamun will sail safely through the night and be reborn with the dawn sun.',
            words: [
              {
                id: 'w1',
                layout: h(g('I10'), g('S43'), v(g('M17'), g('N35')), g('O10'), v(g('V30'), g('X1')), g('R14')),
                transliteration: 'ḏd-mdw jn ḥwt-ḥr nbt-jmntt',
                pronounce: 'djed-medu in Hathor nebet-Imentet',
                meaning: 'Words spoken by Hathor, Lady of the West:',
                partOfSpeech: 'Goddess Speech',
                breakdown: 'Words spoken by (𓆓𓌃𓇋𓈖) + Hathor (𓉡) + Lady of the West (𓎟𓏏𓋿)!',
                options: [
                  'Words spoken by Hathor, Lady of the West:',
                  'Words spoken by Seth of the Red Desert:',
                  'Words spoken by Ptah of the Workshop:',
                  'Words spoken by Khnum of the Cataract:',
                ],
              },
              {
                id: 'w2',
                layout: h(g('M17'), g('M17'), g('D54'), g('G17'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'jj.tj m ḥtp',
                pronounce: 'iiti em hotep',
                meaning: '"Welcome in peace',
                partOfSpeech: 'Divine Greeting',
                breakdown: 'Reeds + Walking Legs jj.tj (𓇋𓇋𓂻 "Welcome!") + Owl m ("in") + Hotep Mat (𓊵𓏏𓊪 "peace")!',
                options: [
                  '"Welcome in peace',
                  '"Hasten into battle',
                  '"Count the gold rings',
                  '"Repair the broken wall',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D21'), g('N15'), g('O1')),
                transliteration: 'r dwꜣt',
                pronounce: 'er Duat',
                meaning: 'into the Duat (Starry Underworld),',
                partOfSpeech: 'Destination',
                breakdown: 'Mouth r (𓂋 "into") + Five-Pointed Star inside Circle + House Plan dwꜣt (𓇽𓉐 "the Duat / Underworld")!',
                options: [
                  'into the Duat (Starry Underworld),',
                  'into the Syrian cedar forest,',
                  'aboard the Punt cargo vessel,',
                  'inside the copper smeltery,',
                ],
              },
              {
                id: 'w4',
                layout: h(
                  g('G39'),
                  g('N5'),
                  cartouche(
                    'nomen',
                    h(g('M17'), v(g('Y5'), g('N35'))),
                    h(g('X1'), g('G43'), g('X1'), g('S34')),
                    h(g('S38'), g('O28'), g('M26'))
                  )
                ),
                transliteration: 'zꜣ-rꜥ twt-ꜥnḫ-jmn',
                pronounce: 'Sa-Ra Tutankhamun',
                meaning: 'O Son of Ra, Tutankhamun,',
                partOfSpeech: 'Vocative + Cartouche',
                breakdown: 'Son of Ra (𓅭𓇳) + Tut-ankh-Amun Heqa-Iunu-Shemau!',
                options: [
                  'O Son of Ra, Tutankhamun,',
                  'O Son of Ra, Senusret I,',
                  'O Daughter of Ra, Hatshepsut,',
                  'O Son of Ra, Merenptah,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('S34'), g('W19'), g('N5'), v(g('N5'), g('Z1')), g('V30')),
                transliteration: 'ꜥnḫ mj rꜥ rꜥ nb',
                pronounce: 'ankh mi Ra ra neb',
                meaning: 'living like Ra every day!"',
                partOfSpeech: 'Solar Blessing',
                breakdown: 'Ankh (𓋹 "living") + Milk-Jug mj (𓏇 "like") + Sun Ra (𓇳) + Day & Basket rꜥ nb (𓇳𓏤𓎟 "every day")!',
                options: [
                  'living like Ra every day!"',
                  'sleeping in dust and shadow!"',
                  'paying tribute of cattle!"',
                  'guarding the river bridge!"',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // SITE 6 — TOMB KV17: SETI I (Valley of the Kings)
  // ==========================================================================
  {
    id: 'wb-kv17-seti1',
    siteNumber: 6,
    name: 'Tomb KV17 — King Seti I',
    egyptianName: 'St-ꜥꜣt n Mn-Mꜣꜥt-Rꜥ ("The Great Tomb of Seti I")',
    category: 'royal-tomb',
    area: 'Valley of the Kings · East Spur',
    rulers: 'Seti I (19th Dynasty)',
    overview:
      'Descending 137 meters into the mountain, KV17 is the longest, deepest, and most artistically refined tomb in the Valley of the Kings—every single wall and pillar covered in painted raised relief culminating in a lapis-blue vaulted astronomical ceiling!',
    rooms: [
      {
        id: 'kv17-litany-corridor',
        roomOrder: 1,
        name: 'Entrance Corridors — The Litany of Ra',
        egyptianName: 'Dwꜣ-Rꜥ m Jmntt ("Corridor of Adoring Ra in the West")',
        atmosphere:
          'Step past the sunny entrance threshold into KV17’s first descending corridor: crisp white limestone walls swarm with vertical columns of the Litany of Ra praising the 75 nocturnal forms of the sun god!',
        sentences: [
          {
            id: 'wb-kv17-litany-1',
            title: 'Opening Invocation of the Litany of Ra',
            exactSpot: 'First & second descending corridors just inside the entrance of KV17',
            defaultDirection: 'rtl',
            fullTranslation:
              'Adoring Ra when he sets in the western horizon: "Praise to you, O Ra, Lord of Maat! You illuminate the Duat for King Menmaatre (Seti I)!"',
            historicalNote:
              'Royal tomb entrances always begin with the Litany of Ra because the sunlight physically reaches these first walls—marking the moment the daytime sun enters the mountain as the Night-Sun.',
            words: [
              {
                id: 'w1',
                layout: h(g('N14'), g('A30'), v(g('N5'), g('Z1'))),
                transliteration: 'dwꜣ rꜥ',
                pronounce: 'dua Ra',
                meaning: 'Adoring Ra',
                partOfSpeech: 'Hymn Heading',
                breakdown: 'Star + Man Raising Both Hands in Worship dwꜣ (𓇼𓀢 "Adoring/Praising") + Sun Disk Ra (𓇳/𓏤)!',
                options: [
                  'Adoring Ra',
                  'Smiting Kush',
                  'Plowing Barley',
                  'Loading Ships',
                ],
              },
              {
                id: 'w2',
                layout: h(v(g('R4'), h(g('X1'), g('Q3'))), g('I9'), g('G17'), g('N27'), g('R14')),
                transliteration: 'ḥtp.f m ꜣḫt jmntt',
                pronounce: 'hotep-ef em akhet imentet',
                meaning: 'when he sets ("rests") in the western horizon:',
                partOfSpeech: 'Temporal Clause',
                breakdown: 'Hotep Mat + Viper ḥtp.f (𓊵𓏏𓊪𓆑 "he rests / sets at sunset"!) + Owl m ("in") + Horizon ꜣḫt (𓈌) + West Standard jmntt (𓋿)!',
                options: [
                  'when he sets ("rests") in the western horizon:',
                  'when he floods the northern delta fields:',
                  'when he weighs silver in the treasury:',
                  'when he marches forth from Memphis:',
                ],
              },
              {
                id: 'w3',
                layout: h(g('A30'), v(g('N35'), g('V31')), g('N5'), g('V30'), g('C10')),
                transliteration: 'jꜣw n.k rꜥ nb-mꜣꜥt',
                pronounce: 'iau en-ek Ra neb-Maat',
                meaning: '"Praise to you, O Ra, Lord of Maat (Truth)!',
                partOfSpeech: 'Hymnic Acclamation',
                breakdown: 'Adoring Man jꜣw (𓀢 "Praise") + Wave-Basket n.k (𓈖𓎡 "to you") + Ra (𓇳) + Basket & Maat nb-mꜣꜥt (𓎟𓁦 "Lord of Truth")!',
                options: [
                  '"Praise to you, O Ra, Lord of Maat (Truth)!',
                  '"Woe to the rebels of the sea!',
                  '"Bring wine and roast duck quickly!',
                  '"Close the quarry of pink granite!',
                ],
              },
              {
                id: 'w4',
                layout: h(g('S29'), g('T3'), g('N5'), g('V31'), g('N15')),
                transliteration: 'sḥḏ.k dwꜣt',
                pronounce: 'sehedj-ek Duat',
                meaning: 'You illuminate the Duat (Underworld)',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Causative s + White Mace ḥḏ + Sun + Basket .k (𓋴𓌉𓇳𓎡 "you illuminate/brighten") + Star-in-Circle Duat (𓇽)!',
                options: [
                  'You illuminate the Duat (Underworld)',
                  'You shatter the cedar steering oar',
                  'You hide the papyrus scroll away',
                  'You tax the merchants of Thebes',
                ],
              },
              {
                id: 'w5',
                layout: h(g('N35'), g('M23'), cartouche('prenomen', g('N5'), g('Y5'), g('C10'))),
                transliteration: 'n nsw mn-mꜣꜥt-rꜥ',
                pronounce: 'en nesu Menmaatre',
                meaning: 'for King Menmaatre (Seti I)!"',
                partOfSpeech: 'Beneficiary + Cartouche',
                breakdown: 'Wave n ("for") + Sedge King nsw (𓇓) + Menmaatre cartouche (𓇳𓏠𓁦 = Seti I)!',
                options: [
                  'for King Menmaatre (Seti I)!"',
                  'for Queen Tiye of Memnon!"',
                  'for King Ptolemy III!"',
                  'for Mayor Sennefer!"',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv17-pillared-hall',
        roomOrder: 2,
        name: 'Upper Pillared Hall & "Hall of Beauty" Chapels',
        egyptianName: 'Wsḫt n Wsjr ("Pillared Hall of Osiris & Hathor")',
        atmosphere:
          'Halfway down the tomb, square limestone pillars painted in warm ochre and turquoise show Seti I embraced face-to-face by Osiris, Isis, Hathor, Horus, and Anubis.',
        sentences: [
          {
            id: 'wb-kv17-osiris-1',
            title: 'Osiris Embracing Seti I on the Hall Pillars',
            exactSpot: 'Square rock-cut pillars in KV17’s upper Pillared Hall & Osiris Shrine',
            defaultDirection: 'ltr',
            fullTranslation:
              'Words spoken by Osiris, Foremost of the Westerners: "My beloved son Seti, I grant you my throne and stability forever!"',
            historicalNote:
              'Look closely at Seti I’s birth cartouche inside KV17: out of pious respect in Osiris’s subterranean realm, Seti’s scribes often replaced the god Seth (who murdered Osiris in myth!) inside "Seti" with an Osiris sign!',
            words: [
              {
                id: 'w1',
                layout: h(g('I10'), g('S43'), v(g('M17'), g('N35')), g('Q1'), g('D4'), g('A40')),
                transliteration: 'ḏd-mdw jn wsjr',
                pronounce: 'djed-medu in Wesir',
                meaning: 'Words spoken by Osiris,',
                partOfSpeech: 'Divine Speech',
                breakdown: 'Words spoken by (𓆓𓌃𓇋𓈖) + Throne + Eye + Seated God (𓊨𓁹𓀭 = Osiris)!',
                options: [
                  'Words spoken by Osiris,',
                  'Words spoken by Sekhmet,',
                  'Words spoken by Aten,',
                  'Words spoken by Montu,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('W17'), g('R14'), g('Z2')),
                transliteration: 'ḫntj-jmntjw',
                pronounce: 'Khenty-imentiu',
                meaning: 'Foremost of the Westerners (the Blessed Dead):',
                partOfSpeech: 'Osiris Title',
                breakdown: 'Rack of Water Jars ḫntj (𓏃 "Foremost of") + West Standard & Plural Strokes jmntjw (𓋿𓏥 "the Westerners", euphemism for souls in the afterlife)!',
                options: [
                  'Foremost of the Westerners (the Blessed Dead):',
                  'Overseer of the Royal Horses:',
                  'Builder of the Southern Pylon:',
                  'Merchant of Red Sea Myrrh:',
                ],
              },
              {
                id: 'w3',
                layout: h(
                  g('G39'),
                  g('A1'),
                  g('U7'),
                  cartouche(
                    'nomen',
                    h(v(g('Q3'), g('X1')), g('V28')),
                    h(g('U7'), g('N35')),
                    h(g('C7'), g('M17'), g('Z4'))
                  )
                ),
                transliteration: 'zꜣ.j mrj stj-mr-n-ptḥ',
                pronounce: 'sa-i mery Seti-Merenptah',
                meaning: '"My beloved son Seti, Beloved of Ptah,',
                partOfSpeech: 'Vocative + Cartouche',
                breakdown: 'Duck + Speaker (𓅭𓀀 "my son") + Hoe mrj ("beloved") + Seti Merenptah cartouche!',
                options: [
                  '"My beloved son Seti, Beloved of Ptah,',
                  '"O Foreign Prince of Syria,',
                  '"O Captain of the Punt Fleet,',
                  '"O Scribe of the Harvest,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('X8'), g('A1'), v(g('N35'), g('V31')), v(g('Q1'), g('X1')), g('A1')),
                transliteration: 'dj(.j) n.k st.j',
                pronounce: 'di-i en-ek set-i',
                meaning: 'I grant to you my royal throne',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Gift-Cone + Speaker (𓏙𓀀 "I give") + n.k (𓈖𓎡 "to you") + Stepped Throne + t + Speaker st.j (𓊨𓏏𓀀 "my throne")!',
                options: [
                  'I grant to you my royal throne',
                  'I borrow from you ten donkeys',
                  'I hide from you the secret gate',
                  'I close against you the harbor',
                ],
              },
              {
                id: 'w5',
                layout: h(g('R11'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'ḏd ḏt',
                pronounce: 'djed djet',
                meaning: 'and enduring stability forever!"',
                partOfSpeech: 'Djed Blessing',
                breakdown: 'Djed Pillar — the literal backbone of Osiris! — (𓊽 "stability/endurance") + Cobra-t-land ḏt (𓆓𓏏𓇿 "forever")!',
                options: [
                  'and enduring stability forever!"',
                  'in the marketplace at noon!"',
                  'until the river turns shallow!"',
                  'for a single festival night!"',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv17-astronomical-burial-hall',
        roomOrder: 3,
        name: 'Vaulted Astronomical Burial Chamber',
        egyptianName: 'Pt n Nwt ("Lapis Vault of the Starry Sky")',
        atmosphere:
          'At the deepest floor of KV17, a soaring barrel-vaulted ceiling painted deep midnight blue blazes with golden constellations—Big Dipper (the Bull’s Foreleg 𓄗), Orion, hippopotamus-goddess, and 36 decan star tables!',
        sentences: [
          {
            id: 'wb-kv17-ceiling-1',
            title: 'Golden Star Ceiling Prayer to Sky-Goddess Nut',
            exactSpot: 'Vaulted lapis-blue astronomical ceiling directly above Seti I’s sarcophagus',
            defaultDirection: 'ltr',
            fullTranslation:
              'Goddess Nut spreads her starry arms over the Osiris-King Menmaatre (Seti I), protecting him from every evil forever!',
            historicalNote:
              'This exact spell (Pyramid Text 587 / Nut Formula) was carved both on vaulted tomb ceilings and inside sarcophagus lids so the deceased king lay perpetually inside the sky-mother’s embrace.',
            words: [
              {
                id: 'w1',
                layout: h(v(g('W24'), g('X1')), g('N1'), g('B1')),
                transliteration: 'nwt',
                pronounce: 'Nut',
                meaning: 'Sky-Goddess Nut',
                partOfSpeech: 'Goddess Subject',
                breakdown: 'Round Nu-Pot + Loaf t (𓏌𓏏) + Arched Sky Vault (𓇯) + Seated Goddess (𓁐) = Nut!',
                options: [
                  'Sky-Goddess Nut',
                  'Crocodile-God Sobek',
                  'War-God Montu',
                  'Scribe-God Thoth',
                ],
              },
              {
                id: 'w2',
                layout: h(g('Q3'), g('G17'), g('S29'), g('D36'), g('D36'), g('N14'), g('Z2')),
                transliteration: 'pšš.s ꜥwj.s sbꜣw',
                pronounce: 'peshesh-es awy-es sebau',
                meaning: 'spreads her starry arms',
                partOfSpeech: 'Verb + Dual Object',
                breakdown: 'Spreads (.s "she") + TWO Forearms ꜥwj (𓂝𓂝 "her two arms") + Five-Pointed Stars & Plural sbꜣw (𓇼𓏥 "starry")!',
                options: [
                  'spreads her starry arms',
                  'plows her muddy field',
                  'launches her war chariot',
                  'counts her copper coins',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D2'), g('Q1'), g('D4'), g('M23'), cartouche('prenomen', g('N5'), g('Y5'), g('C10'))),
                transliteration: 'ḥr wsjr-nsw mn-mꜣꜥt-rꜥ',
                pronounce: 'her Wesir-nesu Menmaatre',
                meaning: 'over the Osiris-King Menmaatre (Seti I),',
                partOfSpeech: 'Preposition + King',
                breakdown: 'Face ḥr (𓁷 "over/upon") + Osiris-King (𓊨𓁹𓇓) + Menmaatre (𓇳𓏠𓁦 = Seti I)!',
                options: [
                  'over the Osiris-King Menmaatre (Seti I),',
                  'against the Chiefs of Retjenu,',
                  'beside the Obelisk of Karnak,',
                  'under the Ferryboat of Memphis,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('D43'), g('S29'), g('G17'), g('G37'), g('V30')),
                transliteration: 'ḫwj.s m ḏwt nb',
                pronounce: 'khui-es em djut neb',
                meaning: 'protecting him from every evil and harm',
                partOfSpeech: 'Protective Clause',
                breakdown: 'Flail-Arm + .s (𓂤𓋴 "she protects") + Owl m ("from") + Tiny Sparrow evil-classifier & Basket nb (𓅪𓎟 "every evil/bad thing")!',
                options: [
                  'protecting him from every evil and harm',
                  'filling his jars with sour beer',
                  'sending him north into exile',
                  'taxing his harvest of emmer wheat',
                ],
              },
              {
                id: 'w5',
                layout: v(g('I10'), h(g('X1'), g('N17'))),
                transliteration: 'ḏt',
                pronounce: 'djet',
                meaning: 'forever!',
                partOfSpeech: 'Eternity Seal',
                breakdown: 'Cobra-t-land ḏt (𓆓𓏏𓇿 "for all eternity").',
                options: [
                  'forever!',
                  'briefly!',
                  'once!',
                  'indoors!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // SITE 7 — TOMB KV9: RAMESSES V & RAMESSES VI (Valley of the Kings)
  // ==========================================================================
  {
    id: 'wb-kv9-ramesses6',
    siteNumber: 7,
    name: 'Tomb KV9 — Ramesses V & Ramesses VI',
    egyptianName: 'Pr-Nḥḥ n Nb-Mꜣꜥt-Rꜥ Mrj-Jmn ("Tomb of the Double Sky Vault")',
    category: 'royal-tomb',
    area: 'Valley of the Kings · Central Crossroads',
    rulers: 'Ramesses V & Ramesses VI (20th Dynasty)',
    overview:
      'Sitting right above KV62 in the middle of the Valley, KV9 dazzles visitors with wide white-and-gold corridors of the Book of Gates, the Judgment Balance, and the grandest twin ceiling of Sky-Goddess Nut in all Egypt!',
    rooms: [
      {
        id: 'kv9-book-of-gates',
        roomOrder: 1,
        name: 'Wide Entrance Corridors — Book of Gates & Night Solar Barque',
        egyptianName: 'Sbḫwt n Dwꜣt ("Corridor of the Twelve Night Gates")',
        atmosphere:
          'Walking down KV9’s wide limestone galleries, follow the golden river along the center of each wall where the ram-headed Night Sun sails his barque past fire-breathing cobras through the 12 Gates of the Underworld.',
        sentences: [
          {
            id: 'wb-kv9-gates-1',
            title: 'Nocturnal Ram-Headed Ra Sailing Through the Gates',
            exactSpot: 'Left wall of the upper corridors of KV9 (Book of Gates registers)',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Night-Sun Ra sails his sacred barque through the Duat, while Nebmaatre-Meryamun (Ramesses VI) travels with him in peace!',
            historicalNote:
              'Every sunset, Ra took the ram-headed form "Auf-Ra" ("Flesh of Ra") to sail west-to-east beneath the earth so he could burst forth reborn as scarab-headed Khepri at dawn.',
            words: [
              {
                id: 'w1',
                layout: h(g('C4'), g('N5')),
                transliteration: 'jwf-rꜥ',
                pronounce: 'Auf-Ra',
                meaning: 'Nocturnal Ram-Headed Ra',
                partOfSpeech: 'Night-Sun Deity',
                breakdown: 'Ram-Headed Seated God (𓁠) + Sun Disk (𓇳) = Auf-Ra, the nighttime underworld form of the sun god!',
                options: [
                  'Nocturnal Ram-Headed Ra',
                  'Crocodile-Headed Sobek',
                  'Ibis-Headed Thoth',
                  'Lioness-Headed Sekhmet',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D54'), g('P3'), g('I9')),
                transliteration: 'sqdj wjꜣ.f',
                pronounce: 'seqedi wia-ef',
                meaning: 'sails his sacred solar barque',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Motion Legs + Sacred Shrine-Boat wjꜣ (𓊞) + Viper .f (𓆑 "his") = "sails his sacred barque"!',
                options: [
                  'sails his sacred solar barque',
                  'plows his riverside wheat farm',
                  'closes his alabaster quarry',
                  'sharpens his bronze spearhead',
                ],
              },
              {
                id: 'w3',
                layout: h(g('G17'), g('N15'), g('O1')),
                transliteration: 'm dwꜣt',
                pronounce: 'em Duat',
                meaning: 'through the Duat (Underworld),',
                partOfSpeech: 'Locative',
                breakdown: 'Owl m ("in/through") + Star-in-Circle & Enclosure dwꜣt (𓇽𓉐 "the Duat").',
                options: [
                  'through the Duat (Underworld),',
                  'across the Marketplace of Thebes,',
                  'around the Walls of Megiddo,',
                  'above the Red Sea Coast,',
                ],
              },
              {
                id: 'w4',
                layout: cartouche(
                  'prenomen',
                  g('N5'),
                  h(g('C10'), g('V30')),
                  h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
                ),
                transliteration: 'nb-mꜣꜥt-rꜥ mrj-jmn',
                pronounce: 'Nebmaatre Meryamun',
                meaning: 'while Nebmaatre-Meryamun (Ramesses VI)',
                partOfSpeech: 'Throne Cartouche',
                breakdown: 'Sun + Maat + Basket (Nebmaatre) + Beloved of Amun (𓇋𓏠𓈖𓌻) = Ramesses VI!',
                options: [
                  'while Nebmaatre-Meryamun (Ramesses VI)',
                  'while Userkheperure (Seti II)',
                  'while Maatkare (Hatshepsut)',
                  'while Pilipos (Philip Arrhidaeus)',
                ],
              },
              {
                id: 'w5',
                layout: h(g('D54'), v(g('V28'), g('N35'), g('D36')), g('I9'), g('G17'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'šm ḥnꜥ.f m ḥtp',
                pronounce: 'shem hena-ef em hotep',
                meaning: 'travels beside him in peace!',
                partOfSpeech: 'Companion Clause',
                breakdown: 'Walking Legs šm (𓂻 "travels") + ḥ-n-ꜥ + Viper .f (𓎛𓈖𓂝𓆑 "together with him") + m ḥtp (𓅓𓊵𓏏𓊪 "in peace")!',
                options: [
                  'travels beside him in peace!',
                  'battles against him with bows!',
                  'stays behind in the palace!',
                  'counts bricks in the courtyard!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv9-judgment-hall',
        roomOrder: 2,
        name: 'First Pillared Hall — Judgment Scale before Osiris',
        egyptianName: 'Wsḫt n Mꜣꜥtj ("Hall of the Double Truth & Balance")',
        atmosphere:
          'In KV9’s sloping pillared hall, Osiris sits enthroned atop nine steps while a balance scale tests righteousness in the Hall of Maat.',
        sentences: [
          {
            id: 'wb-kv9-scale-1',
            title: 'The King’s Pure Heart upon the Balance Scale of Maat',
            exactSpot: 'Wall flanking the throne of Osiris in KV9’s upper Pillared Hall',
            defaultDirection: 'rtl',
            fullTranslation:
              'The heart of King Ramesses-Amunherkhepeshef is pure upon the balance scale of Maat; no evil is found within him!',
            historicalNote:
              'In Book of the Dead Spell 125 & Book of Gates Judgment scenes, a heart lighter than or equal to Maat’s ostrich feather earns eternal life among the stars.',
            words: [
              {
                id: 'w1',
                layout: h(
                  g('F34'),
                  g('N35'),
                  cartouche(
                    'nomen',
                    h(g('N5'), g('F31'), g('S29'), g('M23')),
                    h(g('M17'), v(g('Y5'), g('N35')), g('D2'), g('F23'), g('I9')),
                    h(g('R8'), g('S38'), g('O28'))
                  )
                ),
                transliteration: 'jb n rꜥ-ms-sw jmn-ḥr-ḫpš.f',
                pronounce: 'ib en Ramesses Amun-her-khepeshef',
                meaning: 'The heart of King Ramesses VI (Amun-her-khepeshef)',
                partOfSpeech: 'Subject + Cartouche',
                breakdown: 'Heart Vessel jb (𓄣 "heart/conscience") + Wave n ("of") + Ramesses VI’s distinctive Sword-Arm & God-Crook-Pillar cartouche!',
                options: [
                  'The heart of King Ramesses VI (Amun-her-khepeshef)',
                  'The chariot of Prince Khaemwaset',
                  'The granary of Queen Ahmose-Nefertari',
                  'The obelisk of King Thutmose I',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D60'), g('Aa11')),
                transliteration: 'wꜥb mꜣꜥ',
                pronounce: 'wab maa',
                meaning: 'is pure and true',
                partOfSpeech: 'Adjectival Predicate',
                breakdown: 'Pouring-Water Foot wꜥb (𓃂 "pure/clean") + Truth Plinth mꜣꜥ (𓐙 "true/righteous")!',
                options: [
                  'is pure and true',
                  'is heavy and broken',
                  'is lost in the desert',
                  'is sold for copper',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D2'), g('U38'), g('N35'), g('H6'), g('C10')),
                transliteration: 'ḥr mḫꜣt n mꜣꜥt',
                pronounce: 'her mekhat en Maat',
                meaning: 'upon the balance scale of Maat;',
                partOfSpeech: 'Judgment Scale Phrase',
                breakdown: 'Face ḥr ("upon") + Upright Balance Scale mḫꜣt (𓍝) + Wave n ("of") + Feather & Goddess Maat (𓆄𓁦)!',
                options: [
                  'upon the balance scale of Maat;',
                  'aboard the war-galley of Punt;',
                  'beneath the wooden ard-plow;',
                  'outside the mudbrick fortress;',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N35'), g('G28'), g('G37')),
                transliteration: 'nn gm ḏwt',
                pronounce: 'nen gem djut',
                meaning: 'no evil or fault is found',
                partOfSpeech: 'Negative Passive',
                breakdown: 'Negative Wave nn (𓈖 "not / no") + Probing Ibis gm (𓅠 "found") + Tiny Sparrow evil-classifier ḏwt (𓅪 "wrongdoing/evil")!',
                options: [
                  'no evil or fault is found',
                  'ten thousand oxen are counted',
                  'two tall obelisks are raised',
                  'every enemy chief is bound',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('F32'), g('I9')),
                transliteration: 'm ẖt.f',
                pronounce: 'em khet-ef',
                meaning: 'within him!',
                partOfSpeech: 'Preposition + Pronoun',
                breakdown: 'Owl m ("in/within") + Belly/Interior ẖt (𓄡 "inner body") + Viper .f (𓆑 "him").',
                options: [
                  'within him!',
                  'tomorrow morning!',
                  'in Syria!',
                  'by chariot!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv9-nut-burial-ceiling',
        roomOrder: 3,
        name: 'Grand Burial Hall — Twin Ceiling of Sky-Goddess Nut',
        egyptianName: 'Pt n Grḥ Hr ("Vault of the Books of Day and Night")',
        atmosphere:
          'Tilt your head straight back in KV9’s cavernous burial hall: TWO elongated golden bodies of Sky-Goddess Nut arch back-to-back across the black star-studded ceiling, swallowing the red evening sun disk to give birth to dawn!',
        sentences: [
          {
            id: 'wb-kv9-nut-1',
            title: 'Nut Swallowing the Sunset and Birthing Dawn Khepri',
            exactSpot: 'Vaulted ceiling directly above the shattered granite sarcophagus of KV9',
            defaultDirection: 'ltr',
            fullTranslation:
              'Goddess Nut swallows the sun disk in the West and gives birth to Khepri (the Dawn Scarab) in the morning, renewing the King forever!',
            historicalNote:
              'Look right at Nut’s painted lips on the ceiling: a crimson solar disk touches her mouth at dusk and emerges as a winged scarab from her womb at dawn!',
            words: [
              {
                id: 'w1',
                layout: h(v(g('W24'), g('X1')), g('N1'), g('B1')),
                transliteration: 'nwt',
                pronounce: 'Nut',
                meaning: 'Sky-Goddess Nut',
                partOfSpeech: 'Subject',
                breakdown: 'Nu-Pot + t + Sky Canopy + Goddess (𓏌𓏏𓇯𓁐 = Nut).',
                options: [
                  'Sky-Goddess Nut',
                  'Earth-God Geb',
                  'Jackal-God Anubis',
                  'Falcon-God Montu',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D21'), g('N5'), g('G17'), g('R14')),
                transliteration: 'ꜥm rꜥ m jmntt',
                pronounce: 'am Ra em Imentet',
                meaning: 'swallows the sun disk in the West',
                partOfSpeech: 'Sunset Action',
                breakdown: 'Mouth (𓂋 "swallows") + Sun Disk Ra (𓇳) + Owl m ("in") + West Standard jmntt (𓋿 "the West")!',
                options: [
                  'swallows the sun disk in the West',
                  'builds a brick wall in the Delta',
                  'loads incense trees onto ships',
                  'hunts wild lions in the desert',
                ],
              },
              {
                id: 'w3',
                layout: h(g('F31'), g('S29'), g('L1'), v(g('D21'), g('M17')), g('A40')),
                transliteration: 'ms.s ḫprj',
                pronounce: 'mes-es Khepri',
                meaning: 'and gives birth to Khepri (the Dawn Scarab)',
                partOfSpeech: 'Sunrise Action',
                breakdown: 'Three Fox-Skins ms + feminine .s (𓄟𓋴 "she gives birth to") + Scarab Beetle Khepri (𓆣𓂋𓇋𓀭)!',
                options: [
                  'and gives birth to Khepri (the Dawn Scarab)',
                  'and locks the bronze treasury doors',
                  'and taxes the fishermen of the Nile',
                  'and breaks the enemy’s war-chariots',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('N14'), g('N5')),
                transliteration: 'm dwꜣw',
                pronounce: 'em duau',
                meaning: 'at daybreak (morning),',
                partOfSpeech: 'Time Phrase',
                breakdown: 'Owl m ("in/at") + Morning Star & Rising Sun dwꜣw (𓇼𓇳 "dawn / early morning")!',
                options: [
                  'at daybreak (morning),',
                  'in the stone quarry,',
                  'under the chariot,',
                  'without any stars,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('S29'), g('F35'), g('M23'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'smꜣwj nsw ḏt',
                pronounce: 'semauy nesu djet',
                meaning: 'renewing the King forever!',
                partOfSpeech: 'Rebirth Promise',
                breakdown: 'Causative s + Nefer smꜣwj (𓋴𓄤 "renewing/rejuvenating") + Sedge King nsw (𓇓) + Eternity ḏt (𓆓𓏏𓇿)!',
                options: [
                  'renewing the King forever!',
                  'emptying the granary today!',
                  'closing the river port!',
                  'forgetting the ancient name!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // SITE 8 — TOMBS KV2 (RAMESSES IV) & KV14 (FEMALE PHARAOH TAUSERT)
  // ==========================================================================
  {
    id: 'wb-kv2-kv14',
    siteNumber: 8,
    name: 'Tombs KV2 (Ramesses IV) & KV14 (Queen Tausert)',
    egyptianName: 'KV2 & KV14 ("Gateway Tomb & Female Pharaoh’s Cavern")',
    category: 'royal-tomb',
    area: 'Valley of the Kings · Entrance & Southwest Branch',
    rulers: 'Ramesses IV (20th Dyn.) & Female Pharaoh Tausert (19th Dyn.)',
    overview:
      'KV2 greets you right inside the main Valley gate with a colossal rose-granite sarcophagus, while KV14 at the end of the southwest path is one of the largest tombs in the Valley—carved for Egypt’s last native female pharaoh, Tausert!',
    rooms: [
      {
        id: 'kv2-winged-sun-corridor',
        roomOrder: 1,
        name: 'KV2 Entrance Lintel & Wide Corridor (Ramesses IV)',
        egyptianName: 'Sbꜣ n Ḥr-Bḥdtj ("Portal of the Winged Sun Disk")',
        atmosphere:
          'Above KV2’s monumental doorway spreads a huge winged solar disk flanked by Isis and Nephthys, leading into a bright, level corridor whose ancient architectural papyrus floorplan still survives in Turin!',
        sentences: [
          {
            id: 'wb-kv2-portal-1',
            title: 'Winged Sun Disk Lintel of Horus of Behdet over Ramesses IV',
            exactSpot: 'Carved entrance lintel & first corridor ceiling of Tomb KV2',
            defaultDirection: 'ltr',
            fullTranslation:
              'Horus of Behdet (Edfu), the Great God, Lord of Heaven, stretches protection over the Dual King Heqamaatre-Setepenamun (Ramesses IV), given all life!',
            historicalNote:
              'Every temple and royal tomb doorway in Luxor is crowned by a winged sun disk—that emblem is specifically "Horus of Behdet", hovering overhead to shield the king.',
            words: [
              {
                id: 'w1',
                layout: h(g('G5'), g('D58'), v(g('V28'), g('D46'), g('X1')), g('O49')),
                transliteration: 'ḥr-bḥdtj',
                pronounce: 'Hor-Behdety',
                meaning: 'Horus of Behdet (the Winged Sun Disk),',
                partOfSpeech: 'Solar Falcon Deity',
                breakdown: 'Falcon Horus (𓅃) + Foot b + Flax ḥ + Hand d + Loaf t + City-Crossroads (𓃀𓎛𓂧𓏏𓊖 Behdet = Edfu, home of the Winged Sun)!',
                options: [
                  'Horus of Behdet (the Winged Sun Disk),',
                  'Anubis of the Embalming Tent,',
                  'Sobek of the Nile Marsh,',
                  'Ptah of the Craftsman’s Forge,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('R8'), g('O29'), v(g('V30'), g('N1'))),
                transliteration: 'nṯr-ꜥꜣ nb-pt',
                pronounce: 'netjer-aa neb-pet',
                meaning: 'the Great God, Lord of Heaven,',
                partOfSpeech: 'Divine Epithets',
                breakdown: 'God Flag + Great Column nṯr-ꜥꜣ (𓊹𓉻 "Great God") + Basket over Sky Vault nb-pt (𓎟/𓇯 "Lord of Heaven")!',
                options: [
                  'the Great God, Lord of Heaven,',
                  'the Mayor of the Southern City,',
                  'the Captain of the River Fleet,',
                  'the Scribe of the Barley Field,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('X8'), g('D43'), g('D2')),
                transliteration: 'dj ḫw ḥr',
                pronounce: 'di khu her',
                meaning: 'places divine protection over',
                partOfSpeech: 'Verb + Preposition',
                breakdown: 'Gives dj (𓏙) + Protective Flail-Arm ḫw (𓂤 "protection") + Face ḥr (𓁷 "over/upon").',
                options: [
                  'places divine protection over',
                  'demands heavy tribute from',
                  'closes the wooden door behind',
                  'digs a deep canal beside',
                ],
              },
              {
                id: 'w4',
                layout: h(
                  v(g('M23'), g('X1')),
                  v(g('L2'), g('X1')),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('S38'), g('C10')),
                    h(g('U21'), g('N35'), g('M17'), v(g('Y5'), g('N35')))
                  )
                ),
                transliteration: 'nsw-bjtj ḥqꜣ-mꜣꜥt-rꜥ stp-n-jmn',
                pronounce: 'nesu-bity Heqamaatre Setepenamun',
                meaning: 'the Dual King Heqamaatre-Setepenamun (Ramesses IV),',
                partOfSpeech: 'Title + Cartouche',
                breakdown: 'Dual King + Sun + Shepherd’s Crook & Maat (𓇳𓋾𓁦 Heqamaatre) + Chosen of Amun = Ramesses IV!',
                options: [
                  'the Dual King Heqamaatre-Setepenamun (Ramesses IV),',
                  'the Dual King Maatkare (Hatshepsut),',
                  'the Dual King Nebpehtyre (Ahmose I),',
                  'the Dual King Kheperkare (Senusret I),',
                ],
              },
              {
                id: 'w5',
                layout: h(g('X8'), g('S34'), g('V30')),
                transliteration: 'dj ꜥnḫ nb',
                pronounce: 'di ankh neb',
                meaning: 'given all life!',
                partOfSpeech: 'Blessing',
                breakdown: 'Gift-Cone dj (𓏙 "given") + Ankh (𓋹 "life") + Basket nb (𓎟 "all").',
                options: [
                  'given all life!',
                  'in total silence!',
                  'without any water!',
                  'under foreign rule!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv2-sarcophagus-hall',
        roomOrder: 2,
        name: 'KV2 Burial Hall — Colossal Rose-Granite Sarcophagus',
        egyptianName: 'Ḏbꜣt-ꜥꜣt ("Chamber of the Giant Granite Sarcophagus")',
        atmosphere:
          'Dominating KV2’s burial chamber is the single largest royal granite sarcophagus in the Valley of the Kings (over 3 meters tall!), carved on both ends with winged Isis and Nephthys.',
        sentences: [
          {
            id: 'wb-kv2-sarcophagus-1',
            title: 'Isis & Nephthys Blessing the Ba-Soul on KV2’s Sarcophagus',
            exactSpot: 'Head and foot panels of Ramesses IV’s giant rose-granite sarcophagus in KV2',
            defaultDirection: 'rtl',
            fullTranslation:
              'Isis and Nephthys protect the Osiris-King Ramesses-Heqamaat: "Your Ba-soul comes forth by day to see the sun disk!"',
            historicalNote:
              'Notice which goddess guards each end of every royal sarcophagus: Nephthys stands at the head and Isis stands at the feet, recreating how they mourned and resurrected Osiris.',
            words: [
              {
                id: 'w1',
                layout: h(v(g('Q1'), g('X1')), g('B1'), g('O9'), g('X1'), g('B1')),
                transliteration: 'ꜣst nbt-ḥwt',
                pronounce: 'Aset Nebet-Hut',
                meaning: 'Goddesses Isis and Nephthys',
                partOfSpeech: 'Twin Sister Deities',
                breakdown: 'Stepped Throne + t + Goddess (𓊨𓏏𓁐 Isis) + Basket-on-Mansion + t + Goddess (𓉠𓏏𓁐 Nephthys, "Lady of the Mansion")!',
                options: [
                  'Goddesses Isis and Nephthys',
                  'Pharaohs Seti I and Ramesses II',
                  'Scribes of the North and South',
                  'Captains of Ships and Chariots',
                ],
              },
              {
                id: 'w2',
                layout: h(
                  g('D43'),
                  g('Q1'),
                  g('D4'),
                  cartouche(
                    'nomen',
                    h(g('M17'), v(g('Y5'), g('N35')), g('N5')),
                    h(g('U7'), g('F31'), g('S29'), g('M23')),
                    h(g('S38'), g('C10'))
                  )
                ),
                transliteration: 'ḫwj wsjr rꜥ-ms-sw ḥqꜣ-mꜣꜥt',
                pronounce: 'khui Wesir Ramesses Heqamaat',
                meaning: 'protect the Osiris-King Ramesses IV (Heqamaat):',
                partOfSpeech: 'Verb + Deceased King',
                breakdown: 'Protective Flail-Arm ḫwj (𓂤 "protect") + Osiris (𓊨𓁹) + Ramesses Meryamun Heqamaat cartouche!',
                options: [
                  'protect the Osiris-King Ramesses IV (Heqamaat):',
                  'challenge the Hittite King at Kadesh:',
                  'count the cattle of Amenhotep III:',
                  'load the myrrh trees of Hatshepsut:',
                ],
              },
              {
                id: 'w3',
                layout: h(g('G29'), g('V31')),
                transliteration: 'bꜣ.k',
                pronounce: 'ba-ek',
                meaning: '"Your Ba-soul (human-headed spirit bird)',
                partOfSpeech: 'Subject + Possessive',
                breakdown: 'Jabiru Stork Bird bꜣ (𓅡 "the free-flying Ba-soul") + Basket .k (𓎡 "your")!',
                options: [
                  '"Your Ba-soul (human-headed spirit bird)',
                  '"Your bronze war-chariot',
                  '"Your riverside barley warehouse',
                  '"Your quarry of white limestone',
                ],
              },
              {
                id: 'w4',
                layout: h(v(g('O1'), g('D21')), g('D54'), g('G17'), v(g('N5'), g('Z1'))),
                transliteration: 'prj m hrw',
                pronounce: 'peri em heru',
                meaning: 'comes forth by day',
                partOfSpeech: 'Book of the Dead Formula',
                breakdown: 'House + r + Walking Legs prj (𓉐𓂋𓂻 "comes/goes forth") + Owl m ("by/in") + Sun over Stroke hrw (𓇳/𓏤 "daylight")!',
                options: [
                  'comes forth by day',
                  'sinks beneath the river',
                  'forgets every sacred spell',
                  'stays locked inside iron',
                ],
              },
              {
                id: 'w5',
                layout: h(g('D21'), g('D4'), g('U1'), g('M17'), v(g('X1'), g('N35')), g('N5')),
                transliteration: 'r mꜣꜣ jtn',
                pronounce: 'er maa iten',
                meaning: 'to see the shining sun disk!"',
                partOfSpeech: 'Purpose Infinitive',
                breakdown: 'Mouth r ("in order to") + Eye & Curved Sickle mꜣꜣ (𓁹𓌳 "see/behold") + Reed-t-n-Sun jtn (𓇋𓏏𓈖𓇳 "the sun disk")!',
                options: [
                  'to see the shining sun disk!"',
                  'to pay taxes of linen cloth!"',
                  'to dig trenches in the mud!"',
                  'to fight the Sea Peoples!"',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv14-tausert-hall',
        roomOrder: 3,
        name: 'KV14 Vaulted Burial Hall — Female Pharaoh Tausert',
        egyptianName: 'St-Wrt n Zꜣt-Rꜥ Tꜣ-Wsrt ("Burial Hall of Queen-Pharaoh Tausert")',
        atmosphere:
          'Walk to the end of the southwest Valley path into cavernous KV14 (112 meters long with TWO vaulted burial chambers!), originally carved and painted for 19th-Dynasty female pharaoh Tausert.',
        sentences: [
          {
            id: 'wb-kv14-tausert-1',
            title: 'Female Pharaoh Tausert’s Royal Cartouche Wall in KV14',
            exactSpot: 'Upper burial hall & corridor walls of Tomb KV14 (before Setnakhte’s plastering)',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Dual King Sitre ("Daughter of Ra"), Tausert-Chosen-of-Mut, rests in peace before Anubis in Western Thebes forever!',
            historicalNote:
              'Just like Hatshepsut 290 years earlier, Tausert ruled Egypt alone as full Pharaoh—placing "Daughter of Ra" (Sitre) directly inside her throne cartouche!',
            words: [
              {
                id: 'w1',
                layout: h(
                  v(g('M23'), g('X1')),
                  v(g('L2'), g('X1')),
                  cartouche(
                    'prenomen',
                    h(g('G39'), g('X1'), g('N5')),
                    h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
                  )
                ),
                transliteration: 'nsw-bjtj zꜣt-rꜥ mrjt-jmn',
                pronounce: 'nesu-bity Sitre Meryamun',
                meaning: 'The Dual King Sitre-Meryamun ("Daughter of Ra, Beloved of Amun"),',
                partOfSpeech: 'Title + Throne Cartouche',
                breakdown: 'Dual King + Duck-Loaf-Sun zꜣt-rꜥ (𓅭𓏏𓇳 "Daughter of Ra") + Beloved of Amun = Tausert’s throne name!',
                options: [
                  'The Dual King Sitre-Meryamun ("Daughter of Ra, Beloved of Amun"),',
                  'The Dual King Usermaatre-Setepenre (Ramesses II),',
                  'The Dual King Nebkheperure (Tutankhamun),',
                  'The Dual King Khuinefertemre (Taharqa),',
                ],
              },
              {
                id: 'w2',
                layout: cartouche(
                  'nomen',
                  h(g('G14'), g('X1'), g('U21'), g('N35')),
                  h(g('N16'), g('F12'), g('D21'), g('X1'))
                ),
                transliteration: 'tꜣ-wsrt stp-n-mwt',
                pronounce: 'Tausert Setepenmut',
                meaning: 'Tausert, Chosen of Goddess Mut,',
                partOfSpeech: 'Birth Cartouche',
                breakdown: 'Vulture Mut + Adze Setep-en (𓅐𓏏𓍉𓈖 "Chosen of Mut") + Land tꜣ + Jackal-staff wsrt (𓇾𓄊𓂋𓏏 "The Mighty Lady" = Tausert)!',
                options: [
                  'Tausert, Chosen of Goddess Mut,',
                  'Ptolemy, Beloved of Ptah,',
                  'Ahmose, Born of the Moon,',
                  'Seti, Beloved of Ptah,',
                ],
              },
              {
                id: 'w3',
                layout: h(v(g('R4'), h(g('X1'), g('Q3'))), g('S29'), g('G17'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'ḥtp.s m ḥtp',
                pronounce: 'hotep-es em hotep',
                meaning: 'rests in peace',
                partOfSpeech: 'Verb + Adverbial',
                breakdown: 'Hotep Mat + feminine .s (𓊵𓏏𓊪𓋴 "she rests") + Owl m ("in") + Hotep (𓊵𓏏𓊪 "peace")!',
                options: [
                  'rests in peace',
                  'charges into war',
                  'collects port taxes',
                  'quarries hard basalt',
                ],
              },
              {
                id: 'w4',
                layout: h(g('W17'), g('M17'), v(g('N35'), g('Q3')), g('G43'), g('E15')),
                transliteration: 'ḫft-ḥr jnpw',
                pronounce: 'khefet-her Anpu',
                meaning: 'before Anubis',
                partOfSpeech: 'Preposition + Deity',
                breakdown: 'In front of / before (𓏃) + Anpu / Anubis the Jackal (𓇋𓈖𓊪𓅱𓃢).',
                options: [
                  'before Anubis',
                  'against Hatti',
                  'aboard ship',
                  'without bread',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('R14'), g('R19'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'm jmntt wꜣst ḏt',
                pronounce: 'em Imentet Waset djet',
                meaning: 'in Western Thebes forever!',
                partOfSpeech: 'Location + Eternity',
                breakdown: 'Owl m ("in") + West Standard (𓋿) + Plumed Waset Scepter (𓋆 "Thebes") + Eternity ḏt (𓆓𓏏𓇿)!',
                options: [
                  'in Western Thebes forever!',
                  'in the Delta marshes today!',
                  'at the Syrian border twice!',
                  'inside the copper mine now!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // SITE 9 — TOMB QV66: QUEEN NEFERTARI (Valley of the Queens)
  // ==========================================================================
  {
    id: 'wb-qv66-nefertari',
    siteNumber: 9,
    name: 'Tomb QV66 — Queen Nefertari',
    egyptianName: 'St-Nfrw ("Place of Beauty — Valley of the Queens")',
    category: 'queen-noble-tomb',
    area: 'Valley of the Queens (Ta-Set-Neferu)',
    rulers: 'Great Royal Wife Nefertari, beloved of Ramesses II (19th Dynasty)',
    overview:
      'Often called the Sistine Chapel of Ancient Egypt, Nefertari’s 520-square-meter painted tomb glows with snow-white linen gowns, shaded blush on the queen’s cheeks, golden jewelry, and jewel-toned Book of the Dead spells.',
    rooms: [
      {
        id: 'qv66-senet-antechamber',
        roomOrder: 1,
        name: 'Upper Antechamber — Playing Senet & Bennu Phoenix (Spell 17)',
        egyptianName: 'Wsḫt n Prt-m-Hrw ("Antechamber of Coming Forth by Day")',
        atmosphere:
          'Right inside QV66’s dazzling white-ground Antechamber, Queen Nefertari sits beneath a reed canopy in pleated white linen moving pieces across a Senet board (`𓏠`) next to her human-headed Ba-bird and the heron Bennu phoenix!',
        sentences: [
          {
            id: 'wb-qv66-senet-1',
            title: 'Book of the Dead Chapter 17 Rubric of Queen Nefertari',
            exactSpot: 'North-west wall of QV66’s Upper Antechamber above the Senet-game kiosk',
            defaultDirection: 'rtl',
            fullTranslation:
              '"Coming Forth by Day" by the Great Royal Wife, Lady of the Two Lands, Nefertari-Beloved-of-Mut, True of Voice before the Great God!',
            historicalNote:
              'Playing Senet ("Passing") in QV66 was not mere leisure—the 30-square game board represented passing safely across the waters of the afterlife into eternal daylight.',
            words: [
              {
                id: 'w1',
                layout: h(v(g('O1'), g('D21'), g('X1')), g('D54'), g('G17'), v(g('N5'), g('Z1'))),
                transliteration: 'prt m hrw',
                pronounce: 'Peret em Heru',
                meaning: '"Coming Forth by Day" (Book of the Dead)',
                partOfSpeech: 'Sacred Title',
                breakdown: 'House + r + t + Walking Legs prt (𓉐𓂋𓏏𓂻 "Coming Forth") + Owl m ("by") + Sun over Stroke hrw (𓇳/𓏤 "Day")!',
                options: [
                  '"Coming Forth by Day" (Book of the Dead)',
                  '"Tally of the Royal Cattle"',
                  '"Victory over the Sea Peoples"',
                  '"Treaty with the Land of Hatti"',
                ],
              },
              {
                id: 'w2',
                layout: h(v(g('M17'), g('N35')), v(g('N41'), g('X1')), g('M23'), g('G36'), g('X1')),
                transliteration: 'jn ḥmt-nsw wrt',
                pronounce: 'in hemet-nesu weret',
                meaning: 'by the Great Royal Wife,',
                partOfSpeech: 'Agent + Queen Title',
                breakdown: 'Reed-Wave jn ("by") + Well-Loaf-Sedge ḥmt-nsw (𓈟𓏏𓇓 "King’s Wife") + Swallow-Loaf wrt (𓅨𓏏 "Great")!',
                options: [
                  'by the Great Royal Wife,',
                  'by the Chariot Commander,',
                  'by the Quarry Overseer,',
                  'by the Harbor Watchman,',
                ],
              },
              {
                id: 'w3',
                layout: v(h(g('V30'), g('X1')), g('N16'), g('N16')),
                transliteration: 'nbt-tꜣwj',
                pronounce: 'nebet-tawy',
                meaning: 'Lady of the Two Lands,',
                partOfSpeech: 'Sovereign Consort Title',
                breakdown: 'Basket + feminine Loaf t (𓎟𓏏 nbt = "Lady/Mistress") over Two Flat Lands tꜣwj (𓇿/𓇿 "of the Two Lands")!',
                options: [
                  'Lady of the Two Lands,',
                  'Scribe of the Granary,',
                  'Sailor of the Red Sea,',
                  'Hunter of the Desert,',
                ],
              },
              {
                id: 'w4',
                layout: cartouche(
                  'nomen',
                  h(g('G14'), g('X1'), g('U7')),
                  h(g('F35'), v(g('D21'), g('X1'))),
                  h(g('M17'), g('D4'), g('Z4'), g('B1'))
                ),
                transliteration: 'nfrt-jrj mrjt-mwt',
                pronounce: 'Nefertari Meritmut',
                meaning: 'Nefertari, Beloved of Mut,',
                partOfSpeech: 'Queen Cartouche',
                breakdown: 'Vulture Mut + Hoe ("Beloved of Mut", honored at top!) + Nefer + r + t + Reed + Eye + Queen (𓄤𓂋𓏏𓇋𓁹𓏭𓁐 = Nefertari, "Beautiful Companion")!',
                options: [
                  'Nefertari, Beloved of Mut,',
                  'Hatshepsut, United with Amun,',
                  'Taharqa, King of Kush,',
                  'Alexander, Son of Ra,',
                ],
              },
              {
                id: 'w5',
                layout: h(v(g('Aa11'), g('X1')), g('P8'), g('W17'), g('R8'), g('O29')),
                transliteration: 'mꜣꜥt-ḫrw ḫr nṯr-ꜥꜣ',
                pronounce: 'maat-kheru kher netjer-aa',
                meaning: 'True of Voice before the Great God!',
                partOfSpeech: 'Feminine Funerary Seal',
                breakdown: 'Feminine Plinth + t + Oar mꜣꜥt-ḫrw (𓐙𓏏𓊤 "True of Voice") + before + God Flag & Great Column nṯr-ꜥꜣ (𓊹𓉻 "the Great God", Osiris)!',
                options: [
                  'True of Voice before the Great God!',
                  'Counting jars of olive oil!',
                  'Sailing south to the cataract!',
                  'Guarding the palace stable!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'qv66-isis-stairway',
        roomOrder: 2,
        name: 'East Vestibule & Descending Stairway — Led by Goddess Isis',
        egyptianName: 'Rwd n ꜣst ("Portal Where Isis Takes the Queen’s Hand")',
        atmosphere:
          'At the doorway to the east vestibule and along the descending stairway walls, golden-skinned Goddess Isis takes Nefertari gently by the hand to introduce her to Khepri, Ra-Horakhty, Hathor, and Selket.',
        sentences: [
          {
            id: 'wb-qv66-isis-1',
            title: 'Goddess Isis Taking Queen Nefertari by the Hand',
            exactSpot: 'Doorway jamb & east wall of the Upper Vestibule in QV66',
            defaultDirection: 'ltr',
            fullTranslation:
              'Words spoken by Isis, Mother of the God: "Come, Great Royal Wife Nefertari! I give to you a beautiful place in the starry sky!"',
            historicalNote:
              'Ramesses II loved Nefertari ("she for whom the sun shines") so deeply that her tomb paintings depict gods and goddesses holding her hand like a beloved sister rather than a distant subject.',
            words: [
              {
                id: 'w1',
                layout: h(g('I10'), g('S43'), v(g('M17'), g('N35')), v(g('Q1'), g('X1')), g('B1'), g('G14'), g('X1'), g('R8')),
                transliteration: 'ḏd-mdw jn ꜣst mwt-nṯr',
                pronounce: 'djed-medu in Aset mut-netjer',
                meaning: 'Words spoken by Isis, Mother of the God:',
                partOfSpeech: 'Goddess Speech',
                breakdown: 'Words spoken by (𓆓𓌃𓇋𓈖) + Throne-Loaf-Goddess Isis (𓊨𓏏𓁐) + Vulture-Loaf-Flag mwt-nṯr (𓅐𓏏𓊹 "Mother of the God", Horus)!',
                options: [
                  'Words spoken by Isis, Mother of the God:',
                  'Words spoken by Seth, Lord of Storms:',
                  'Words spoken by Sobek of Sumenu:',
                  'Words spoken by Min of Coptos:',
                ],
              },
              {
                id: 'w2',
                layout: h(g('G17'), g('M17'), g('D54'), v(g('N41'), g('X1')), g('M23'), g('G36')),
                transliteration: 'mj ḥmt-nsw wrt',
                pronounce: 'mi hemet-nesu weret',
                meaning: '"Come, O Great Royal Wife',
                partOfSpeech: 'Imperative + Title',
                breakdown: 'Owl + Reed + Walking Legs mj (𓅓𓇋𓂻 "Come!") + Great King’s Wife (𓈟𓏏𓇓𓅨)!',
                options: [
                  '"Come, O Great Royal Wife',
                  '"Flee, O Foreign Charioteer',
                  '"Halt, O Desert Traveler',
                  '"Row, O Galley Oarsman',
                ],
              },
              {
                id: 'w3',
                layout: cartouche(
                  'nomen',
                  h(g('G14'), g('X1'), g('U7')),
                  h(g('F35'), v(g('D21'), g('X1'))),
                  h(g('M17'), g('D4'), g('Z4'), g('B1'))
                ),
                transliteration: 'nfrt-jrj mrjt-mwt',
                pronounce: 'Nefertari Meritmut',
                meaning: 'Nefertari, Beloved of Mut!',
                partOfSpeech: 'Queen Cartouche',
                breakdown: 'Beloved of Mut + Nefertari cartouche!',
                options: [
                  'Nefertari, Beloved of Mut!',
                  'Menpehtyre (Ramesses I)!',
                  'Pilipos (Philip Arrhidaeus)!',
                  'Nebhepetre (Mentuhotep II)!',
                ],
              },
              {
                id: 'w4',
                layout: h(g('X8'), g('A1'), g('N35'), g('X1'), v(g('Q1'), g('X1')), g('F35'), g('X1')),
                transliteration: 'dj(.j) n.ṯ st nfrt',
                pronounce: 'di-i en-etj set neferet',
                meaning: 'I give to you a beautiful place',
                partOfSpeech: 'Verb + Gift',
                breakdown: 'Gives + Speaker (𓏙𓀀 "I give") + n.ṯ ("to you [feminine]") + Throne-place st (𓊨𓏏 "place/seat") + Nefer + t (𓄤𓏏 "beautiful")!',
                options: [
                  'I give to you a beautiful place',
                  'I demand from you a heavy tax',
                  'I close against you the stone gate',
                  'I break beneath you the reed boat',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('N1'), g('N14'), g('Z2')),
                transliteration: 'm pt sbꜣw',
                pronounce: 'em pet sebau',
                meaning: 'in the starry sky!"',
                partOfSpeech: 'Celestial Destination',
                breakdown: 'Owl m ("in") + Sky Canopy Vault pt (𓇯) + Five-Pointed Star & Plural sbꜣw (𓇼𓏥 "of stars")!',
                options: [
                  'in the starry sky!"',
                  'in the muddy canal!"',
                  'in the noisy bazaar!"',
                  'in the iron prison!"',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'qv66-burial-pillars',
        roomOrder: 3,
        name: 'Four-Pillared Star Burial Chamber',
        egyptianName: 'Wsḫt-Nbw n Nfrt-Jrj ("Golden Burial Hall Under the Stars")',
        atmosphere:
          'At the bottom of the ramp opens QV66’s sunken four-pillared burial hall beneath a deep blue ceiling of golden five-pointed stars, surrounded by the Gate Guardians of Spell 144, Osiris, Anubis, and Hathor.',
        sentences: [
          {
            id: 'wb-qv66-burial-1',
            title: 'Eternal Immortality Prayer on Nefertari’s Burial Pillars',
            exactSpot: 'Four central pillars framing the sunken sarcophagus dais in QV66',
            defaultDirection: 'rtl',
            fullTranslation:
              'The Osiris, Great Royal Wife Nefertari, True of Voice: her name endures in beauty and peace in the Place of Truth forever!',
            historicalNote:
              'The "Place of Truth" (Set-Maat) was the ancient name for both the royal necropolis of Western Thebes and the nearby village of Deir el-Medina whose master painters created QV66!',
            words: [
              {
                id: 'w1',
                layout: h(
                  g('Q1'),
                  g('D4'),
                  v(g('N41'), g('X1')),
                  g('M23'),
                  g('G36'),
                  cartouche(
                    'nomen',
                    h(g('G14'), g('X1'), g('U7')),
                    h(g('F35'), v(g('D21'), g('X1'))),
                    h(g('M17'), g('D4'), g('Z4'), g('B1'))
                  )
                ),
                transliteration: 'wsjr ḥmt-nsw wrt nfrt-jrj',
                pronounce: 'Wesir hemet-nesu weret Nefertari',
                meaning: 'The Osiris, Great Royal Wife Nefertari,',
                partOfSpeech: 'Immortalized Queen',
                breakdown: 'Throne + Eye wsjr (𓊨𓁹 "The Osiris" — women as well as kings became one with Osiris in rebirth!) + Great Royal Wife + Nefertari!',
                options: [
                  'The Osiris, Great Royal Wife Nefertari,',
                  'The General of Chariots Horemheb,',
                  'The Kushite Pharaoh Taharqa,',
                  'The Macedonian King Philip,',
                ],
              },
              {
                id: 'w2',
                layout: h(v(g('Aa11'), g('X1')), g('P8')),
                transliteration: 'mꜣꜥt-ḫrw',
                pronounce: 'maat-kheru',
                meaning: 'True of Voice:',
                partOfSpeech: 'Epithet',
                breakdown: 'Truth Plinth + feminine Loaf t + Oar (𓐙𓏏𓊤 "True of Voice").',
                options: [
                  'True of Voice:',
                  'Fierce of Spear:',
                  'Lord of Punt:',
                  'Chief of Police:',
                ],
              },
              {
                id: 'w3',
                layout: h(v(g('Y5'), g('N35')), v(g('D21'), g('N35')), g('S29')),
                transliteration: 'mn rn.s',
                pronounce: 'men ren-es',
                meaning: 'her name endures',
                partOfSpeech: 'Verb + Subject',
                breakdown: 'Senet Board + Wave mn (𓏠𓈖 "endures/remains") + Mouth + Wave rn (𓂋𓈖 "name") + feminine Cloth .s (𓋴 "her")!',
                options: [
                  'her name endures',
                  'his ship departs',
                  'their harvest fails',
                  'our wall crumbles',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('F35'), g('Z2'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'm nfrw ḥtp',
                pronounce: 'em neferu hotep',
                meaning: 'in beauty and peace',
                partOfSpeech: 'Adverbial Pair',
                breakdown: 'Owl m ("in") + Nefer & Plural nfrw (𓄤𓏥 "beauty/perfection") + Hotep Mat (𓊵𓏏𓊪 "peace")!',
                options: [
                  'in beauty and peace',
                  'in tumult and battle',
                  'in hunger and thirst',
                  'in bronze and lead',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), v(g('Q1'), g('X1')), g('C10'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'm st-mꜣꜥt ḏt',
                pronounce: 'em Set-Maat djet',
                meaning: 'in the Place of Truth forever!',
                partOfSpeech: 'Necropolis Name + Eternity',
                breakdown: 'Owl m ("in") + Throne + t st (𓊨𓏏 "Place") + Goddess Maat (𓁦 "of Truth" = Set-Maat, the Theban royal necropolis & Deir el-Medina!) + ḏt ("forever")!',
                options: [
                  'in the Place of Truth forever!',
                  'at the Syrian River today!',
                  'in the Northern Delta twice!',
                  'aboard the Cargo Barge now!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // SITE 10 — DEIR EL-MEDINA & TOMBS OF THE NOBLES (TT1, TT359 & TT96)
  // ==========================================================================
  {
    id: 'wb-deir-el-medina-nobles',
    siteNumber: 10,
    name: 'Deir el-Medina & Tombs of the Nobles',
    egyptianName: 'St-Mꜣꜥt ("The Village of Truth & Sheikh Abd el-Qurna")',
    category: 'queen-noble-tomb',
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
];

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
