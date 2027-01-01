import type { WestBankMonument } from '../types/hieroglyph';
import { cartouche, g, h, v } from './layoutHelpers';

/**
 * Complete Valley of the Kings Corpus (Ta-Set-Aat — East & West Valleys).
 * Covers all 18 decorated & visitable royal tombs (54 rooms, 3 rooms per tomb):
 * KV1, KV2, KV4, KV6, KV8, KV9, KV11, KV14, KV15, KV16, KV17, KV34, KV35, KV43, KV47, KV57, KV62, WV22/WV23.
 */
export const VALLEY_OF_THE_KINGS_TOMBS: Omit<WestBankMonument, 'siteNumber'>[] = [
  // ==========================================================================
  // KV1 — RAMESSES VII (First Tomb on the Northwest Spur)
  // ==========================================================================
  {
    id: 'wb-kv1-ramesses7',
    name: 'Tomb KV1 — Ramesses VII',
    egyptianName: 'KV1 · Pr-Ḏt n Jt-Jmn ("First Numbered Tomb in the Valley")',
    category: 'kings-valley',
    area: 'Valley of the Kings · Northwest Entrance Spur',
    rulers: 'Ramesses VII (20th Dynasty)',
    overview:
      'Numbered KV1 by John Gardner Wilkinson in 1827 at the very mouth of the northwest wadi, this compact royal tomb packs the Book of Gates, Book of Caverns, and a colossal inverted-cup stone sarcophagus into three vivid chambers.',
    rooms: [
      {
        id: 'kv1-corridor',
        roomOrder: 1,
        name: 'Wide Entrance Corridor — Book of Gates & Book of Caverns',
        egyptianName: 'ꜥrrwt n Sbḫwt ("Corridor of the First Night Gate")',
        atmosphere:
          'Stepping through the Greek-graffiti-covered portal of KV1, the left wall presents the opening of the Book of Gates while the right wall shows Ramesses VII offering before falcon-headed Ra-Horakhty and Ptah.',
        sentences: [
          {
            id: 'wb-kv1-r1',
            title: 'Ramesses VII Offering to Ra-Horakhty in KV1’s Corridor',
            exactSpot: 'Right-hand wall just inside the wide entrance corridor of KV1',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Dual King Usermaatre-Setepenre-Meryamun (Ramesses VII) offers Maat to Ra-Horakhty, given life forever!',
            historicalNote:
              'Because Ramesses VII died abruptly in his 7th regnal year, his artisans turned his planned second corridor straight into a vaulted burial hall.',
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
                    h(g('U21'), g('N35'), g('N5')),
                    h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
                  )
                ),
                transliteration: 'nsw-bjtj wsr-mꜣꜥt-rꜥ stp-n-rꜥ mrj-jmn',
                pronounce: 'nesu-bity Usermaatre Setepenre Meryamun',
                meaning: 'The Dual King Usermaatre-Setepenre-Meryamun (Ramesses VII)',
                partOfSpeech: 'Title + Cartouche',
                breakdown: 'Dual King + Usermaatre combining BOTH Setepenre (Adze) and Meryamun (Amun + Hoe) = Ramesses VII!',
                options: [
                  'The Dual King Usermaatre-Setepenre-Meryamun (Ramesses VII)',
                  'The Dual King Nebpehtyre (Ahmose I)',
                  'The Dual King Wahibre (Psamtik I)',
                  'The Dual King Kheperkare (Senusret I)',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D39'), g('C10')),
                transliteration: 'ḥnk mꜣꜥt',
                pronounce: 'henek Maat',
                meaning: 'presents Maat (Truth)',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Offering Bowl-Arm ḥnk (𓂠) + Feather-crowned Goddess Maat (𓁦).',
                options: [
                  'presents Maat (Truth)',
                  'plows the canal bank',
                  'smites the sea fleet',
                  'quarries hard stone',
                ],
              },
              {
                id: 'w3',
                layout: h(g('N35'), v(g('N5'), g('Z1')), g('G5'), v(g('N27'), g('N27'))),
                transliteration: 'n rꜥ-ḥr-ꜣḫtj',
                pronounce: 'en Ra-Horakhty',
                meaning: 'to Ra-Horakhty (Horus of the Two Horizons),',
                partOfSpeech: 'Recipient',
                breakdown: 'Wave n ("to") + Sun Ra + Falcon Horus + Double Horizon Mountains (𓈌/𓈌).',
                options: [
                  'to Ra-Horakhty (Horus of the Two Horizons),',
                  'to Sobek of the Fayum,',
                  'to Bes of the Birth House,',
                  'to Apep the Night Serpent,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('X8'), g('S34')),
                transliteration: 'dj ꜥnḫ',
                pronounce: 'di ankh',
                meaning: 'given life',
                partOfSpeech: 'Blessing',
                breakdown: 'Gift-Cone dj (𓏙 "given") + Ankh (𓋹 "life").',
                options: [
                  'given life',
                  'without bread',
                  'in battle',
                  'by boat',
                ],
              },
              {
                id: 'w5',
                layout: v(g('I10'), h(g('X1'), g('N17'))),
                transliteration: 'ḏt',
                pronounce: 'djet',
                meaning: 'forever!',
                partOfSpeech: 'Eternity Adverb',
                breakdown: 'Cobra dj + Loaf t + Flat Land (𓆓𓏏𓇿 "forever").',
                options: ['forever!', 'yesterday!', 'briefly!', 'outside!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv1-sarcophagus-hall',
        roomOrder: 2,
        name: 'Vaulted Sarcophagus Hall — Book of the Earth & Nut Ceiling',
        egyptianName: 'Wsḫt n Tꜣ-Dwꜣt ("Burial Vault of the Book of the Earth")',
        atmosphere:
          'In the middle of KV1’s vaulted burial chamber, an immense stone outer sarcophagus bell was carved directly around a rock-cut floor pit beneath a twin ceiling of Sky-Goddess Nut.',
        sentences: [
          {
            id: 'wb-kv1-r2',
            title: 'Book of the Earth Rebirth Prayer of Ramesses VII',
            exactSpot: 'Side walls & sarcophagus pit of KV1’s Vaulted Burial Chamber',
            defaultDirection: 'rtl',
            fullTranslation:
              'The Osiris-King Ramesses-Itamun ("Amun is Father") rises from the earth like Khepri under the sky of Nut!',
            historicalNote:
              'Instead of building a multi-piece box sarcophagus, KV1’s masons hollowed an inverted granite bell right over a pit cut into the bedrock.',
            words: [
              {
                id: 'w1',
                layout: h(
                  g('Q1'),
                  g('D4'),
                  g('M23'),
                  cartouche(
                    'nomen',
                    h(g('N5'), g('F31'), g('S29'), g('M23')),
                    h(g('M17'), g('X1'), g('M17'), v(g('Y5'), g('N35'))),
                    h(g('R8'), g('S38'), g('O28'))
                  )
                ),
                transliteration: 'wsjr-nsw rꜥ-ms-sw jt-jmn',
                pronounce: 'Wesir-nesu Ramesses It-Amun',
                meaning: 'The Osiris-King Ramesses VII ("Amun is Father")',
                partOfSpeech: 'Deceased King',
                breakdown: 'Osiris-King (𓊨𓁹𓇓) + Ramesses It-Amun Netjer-heqa-Iunu!',
                options: [
                  'The Osiris-King Ramesses VII ("Amun is Father")',
                  'The Living Vizier Rekhmire of Thebes',
                  'The Kushite King Shabaka',
                  'The Macedonian King Alexander',
                ],
              },
              {
                id: 'w2',
                layout: h(g('N28'), g('G17'), g('N16')),
                transliteration: 'ḫꜥ m tꜣ',
                pronounce: 'kha em ta',
                meaning: 'rises shining out of the earth',
                partOfSpeech: 'Verb + Origin',
                breakdown: 'Sunrise Mound ḫꜥ (𓈍 "rises shining") + Owl m ("out of") + Flat Earth Strip tꜣ (𓇿 "the earth")!',
                options: [
                  'rises shining out of the earth',
                  'sinks down beneath the waves',
                  'collects taxes in the market',
                  'builds walls of mud and straw',
                ],
              },
              {
                id: 'w3',
                layout: h(g('W19'), g('L1'), v(g('D21'), g('M17')), g('A40')),
                transliteration: 'mj ḫprj',
                pronounce: 'mi Khepri',
                meaning: 'like Khepri (the Dawn Scarab God)',
                partOfSpeech: 'Solar Simile',
                breakdown: 'Milk-Jug mj (𓏇 "like") + Scarab Beetle Khepri (𓆣𓂋𓇋𓀭)!',
                options: [
                  'like Khepri (the Dawn Scarab God)',
                  'like Apep the chaos serpent',
                  'like a merchant with donkeys',
                  'like a storm on the sea',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N1'), g('N35'), v(g('W24'), g('X1')), g('B1')),
                transliteration: 'ẖr pt n nwt',
                pronounce: 'kher pet en Nut',
                meaning: 'beneath the sky-vault of Goddess Nut',
                partOfSpeech: 'Locative Phrase',
                breakdown: 'Sky Canopy Vault pt (𓇯) + Wave n ("of") + Nu-Pot & Loaf Nut (𓏌𓏏𓁐)!',
                options: [
                  'beneath the sky-vault of Goddess Nut',
                  'inside the bronze armoury',
                  'across the foreign desert',
                  'beside the potter’s kiln',
                ],
              },
              {
                id: 'w5',
                layout: h(g('Aa11'), g('P8')),
                transliteration: 'mꜣꜥ-ḫrw',
                pronounce: 'maa-kheru',
                meaning: 'True of Voice!',
                partOfSpeech: 'Justification Seal',
                breakdown: 'Plinth mꜣꜥ (𓐙) + Oar ḫrw (𓊤) = "True of Voice".',
                options: ['True of Voice!', 'Swift of Oar!', 'Heavy of Hand!', 'Short of Days!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv1-rear-osiris-niche',
        roomOrder: 3,
        name: 'Rear Sanctuary Niche — Osiris & Winged Cobras',
        egyptianName: 'ꜥt-Štꜣt n Wsjr ("Innermost Shrine of Osiris")',
        atmosphere:
          'Behind the granite sarcophagus opens a small square rear niche where Osiris stands enshrined in blue and gold while four shabtis of Ramesses VII were placed to serve him in eternity.',
        sentences: [
          {
            id: 'wb-kv1-r3',
            title: 'Osiris Welcoming Ramesses VII in KV1’s Rear Niche',
            exactSpot: 'Rear axial wall of the innermost niche behind the sarcophagus in KV1',
            defaultDirection: 'ltr',
            fullTranslation:
              'Words spoken by Osiris, Lord of the West: "You rest in peace in your House of Eternity forever!"',
            historicalNote:
              'Archaeologists still found blue faience funerary cups and wooden shabtis bearing Ramesses VII’s cartouches inside this niche.',
            words: [
              {
                id: 'w1',
                layout: h(g('I10'), g('S43'), v(g('M17'), g('N35')), g('Q1'), g('D4'), g('A40')),
                transliteration: 'ḏd-mdw jn wsjr',
                pronounce: 'djed-medu in Wesir',
                meaning: 'Words spoken by Osiris,',
                partOfSpeech: 'Speech Formula',
                breakdown: 'Words spoken by (𓆓𓌃𓇋𓈖) + Throne-Eye-God Osiris (𓊨𓁹𓀭).',
                options: [
                  'Words spoken by Osiris,',
                  'Words spoken by Montu,',
                  'Words spoken by Bes,',
                  'Words spoken by Aten,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('V30'), g('R14')),
                transliteration: 'nb jmntt',
                pronounce: 'neb Imentet',
                meaning: 'Lord of the West:',
                partOfSpeech: 'Divine Title',
                breakdown: 'Basket nb (𓎟 "Lord") + Feather-crowned West Standard jmntt (𓋿 "the West").',
                options: [
                  'Lord of the West:',
                  'Captain of Archers:',
                  'Mayor of Memphis:',
                  'Scribe of Cattle:',
                ],
              },
              {
                id: 'w3',
                layout: h(v(g('R4'), h(g('X1'), g('Q3'))), g('V31'), g('G17'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'ḥtp.k m ḥtp',
                pronounce: 'hotep-ek em hotep',
                meaning: '"You rest in peace',
                partOfSpeech: 'Verb + Adverbial',
                breakdown: 'Hotep Mat + Basket .k (𓊵𓏏𓊪𓎡 "you rest") + m ḥtp ("in peace")!',
                options: [
                  '"You rest in peace',
                  '"You march to Syria',
                  '"You row against wind',
                  '"You quarry red stone',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('O1'), v(g('I10'), h(g('X1'), g('N17'))), g('V31')),
                transliteration: 'm pr-ḏt.k',
                pronounce: 'em per-djet-ek',
                meaning: 'in your House of Eternity (tomb)',
                partOfSpeech: 'Locative',
                breakdown: 'Owl m ("in") + House pr + Eternity ḏt (𓉐𓆓𓏏𓇿 "House of Eternity") + Basket .k ("your")!',
                options: [
                  'in your House of Eternity (tomb)',
                  'in the noisy harbor market',
                  'upon the bronze war-chariot',
                  'under the summer floodwater',
                ],
              },
              {
                id: 'w5',
                layout: v(g('I10'), h(g('X1'), g('N17'))),
                transliteration: 'ḏt',
                pronounce: 'djet',
                meaning: 'forever!"',
                partOfSpeech: 'Eternity Seal',
                breakdown: 'Cobra-t-land ḏt (𓆓𓏏𓇿 "forever").',
                options: ['forever!"', 'tonight!"', 'twice!"', 'alone!"'],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV2 — RAMESSES IV (First Grand Open Tomb Inside the Main Gate)
  // ==========================================================================
  {
    id: 'wb-kv2-ramesses4',
    name: 'Tomb KV2 — Ramesses IV',
    egyptianName: 'KV2 · St-ꜥꜣt n Ḥqꜣ-Mꜣꜥt-Rꜥ ("Gateway Tomb with Blueprint Papyrus")',
    category: 'kings-valley',
    area: 'Valley of the Kings · Main Entrance Road',
    rulers: 'Ramesses IV (20th Dynasty)',
    overview:
      'Greeting visitors right inside the main Valley gate, KV2 is famous for its surviving ancient Turin Papyrus architectural blueprint, bright level corridors, and the largest single granite sarcophagus in the Valley!',
    rooms: [
      {
        id: 'kv2-winged-sun-corridor',
        roomOrder: 1,
        name: 'Entrance Lintel & First Corridor — Winged Sun & Litany of Ra',
        egyptianName: 'Sbꜣ n Ḥr-Bḥdtj ("Portal of the Winged Sun Disk")',
        atmosphere:
          'Above KV2’s monumental doorway spreads a huge winged solar disk flanked by Isis and Nephthys, leading into a bright, level corridor carved with Ramesses IV adoring Ra-Horakhty.',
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
                breakdown: 'Falcon Horus (𓅃) + b-ḥ-d-t + City (𓃀𓎛𓂧𓏏𓊖 Behdet = Edfu)!',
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
                breakdown: 'Great God (𓊹𓉻) + Basket over Sky Vault (𓎟/𓇯 "Lord of Heaven")!',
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
                breakdown: 'Gives dj (𓏙) + Protective Flail-Arm ḫw (𓂤) + Face ḥr (𓁷 "over").',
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
                breakdown: 'Dual King + Sun + Crook & Maat (𓇳𓋾𓁦) + Chosen of Amun = Ramesses IV!',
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
                breakdown: 'Gift-Cone dj (𓏙) + Ankh (𓋹) + Basket nb (𓎟 "all").',
                options: ['given all life!', 'in total silence!', 'without any water!', 'under foreign rule!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv2-caverns-corridor',
        roomOrder: 2,
        name: 'Third Corridor & Antechamber — Book of Caverns & Book of the Dead',
        egyptianName: 'ꜥrrwt n Qrrwt ("Corridor of the Underworld Caverns")',
        atmosphere:
          'Deeper along KV2’s gently sloping corridor, crisp yellow-and-red columns of the Book of Caverns and Book of the Dead Spell 125 ("Negative Confession") line the walls.',
        sentences: [
          {
            id: 'wb-kv2-caverns-1',
            title: 'Negative Confession of Purity in KV2’s Antechamber',
            exactSpot: 'Antechamber walls immediately before KV2’s sarcophagus room (Book of the Dead 125)',
            defaultDirection: 'ltr',
            fullTranslation:
              'Words spoken by King Ramesses-Heqamaat: "I have not done falsehood against people; I am pure, pure in the Hall of Maat!"',
            historicalNote:
              'KV2’s Antechamber replaces the traditional Well Shaft with densely inscribed walls of Book of the Dead Chapter 125, where the king swears before 42 divine judges that he committed no injustice.',
            words: [
              {
                id: 'w1',
                layout: h(
                  g('I10'),
                  g('S43'),
                  v(g('M17'), g('N35')),
                  cartouche(
                    'nomen',
                    h(g('M17'), v(g('Y5'), g('N35')), g('N5')),
                    h(g('U7'), g('F31'), g('S29'), g('M23')),
                    h(g('S38'), g('C10'))
                  )
                ),
                transliteration: 'ḏd-mdw jn rꜥ-ms-sw ḥqꜣ-mꜣꜥt',
                pronounce: 'djed-medu in Ramesses Heqamaat',
                meaning: 'Words spoken by King Ramesses IV (Heqamaat):',
                partOfSpeech: 'Royal Declaration',
                breakdown: 'Words spoken by + Ramesses Meryamun Heqamaat ("Ruler of Maat")!',
                options: [
                  'Words spoken by King Ramesses IV (Heqamaat):',
                  'Words spoken by Serpent Apep:',
                  'Words spoken by Chief of Hatti:',
                  'Words spoken by Sailor of Punt:',
                ],
              },
              {
                id: 'w2',
                layout: h(g('N35'), g('D4'), g('A1'), g('G37')),
                transliteration: 'nn jr(.j) jsft',
                pronounce: 'nen ir-i isfet',
                meaning: '"I have not committed falsehood or wrong',
                partOfSpeech: 'Negative Confession',
                breakdown: 'Negative nn (𓈖 "not") + Eye + Speaker jr.j (𓁹𓀀 "I did") + Sparrow wrong-classifier jsft (𓅪 "chaos/injustice/falsehood")!',
                options: [
                  '"I have not committed falsehood or wrong',
                  '"I have not planted any barley seed',
                  '"I have not sailed upon the river',
                  '"I have not looked upon the stars',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D21'), g('A1'), g('B1'), g('Z2')),
                transliteration: 'r rmṯ',
                pronounce: 'er remetj',
                meaning: 'against humankind;',
                partOfSpeech: 'Preposition + Noun',
                breakdown: 'Mouth r (𓂋 "against") + Man + Woman + Plural Strokes rmṯ (𓀀𓁐𓏥 "people / humanity")!',
                options: [
                  'against humankind;',
                  'inside the granary;',
                  'aboard the chariot;',
                  'under the sycamore;',
                ],
              },
              {
                id: 'w4',
                layout: h(g('D60'), g('A1'), g('D60')),
                transliteration: 'jw(.j) wꜥb wꜥb',
                pronounce: 'iu-i wab wab',
                meaning: 'I am pure, pure',
                partOfSpeech: 'Purity Oath',
                breakdown: 'Speaker .j ("I") + Doubled Pouring-Water Foot wꜥb wꜥb (𓃂𓃂 "pure, twice pure")!',
                options: [
                  'I am pure, pure',
                  'I am lost, lost',
                  'I am angry, angry',
                  'I am tired, tired',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('O1'), g('N35'), g('C10'), g('C10')),
                transliteration: 'm wsḫt n mꜣꜥtj',
                pronounce: 'em weskhet en Maaty',
                meaning: 'in the Hall of Double Maat (Truth)!"',
                partOfSpeech: 'Judgment Location',
                breakdown: 'Owl m ("in") + Hall (𓉐) + Wave n ("of") + TWO Seated Maat Goddesses mꜣꜥtj (𓁦𓁦 "Double Truth")!',
                options: [
                  'in the Hall of Double Maat (Truth)!"',
                  'in the Camp of the Hittites!"',
                  'on the Road to the Quarry!"',
                  'at the Bottom of the Lake!"',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv2-sarcophagus-hall',
        roomOrder: 3,
        name: 'Burial Hall — Colossal Rose-Granite Sarcophagus & Nut Vault',
        egyptianName: 'Ḏbꜣt-ꜥꜣt ("Chamber of the Giant Granite Sarcophagus")',
        atmosphere:
          'Dominating KV2’s burial chamber is the single largest royal granite sarcophagus in the Valley (over 3.5 meters long and 3 meters high!), topped by a ceiling of Sky-Goddess Nut supported by Air-God Shu!',
        sentences: [
          {
            id: 'wb-kv2-sarcophagus-1',
            title: 'Isis & Nephthys Blessing the Ba-Soul on KV2’s Sarcophagus',
            exactSpot: 'Head and foot panels of Ramesses IV’s giant rose-granite sarcophagus in KV2',
            defaultDirection: 'rtl',
            fullTranslation:
              'Isis and Nephthys protect the Osiris-King Ramesses-Heqamaat: "Your Ba-soul comes forth by day to see the sun disk!"',
            historicalNote:
              'On the Turin Papyrus blueprint drawn before KV2 was sealed, ancient scribes sketched five nested golden shrines surrounding this exact granite sarcophagus!',
            words: [
              {
                id: 'w1',
                layout: h(v(g('Q1'), g('X1')), g('B1'), g('O9'), g('X1'), g('B1')),
                transliteration: 'ꜣst nbt-ḥwt',
                pronounce: 'Aset Nebet-Hut',
                meaning: 'Goddesses Isis and Nephthys',
                partOfSpeech: 'Twin Sister Deities',
                breakdown: 'Throne-crowned Isis (𓊨𓏏𓁐) + Basket-on-Mansion Nephthys (𓉠𓏏𓁐)!',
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
                breakdown: 'Flail-Arm ḫwj (𓂤 "protect") + Osiris (𓊨𓁹) + Ramesses Heqamaat!',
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
                breakdown: 'Jabiru Stork bꜣ (𓅡 "Ba-soul") + Basket .k (𓎡 "your").',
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
                breakdown: 'House + r + Legs prj (𓉐𓂋𓂻 "comes forth") + Owl m ("by") + Sun-stroke hrw (𓇳/𓏤 "day")!',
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
                breakdown: 'Mouth r ("to") + Eye & Sickle mꜣꜣ (𓁹𓌳 "see") + Aten Sun Disk jtn (𓇋𓏏𓈖𓇳)!',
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
    ],
  },

  // ==========================================================================
  // KV4 — RAMESSES XI (Last Royal Tomb Cut in the Valley of the Kings)
  // ==========================================================================
  {
    id: 'wb-kv4-ramesses11',
    name: 'Tomb KV4 — Ramesses XI (Final Tomb of the Valley)',
    egyptianName: 'KV4 · St-Ḏsrt n Stp-n-Ptḥ ("Last Tomb of the New Kingdom")',
    category: 'kings-valley',
    area: 'Valley of the Kings · Central East Side',
    rulers: 'Ramesses XI & High Priest Pinudjem I (20th–21st Dynasties)',
    overview:
      'The final royal tomb ever excavated in the Valley of the Kings—later used by Pinudjem I’s workshop to dismantle golden royal coffins and by Howard Carter in 1922 as his cool dining and storage room while excavating KV62!',
    rooms: [
      {
        id: 'kv4-entrance-lintel',
        roomOrder: 1,
        name: 'Entrance Lintel & First Corridor — Four-Headed Ram Solar Disk',
        egyptianName: 'Sbꜣ n Bꜣw-Rꜥ ("Portal of the Four-Headed Solar Ram")',
        atmosphere:
          'At KV4’s grand entrance lintel, Isis and Nephthys kneel on either side of a solar disk enclosing a four-headed ram of Ra-Atum-Khepri-Osiris while Ramesses XI adores the gods of the West.',
        sentences: [
          {
            id: 'wb-kv4-r1',
            title: 'Ramesses XI Adoring the Four-Souled Solar Disk at KV4’s Gate',
            exactSpot: 'Entrance lintel & first corridor walls just inside Tomb KV4',
            defaultDirection: 'ltr',
            fullTranslation:
              'Menmaatre-Setepenptah (Ramesses XI) adores Ra-Horakhty and Meretseger, Mistress of the West, given life and stability!',
            historicalNote:
              'Later in the 21st Dynasty, High Priest Pinudjem I restored parts of this outer corridor and inserted his own cartouches.',
            words: [
              {
                id: 'w1',
                layout: cartouche(
                  'prenomen',
                  g('N5'),
                  h(g('Y5'), g('C10')),
                  h(g('U21'), g('N35'), v(g('Q3'), g('X1')), g('V28'))
                ),
                transliteration: 'mn-mꜣꜥt-rꜥ stp-n-ptḥ',
                pronounce: 'Menmaatre Setepenptah',
                meaning: 'Menmaatre-Setepenptah (Ramesses XI)',
                partOfSpeech: 'Throne Cartouche',
                breakdown: 'Menmaatre + Adze Setep-en + P-T-Ḥ ("Chosen of Ptah") = Ramesses XI!',
                options: [
                  'Menmaatre-Setepenptah (Ramesses XI)',
                  'Wadjkheperre (Kamose)',
                  'Hedjkheperre (Shoshenq I)',
                  'Kheperkare (Senusret I)',
                ],
              },
              {
                id: 'w2',
                layout: h(g('N14'), g('A30')),
                transliteration: 'dwꜣ',
                pronounce: 'dua',
                meaning: 'adores and praises',
                partOfSpeech: 'Main Verb',
                breakdown: 'Star + Worshipping Man with Raised Hands dwꜣ (𓇼𓀢 "adores/praises").',
                options: [
                  'adores and praises',
                  'shatters and burns',
                  'plows and sows',
                  'sells and weighs',
                ],
              },
              {
                id: 'w3',
                layout: h(v(g('N5'), g('Z1')), g('G5'), v(g('N27'), g('N27'))),
                transliteration: 'rꜥ-ḥr-ꜣḫtj',
                pronounce: 'Ra-Horakhty',
                meaning: 'Ra-Horakhty',
                partOfSpeech: 'Solar Deity',
                breakdown: 'Sun Ra + Falcon Horus + Two Horizon Peaks (𓇳𓅃𓈌𓈌).',
                options: [
                  'Ra-Horakhty',
                  'Apep of Chaos',
                  'Bes the Dwarf',
                  'Taweret the Hippo',
                ],
              },
              {
                id: 'w4',
                layout: h(v(g('U7'), g('X1')), g('S29'), v(g('W11'), g('D21')), g('I12'), v(g('V30'), g('X1')), g('R14')),
                transliteration: 'mrt-sgr nbt-jmntt',
                pronounce: 'Meretseger nebet-Imentet',
                meaning: 'and Meretseger ("She Who Loves Silence"), Lady of the West,',
                partOfSpeech: 'Valley Cobra Goddess',
                breakdown: 'Hoe + t mrt ("loves") + s-g-r ("silence") + Cobra (𓆗) + Lady of the West (𓎟𓏏𓋿)!',
                options: [
                  'and Meretseger ("She Who Loves Silence"), Lady of the West,',
                  'and the Hittite Princess of Kadesh,',
                  'and the Captain of the Harbor Watch,',
                  'and the Overseer of Cattle Herds,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('X8'), g('S34'), g('R11')),
                transliteration: 'dj ꜥnḫ ḏd',
                pronounce: 'di ankh djed',
                meaning: 'given life and stability!',
                partOfSpeech: 'Blessing',
                breakdown: 'Gift-Cone dj (𓏙) + Ankh (𓋹 "life") + Djed Pillar (𓊽 "stability").',
                options: ['given life and stability!', 'without oars or sails!', 'in the dry quarry!', 'for three days!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv4-red-sketch-hall',
        roomOrder: 2,
        name: 'Middle Corridors & Four-Pillared Hall — Red Ochre Master Drafts',
        egyptianName: 'Wsḫt n Zšw ("Hall of the Red Draftsmen’s Sketches")',
        atmosphere:
          'Because work halted beforeRamesses XI was ever buried here, KV4’s middle corridors preserve crisp red-ochre master-scribe drawings of the Litany of Ra waiting for the chisel!',
        sentences: [
          {
            id: 'wb-kv4-r2',
            title: 'Master Scribe’s Litany Sketch for Ramesses XI',
            exactSpot: 'Plastered middle corridor & four-pillared hall of KV4',
            defaultDirection: 'rtl',
            fullTranslation:
              'The Son of Ra, Ramesses-Khaemwaset ("Shining in Thebes"), enters the Duat in peace before Osiris!',
            historicalNote:
              'Ramesses XI was never actually interred in KV4—closing the 430-year royal cemetery of the Valley of the Kings as Egypt split between Tanis in the north and High Priests at Karnak.',
            words: [
              {
                id: 'w1',
                layout: h(g('G39'), g('N5')),
                transliteration: 'zꜣ-rꜥ',
                pronounce: 'Sa-Ra',
                meaning: 'The Son of Ra,',
                partOfSpeech: 'Birth Title',
                breakdown: 'Duck zꜣ (𓅭) + Sun Ra (𓇳).',
                options: ['The Son of Ra,', 'The Mayor of Memphis,', 'The Ferryman,', 'The Potter,'],
              },
              {
                id: 'w2',
                layout: cartouche(
                  'nomen',
                  h(g('M17'), v(g('Y5'), g('N35')), g('U7')),
                  h(g('N5'), g('F31'), g('S29'), g('M23')),
                  h(g('N28'), g('G17'), g('R19'))
                ),
                transliteration: 'rꜥ-ms-sw ḫꜥ-m-wꜣst mr-jmn',
                pronounce: 'Ramesses Khaemwaset Mereramun',
                meaning: 'Ramesses XI, "Shining in Thebes",',
                partOfSpeech: 'Birth Cartouche',
                breakdown: 'Beloved of Amun + Ramesses + Sunrise-Owl-Waset (𓈍𓅓𓋆 "Shining in Thebes/Luxor")!',
                options: [
                  'Ramesses XI, "Shining in Thebes",',
                  'Cleopatra VII of Alexandria,',
                  'Kamose of the Victory Stela,',
                  'Taharqa of Napata,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D54'), g('D21'), g('N15'), g('O1')),
                transliteration: 'ꜥq r dwꜣt',
                pronounce: 'aq er Duat',
                meaning: 'enters into the Duat (Underworld)',
                partOfSpeech: 'Verb + Destination',
                breakdown: 'Walking Legs ꜥq (𓂻 "enters") + Mouth r ("into") + Star-in-Circle Duat (𓇽𓉐)!',
                options: [
                  'enters into the Duat (Underworld)',
                  'harvests flax by the riverbank',
                  'loads copper onto donkeys',
                  'counts bricks at the gate',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'm ḥtp',
                pronounce: 'em hotep',
                meaning: 'in peace',
                partOfSpeech: 'Adverbial',
                breakdown: 'Owl m ("in") + Offering Mat ḥtp (𓊵𓏏𓊪 "peace").',
                options: ['in peace', 'in anger', 'in chains', 'in haste'],
              },
              {
                id: 'w5',
                layout: h(g('W17'), g('Q1'), g('D4'), g('A40')),
                transliteration: 'ḫft-ḥr wsjr',
                pronounce: 'khefet-her Wesir',
                meaning: 'before Osiris!',
                partOfSpeech: 'Preposition + Deity',
                breakdown: 'Before (𓏃) + Throne-Eye-God Osiris (𓊨𓁹𓀭).',
                options: ['before Osiris!', 'against Punt!', 'without stars!', 'by chariot!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv4-deep-shaft-hall',
        roomOrder: 3,
        name: 'Inner Burial Hall & Deep 10-Meter Foundation Shaft',
        egyptianName: 'Wsḫt-Štꜣt ("Cavern Hall of the Deep Burial Shaft")',
        atmosphere:
          'KV4’s soaring burial hall features four rectangular pillars around a dramatic 10-meter-deep rectangular shaft where 21st-Dynasty priests left fragments of Thutmose I’s, Hatshepsut’s, and Ramesses II’s funerary equipment!',
        sentences: [
          {
            id: 'wb-kv4-r3',
            title: '21st-Dynasty Priestly Renewal Blessing of Pinudjem I in KV4',
            exactSpot: 'Corridor & workshop dockets connected to High Priest Pinudjem I in KV4',
            defaultDirection: 'ltr',
            fullTranslation:
              'Kheperkhaure-Setepenamun (Pinudjem I), High Priest of Amun, renews the burials of the ancestral kings in the Great Valley!',
            historicalNote:
              'Gold-leaf scraps recovered at the bottom of KV4’s shaft proved that Pinudjem I’s priests used this hall while moving the royal mummies to safety in the Deir el-Bahari cache (DB320).',
            words: [
              {
                id: 'w1',
                layout: cartouche(
                  'prenomen',
                  g('N5'),
                  h(g('L1'), g('N28'), g('Z2')),
                  h(g('U21'), g('N35'), g('M17'), v(g('Y5'), g('N35')))
                ),
                transliteration: 'ḫpr-ḫꜥw-rꜥ stp-n-jmn',
                pronounce: 'Kheperkhaure Setepenamun',
                meaning: 'Kheperkhaure-Setepenamun (Priest-King Pinudjem I),',
                partOfSpeech: 'Cartouche',
                breakdown: 'Sun + Scarab + Sunrise Crowns + Chosen of Amun = Pinudjem I!',
                options: [
                  'Kheperkhaure-Setepenamun (Priest-King Pinudjem I),',
                  'Nebhepetre (Mentuhotep II),',
                  'Autokrator Kaisaros (Augustus),',
                  'Qliopadrat (Cleopatra VII),',
                ],
              },
              {
                id: 'w2',
                layout: h(g('R8'), g('U36'), g('D1'), g('N35'), g('M17'), v(g('Y5'), g('N35'))),
                transliteration: 'ḥm-nṯr-tpj n jmn',
                pronounce: 'hem-netjer-tepy en Amun',
                meaning: 'High Priest of Amun,',
                partOfSpeech: 'Priestly Title',
                breakdown: 'God Flag + Club + Head ("First Prophet") + of Amun!',
                options: [
                  'High Priest of Amun,',
                  'Captain of the Sea Fleet,',
                  'Potter of Elephantine,',
                  'Brewer of Barley Beer,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('S29'), g('F35'), g('Q6'), g('Z2')),
                transliteration: 'smꜣwj qrswt',
                pronounce: 'semauy qeresut',
                meaning: 'renews the royal burials',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Causative s + Nefer smꜣwj (𓋴𓄤 "renews") + Coffin & Plural qrswt (𓊭𓏥 "burials/coffins")!',
                options: [
                  'renews the royal burials',
                  'floods the wheat canals',
                  'shatters the enemy shields',
                  'sells the linen garments',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N35'), g('M23'), g('Z2'), g('D1')),
                transliteration: 'n nswjw tpjw-ꜥ',
                pronounce: 'en nesuiu tepiu-a',
                meaning: 'of the ancestral kings',
                partOfSpeech: 'Genitive',
                breakdown: 'Wave n ("of") + Sedge + Plural nswjw (𓇓𓏥 "kings") + Head tpjw-ꜥ (𓁶 "ancestors / those before")!',
                options: [
                  'of the ancestral kings',
                  'of the foreign merchants',
                  'of the desert hunters',
                  'of the river fishermen',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('N16'), v(g('Q1'), g('X1')), g('O29'), g('N27')),
                transliteration: 'm tꜣ-st-ꜥꜣt',
                pronounce: 'em Ta-Set-Aat',
                meaning: 'in the Valley of the Kings ("The Great Place")!',
                partOfSpeech: 'Location',
                breakdown: 'Owl m ("in") + Ta-Set-Aat (𓇾𓊨𓏏𓉻𓈌 "The Great Place", ancient name of the Valley of the Kings)!',
                options: [
                  'in the Valley of the Kings ("The Great Place")!',
                  'in the Harbor of Byblos!',
                  'in the Oasis of Bahariya!',
                  'on the Road to Sinai!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV6 — RAMESSES IX (Central Crossroads Open Tomb Across from KV62)
  // ==========================================================================
  {
    id: 'wb-kv6-ramesses9',
    name: 'Tomb KV6 — Ramesses IX',
    egyptianName: 'KV6 · Pr-Nḥḥ n Nfr-Kꜣ-Rꜥ ("Wide Gallery Tomb Across from KV62")',
    category: 'kings-valley',
    area: 'Valley of the Kings · Central Tourist Plaza',
    rulers: 'Ramesses IX (20th Dynasty)',
    overview:
      'Open since Roman antiquity right across the path from Tutankhamun’s tomb, KV6 invites visitors down an extra-wide corridor bursting with vivid yellow-and-black enigmatic underworld scenes and a starry Goddess Nut ceiling.',
    rooms: [
      {
        id: 'kv6-first-corridor',
        roomOrder: 1,
        name: 'First Wide Corridor — Litany of Ra, Harakhty & Osiris Chapels',
        egyptianName: 'ꜥrrwt n Dwꜣ-Rꜥ ("First Gallery of Solar & Osirian Shrines")',
        atmosphere:
          'Immediately inside KV6’s wide portal, Ramesses IX burns incense before Ra-Horakhty and Meretseger on the left while standing before Osiris and Ptah on the right, followed by the Litany of Ra and Book of Caverns!',
        sentences: [
          {
            id: 'wb-kv6-r1',
            title: 'Ramesses IX Burning Incense Before Ra-Horakhty & Osiris',
            exactSpot: 'Opening wall shrines on both sides of KV6’s wide first corridor',
            defaultDirection: 'ltr',
            fullTranslation:
              'Neferkare-Setepenre (Ramesses IX) offers incense and praise to Ra-Horakhty and Osiris, Lord of Eternity!',
            historicalNote:
              'Notice how KV6 weaves solar texts (Litany of Ra) on one wall simultaneously with Book of the Dead and Book of Caverns scenes on the opposite wall.',
            words: [
              {
                id: 'w1',
                layout: cartouche(
                  'prenomen',
                  g('N5'),
                  h(g('F35'), g('D28')),
                  v(g('U21'), g('N35'), g('N5'))
                ),
                transliteration: 'nfr-kꜣ-rꜥ stp-n-rꜥ',
                pronounce: 'Neferkare Setepenre',
                meaning: 'Neferkare-Setepenre (Ramesses IX)',
                partOfSpeech: 'Throne Cartouche',
                breakdown: 'Sun Ra (𓇳) + Nefer (𓄤) + Upraised Ka-Arms (𓂓) + Chosen of Ra (𓍉𓈖𓇳) = Ramesses IX!',
                options: [
                  'Neferkare-Setepenre (Ramesses IX)',
                  'Maatkare (Hatshepsut)',
                  'Nebmaatre (Amenhotep III)',
                  'Wahibre (Psamtik I)',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D39'), g('R7'), g('A30')),
                transliteration: 'jrj snṯr dwꜣ',
                pronounce: 'iri senetjer dua',
                meaning: 'offers fragrant incense and praise',
                partOfSpeech: 'Ritual Verbs',
                breakdown: 'Offering Bowl-Arm (𓂠) + Smoking Incense Bowl snṯr (𓊸) + Adoring Figure dwꜣ (𓀢)!',
                options: [
                  'offers fragrant incense and praise',
                  'builds mudbrick walls and towers',
                  'hunts wild lions and bulls',
                  'weighs copper rings and grain',
                ],
              },
              {
                id: 'w3',
                layout: h(g('N35'), v(g('N5'), g('Z1')), g('G5'), v(g('N27'), g('N27'))),
                transliteration: 'n rꜥ-ḥr-ꜣḫtj',
                pronounce: 'en Ra-Horakhty',
                meaning: 'to Ra-Horakhty',
                partOfSpeech: 'Solar Deity',
                breakdown: 'Wave n ("to") + Sun + Falcon + Double Horizon Mountains.',
                options: ['to Ra-Horakhty', 'to Apep', 'to the Mayor', 'to the Baker'],
              },
              {
                id: 'w4',
                layout: h(g('Q1'), g('D4'), g('A40')),
                transliteration: 'wsjr',
                pronounce: 'Wesir',
                meaning: 'and Osiris,',
                partOfSpeech: 'Underworld Deity',
                breakdown: 'Stepped Throne + Eye + Seated God (𓊨𓁹𓀭).',
                options: ['and Osiris,', 'and the Ferryman,', 'and the Rebel,', 'and the Soldier,'],
              },
              {
                id: 'w5',
                layout: h(g('V30'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'nb-ḏt',
                pronounce: 'neb-djet',
                meaning: 'Lord of Eternity!',
                partOfSpeech: 'Divine Title',
                breakdown: 'Basket nb (𓎟 "Lord") + Cobra-t-land ḏt (𓆓𓏏𓇿 "of Eternity").',
                options: ['Lord of Eternity!', 'Master of Horses!', 'Chief of Boats!', 'Scribe of Oil!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv6-pillared-hall',
        roomOrder: 2,
        name: 'Third Corridor & Four-Pillared Hall — Enigmatic Solar Resurrection',
        egyptianName: 'Wsḫt n Ḫprw-Rꜥ ("Pillared Hall of Enigmatic Transformations")',
        atmosphere:
          'Along the third corridor and four-pillared hall, giant golden figures of Ramesses IX stretch across three registers in enigmatic cosmological scenes showing the king himself becoming the rising sun!',
        sentences: [
          {
            id: 'wb-kv6-r2',
            title: 'Ramesses IX Transforming into the Living Sun God',
            exactSpot: 'Third corridor & pillared hall walls of KV6',
            defaultDirection: 'rtl',
            fullTranslation:
              'King Ramesses-Khaemwaset transforms into Khepri at dawn; his soul lives among the imperishable stars!',
            historicalNote:
              'KV6 contains 46 preserved Greek and Latin tourist graffiti written by ancient travelers who admired these exact cosmic scenes 2,000 years ago!',
            words: [
              {
                id: 'w1',
                layout: h(
                  g('M23'),
                  cartouche(
                    'nomen',
                    h(g('M17'), v(g('Y5'), g('N35')), g('U7')),
                    h(g('N5'), g('F31'), g('S29'), g('M23')),
                    h(g('N28'), g('G17'), g('R19'))
                  )
                ),
                transliteration: 'nsw rꜥ-ms-sw ḫꜥ-m-wꜣst',
                pronounce: 'nesu Ramesses Khaemwaset',
                meaning: 'King Ramesses IX (Khaemwaset)',
                partOfSpeech: 'Subject + Cartouche',
                breakdown: 'Sedge King (𓇓) + Ramesses Khaemwaset ("Shining in Thebes")!',
                options: [
                  'King Ramesses IX (Khaemwaset)',
                  'Artisan Sennedjem of TT1',
                  'Queen Tiye of Memnon',
                  'Emperor Augustus',
                ],
              },
              {
                id: 'w2',
                layout: h(g('L1'), g('G17'), g('L1'), v(g('D21'), g('M17')), g('A40')),
                transliteration: 'ḫpr m ḫprj',
                pronounce: 'kheper em Khepri',
                meaning: 'transforms into Khepri (the Dawn Sun)',
                partOfSpeech: 'Verb + Deity',
                breakdown: 'Scarab verb ḫpr (𓆣 "transforms/becomes") + Owl m ("into") + God Khepri (𓆣𓂋𓇋𓀭)!',
                options: [
                  'transforms into Khepri (the Dawn Sun)',
                  'sails south toward the Cataract',
                  'counts silver in the treasury',
                  'plows wheat in the valley',
                ],
              },
              {
                id: 'w3',
                layout: h(g('G17'), g('N14'), g('N5')),
                transliteration: 'm dwꜣw',
                pronounce: 'em duau',
                meaning: 'at daybreak;',
                partOfSpeech: 'Time',
                breakdown: 'Owl m ("at") + Morning Star & Sun dwꜣw (𓇼𓇳 "dawn").',
                options: ['at daybreak;', 'in prison;', 'by wagon;', 'for copper;'],
              },
              {
                id: 'w4',
                layout: h(g('S34'), g('G29'), g('I9')),
                transliteration: 'ꜥnḫ bꜣ.f',
                pronounce: 'ankh ba-ef',
                meaning: 'his Ba-soul lives',
                partOfSpeech: 'Verb + Subject',
                breakdown: 'Ankh (𓋹 "lives") + Ba-Stork & Viper bꜣ.f (𓅡𓆑 "his soul")!',
                options: [
                  'his Ba-soul lives',
                  'his spear breaks',
                  'his jar empties',
                  'his road closes',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('N14'), g('Z2'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'm sbꜣw ḏt',
                pronounce: 'em sebau djet',
                meaning: 'among the stars forever!',
                partOfSpeech: 'Celestial Location',
                breakdown: 'Owl m ("among") + Stars sbꜣw (𓇼𓏥) + Forever ḏt (𓆓𓏏𓇿)!',
                options: [
                  'among the stars forever!',
                  'under the mudbrick wall!',
                  'inside the weaving room!',
                  'across the bitter marsh!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv6-nut-burial-chamber',
        roomOrder: 3,
        name: 'Vaulted Burial Chamber — Double Ceiling of Nut & Book of the Earth',
        egyptianName: 'Pt-Nwt n Nfr-Kꜣ-Rꜥ ("Starry Vault of Ramesses IX")',
        atmosphere:
          'At the foot of KV6’s burial ramp, look up at the golden twin bodies of Sky-Goddess Nut stretched overhead while solar barques and mummiform gods glow in red and yellow across the Book of the Earth walls!',
        sentences: [
          {
            id: 'wb-kv6-r3',
            title: 'Goddess Nut’s Maternal Embrace Over Ramesses IX',
            exactSpot: 'Vaulted ceiling directly over the rectangular sarcophagus floor pit in KV6',
            defaultDirection: 'ltr',
            fullTranslation:
              'Words spoken by Nut the Great, Who Gave Birth to the Gods: "I protect my son Neferkare (Ramesses IX) in my sky forever!"',
            historicalNote:
              'Ramesses IX’s actual mummy was rescued by 21st-Dynasty priests and discovered intact inside a nest of coffins in the Deir el-Bahari Royal Cache!',
            words: [
              {
                id: 'w1',
                layout: h(g('I10'), g('S43'), v(g('M17'), g('N35')), v(g('W24'), g('X1')), g('N1'), g('G36'), g('X1')),
                transliteration: 'ḏd-mdw jn nwt wrt',
                pronounce: 'djed-medu in Nut weret',
                meaning: 'Words spoken by Nut the Great,',
                partOfSpeech: 'Goddess Speech',
                breakdown: 'Words spoken by + Sky-Goddess Nut (𓏌𓏏𓇯) + Swallow-t wrt (𓅨𓏏 "the Great").',
                options: [
                  'Words spoken by Nut the Great,',
                  'Words spoken by Sobek of the Lake,',
                  'Words spoken by Seth of Storms,',
                  'Words spoken by Hapi of the Flood,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('F31'), g('X1'), g('R8'), g('R8'), g('R8')),
                transliteration: 'mst nṯrw',
                pronounce: 'meset netjeru',
                meaning: 'Who Gave Birth to the Gods:',
                partOfSpeech: 'Nut’s Classic Epithet',
                breakdown: 'Birth-skins + feminine t mst (𓄟𓏏 "she who bore") + Three God Flags nṯrw (𓊹𓊹𓊹 "the gods"—Osiris, Isis, Seth & Nephthys)!',
                options: [
                  'Who Gave Birth to the Gods:',
                  'Who Guarded the Wheat Barn:',
                  'Who Forged the War Chariots:',
                  'Who Measured the Canal:',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D43'), g('A1'), g('G39'), g('A1')),
                transliteration: 'ḫwj(.j) zꜣ.j',
                pronounce: 'khui-i sa-i',
                meaning: '"I protect my beloved son',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Flail-Arm + Speaker (𓂤𓀀 "I protect") + Duck + Speaker zꜣ.j (𓅭𓀀 "my son")!',
                options: [
                  '"I protect my beloved son',
                  '"I banish the foreign spy',
                  '"I close the river harbor',
                  '"I count the temple sheep',
                ],
              },
              {
                id: 'w4',
                layout: cartouche(
                  'prenomen',
                  g('N5'),
                  h(g('F35'), g('D28')),
                  v(g('U21'), g('N35'), g('N5'))
                ),
                transliteration: 'nfr-kꜣ-rꜥ stp-n-rꜥ',
                pronounce: 'Neferkare Setepenre',
                meaning: 'Neferkare (Ramesses IX)',
                partOfSpeech: 'Cartouche',
                breakdown: 'Sun + Nefer + Ka-Arms + Chosen of Ra = Ramesses IX!',
                options: [
                  'Neferkare (Ramesses IX)',
                  'Wadjkheperre (Kamose)',
                  'Kaisaros (Augustus)',
                  'Tyti of QV52',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('N1'), g('A1'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'm pt.j ḏt',
                pronounce: 'em pet-i djet',
                meaning: 'within my sky forever!"',
                partOfSpeech: 'Locative + Eternity',
                breakdown: 'Owl m ("in") + Sky Canopy + Speaker pt.j (𓇯𓀀 "my sky") + Forever ḏt (𓆓𓏏𓇿)!',
                options: [
                  'within my sky forever!"',
                  'under heavy bronze chains!"',
                  'in the eastern quarry!"',
                  'until sunset tonight!"',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV8 — MERENPTAH (Cavernous Tomb of Ramesses II's 13th Son)
  // ==========================================================================
  {
    id: 'wb-kv8-merenptah',
    name: 'Tomb KV8 — Merenptah',
    egyptianName: 'KV8 · Ḥwt-Bꜣ-n-Rꜥ ("Tomb of the Four Nested Granite Sarcophagi")',
    category: 'kings-valley',
    area: 'Valley of the Kings · Central West Spur',
    rulers: 'Merenptah, 13th Son of Ramesses II (19th Dynasty)',
    overview:
      'Plunging 160 meters down a straight royal axis, KV8 had doorways widened and re-carved just to slide four gigantic nested stone sarcophagi down to a vaulted burial hall where Merenptah’s sculpted granite effigy still lies!',
    rooms: [
      {
        id: 'kv8-steep-corridor',
        roomOrder: 1,
        name: 'Steep Entrance Corridor — Winged Sun, Isis & Litany of Ra',
        egyptianName: 'ꜥrrwt n Bꜣ-n-Rꜥ ("Steep Solar Corridor of Merenptah")',
        atmosphere:
          'At KV8’s high-cut entrance, crisp sunk reliefs show Merenptah standing before Ra-Horakhty as the Ba-stork cartouche (Ba-en-Re, "Soul of Ra") repeats down the Litany of Ra columns!',
        sentences: [
          {
            id: 'wb-kv8-r1',
            title: 'Merenptah Before Ra-Horakhty at KV8’s Entrance',
            exactSpot: 'Left wall immediately inside the first descending corridor of KV8',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Dual King Baenre-Merynetjeru (Merenptah) praises his father Ra-Horakhty, who grants him eternity as King!',
            historicalNote:
              'Already in his sixties when his long-lived father Ramesses II finally died, Merenptah built one of the grandest tombs in the Valley in just ten years.',
            words: [
              {
                id: 'w1',
                layout: h(
                  v(g('M23'), g('X1')),
                  v(g('L2'), g('X1')),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('G29'), g('N35')),
                    h(g('U7'), g('R8'), g('R8'), g('R8'))
                  )
                ),
                transliteration: 'nsw-bjtj bꜣ-n-rꜥ mrj-nṯrw',
                pronounce: 'nesu-bity Baenre Merynetjeru',
                meaning: 'The Dual King Baenre-Merynetjeru (Merenptah)',
                partOfSpeech: 'Title + Cartouche',
                breakdown: 'Dual King + Sun + Tall Ba-Stork + Wave ("Soul of Ra") + Beloved of the Gods = Merenptah!',
                options: [
                  'The Dual King Baenre-Merynetjeru (Merenptah)',
                  'The Dual King Nebkheperure (Tutankhamun)',
                  'The Dual King Djeserkare (Amenhotep I)',
                  'The Dual King Userkhaure (Setnakhte)',
                ],
              },
              {
                id: 'w2',
                layout: h(g('N14'), g('A30')),
                transliteration: 'dwꜣ',
                pronounce: 'dua',
                meaning: 'praises and adores',
                partOfSpeech: 'Verb',
                breakdown: 'Star + Adoring Man dwꜣ (𓇼𓀢).',
                options: ['praises and adores', 'fears and flees', 'breaks and burns', 'sells and trades'],
              },
              {
                id: 'w3',
                layout: h(v(g('M17'), g('X1'), g('I9')), v(g('N5'), g('Z1')), g('G5'), v(g('N27'), g('N27'))),
                transliteration: 'jt.f rꜥ-ḥr-ꜣḫtj',
                pronounce: 'it-ef Ra-Horakhty',
                meaning: 'his father Ra-Horakhty,',
                partOfSpeech: 'Object + Deity',
                breakdown: 'Reed-Loaf-Viper jt.f (𓇋𓏏𓆑 "his father") + Ra-Horakhty!',
                options: [
                  'his father Ra-Horakhty,',
                  'the chief of Libya,',
                  'the scribe of grain,',
                  'the merchant of oil,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('X8'), g('N35'), g('I9'), v(g('N35'), g('V28'), g('N5'), g('V28'))),
                transliteration: 'dj n.f nḥḥ',
                pronounce: 'di en-ef neheh',
                meaning: 'who grants to him endless solar eternity',
                partOfSpeech: 'Participle + Gift',
                breakdown: 'Gives dj (𓏙) + n.f (𓈖𓆑 "to him") + Wave & Double-Flax Sun nḥḥ (𓈖𓎛𓇳𓎛 "eternity")!',
                options: [
                  'who grants to him endless solar eternity',
                  'who demands from him five ships',
                  'who hides from him the golden crown',
                  'who closes before him the doorway',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('M23')),
                transliteration: 'm nsw',
                pronounce: 'em nesu',
                meaning: 'as King!',
                partOfSpeech: 'Role Phrase',
                breakdown: 'Owl m (𓅓 "as") + Sedge Plant nsw (𓇓 "King").',
                options: ['as King!', 'in exile!', 'at sea!', 'without stone!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv8-outer-lid-vestibule',
        roomOrder: 2,
        name: 'Antechamber Vestibule — Outer Red-Granite Sarcophagus Lid',
        egyptianName: 'ꜥt n ꜥꜣ-n-Ḏbꜣt ("Vestibule of the Outer Granite Lid")',
        atmosphere:
          'Just before the final descent into the burial hall rests a massive pink-granite outer sarcophagus lid carved with the recumbent figure of Merenptah wrapped in protective wings and cobras.',
        sentences: [
          {
            id: 'wb-kv8-r2',
            title: 'Goddess Neith & Selket Guarding Merenptah’s Granite Lid',
            exactSpot: 'Carved red-granite outer sarcophagus lid resting in KV8’s lower vestibule',
            defaultDirection: 'rtl',
            fullTranslation:
              'Words spoken by Neith and Selket: "We wrap our arms around the Osiris Merenptah, Hotep-her-Maat, forever!"',
            historicalNote:
              'Merenptah enclosed his mummy inside FOUR nested stone boxes (three of red Aswan granite and an innermost one of translucent white calcite alabaster)—the most massive stone sarcophagus set in Egyptian history!',
            words: [
              {
                id: 'w1',
                layout: h(g('I10'), g('S43'), v(g('M17'), g('N35')), g('R24'), g('X1'), g('S29'), g('D21'), v(g('N29'), g('X1')), g('L7')),
                transliteration: 'ḏd-mdw jn nt srqt',
                pronounce: 'djed-medu in Neith Serqet',
                meaning: 'Words spoken by Goddesses Neith and Selket:',
                partOfSpeech: 'Dual Goddess Speech',
                breakdown: 'Words spoken by + Crossed-Arrows Neith (𓋋𓏏) + S-R-Q-T Scorpion Selket (𓋴𓂋𓈎𓏏𓆫)!',
                options: [
                  'Words spoken by Goddesses Neith and Selket:',
                  'Words spoken by Soldiers of Kadesh:',
                  'Words spoken by Bakers of the Palace:',
                  'Words spoken by Sailors of Byblos:',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D36'), g('D36'), v(g('N35'), g('Z2')), g('D2')),
                transliteration: 'ꜥwj.n ḥꜣ',
                pronounce: 'awy-en ha',
                meaning: '"Our protective arms surround',
                partOfSpeech: 'Subject + Preposition',
                breakdown: 'TWO Forearms ꜥwj (𓂝𓂝 "two arms") + Wave-Plural .n (𓈖𓏥 "our") + around (𓁷)!',
                options: [
                  '"Our protective arms surround',
                  '"Our bronze axes chop down',
                  '"Our wooden plows turn over',
                  '"Our heavy nets catch',
                ],
              },
              {
                id: 'w3',
                layout: h(
                  g('Q1'),
                  g('D4'),
                  cartouche(
                    'nomen',
                    h(v(g('Q3'), g('X1')), g('V28')),
                    h(g('U7'), g('N35')),
                    h(g('R4'), g('C10'))
                  )
                ),
                transliteration: 'wsjr mr-n-ptḥ ḥtp-ḥr-mꜣꜥt',
                pronounce: 'Wesir Merenptah Hotep-her-Maat',
                meaning: 'the Osiris Merenptah, "Joyous in Truth",',
                partOfSpeech: 'Deceased King Cartouche',
                breakdown: 'Osiris (𓊨𓁹) + Ptah + Hoe-Wave ("Beloved of Ptah") + Hotep & Maat ("Joyous in Truth")!',
                options: [
                  'the Osiris Merenptah, "Joyous in Truth",',
                  'the Rebel Chief of the Sea Peoples,',
                  'the Merchant of Red Sea Ebony,',
                  'the Mason of the Mudbrick Wall,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('S34'), g('U28'), g('S29')),
                transliteration: 'ꜥnḫ wḏꜣ snb',
                pronounce: 'ankh wedja seneb',
                meaning: 'in life, soundness, and health',
                partOfSpeech: 'Triad Blessing',
                breakdown: 'Ankh (𓋹) + Fire-Drill wḏꜣ (𓍑) + Cloth s for snb (𓋴)!',
                options: [
                  'in life, soundness, and health',
                  'in dust, thirst, and ruin',
                  'in iron, lead, and smoke',
                  'in noise, storm, and wind',
                ],
              },
              {
                id: 'w5',
                layout: v(g('I10'), h(g('X1'), g('N17'))),
                transliteration: 'ḏt',
                pronounce: 'djet',
                meaning: 'forever!"',
                partOfSpeech: 'Eternity',
                breakdown: 'Cobra-t-land ḏt (𓆓𓏏𓇿).',
                options: ['forever!"', 'briefly!"', 'once!"', 'outside!"'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv8-granite-effigy-hall',
        roomOrder: 3,
        name: 'Vaulted Pillared Burial Hall — Royal Osiride Effigy Lid',
        egyptianName: 'Wsḫt-ꜥꜣt n Wsjr-Mr-n-Ptḥ ("Cavernous Hall of the Osiride Effigy")',
        atmosphere:
          'At the bottom of KV8 opens a vast eight-pillared burial hall housing Merenptah’s restored pink-granite inner lid—sculpted in high relief as the serene mummiform king holding the crook and flail while the Book of Gates wraps the walls!',
        sentences: [
          {
            id: 'wb-kv8-r3',
            title: 'Osiride Granite Sarcophagus Inscription of Merenptah',
            exactSpot: 'Central band down the chest of Merenptah’s sculpted granite effigy lid in KV8',
            defaultDirection: 'ltr',
            fullTranslation:
              'Live the Osiris-King Baenre (Merenptah), True of Voice: his body is divine like Osiris in the Duat forever!',
            historicalNote:
              'Merenptah’s outer granite boxes were later recycled at Tanis for 21st-Dynasty Pharaoh Psusennes I, while this inner sculpted lid remained right here in KV8!',
            words: [
              {
                id: 'w1',
                layout: h(
                  g('S34'),
                  g('Q1'),
                  g('D4'),
                  g('M23'),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('G29'), g('N35')),
                    h(g('U7'), g('R8'), g('R8'), g('R8'))
                  )
                ),
                transliteration: 'ꜥnḫ wsjr-nsw bꜣ-n-rꜥ',
                pronounce: 'ankh Wesir-nesu Baenre',
                meaning: 'Live the Osiris-King Baenre (Merenptah),',
                partOfSpeech: 'Acclamation + Cartouche',
                breakdown: 'Ankh ("Live!") + Osiris-King (𓊨𓁹𓇓) + Baenre Merynetjeru!',
                options: [
                  'Live the Osiris-King Baenre (Merenptah),',
                  'Halt the Charioteer of Hatti,',
                  'Count the Jars of Mayor Sennefer,',
                  'Row the Galley of Punt,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('Aa11'), g('P8')),
                transliteration: 'mꜣꜥ-ḫrw',
                pronounce: 'maa-kheru',
                meaning: 'True of Voice:',
                partOfSpeech: 'Epithet',
                breakdown: 'Plinth mꜣꜥ (𓐙) + Oar ḫrw (𓊤).',
                options: ['True of Voice:', 'Slow of Step:', 'Cold of Heart:', 'Empty of Hand:'],
              },
              {
                id: 'w3',
                layout: h(g('F32'), g('I9'), g('R8')),
                transliteration: 'ẖt.f nṯrj',
                pronounce: 'khet-ef netjery',
                meaning: 'his body is sacred and divine',
                partOfSpeech: 'Subject + Predicate',
                breakdown: 'Body ẖt + Viper .f (𓄡𓆑 "his body") + Temple God-Flag nṯrj (𓊹 "divine")!',
                options: [
                  'his body is sacred and divine',
                  'his field is dry and parched',
                  'his shield is cracked in two',
                  'his ship is lost at sea',
                ],
              },
              {
                id: 'w4',
                layout: h(g('W19'), g('Q1'), g('D4'), g('A40')),
                transliteration: 'mj wsjr',
                pronounce: 'mi Wesir',
                meaning: 'like Osiris',
                partOfSpeech: 'Simile',
                breakdown: 'Milk-Jug mj (𓏇 "like") + Throne-Eye-God Osiris (𓊨𓁹𓀭).',
                options: ['like Osiris', 'like Apep', 'like copper', 'like straw'],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('N15'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'm dwꜣt ḏt',
                pronounce: 'em Duat djet',
                meaning: 'in the Duat forever!',
                partOfSpeech: 'Locative + Eternity',
                breakdown: 'Owl m ("in") + Star-in-Circle Duat (𓇽) + Forever ḏt (𓆓𓏏𓇿)!',
                options: ['in the Duat forever!', 'at the market today!', 'in Syria twice!', 'on deck now!'],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV9 — RAMESSES V & RAMESSES VI (Double Sky Vault Ceiling)
  // ==========================================================================
  {
    id: 'wb-kv9-ramesses6',
    name: 'Tomb KV9 — Ramesses V & Ramesses VI',
    egyptianName: 'KV9 · Pr-Nḥḥ n Nb-Mꜣꜥt-Rꜥ Mrj-Jmn ("Tomb of the Double Sky Vault")',
    category: 'kings-valley',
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
              'Begun by Ramesses V (whose Sekheperenre cartouches still peek through the outer corridor plaster!) and completed in sumptuous gold-and-lapis splendor by his uncle Ramesses VI.',
            words: [
              {
                id: 'w1',
                layout: h(g('C4'), g('N5')),
                transliteration: 'jwf-rꜥ',
                pronounce: 'Auf-Ra',
                meaning: 'Nocturnal Ram-Headed Ra',
                partOfSpeech: 'Night-Sun Deity',
                breakdown: 'Ram-Headed Seated God (𓁠) + Sun Disk (𓇳) = Auf-Ra!',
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
                breakdown: 'Motion Legs + Sacred Shrine-Boat wjꜣ (𓊞) + Viper .f ("his")!',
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
                breakdown: 'Owl m ("through") + Star-in-Circle Duat (𓇽𓉐).',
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
                breakdown: 'Sun + Maat + Basket + Beloved of Amun = Ramesses VI!',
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
                breakdown: 'Walking Legs šm (𓂻) + ḥnꜥ.f ("with him") + m ḥtp ("in peace")!',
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
              'In Book of Gates Judgment scenes, Osiris presides from a stepped dais while the deceased king stands justified.',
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
                breakdown: 'Heart Vessel jb (𓄣) + of + Ramesses VI’s cartouche!',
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
                partOfSpeech: 'Predicate',
                breakdown: 'Pouring-Water Foot wꜥb (𓃂) + Truth Plinth mꜣꜥ (𓐙)!',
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
                partOfSpeech: 'Judgment Scale',
                breakdown: 'Face ḥr ("upon") + Balance Scale mḫꜣt (𓍝) + of Maat (𓆄𓁦)!',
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
                breakdown: 'No nn (𓈖) + Find-Ibis gm (𓅠) + Sparrow fault ḏwt (𓅪)!',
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
                partOfSpeech: 'Locative',
                breakdown: 'Owl m ("within") + Body ẖt (𓄡) + Viper .f ("him").',
                options: ['within him!', 'tomorrow morning!', 'in Syria!', 'by chariot!'],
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
            exactSpot: 'Vaulted ceiling directly above the granite sarcophagus of KV9',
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
                breakdown: 'Nu-Pot + t + Sky Canopy + Goddess (𓏌𓏏𓇯𓁐).',
                options: ['Sky-Goddess Nut', 'Earth-God Geb', 'Jackal-God Anubis', 'Falcon-God Montu'],
              },
              {
                id: 'w2',
                layout: h(g('D21'), g('N5'), g('G17'), g('R14')),
                transliteration: 'ꜥm rꜥ m jmntt',
                pronounce: 'am Ra em Imentet',
                meaning: 'swallows the sun disk in the West',
                partOfSpeech: 'Sunset Action',
                breakdown: 'Mouth (𓂋 "swallows") + Sun Ra (𓇳) + in the West (𓅓𓋿)!',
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
                breakdown: 'Birth-skins + .s (𓄟𓋴 "she gives birth to") + Khepri (𓆣𓂋𓇋𓀭)!',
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
                breakdown: 'Owl m ("at") + Star & Sun dwꜣw (𓇼𓇳 "dawn").',
                options: ['at daybreak (morning),', 'in the stone quarry,', 'under the chariot,', 'without any stars,'],
              },
              {
                id: 'w5',
                layout: h(g('S29'), g('F35'), g('M23'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'smꜣwj nsw ḏt',
                pronounce: 'semauy nesu djet',
                meaning: 'renewing the King forever!',
                partOfSpeech: 'Rebirth Promise',
                breakdown: 'Renews smꜣwj (𓋴𓄤) + King nsw (𓇓) + Forever ḏt (𓆓𓏏𓇿)!',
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
  // KV11 — RAMESSES III ("Bruce's Tomb / Tomb of the Harpers")
  // ==========================================================================
  {
    id: 'wb-kv11-ramesses3',
    name: 'Tomb KV11 — Ramesses III ("Tomb of the Harpers")',
    egyptianName: 'KV11 · Ḥwt-Nḥḥ n Wsr-Mꜣꜥt-Rꜥ Mrj-Jmn ("Tomb of the Blind Harpers")',
    category: 'kings-valley',
    area: 'Valley of the Kings · Central South Spur',
    rulers: 'Ramesses III & Begun by Setnakhte (20th Dynasty)',
    overview:
      'One of the longest (188 m) and most beloved tombs in the Valley—famous for unique side chapels painted with royal kitchens, weaponry, Nile boats, and two blind harpists playing arched harps before the gods!',
    rooms: [
      {
        id: 'kv11-harpers-chapels',
        roomOrder: 1,
        name: 'Upper Corridors & Side Annexes — "Chamber of the Blind Harpers"',
        egyptianName: 'ꜥt n Ḥsw-Bnt ("Side Chapel of the Two Royal Harpists")',
        atmosphere:
          'Off KV11’s first two corridors open ten jewel-box side chambers painted with golden jugs, leopard hides, sailboats, bakers kneading dough, and two shaven-headed blind musicians plucking tall royal-headed harps (`𓏢`) before Shu and Atum!',
        sentences: [
          {
            id: 'wb-kv11-r1',
            title: 'Song of the Blind Harpers Before Shu & Atum in KV11',
            exactSpot: 'Left-hand side chamber off the second corridor of KV11 ("Bruce’s Harpers Room")',
            defaultDirection: 'ltr',
            fullTranslation:
              'Playing the harp and singing praise before Atum and Shu for the Ka-soul of King Usermaatre-Meryamun (Ramesses III) every day!',
            historicalNote:
              'Scottish traveler James Bruce sketched these two harpists in 1768—earning KV11 its 18th-century nickname "Bruce’s Tomb" and "The Tomb of the Harpers"!',
            words: [
              {
                id: 'w1',
                layout: h(g('Y7'), g('A30')),
                transliteration: 'sqr bnt ḥsj',
                pronounce: 'seqer benet hesi',
                meaning: 'Playing the arched harp and singing praise',
                partOfSpeech: 'Musical Action',
                breakdown: 'Standing Arched Harp bnt (𓏢 "harp") + Worshipper raising voice in song (𓀢 "singing praise")!',
                options: [
                  'Playing the arched harp and singing praise',
                  'Forging bronze spears and leather shields',
                  'Digging deep ditches in the muddy field',
                  'Weighing heavy sacks of desert salt',
                ],
              },
              {
                id: 'w2',
                layout: h(g('W17'), g('M17'), v(g('X1'), g('G17')), g('G43'), g('H6'), g('G43'), g('A40')),
                transliteration: 'ḫft-ḥr jtmw šw',
                pronounce: 'khefet-her Atum Shu',
                meaning: 'before Gods Atum and Shu',
                partOfSpeech: 'Divine Audience',
                breakdown: 'Before (𓏃) + Evening-Sun Atum J-T-M-W (𓇋𓏏𓅓𓅱) + Air-Feather Shu Š-W (𓆄𓅱𓀭)!',
                options: [
                  'before Gods Atum and Shu',
                  'against the Rebels of Libya',
                  'inside the Horse Stables',
                  'aboard the Fishing Skiff',
                ],
              },
              {
                id: 'w3',
                layout: h(g('N35'), g('D28'), g('N35')),
                transliteration: 'n kꜣ n',
                pronounce: 'en ka en',
                meaning: 'for the Ka-soul of',
                partOfSpeech: 'Beneficiary',
                breakdown: 'Wave n ("for") + Upraised Ka-Arms kꜣ (𓂓) + Wave n ("of").',
                options: ['for the Ka-soul of', 'in fear of', 'far away from', 'instead of'],
              },
              {
                id: 'w4',
                layout: h(
                  g('M23'),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('F12'), g('C10')),
                    h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
                  )
                ),
                transliteration: 'nsw wsr-mꜣꜥt-rꜥ mrj-jmn',
                pronounce: 'nesu Usermaatre Meryamun',
                meaning: 'King Usermaatre-Meryamun (Ramesses III)',
                partOfSpeech: 'Title + Cartouche',
                breakdown: 'Sedge King (𓇓) + Usermaatre Meryamun = Ramesses III!',
                options: [
                  'King Usermaatre-Meryamun (Ramesses III)',
                  'Queen Nefertiti of Amarna',
                  'Mayor Sennefer of TT96',
                  'Emperor Augustus',
                ],
              },
              {
                id: 'w5',
                layout: h(v(g('N5'), g('Z1')), g('V30')),
                transliteration: 'rꜥ nb',
                pronounce: 'ra neb',
                meaning: 'every single day!',
                partOfSpeech: 'Time Formula',
                breakdown: 'Sun-over-Stroke rꜥ (𓇳/𓏤 "day") + Basket nb (𓎟 "every").',
                options: ['every single day!', 'only once!', 'in winter!', 'at war!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv11-offset-corridor',
        roomOrder: 2,
        name: 'Shifted Axis Corridor & Pillared Hall — Collision with Amenmesse’s KV10!',
        egyptianName: 'Wsḫt n Jmj-Dwꜣt ("Offset Axis Hall of the Amduat & Book of Gates")',
        atmosphere:
          'Halfway down KV11, notice how the tomb suddenly jogs sharply to the right! Setnakhte’s quarrymen accidentally broke through the ceiling of neighboring Tomb KV10, so Ramesses III shifted the entire axis and decorated a vivid four-pillared hall!',
        sentences: [
          {
            id: 'wb-kv11-r2',
            title: 'Ramesses III Embraced by Osiris & Hathor on KV11’s Pillars',
            exactSpot: 'Four square limestone pillars in KV11’s upper Pillared Hall',
            defaultDirection: 'rtl',
            fullTranslation:
              'The Son of Ra, Ramesses-Ruler-of-Heliopolis, receives life, stability, and dominion from Osiris and Hathor in the Great Valley!',
            historicalNote:
              'Look right at the third corridor ceiling breach to spot the ancient stonework patch where KV11 collided with KV10!',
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
                meaning: 'The Son of Ra, Ramesses III (Ruler of Heliopolis),',
                partOfSpeech: 'Title + Cartouche',
                breakdown: 'Son of Ra + Ramesses + Crook & Pillar ("Ruler of Heliopolis")!',
                options: [
                  'The Son of Ra, Ramesses III (Ruler of Heliopolis),',
                  'The Son of Ra, Taharqa of Kush,',
                  'The Daughter of Ra, Hatshepsut,',
                  'The Artisan Sennedjem of TT1,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('S42'), g('D36'), g('S34'), g('R11'), g('S40')),
                transliteration: 'šzp ꜥnḫ ḏd wꜣs',
                pronounce: 'shezep ankh djed was',
                meaning: 'receives life, stability, and dominion',
                partOfSpeech: 'Verb + Triple Blessing',
                breakdown: 'Receives šzp + Ankh (𓋹 "life") + Djed (𓊽 "stability") + Was (𓌀 "dominion")!',
                options: [
                  'receives life, stability, and dominion',
                  'forges swords, shields, and helmets',
                  'loads timber, pitch, and ropes',
                  'taxes wheat, barley, and flax',
                ],
              },
              {
                id: 'w3',
                layout: h(g('G17'), g('D36'), g('Q1'), g('D4'), g('A40')),
                transliteration: 'm-ꜥ wsjr',
                pronounce: 'em-a Wesir',
                meaning: 'from the hand of Osiris',
                partOfSpeech: 'Compound Preposition + Deity',
                breakdown: 'Owl m + Forearm ꜥ m-ꜥ (𓅓𓂝 "from the hand of") + Osiris (𓊨𓁹𓀭)!',
                options: [
                  'from the hand of Osiris',
                  'against the wall of Kadesh',
                  'under the keel of the barge',
                  'inside the granary pit',
                ],
              },
              {
                id: 'w4',
                layout: h(g('O10'), g('X1'), g('B1')),
                transliteration: 'ḥwt-ḥr',
                pronounce: 'Hathor',
                meaning: 'and Goddess Hathor',
                partOfSpeech: 'Deity',
                breakdown: 'Falcon-in-Mansion + Loaf + Goddess (𓉡𓏏𓁐 = Hathor).',
                options: ['and Goddess Hathor', 'and Serpent Apep', 'and the Baker', 'and the Quarryman'],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('N16'), v(g('Q1'), g('X1')), g('O29'), g('N27')),
                transliteration: 'm tꜣ-st-ꜥꜣt',
                pronounce: 'em Ta-Set-Aat',
                meaning: 'in the Great Valley!',
                partOfSpeech: 'Location',
                breakdown: 'Owl m ("in") + Ta-Set-Aat (𓇾𓊨𓏏𓉻𓈌 "Valley of the Kings").',
                options: ['in the Great Valley!', 'at the Red Sea!', 'in Memphis!', 'on Cyprus!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv11-burial-hall',
        roomOrder: 3,
        name: 'Eight-Pillared Burial Chamber — Book of the Earth & Red Granite Box',
        egyptianName: 'Ḏbꜣt n Wsr-Mꜣꜥt-Rꜥ ("Deep Eight-Pillared Burial Hall")',
        atmosphere:
          'Deep beneath the mountain opens KV11’s eight-pillared burial hall (whose massive red-granite sarcophagus box now sits in the Louvre while its lid is in Cambridge), surrounded by Book of Gates and Book of the Earth scenes.',
        sentences: [
          {
            id: 'wb-kv11-r3',
            title: 'Sarcophagus Winged-Isis Protection Formula of Ramesses III',
            exactSpot: 'Sarcophagus chamber & Book of the Earth walls of KV11',
            defaultDirection: 'ltr',
            fullTranslation:
              'Goddess Isis spreads her wings around the Osiris-King Usermaatre-Meryamun (Ramesses III), granting breath to his nostrils forever!',
            historicalNote:
              'Ramesses III’s granite sarcophagus box is carved as a cartouche-shaped sacred boat encircled by the protective serpent Mehen!',
            words: [
              {
                id: 'w1',
                layout: h(v(g('Q1'), g('X1')), g('B1')),
                transliteration: 'ꜣst',
                pronounce: 'Aset (Isis)',
                meaning: 'Goddess Isis',
                partOfSpeech: 'Subject',
                breakdown: 'Stepped Throne + Loaf t + Seated Goddess (𓊨𓏏𓁐).',
                options: ['Goddess Isis', 'God Sobek', 'God Montu', 'God Bes'],
              },
              {
                id: 'w2',
                layout: h(g('Q3'), g('G17'), g('H6'), g('H6'), g('S29')),
                transliteration: 'pšš ḏnḥwj.s',
                pronounce: 'peshesh djenhuy-es',
                meaning: 'spreads out her two wings',
                partOfSpeech: 'Verb + Dual Object',
                breakdown: 'Spreads + Two Wing-Feathers (𓆄𓆄 "two wings") + feminine Cloth .s ("her")!',
                options: [
                  'spreads out her two wings',
                  'plows up her two fields',
                  'launches her two war-boats',
                  'locks up her two chests',
                ],
              },
              {
                id: 'w3',
                layout: h(
                  g('D2'),
                  g('Q1'),
                  g('D4'),
                  g('M23'),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('F12'), g('C10')),
                    h(g('M17'), v(g('Y5'), g('N35')), g('U7'))
                  )
                ),
                transliteration: 'ḥꜣ wsjr-nsw wsr-mꜣꜥt-rꜥ mrj-jmn',
                pronounce: 'ha Wesir-nesu Usermaatre Meryamun',
                meaning: 'around the Osiris-King Ramesses III,',
                partOfSpeech: 'Preposition + King',
                breakdown: 'Around + Osiris-King (𓊨𓁹𓇓) + Usermaatre Meryamun!',
                options: [
                  'around the Osiris-King Ramesses III,',
                  'against the Fortress of Megiddo,',
                  'beneath the Obelisk of Karnak,',
                  'inside the Workshop of Ptah,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('X8'), g('S34'), g('H6'), g('N35'), g('D1'), g('I9')),
                transliteration: 'dj ṯꜣw n ꜥnḫ n fnḏ.f',
                pronounce: 'di tjau en ankh en fendj-ef',
                meaning: 'granting the breath of life to his face',
                partOfSpeech: 'Participle + Blessing',
                breakdown: 'Gives dj (𓏙) + Breath/Air-Feather & Ankh (𓆄𓋹 "breath of life") + to his head/nose (𓁶𓆑)!',
                options: [
                  'granting the breath of life to his face',
                  'demanding bags of grain from his farm',
                  'sending cold north winds at his boat',
                  'hiding the golden crown from his sight',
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
                options: ['forever!', 'briefly!', 'yesterday!', 'alone!'],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV14 — FEMALE PHARAOH TAUSERT & SETNAKHTE (Double Vaulted Tomb)
  // ==========================================================================
  {
    id: 'wb-kv14-tausert',
    name: 'Tomb KV14 — Queen-Pharaoh Tausert & Setnakhte',
    egyptianName: 'KV14 · Ḥwt-ꜥꜣt n Zꜣt-Rꜥ Tꜣ-Wsrt ("Double-Vaulted Tomb of the Female Pharaoh")',
    category: 'kings-valley',
    area: 'Valley of the Kings · End of Southwest Branch',
    rulers: 'Female Pharaoh Tausert (19th Dyn.) & Setnakhte (20th Dyn.)',
    overview:
      'Stretching 112 meters with TWO soaring barrel-vaulted burial chambers back-to-back, KV14 was carved for Egypt’s final native female pharaoh Tausert and later extended by 20th-Dynasty founder Setnakhte!',
    rooms: [
      {
        id: 'kv14-tausert-corridors',
        roomOrder: 1,
        name: 'Upper Corridors — Queen-Pharaoh Tausert Before the Gods',
        egyptianName: 'ꜥrrwt n Tꜣ-Wsrt ("Corridors of Female Pharaoh Tausert")',
        atmosphere:
          'Along KV14’s outer corridors, delicate reliefs show Tausert (later partly plastered over by Setnakhte) offering wine and Maat to Ptah, Anubis, Isis, Nephthys, and Geb!',
        sentences: [
          {
            id: 'wb-kv14-tausert-1',
            title: 'Female Pharaoh Tausert’s Royal Cartouche Wall in KV14',
            exactSpot: 'Upper corridor & first burial hall walls of Tomb KV14',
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
                breakdown: 'Dual King + Duck-Loaf-Sun zꜣt-rꜥ ("Daughter of Ra") + Beloved of Amun!',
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
                breakdown: 'Chosen of Mut + Ta-Useret ("The Mighty Female One")!',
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
                breakdown: 'Hotep + .s ("she rests") + m ḥtp ("in peace").',
                options: ['rests in peace', 'charges into war', 'collects port taxes', 'quarries hard basalt'],
              },
              {
                id: 'w4',
                layout: h(g('W17'), g('M17'), v(g('N35'), g('Q3')), g('G43'), g('E15')),
                transliteration: 'ḫft-ḥr jnpw',
                pronounce: 'khefet-her Anpu',
                meaning: 'before Anubis',
                partOfSpeech: 'Preposition + Deity',
                breakdown: 'Before (𓏃) + Anubis the Jackal (𓇋𓈖𓊪𓅱𓃢).',
                options: ['before Anubis', 'against Hatti', 'aboard ship', 'without bread'],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('R14'), g('R19'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'm jmntt wꜣst ḏt',
                pronounce: 'em Imentet Waset djet',
                meaning: 'in Western Thebes forever!',
                partOfSpeech: 'Location + Eternity',
                breakdown: 'Owl m ("in") + West Standard (𓋿) + Waset Scepter (𓋆) + Forever ḏt (𓆓𓏏𓇿)!',
                options: ['in Western Thebes forever!', 'in the Delta marshes today!', 'at the Syrian border twice!', 'inside the copper mine now!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv14-first-vault',
        roomOrder: 2,
        name: 'First Barrel-Vaulted Burial Hall — Tausert’s Starry Ceiling & Opening of Mouth',
        egyptianName: 'Wsḫt-Nbw Tpt ("First Starry Vault of Tausert")',
        atmosphere:
          'KV14’s first great eight-pillared burial hall lifts an arched astronomical ceiling painted with constellations and planetary barks above walls of the Opening of the Mouth and Book of the Earth!',
        sentences: [
          {
            id: 'wb-kv14-r2',
            title: 'Astronomical Ceiling & Horus Sons Protecting KV14’s First Vault',
            exactSpot: 'Arched astronomical ceiling & eight pillars of KV14’s first Burial Hall',
            defaultDirection: 'ltr',
            fullTranslation:
              'Imsety, Hapy, Duamutef, and Qebehsenuef guard the sacred burial under the starry sky of Nut!',
            historicalNote:
              'Look up at the arched ceiling of this first burial hall: it preserves one of the clearest Ramesside star-clock diagrams of northern and southern constellations.',
            words: [
              {
                id: 'w1',
                layout: h(g('M17'), g('G17'), g('S29'), g('X1'), v(g('V28'), g('G1')), g('Q3'), g('M17'), g('M17')),
                transliteration: 'jmstj ḥꜣpj',
                pronounce: 'Imsety Hapy',
                meaning: 'Imsety and Hapy,',
                partOfSpeech: 'First Two Sons of Horus',
                breakdown: 'Human-headed Imsety J-M-S-T (𓇋𓅓𓋴𓏏) + Baboon-headed Hapy Ḥ-ꜣ-P-Y (𓎛𓄿𓊪𓇋𓇋)!',
                options: [
                  'Imsety and Hapy,',
                  'Bakers and Brewers,',
                  'Archers and Spearmen,',
                  'Donkeys and Oxen,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('N14'), g('G14'), g('I9'), g('W15'), g('T22'), g('I9')),
                transliteration: 'dwꜣ-mwt.f qbḥ-snw.f',
                pronounce: 'Duamutef Qebehsenuef',
                meaning: 'Duamutef and Qebehsenuef (the Four Sons of Horus)',
                partOfSpeech: 'Third & Fourth Sons of Horus',
                breakdown: 'Star-Mother-Viper Duamutef ("Adores His Mother") + Water-Jar-Brother-Viper Qebehsenuef ("Refreshes His Brothers")!',
                options: [
                  'Duamutef and Qebehsenuef (the Four Sons of Horus)',
                  'Hatti and Retjenu (the Northern Lands)',
                  'Bread and Beer (the Daily Rations)',
                  'Silver and Copper (the Treasury Metals)',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D43'), g('Q6'), g('D45')),
                transliteration: 'ḫwj qrst ḏsrt',
                pronounce: 'khui qereset djeseret',
                meaning: 'guard the sacred burial',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Flail-Arm ḫwj (𓂤 "guard/protect") + Coffin qrst (𓊭 "burial") + Sacred Wand-Arm ḏsrt (𓂦 "sacred")!',
                options: [
                  'guard the sacred burial',
                  'tax the harbor boats',
                  'flood the dry canal',
                  'break the clay jars',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N1'), g('N14'), g('Z2')),
                transliteration: 'ẖr pt sbꜣw',
                pronounce: 'kher pet sebau',
                meaning: 'beneath the starry sky',
                partOfSpeech: 'Locative',
                breakdown: 'Sky Canopy Vault pt (𓇯) + Five-Pointed Stars sbꜣw (𓇼𓏥)!',
                options: [
                  'beneath the starry sky',
                  'inside the weaving shed',
                  'across the muddy road',
                  'aboard the war chariot',
                ],
              },
              {
                id: 'w5',
                layout: h(g('N35'), v(g('W24'), g('X1')), g('B1')),
                transliteration: 'n nwt',
                pronounce: 'en Nut',
                meaning: 'of Goddess Nut!',
                partOfSpeech: 'Genitive',
                breakdown: 'Wave n ("of") + Nu-Pot & Loaf Nut (𓏌𓏏𓁐).',
                options: ['of Goddess Nut!', 'of Chief Kheta!', 'of the Market!', 'of the Stable!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv14-setnakhte-second-vault',
        roomOrder: 3,
        name: 'Second Inner Vaulted Burial Hall — Pharaoh Setnakhte’s Sarcophagus',
        egyptianName: 'Wsḫt-ꜥꜣt n Stḫ-Nḫt ("Extended Vault of 20th-Dynasty Founder Setnakhte")',
        atmosphere:
          'Walk straight through the back of Tausert’s burial hall down another corridor into a SECOND giant eight-pillared vaulted hall where Setnakhte’s red-granite sarcophagus still rests intact!',
        sentences: [
          {
            id: 'wb-kv14-r3',
            title: 'Setnakhte’s Red-Granite Sarcophagus Inscription in KV14',
            exactSpot: 'Second (innermost) vaulted burial hall & granite sarcophagus of Setnakhte in KV14',
            defaultDirection: 'rtl',
            fullTranslation:
              'The Osiris-King Userkhaure-Setepenre, Setnakhte ("Seth is Victorious"), Beloved of Amun, lives with Ra in the Duat forever!',
            historicalNote:
              'When Setnakhte died after a brief three-year reign, his son Ramesses III halted KV11 temporarily and expanded Tausert’s KV14 to give his father a royal burial.',
            words: [
              {
                id: 'w1',
                layout: h(
                  g('Q1'),
                  g('D4'),
                  g('M23'),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('F12'), g('N28'), g('Z2')),
                    v(g('U21'), g('N35'), g('N5'))
                  )
                ),
                transliteration: 'wsjr-nsw wsr-ḫꜥw-rꜥ stp-n-rꜥ',
                pronounce: 'Wesir-nesu Userkhaure Setepenre',
                meaning: 'The Osiris-King Userkhaure-Setepenre,',
                partOfSpeech: 'Deceased King + Throne Name',
                breakdown: 'Osiris-King + Sun + Jackal User + Sunrise Crowns Khau + Chosen of Ra = Setnakhte!',
                options: [
                  'The Osiris-King Userkhaure-Setepenre,',
                  'The Mayor of Thebes Sennefer,',
                  'The Royal Scribe Nakht,',
                  'The Roman Emperor Augustus,',
                ],
              },
              {
                id: 'w2',
                layout: cartouche(
                  'nomen',
                  h(g('M17'), v(g('Y5'), g('N35')), g('U7')),
                  h(g('C7'), v(g('N35'), g('Aa1'), g('X1'), g('D40')))
                ),
                transliteration: 'stḫ-nḫt mrr-jmn',
                pronounce: 'Setnakhte Mereramun',
                meaning: 'Setnakhte ("Seth is Victorious"), Beloved of Amun,',
                partOfSpeech: 'Birth Cartouche',
                breakdown: 'Beloved of Amun + Seth figure (𓁣) + Strong-Arm Nakht ("is victorious")!',
                options: [
                  'Setnakhte ("Seth is Victorious"), Beloved of Amun,',
                  'Nefertari, Beloved of Mut,',
                  'Tyti, Wife of the King,',
                  'Kamose, Theban Liberator,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('S34'), v(g('V28'), g('N35'), g('D36')), g('N5')),
                transliteration: 'ꜥnḫ ḥnꜥ rꜥ',
                pronounce: 'ankh hena Ra',
                meaning: 'lives together with Ra',
                partOfSpeech: 'Verb + Companion',
                breakdown: 'Ankh (𓋹 "lives") + ḥnꜥ (𓎛𓈖𓂝 "together with") + Sun Ra (𓇳)!',
                options: [
                  'lives together with Ra',
                  'wars against the Delta',
                  'digs copper in Sinai',
                  'counts sheep at noon',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('N15'), g('O1')),
                transliteration: 'm dwꜣt',
                pronounce: 'em Duat',
                meaning: 'in the Duat (Underworld)',
                partOfSpeech: 'Locative',
                breakdown: 'Owl m ("in") + Star-in-Circle Duat (𓇽𓉐).',
                options: ['in the Duat (Underworld)', 'in the Harbor Market', 'on the Chariot Field', 'at the Brick Kiln'],
              },
              {
                id: 'w5',
                layout: v(g('I10'), h(g('X1'), g('N17'))),
                transliteration: 'ḏt',
                pronounce: 'djet',
                meaning: 'forever!',
                partOfSpeech: 'Eternity',
                breakdown: 'Cobra-t-land ḏt (𓆓𓏏𓇿).',
                options: ['forever!', 'briefly!', 'yesterday!', 'twice!'],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV15 — SETI II (Southwest Cliffside Tomb Beside KV14)
  // ==========================================================================
  {
    id: 'wb-kv15-seti2',
    name: 'Tomb KV15 — Seti II',
    egyptianName: 'KV15 · Pr-Ḏt n Wsr-Ḫprw-Rꜥ ("Cliff-Base Tomb of Seti II")',
    category: 'kings-valley',
    area: 'Valley of the Kings · Southwest Cliff Base',
    rulers: 'Seti II (19th Dynasty)',
    overview:
      'Cut directly into the vertical cliff face right next to KV14, Seti II’s tomb preserves deeply carved solar reliefs at its sunny entrance, erased-and-restored cartouches from his struggle against usurper Amenmesse, and an expressive sketched burial chamber!',
    rooms: [
      {
        id: 'kv15-solar-entrance',
        roomOrder: 1,
        name: 'First Corridor — Carved Solar Disk, Scarab & Recarved Cartouches',
        egyptianName: 'Sbꜣ n Wsr-Ḫprw-Rꜥ ("Entrance of the Recarved Cartouches")',
        atmosphere:
          'Look closely at the deeply carved limestone walls inside KV15’s entrance: you can physically see where rival king Amenmesse chiseled out Seti II’s Userkheperure cartouches—and Seti II’s sculptors recarved them back in!',
        sentences: [
          {
            id: 'wb-kv15-r1',
            title: 'Seti II Adoring the Solar Disk & Khepri at KV15’s Entrance',
            exactSpot: 'First corridor left & right walls just inside the doorway of KV15',
            defaultDirection: 'ltr',
            fullTranslation:
              'Userkheperure-Setepenre (Seti II) adores Ra-Horakhty and Khepri at his rising, given all life and dominion!',
            historicalNote:
              'Seti II is the same pharaoh who built the sandstone Triple Bark Shrine in Karnak’s First Courtyard.',
            words: [
              {
                id: 'w1',
                layout: cartouche(
                  'prenomen',
                  g('N5'),
                  h(g('F12'), g('L1'), g('Z2')),
                  v(g('U21'), g('N35'), g('N5'))
                ),
                transliteration: 'wsr-ḫprw-rꜥ stp-n-rꜥ',
                pronounce: 'Userkheperure Setepenre',
                meaning: 'Userkheperure-Setepenre (Seti II)',
                partOfSpeech: 'Throne Cartouche',
                breakdown: 'Sun + Jackal User + Scarab & Plural Kheperu + Chosen of Ra = Seti II!',
                options: [
                  'Userkheperure-Setepenre (Seti II)',
                  'Nebmaatre (Amenhotep III)',
                  'Wahibre (Psamtik I)',
                  'Wadjkheperre (Kamose)',
                ],
              },
              {
                id: 'w2',
                layout: h(g('N14'), g('A30')),
                transliteration: 'dwꜣ',
                pronounce: 'dua',
                meaning: 'adores and praises',
                partOfSpeech: 'Verb',
                breakdown: 'Star + Worshipper dwꜣ (𓇼𓀢).',
                options: ['adores and praises', 'smites and binds', 'sells and counts', 'breaks and hides'],
              },
              {
                id: 'w3',
                layout: h(v(g('N5'), g('Z1')), g('G5'), v(g('N27'), g('N27')), g('L1'), v(g('D21'), g('M17'))),
                transliteration: 'rꜥ-ḥr-ꜣḫtj ḫprj',
                pronounce: 'Ra-Horakhty Khepri',
                meaning: 'Ra-Horakhty and Dawn-Scarab Khepri',
                partOfSpeech: 'Twin Solar Gods',
                breakdown: 'Ra-Horakhty (𓇳𓅃𓈌𓈌) + Scarab Khepri (𓆣𓂋𓇋)!',
                options: [
                  'Ra-Horakhty and Dawn-Scarab Khepri',
                  'Apep and the Night Demons',
                  'Chiefs of Syria and Libya',
                  'Bakers and Beer-Brewers',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('N28'), g('I9')),
                transliteration: 'm ḫꜥ.f',
                pronounce: 'em kha-ef',
                meaning: 'at his shining appearance,',
                partOfSpeech: 'Time Phrase',
                breakdown: 'Owl m ("at") + Sunrise Mound ḫꜥ (𓈍) + Viper .f ("his").',
                options: [
                  'at his shining appearance,',
                  'inside the dark cellar,',
                  'under heavy bronze chains,',
                  'for twenty measures of grain,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('X8'), g('S34'), g('S40'), g('V30')),
                transliteration: 'dj ꜥnḫ wꜣs nb',
                pronounce: 'di ankh was neb',
                meaning: 'given all life and dominion!',
                partOfSpeech: 'Blessing',
                breakdown: 'Gives dj (𓏙) + Ankh (𓋹) + Was Scepter (𓌀) + Basket nb (𓎟 "all").',
                options: ['given all life and dominion!', 'without food or water!', 'in the dry desert!', 'for one hour!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv15-well-hall',
        roomOrder: 2,
        name: 'Well Vestibule — Shrine Equipment & Panther Statues',
        egyptianName: 'ꜥt n Wsḫt ("Vestibule of the Sacred Statues")',
        atmosphere:
          'KV15’s middle room (cut without a deep floor pit) is painted with rows of golden funerary shrines and statues of the king striding atop black panthers—remarkably similar to the actual black-resined statues later found in KV62!',
        sentences: [
          {
            id: 'wb-kv15-r2',
            title: 'Anubis & Sokar Blessing Seti II in KV15’s Vestibule',
            exactSpot: 'Walls of the middle Well Vestibule in KV15',
            defaultDirection: 'rtl',
            fullTranslation:
              'Anubis and Sokar protect the Son of Ra, Seti-Merenptah, guiding his steps through the hidden cavern!',
            historicalNote:
              'Comparing KV15’s painted wall catalogue of royal funerary statues with Carter’s real finds in KV62 helped Egyptologists understand the ritual purpose of Tutankhamun’s black-varnished guardian statues.',
            words: [
              {
                id: 'w1',
                layout: h(g('M17'), v(g('N35'), g('Q3')), g('G43'), g('E15'), g('O34'), g('V31'), g('D21'), g('G5')),
                transliteration: 'jnpw zkr',
                pronounce: 'Anpu Sokar',
                meaning: 'Anubis and Falcon-God Sokar',
                partOfSpeech: 'Twin Tomb Deities',
                breakdown: 'J-N-P-W Jackal Anubis (𓃢) + Z-K-R Falcon Sokar (𓊃𓎡𓂋𓅃)!',
                options: [
                  'Anubis and Falcon-God Sokar',
                  'Sailors and Harbor Pilots',
                  'Masons and Brickmakers',
                  'Horses and Charioteers',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D43'), g('G39'), g('N5')),
                transliteration: 'ḫwj zꜣ-rꜥ',
                pronounce: 'khui Sa-Ra',
                meaning: 'protect the Son of Ra,',
                partOfSpeech: 'Verb + Title',
                breakdown: 'Flail-Arm ḫwj (𓂤 "protect") + Duck-Sun zꜣ-rꜥ (𓅭𓇳 "Son of Ra").',
                options: ['protect the Son of Ra,', 'attack the Chief of Kush,', 'tax the Mayor of Thebes,', 'hire the Royal Scribe,'],
              },
              {
                id: 'w3',
                layout: cartouche(
                  'nomen',
                  h(g('M17'), v(g('Y5'), g('N35')), g('U7')),
                  h(g('C7'), g('M17'), g('Z4'))
                ),
                transliteration: 'stj mr-n-jmn',
                pronounce: 'Seti Merenamun',
                meaning: 'Seti II, Beloved of Amun,',
                partOfSpeech: 'Birth Cartouche',
                breakdown: 'Beloved of Amun + Seth figure stj (𓁣𓇋𓏭 = Seti II)!',
                options: [
                  'Seti II, Beloved of Amun,',
                  'Shabaka of Kush,',
                  'Cleopatra VII,',
                  'Taharqa of Karnak,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('S29'), g('S38'), g('D54'), g('D58'), g('Z2'), g('I9')),
                transliteration: 'sšm nmtt.f',
                pronounce: 'seshem nemtet-ef',
                meaning: 'guiding his strides',
                partOfSpeech: 'Participle + Object',
                breakdown: 'Cloth + Crook + Legs sšm (𓋴𓋾𓂻 "guiding") + Footsteps & Viper (𓃀𓏥𓆑 "his steps")!',
                options: [
                  'guiding his strides',
                  'breaking his oars',
                  'emptying his chests',
                  'burning his scrolls',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('N15'), g('O1')),
                transliteration: 'm qrrt štꜣt',
                pronounce: 'em qereret shetat',
                meaning: 'through the mysterious underworld cavern!',
                partOfSpeech: 'Locative',
                breakdown: 'Owl m ("through") + Underworld Cavern (𓇽𓉐)!',
                options: [
                  'through the mysterious underworld cavern!',
                  'across the noisy vegetable bazaar!',
                  'into the eastern limestone quarry!',
                  'aboard the Syrian merchant ship!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv15-pillared-burial',
        roomOrder: 3,
        name: 'Four-Pillared Burial Hall — Rapidly Painted Nut Ceiling',
        egyptianName: 'Ḏbꜣt n Stj ("Hasty Painted Burial Hall of Seti II")',
        atmosphere:
          'When Seti II died suddenly after six years on the throne, Deir el-Medina painters converted KV15’s four-pillared hall into an instant burial chamber—painting bold ochre-and-black deities on the pillars and Goddess Nut stretched straight down the central ceiling!',
        sentences: [
          {
            id: 'wb-kv15-r3',
            title: 'Ceiling Figure of Sky-Goddess Nut Over Seti II',
            exactSpot: 'Central ceiling strip between the four pillars of KV15’s Burial Hall',
            defaultDirection: 'ltr',
            fullTranslation:
              'Nut stretches herself over the Osiris-King Userkheperure (Seti II), that he may never perish forever!',
            historicalNote:
              'Seti II’s mummy—still bearing linen wrappings inscribed with his name—was later moved to safety in Amenhotep II’s tomb (KV35).',
            words: [
              {
                id: 'w1',
                layout: h(v(g('W24'), g('X1')), g('N1'), g('B1')),
                transliteration: 'nwt',
                pronounce: 'Nut',
                meaning: 'Sky-Goddess Nut',
                partOfSpeech: 'Subject',
                breakdown: 'Nu-Pot + Loaf t + Sky Canopy + Goddess (𓏌𓏏𓇯𓁐).',
                options: ['Sky-Goddess Nut', 'War-God Montu', 'Nile-God Hapi', 'Dwarf-God Bes'],
              },
              {
                id: 'w2',
                layout: h(g('Q3'), g('G17'), g('S29'), g('D2')),
                transliteration: 'pšš.s ḥr',
                pronounce: 'peshesh-es her',
                meaning: 'stretches herself over',
                partOfSpeech: 'Verb + Preposition',
                breakdown: 'Spreads + feminine .s ("she stretches herself") + Face ḥr (𓁷 "over").',
                options: ['stretches herself over', 'flees far away from', 'demands silver from', 'closes the gate against'],
              },
              {
                id: 'w3',
                layout: h(
                  g('Q1'),
                  g('D4'),
                  g('M23'),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('F12'), g('L1'), g('Z2')),
                    v(g('U21'), g('N35'), g('N5'))
                  )
                ),
                transliteration: 'wsjr-nsw wsr-ḫprw-rꜥ',
                pronounce: 'Wesir-nesu Userkheperure',
                meaning: 'the Osiris-King Userkheperure (Seti II),',
                partOfSpeech: 'Deceased King',
                breakdown: 'Osiris-King + Userkheperure Setepenre!',
                options: [
                  'the Osiris-King Userkheperure (Seti II),',
                  'the Vizier Ramose of TT55,',
                  'the Sailor of Elephantine,',
                  'the Chief of Retjenu,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N35'), g('S29'), g('V31'), g('G37'), g('I9')),
                transliteration: 'nn sk.f',
                pronounce: 'nen sek-ef',
                meaning: 'so that he never perishes,',
                partOfSpeech: 'Immortality Promise',
                breakdown: 'Negative nn (𓈖 "never") + Perish sk + Sparrow + Viper .f (𓋴𓎡𓅪𓆑 "he perishes")!',
                options: [
                  'so that he never perishes,',
                  'until the beer jar is empty,',
                  'while the market is open,',
                  'before the harvest begins,',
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
                options: ['forever!', 'briefly!', 'twice!', 'indoors!'],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV16 — RAMESSES I (Compact Vivid Blue-Grey Burial Chamber)
  // ==========================================================================
  {
    id: 'wb-kv16-ramesses1',
    name: 'Tomb KV16 — Ramesses I',
    egyptianName: 'KV16 · Ḥwt-Mn-Pḥtj-Rꜥ ("Compact Royal Tomb of Dynasty 19’s Founder")',
    category: 'kings-valley',
    area: 'Valley of the Kings · Central Floor Beside KV17',
    rulers: 'Ramesses I, Founder of the 19th Dynasty',
    overview:
      'Because elderly general-turned-pharaoh Ramesses I died after less than two years on the throne, his workmen rushed a steep double stairway straight into an intimate burial chamber painted in electric blue-grey, yellow, and crimson around an open red-granite sarcophagus!',
    rooms: [
      {
        id: 'kv16-steep-stairway',
        roomOrder: 1,
        name: 'Steep Descending Stairways & Sloping Corridor',
        egyptianName: 'Rwd n Mn-Pḥtj-Rꜥ ("Steep Descent into the Mountain")',
        atmosphere:
          'Plunging steeply down two flights of stone steps cut directly beside his son Seti I’s KV17, KV16 skips all pillared halls to carry the deceased king straight to the underworld threshold.',
        sentences: [
          {
            id: 'wb-kv16-r1',
            title: 'Ramesses I Offering Wine at the Underworld Threshold',
            exactSpot: 'Entrance wall inside KV16’s burial chamber immediately at the foot of the second stair',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Dual King Menpehtyre (Ramesses I) offers two jars of wine to Osiris, Foremost of the Westerners, given life forever!',
            historicalNote:
              'Giovanni Belzoni discovered KV16 on October 10, 1817—just six days before uncovering Seti I’s vast KV17 right next door!',
            words: [
              {
                id: 'w1',
                layout: h(
                  v(g('M23'), g('X1')),
                  v(g('L2'), g('X1')),
                  cartouche('prenomen', g('N5'), g('Y5'), g('F9'))
                ),
                transliteration: 'nsw-bjtj mn-pḥtj-rꜥ',
                pronounce: 'nesu-bity Menpehtyre',
                meaning: 'The Dual King Menpehtyre (Ramesses I)',
                partOfSpeech: 'Title + Throne Cartouche',
                breakdown: 'Dual King (𓇓𓏏𓆤𓏏) + Sun + Senet Board + Leopard Head (𓇳𓏠𓄇 "Enduring of Strength is Ra" = Ramesses I)!',
                options: [
                  'The Dual King Menpehtyre (Ramesses I)',
                  'The Dual King Nebkheperure (Tutankhamun)',
                  'The Dual King Maatkare (Hatshepsut)',
                  'The Dual King Userkhaure (Setnakhte)',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D39'), g('W24'), g('W24')),
                transliteration: 'ḥnk jrp',
                pronounce: 'henek irep',
                meaning: 'offers two round jars of wine',
                partOfSpeech: 'Ritual Verb + Offering',
                breakdown: 'Offering Arm ḥnk (𓂠 "offers") + Two Round Nu-Wine Jars jrp (𓏌𓏌 "two jars of wine")!',
                options: [
                  'offers two round jars of wine',
                  'builds two towers of mudbrick',
                  'harnesses two war-horses',
                  'breaks two wooden oars',
                ],
              },
              {
                id: 'w3',
                layout: h(g('N35'), g('Q1'), g('D4'), g('A40')),
                transliteration: 'n wsjr',
                pronounce: 'en Wesir',
                meaning: 'to Osiris,',
                partOfSpeech: 'Recipient Deity',
                breakdown: 'Wave n ("to") + Throne-Eye-God Osiris (𓊨𓁹𓀭).',
                options: ['to Osiris,', 'to Apep,', 'to the Baker,', 'to the Mayor,'],
              },
              {
                id: 'w4',
                layout: h(g('W17'), g('R14'), g('Z2')),
                transliteration: 'ḫntj-jmntjw',
                pronounce: 'Khenty-imentiu',
                meaning: 'Foremost of the Westerners,',
                partOfSpeech: 'Osiris Title',
                breakdown: 'Water-Jar Rack ḫntj (𓏃 "Foremost of") + West Standard & Plural (𓋿𓏥 "the Westerners").',
                options: [
                  'Foremost of the Westerners,',
                  'Captain of the Sea Fleet,',
                  'Overseer of the Granary,',
                  'Scribe of the Treasury,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('X8'), g('S34'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'dj ꜥnḫ ḏt',
                pronounce: 'di ankh djet',
                meaning: 'given life forever!',
                partOfSpeech: 'Blessing',
                breakdown: 'Gives dj (𓏙) + Ankh (𓋹) + Forever ḏt (𓆓𓏏𓇿).',
                options: ['given life forever!', 'under heavy rain!', 'for ten silver rings!', 'without mortar!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv16-blue-burial-walls',
        roomOrder: 2,
        name: 'Blue-Grey Painted Burial Chamber — Horus, Anubis & Book of Gates',
        egyptianName: 'Pr-Nbw n Rꜥ-Ms-Sw ("Vivid Blue-Grey Painted Chamber")',
        atmosphere:
          'Directly imitated from Horemheb’s KV57, KV16’s crisp blue-grey walls glow with bold figures of Horus, Atum, and Anubis leading Ramesses I before Osiris while the 3rd Hour of the Book of Gates unfolds around him!',
        sentences: [
          {
            id: 'wb-kv16-r2',
            title: 'Horus & Anubis Leading Ramesses I Before Osiris',
            exactSpot: 'Rear left wall directly behind the sarcophagus in KV16',
            defaultDirection: 'rtl',
            fullTranslation:
              'Horus, Son of Isis, and Anubis lead the Son of Ra, Ramesses (I), into the presence of Osiris in peace!',
            historicalNote:
              'Because the artisans had only 70 days of mummification to paint KV16 before the funeral, the brushstrokes on these blue-grey walls look astonishingly fresh and spontaneous!',
            words: [
              {
                id: 'w1',
                layout: h(g('G5'), g('G39'), v(g('Q1'), g('X1'))),
                transliteration: 'ḥr zꜣ-ꜣst',
                pronounce: 'Hor sa-Aset',
                meaning: 'Horus, Son of Isis,',
                partOfSpeech: 'Deity 1',
                breakdown: 'Falcon Horus (𓅃) + Duck Son (𓅭) + Throne-t Isis (𓊨𓏏) = Harsiese ("Horus, Son of Isis")!',
                options: [
                  'Horus, Son of Isis,',
                  'Apep of the Night,',
                  'The Chief of Hatti,',
                  'The Merchant of Punt,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('M17'), v(g('N35'), g('Q3')), g('G43'), g('E15')),
                transliteration: 'jnpw',
                pronounce: 'Anpu',
                meaning: 'and Jackal-God Anubis',
                partOfSpeech: 'Deity 2',
                breakdown: 'J-N-P-W + Recumbent Jackal on Shrine (𓇋𓈖𓊪𓅱𓃢 = Anubis).',
                options: [
                  'and Jackal-God Anubis',
                  'and the Ferryman',
                  'and the Stonecutter',
                  'and the Charioteer',
                ],
              },
              {
                id: 'w3',
                layout: h(
                  g('S29'),
                  g('S38'),
                  g('D54'),
                  g('G39'),
                  g('N5'),
                  cartouche('nomen', g('N5'), h(g('F31'), g('S29')), g('M23'))
                ),
                transliteration: 'sšm zꜣ-rꜥ rꜥ-ms-sw',
                pronounce: 'seshem Sa-Ra Ramessu',
                meaning: 'lead the Son of Ra, Ramesses (I),',
                partOfSpeech: 'Verb + Birth Cartouche',
                breakdown: 'Lead sšm (𓋴𓋾𓂻) + Son of Ra + simple 4-sign Ra-mes-su cartouche (𓇳𓄟𓋴𓇓, without later epithets = Ramesses I)!',
                options: [
                  'lead the Son of Ra, Ramesses (I),',
                  'banish the Rebel of Libya,',
                  'hire the Potter of Elephantine,',
                  'tax the Mayor of Memphis,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('D21'), g('W17'), g('Q1'), g('D4'), g('A40')),
                transliteration: 'r ḫft-ḥr wsjr',
                pronounce: 'er khefet-her Wesir',
                meaning: 'into the presence of Osiris',
                partOfSpeech: 'Destination',
                breakdown: 'Mouth r ("to") + Before (𓏃) + Throne-Eye-God Osiris (𓊨𓁹𓀭).',
                options: [
                  'into the presence of Osiris',
                  'into the copper mines of Sinai',
                  'aboard the cedar cargo ship',
                  'outside the city brick wall',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'm ḥtp',
                pronounce: 'em hotep',
                meaning: 'in peace!',
                partOfSpeech: 'Adverbial',
                breakdown: 'Owl m ("in") + Offering Mat ḥtp (𓊵𓏏𓊪 "peace").',
                options: ['in peace!', 'in battle!', 'in chains!', 'at market!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv16-granite-sarcophagus',
        roomOrder: 3,
        name: 'Red-Granite Sarcophagus & Dawn-Scarab Khepri Shrine',
        egyptianName: 'Ḏbꜣt n Ḫprj ("Granite Sarcophagus Before Dawn Khepri")',
        atmosphere:
          'In the center of the chamber stands Ramesses I’s oversized red-granite sarcophagus—painted rather than carved in the rush for burial—facing a striking wall figure of scarab-headed god Khepri and Goddess Neith!',
        sentences: [
          {
            id: 'wb-kv16-r3',
            title: 'Scarab-Headed Khepri & Neith Blessing Ramesses I’s Sarcophagus',
            exactSpot: 'East wall & painted yellow inscriptions on the red-granite sarcophagus in KV16',
            defaultDirection: 'ltr',
            fullTranslation:
              'Words spoken by Khepri and Neith: "The Osiris-King Menpehtyre (Ramesses I) comes into being every dawn like Ra forever!"',
            historicalNote:
              'Ramesses I’s mummy traveled all the way to a Niagara Falls curiosity museum in the 1860s before being identified by Egyptologists and returned home in honor to the Luxor Museum in 2003!',
            words: [
              {
                id: 'w1',
                layout: h(g('I10'), g('S43'), v(g('M17'), g('N35')), g('L1'), v(g('D21'), g('M17')), g('A40'), g('R24'), g('X1')),
                transliteration: 'ḏd-mdw jn ḫprj nt',
                pronounce: 'djed-medu in Khepri Neith',
                meaning: 'Words spoken by Scarab-God Khepri and Goddess Neith:',
                partOfSpeech: 'Divine Speech',
                breakdown: 'Words spoken by + Scarab Khepri (𓆣𓂋𓇋𓀭) + Crossed-Arrows Shield Neith (𓋋𓏏)!',
                options: [
                  'Words spoken by Scarab-God Khepri and Goddess Neith:',
                  'Words spoken by Sailors of the Punt Expedition:',
                  'Words spoken by Charioteers of the Royal Stable:',
                  'Words spoken by Merchants of the Harbor Market:',
                ],
              },
              {
                id: 'w2',
                layout: h(
                  g('Q1'),
                  g('D4'),
                  g('M23'),
                  cartouche('prenomen', g('N5'), g('Y5'), g('F9'))
                ),
                transliteration: 'wsjr-nsw mn-pḥtj-rꜥ',
                pronounce: 'Wesir-nesu Menpehtyre',
                meaning: '"The Osiris-King Menpehtyre (Ramesses I)',
                partOfSpeech: 'Deceased King',
                breakdown: 'Osiris-King (𓊨𓁹𓇓) + Menpehtyre cartouche!',
                options: [
                  '"The Osiris-King Menpehtyre (Ramesses I)',
                  '"The Mayor Sennefer of the Vineyard',
                  '"The Hittite Commander at Kadesh',
                  '"The Scribe of the Barley Granary',
                ],
              },
              {
                id: 'w3',
                layout: h(g('L1'), g('G17'), g('N14'), g('N5'), g('V30')),
                transliteration: 'ḫpr m dwꜣw nb',
                pronounce: 'kheper em duau neb',
                meaning: 'comes into being (is reborn) every dawn',
                partOfSpeech: 'Verb + Time',
                breakdown: 'Scarab verb ḫpr (𓆣 "comes into being / is reborn") + Owl m ("at") + Star-Sun & Basket dwꜣw nb (𓇼𓇳𓎟 "every morning")!',
                options: [
                  'comes into being (is reborn) every dawn',
                  'hauls limestone blocks every afternoon',
                  'counts silver rings every market day',
                  'closes the fortress gate every night',
                ],
              },
              {
                id: 'w4',
                layout: h(g('W19'), g('N5')),
                transliteration: 'mj rꜥ',
                pronounce: 'mi Ra',
                meaning: 'just like Ra',
                partOfSpeech: 'Simile',
                breakdown: 'Milk-Jug mj (𓏇 "like") + Sun Disk Ra (𓇳).',
                options: ['just like Ra', 'without oars', 'in exile', 'by land'],
              },
              {
                id: 'w5',
                layout: v(g('I10'), h(g('X1'), g('N17'))),
                transliteration: 'ḏt',
                pronounce: 'djet',
                meaning: 'forever!"',
                partOfSpeech: 'Eternity',
                breakdown: 'Cobra-t-land ḏt (𓆓𓏏𓇿).',
                options: ['forever!"', 'briefly!"', 'once!"', 'outside!"'],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV17 — SETI I (Longest, Deepest & Finest Tomb in the Valley)
  // ==========================================================================
  {
    id: 'wb-kv17-seti1',
    name: 'Tomb KV17 — King Seti I',
    egyptianName: 'KV17 · St-ꜥꜣt n Mn-Mꜣꜥt-Rꜥ ("The Great Tomb of Seti I")',
    category: 'kings-valley',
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
  // KV34 — THUTMOSE III (Cartouche-Shaped Papyrus Amduat Hall & Stick-Figures)
  // ==========================================================================
  {
    id: 'wb-kv34-thutmose3',
    name: 'Tomb KV34 — Thutmose III',
    egyptianName: 'KV34 · Štꜣt n Mn-Ḫpr-Rꜥ ("Cliff-Cleft Cartouche Tomb & Papyrus Amduat")',
    category: 'kings-valley',
    area: 'Valley of the Kings · High Southern Cliff Cleft',
    rulers: 'Thutmose III (18th Dynasty)',
    overview:
      'Reached by climbing high into a narrow canyon cleft at the southern tip of the Valley, KV34 bends 90 degrees across a deep star-ceiling well into an oval cartouche-shaped burial hall painted like a giant unrolled beige papyrus scroll with charming stick-figure gods!',
    rooms: [
      {
        id: 'kv34-cliff-well',
        roomOrder: 1,
        name: 'Cliff-Cleft Corridors & Deep Star-Ceiling Well Shaft',
        egyptianName: 'Šꜣḏt n Sbꜣw ("Protective Well Beneath the Blue Star Sky")',
        atmosphere:
          'Descending KV34’s narrow rock-cut stairs, you cross a modern footbridge over a sheer 7-meter protective shaft—the very first deep well in the Valley of the Kings—topped by a midnight-blue ceiling of golden stars!',
        sentences: [
          {
            id: 'wb-kv34-r1',
            title: 'Thutmose III Descending Under the Starry Sky Vault',
            exactSpot: 'Frieze & ceiling band above the protective Well Chamber in KV34',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Good God Menkheperre (Thutmose III), Son of Ra Thutmose, rests inside the hidden mountain beneath the stars of heaven!',
            historicalNote:
              'KV34’s deep floor shaft both caught flash-flood rainwater rushing down the canyon and deterred ancient tomb robbers before workmen sealed and plastered the upper wall.',
            words: [
              {
                id: 'w1',
                layout: h(g('R8'), g('F35'), cartouche('prenomen', g('N5'), g('Y5'), g('L1'))),
                transliteration: 'nṯr-nfr mn-ḫpr-rꜥ',
                pronounce: 'netjer-nefer Menkheperre',
                meaning: 'The Good God Menkheperre (Thutmose III),',
                partOfSpeech: 'Title + Throne Cartouche',
                breakdown: 'Good God (𓊹𓄤) + Sun + Senet Board + Scarab (𓇳𓏠𓆣 Menkheperre = Thutmose III)!',
                options: [
                  'The Good God Menkheperre (Thutmose III),',
                  'The Good God Userkhaure (Setnakhte),',
                  'The Good God Wahibre (Psamtik I),',
                  'The Good God Kaisaros (Augustus),',
                ],
              },
              {
                id: 'w2',
                layout: h(
                  g('G39'),
                  g('N5'),
                  cartouche('nomen', g('G26'), g('F31'), g('S29'), g('F35'), g('L1'))
                ),
                transliteration: 'zꜣ-rꜥ ḏḥwtj-ms nfr-ḫpr',
                pronounce: 'Sa-Ra Djehutymes Neferkheper',
                meaning: 'Son of Ra, Thutmose ("Beautiful of Form"),',
                partOfSpeech: 'Birth Cartouche',
                breakdown: 'Son of Ra (𓅭𓇳) + Thoth Ibis + Birth-tails + Nefer & Scarab (𓅝𓄟𓋴𓄤𓆣 = Thutmose III)!',
                options: [
                  'Son of Ra, Thutmose ("Beautiful of Form"),',
                  'Chief of the Hittite Chariots,',
                  'Mayor of the Northern Delta,',
                  'Sailor of the Red Sea Barge,',
                ],
              },
              {
                id: 'w3',
                layout: h(v(g('R4'), h(g('X1'), g('Q3'))), g('G17'), g('N29'), g('I14')),
                transliteration: 'ḥtp m ḏw štꜣ',
                pronounce: 'hotep em dju sheta',
                meaning: 'rests inside the hidden sacred mountain',
                partOfSpeech: 'Verb + Location',
                breakdown: 'Hotep Mat (𓊵𓏏𓊪 "rests") + Owl m ("inside") + Mountain Slope ḏw (𓈎 "mountain/cliff") + Mysterious Serpent štꜣ (𓆙 "hidden/secret")!',
                options: [
                  'rests inside the hidden sacred mountain',
                  'marches across the Euphrates river',
                  'trades cedar logs in Byblos port',
                  'harvests barley beside the canal',
                ],
              },
              {
                id: 'w4',
                layout: h(g('W17'), g('N14'), g('Z2')),
                transliteration: 'ẖr sbꜣw',
                pronounce: 'kher sebau',
                meaning: 'beneath the golden stars',
                partOfSpeech: 'Prepositional Phrase',
                breakdown: 'Under + Five-Pointed Star & Plural Strokes sbꜣw (𓇼𓏥 "the stars").',
                options: [
                  'beneath the golden stars',
                  'under heavy bronze chains',
                  'inside a wooden wagon',
                  'behind the bakery oven',
                ],
              },
              {
                id: 'w5',
                layout: h(g('N35'), g('N1'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'n pt ḏt',
                pronounce: 'en pet djet',
                meaning: 'of heaven forever!',
                partOfSpeech: 'Genitive + Eternity',
                breakdown: 'Wave n ("of") + Sky Canopy pt (𓇯 "heaven") + Eternity ḏt (𓆓𓏏𓇿).',
                options: ['of heaven forever!', 'of mudbrick today!', 'of copper twice!', 'of sand alone!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv34-cartouche-amduat-hall',
        roomOrder: 2,
        name: 'Oval Cartouche Burial Hall — Unrolled Papyrus Scroll of the Amduat',
        egyptianName: 'Šnw n Jmj-Dwꜣt ("Cartouche Hall of What Is in the Underworld")',
        atmosphere:
          'KV34’s entire burial chamber is carved with rounded corners in the exact oval shape of a royal cartouche! Its warm cream-beige walls are painted in red and black cursive ink to look like a giant unrolled papyrus scroll of all 12 Hours of the Amduat!',
        sentences: [
          {
            id: 'wb-kv34-r2',
            title: 'Opening Title Rubric of the Complete Book of Amduat',
            exactSpot: 'Cream papyrus-scroll wall wrapping KV34’s cartouche-shaped Burial Hall',
            defaultDirection: 'rtl',
            fullTranslation:
              'Writings of the Hidden Chamber (Amduat): knowing the souls of the Duat so that Menkheperre (Thutmose III) sails with Ra!',
            historicalNote:
              'KV34 preserves the oldest complete 12-hour text and stick-figure illustrations of the Amduat ("That Which Is in the Underworld") anywhere in Egypt!',
            words: [
              {
                id: 'w1',
                layout: h(g('Y3'), g('Z2'), g('N35'), g('O1'), g('I14')),
                transliteration: 'zẖꜣw n ꜥt-štꜣt',
                pronounce: 'zekhau en at-shetat',
                meaning: 'Writings of the Hidden Chamber (the Amduat):',
                partOfSpeech: 'Sacred Book Title',
                breakdown: 'Scribe’s Palette + Plural zẖꜣw (𓏟𓏥 "Writings") + Wave n ("of") + Chamber & Secret Serpent ꜥt-štꜣt (𓉐𓆙 "the Hidden Chamber", Egyptian title of the Amduat)!',
                options: [
                  'Writings of the Hidden Chamber (the Amduat):',
                  'Receipts of the Royal Wine Cellar:',
                  'Orders of the Chariot Garrison:',
                  'Measurements of the Wheat Field:',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D21'), g('Aa1'), g('Y1'), g('G29'), g('Z2')),
                transliteration: 'rḫ bꜣw',
                pronounce: 'rekh bau',
                meaning: 'knowing the divine souls',
                partOfSpeech: 'Infinitive + Object',
                breakdown: 'Mouth r + Sieve ḫ + Papyrus Scroll rḫ (𓂋𓐍𓏛 "knowing") + Ba-Stork & Plural bꜣw (𓅡𓏥 "souls/powers")!',
                options: [
                  'knowing the divine souls',
                  'selling the woven baskets',
                  'breaking the clay jars',
                  'chasing the desert gazelles',
                ],
              },
              {
                id: 'w3',
                layout: h(g('N35'), g('N15'), g('O1')),
                transliteration: 'n dwꜣt',
                pronounce: 'en Duat',
                meaning: 'of the Duat (Underworld),',
                partOfSpeech: 'Genitive',
                breakdown: 'Wave n ("of") + Star-in-Circle Duat (𓇽𓉐).',
                options: [
                  'of the Duat (Underworld),',
                  'of the Harbor Bazaar,',
                  'of the Brick Kiln,',
                  'of the Syrian Road,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('D54'), g('P3'), cartouche('prenomen', g('N5'), g('Y5'), g('L1'))),
                transliteration: 'sqdj mn-ḫpr-rꜥ',
                pronounce: 'seqedi Menkheperre',
                meaning: 'so that Menkheperre (Thutmose III) sails',
                partOfSpeech: 'Purpose Clause + Cartouche',
                breakdown: 'Sails in Sacred Barque sqdj (𓂻𓊞) + Menkheperre cartouche (𓇳𓏠𓆣)!',
                options: [
                  'so that Menkheperre (Thutmose III) sails',
                  'so that the baker kneads dough',
                  'so that the donkey carries straw',
                  'so that the guard locks the door',
                ],
              },
              {
                id: 'w5',
                layout: h(v(g('V28'), g('N35'), g('D36')), v(g('N5'), g('Z1')), g('A40')),
                transliteration: 'ḥnꜥ rꜥ',
                pronounce: 'hena Ra',
                meaning: 'together with Ra!',
                partOfSpeech: 'Companion Deity',
                breakdown: 'Together with ḥnꜥ (𓎛𓈖𓂝) + Sun God Ra (𓇳𓀭).',
                options: ['together with Ra!', 'against Punt!', 'without sails!', 'for barley!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv34-isis-tree-pillar',
        roomOrder: 3,
        name: 'Central Pillar — Stick-Figure Sycamore Tree of Goddess Isis Nursing the King',
        egyptianName: 'Nht n ꜣst Mwt.f ("Sacred Tree of His Mother Isis")',
        atmosphere:
          'Look closely at one of the two central limestone pillars in KV34’s burial hall for the most endearing drawing in the entire Valley: a minimalist stick-figure King Thutmose III being nursed by a breast sprouting straight out of a leafy sycamore tree labeled "Isis"!',
        sentences: [
          {
            id: 'wb-kv34-r3',
            title: 'Famous Stick-Figure Caption: Tree-Goddess Isis Nursing Thutmose III',
            exactSpot: 'Lower register of the central rock pillar beside the red-quartzite sarcophagus in KV34',
            defaultDirection: 'ltr',
            fullTranslation:
              'Tree-Goddess Isis, his divine mother, nurses King Menkheperre (Thutmose III), giving him life and rebirth forever!',
            historicalNote:
              'Thutmose III’s real earthly mother was also named Queen Iset (Isis)! So this charming stick-figure sycamore tree fused his biological mother Isis with the cosmic goddess Isis rejuvenating him in the afterlife.',
            words: [
              {
                id: 'w1',
                layout: h(g('M1'), v(g('Q1'), g('X1')), g('B1')),
                transliteration: 'nht ꜣst',
                pronounce: 'nehet Aset',
                meaning: 'Sycamore Tree-Goddess Isis,',
                partOfSpeech: 'Divine Subject',
                breakdown: 'Leafy Sycamore Tree nht (𓆭) + Stepped Throne + Loaf + Goddess ꜣst (𓊨𓏏𓁐 = Isis as the living maternal tree)!',
                options: [
                  'Sycamore Tree-Goddess Isis,',
                  'Crocodile-God Sobek of the Marsh,',
                  'War-Falcon Montu of Armant,',
                  'Jackal-God Wepwawet of Roads,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('G14'), g('X1'), g('I9'), g('R8')),
                transliteration: 'mwt.f nṯrt',
                pronounce: 'mut-ef netjeret',
                meaning: 'his divine mother,',
                partOfSpeech: 'Apposition',
                breakdown: 'Vulture + Loaf + Viper mwt.f (𓅐𓏏𓆑 "his mother"—written right over the breast of the sycamore tree in KV34!) + God Flag ("divine").',
                options: [
                  'his divine mother,',
                  'the foreign envoy,',
                  'the chariot driver,',
                  'the quarry scribe,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('S29'), g('N35'), g('W19'), g('M23'), cartouche('prenomen', g('N5'), g('Y5'), g('L1'))),
                transliteration: 'snq nsw mn-ḫpr-rꜥ',
                pronounce: 'seneq nesu Menkheperre',
                meaning: 'nurses King Menkheperre (Thutmose III),',
                partOfSpeech: 'Verb + King Cartouche',
                breakdown: 'Nurses with milk snq (𓋴𓈖𓏇) + Sedge King (𓇓) + Menkheperre (𓇳𓏠𓆣)!',
                options: [
                  'nurses King Menkheperre (Thutmose III),',
                  'fights the Rebel of Kadesh,',
                  'weighs the Silver of Coptos,',
                  'locks the Granary of Thebes,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('X8'), g('N35'), g('I9'), g('S34'), g('F31')),
                transliteration: 'dj n.f ꜥnḫ mswt',
                pronounce: 'di en-ef ankh mesut',
                meaning: 'giving to him life and rebirth',
                partOfSpeech: 'Participle + Gifts',
                breakdown: 'Gives dj (𓏙) + n.f ("to him") + Ankh (𓋹 "life") + Birth-tails mswt (𓄟 "rebirth")!',
                options: [
                  'giving to him life and rebirth',
                  'asking from him ten copper axes',
                  'sending to him three cargo boats',
                  'hiding from him the desert path',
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
    ],
  },

  // ==========================================================================
  // KV35 — AMENHOTEP II (Papyrus-Scroll Burial Hall & Royal Mummy Cache!)
  // ==========================================================================
  {
    id: 'wb-kv35-amenhotep2',
    name: 'Tomb KV35 — Amenhotep II (Royal Mummy Cache)',
    egyptianName: 'KV35 · Ḥwt-ꜥꜣ-Ḫprw-Rꜥ ("Tomb of the Nine Rescued Royal Mummies")',
    category: 'kings-valley',
    area: 'Valley of the Kings · Western Spur Cliff Base',
    rulers: 'Amenhotep II (18th Dyn.) + 9 Cached New Kingdom Rulers',
    overview:
      'When Victor Loret entered KV35 in 1898, he found not only athletic warrior-king Amenhotep II still lying in his red-quartzite sarcophagus beneath a starry papyrus-scroll hall, but a sealed side chamber sheltering NINE more rescued royal mummies!',
    rooms: [
      {
        id: 'kv35-well-antechamber',
        roomOrder: 1,
        name: 'Deep Protective Well & Two-Pillared Antechamber',
        egyptianName: 'Šꜣḏt n ꜥꜣ-Ḫprw-Rꜥ ("Protective Shaft & Upper Hall")',
        atmosphere:
          'Crossing the bridge over KV35’s deep vertical well shaft, you pass through a clean two-pillared vestibule down the final staircase toward the glowing burial crypt.',
        sentences: [
          {
            id: 'wb-kv35-r1',
            title: 'Amenhotep II Welcomed by Anubis Across the Well Threshold',
            exactSpot: 'Pillared chamber & doorway framing the final descent into KV35',
            defaultDirection: 'ltr',
            fullTranslation:
              'Anubis, Lord of the Sacred Land, welcomes the Dual King Aakheperure (Amenhotep II) into the House of Eternity!',
            historicalNote:
              'Amenhotep II boasted on his Karnak and Giza stelae that no soldier in Egypt could draw his heavy composite bow—and an actual bow was buried right beside him in KV35!',
            words: [
              {
                id: 'w1',
                layout: h(g('M17'), v(g('N35'), g('Q3')), g('G43'), g('E15'), g('V30'), g('N16'), g('D45')),
                transliteration: 'jnpw nb-tꜣ-ḏsr',
                pronounce: 'Anpu neb-ta-djeser',
                meaning: 'Anubis, Lord of the Sacred Land (Necropolis),',
                partOfSpeech: 'Deity + Title',
                breakdown: 'Anubis Jackal (𓃢) + Basket nb ("Lord") + Land & Sacred Wand-Arm tꜣ-ḏsr (𓇾𓂦 "the Sacred Land / Necropolis")!',
                options: [
                  'Anubis, Lord of the Sacred Land (Necropolis),',
                  'Sobek, Crocodile of the Southern Marsh,',
                  'Montu, Falcon of the War Chariot,',
                  'Khnum, Potter of the Cataract,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('S29'), v(g('R4'), h(g('X1'), g('Q3')))),
                transliteration: 'šzp m ḥtp',
                pronounce: 'shesep em hotep',
                meaning: 'welcomes in peace',
                partOfSpeech: 'Verb + Adverb',
                breakdown: 'Receives/welcomes + Hotep Mat (𓊵𓏏𓊪 "in peace").',
                options: [
                  'welcomes in peace',
                  'chases in anger',
                  'taxes in silver',
                  'locks in bronze',
                ],
              },
              {
                id: 'w3',
                layout: h(
                  v(g('M23'), g('X1')),
                  v(g('L2'), g('X1')),
                  cartouche('prenomen', g('N5'), g('O29'), g('L1'), g('Z2'))
                ),
                transliteration: 'nsw-bjtj ꜥꜣ-ḫprw-rꜥ',
                pronounce: 'nesu-bity Aakheperure',
                meaning: 'the Dual King Aakheperure (Amenhotep II)',
                partOfSpeech: 'Title + Throne Cartouche',
                breakdown: 'Dual King + Sun Ra (𓇳) + Great Column ꜥꜣ (𓉻) + Scarab & 3 Strokes ḫprw (𓆣𓏥 "Great of Manifestations is Ra" = Amenhotep II)!',
                options: [
                  'the Dual King Aakheperure (Amenhotep II)',
                  'the Dual King Nebpehtyre (Ahmose I)',
                  'the Dual King Menpehtyre (Ramesses I)',
                  'the Dual King Wahibre (Psamtik I)',
                ],
              },
              {
                id: 'w4',
                layout: h(g('D21'), g('O1'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'r pr-ḏt',
                pronounce: 'er per-djet',
                meaning: 'into the House of Eternity (his royal tomb)',
                partOfSpeech: 'Destination',
                breakdown: 'Mouth r ("into") + House pr + Eternity ḏt (𓉐𓆓𓏏𓇿 "House of Eternity").',
                options: [
                  'into the House of Eternity (his royal tomb)',
                  'into the Market of Elephantine',
                  'aboard the Punt Spice Galley',
                  'outside the Hittite Fortress',
                ],
              },
              {
                id: 'w5',
                layout: h(g('S34'), g('W19'), g('N5')),
                transliteration: 'ꜥnḫ mj rꜥ',
                pronounce: 'ankh mi Ra',
                meaning: 'living like Ra!',
                partOfSpeech: 'Solar Closing',
                breakdown: 'Ankh (𓋹 "living") + Milk-Jug mj (𓏇 "like") + Sun Ra (𓇳).',
                options: ['living like Ra!', 'under three cubits!', 'for two days!', 'without stars!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv35-amduat-sarcophagus-hall',
        roomOrder: 2,
        name: 'Six-Pillared Papyrus-Scroll Burial Hall & Red-Quartzite Sarcophagus',
        egyptianName: 'Wsḫt-Nbw n Jmn-Ḥtp ("Starry Amduat Hall of Amenhotep II")',
        atmosphere:
          'Six massive square pillars decorated with Osiris, Anubis, and Hathor support a deep blue star-spangled ceiling, while all four walls unroll the complete 12 Hours of the Amduat around the sunken crypt holding Amenhotep II’s red-quartzite sarcophagus!',
        sentences: [
          {
            id: 'wb-kv35-r2',
            title: 'Osiris, Anubis & Hathor Granting Life on KV35’s Six Pillars',
            exactSpot: 'Six square limestone pillars framing the sunken sarcophagus crypt in KV35',
            defaultDirection: 'rtl',
            fullTranslation:
              'Osiris, Anubis, and Hathor hold the Ankh of life to the nostrils of Amenhotep (II), God-Ruler-of-Heliopolis, forever!',
            historicalNote:
              'Every face of KV35’s six pillars repeats this intimate three-deity sequence—Osiris granting stability, Anubis protecting the mummy, and Hathor breathing golden life directly into the king’s nose!',
            words: [
              {
                id: 'w1',
                layout: h(g('Q1'), g('D4'), g('A40'), g('E15'), g('O10')),
                transliteration: 'wsjr jnpw ḥwt-ḥr',
                pronounce: 'Wesir Anpu Hathor',
                meaning: 'Osiris, Jackal Anubis, and Goddess Hathor',
                partOfSpeech: 'Divine Triad',
                breakdown: 'Throne-Eye-God Osiris (𓊨𓁹𓀭) + Jackal Anubis (𓃢) + Falcon-in-Mansion Hathor (𓉡)!',
                options: [
                  'Osiris, Jackal Anubis, and Goddess Hathor',
                  'Bakers, Brewers, and Sandalmakers',
                  'Envoys of Hatti, Kush, and Punt',
                  'Captains, Archers, and Charioteers',
                ],
              },
              {
                id: 'w2',
                layout: h(g('X8'), g('S34'), g('N35'), g('R8')),
                transliteration: 'dj ꜥnḫ n nṯr',
                pronounce: 'di ankh en netjer',
                meaning: 'extend the divine Ankh of life',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Give/hold forth dj (𓏙) + Ankh (𓋹 "life") + Wave n ("of") + God Flag nṯr (𓊹 "divine").',
                options: [
                  'extend the divine Ankh of life',
                  'demand a hundred sacks of barley',
                  'close the heavy granite portal',
                  'shatter the enemy’s wooden bow',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D21'), g('D2'), g('N35')),
                transliteration: 'r fnḏ n',
                pronounce: 'er fenedj en',
                meaning: 'to the nostrils (face) of',
                partOfSpeech: 'Target Phrase',
                breakdown: 'Mouth r ("to") + Face (𓁷 "nose/face") + Wave n ("of")—look at Hathor touching the loop of the Ankh right to the king’s nose on the pillars!',
                options: [
                  'to the nostrils (face) of',
                  'against the fortress of',
                  'under the chariot of',
                  'behind the granary of',
                ],
              },
              {
                id: 'w4',
                layout: cartouche(
                  'nomen',
                  h(g('M17'), v(g('Y5'), g('N35'))),
                  v(g('R4'), h(g('X1'), g('Q3'))),
                  h(g('R8'), g('S38'), g('O28'))
                ),
                transliteration: 'jmn-ḥtp nṯr-ḥqꜣ-jwnw',
                pronounce: 'Amenhotep Netjer-Heqa-Iunu',
                meaning: 'Amenhotep (II), "God, Ruler of Heliopolis",',
                partOfSpeech: 'Birth Cartouche',
                breakdown: 'Amun + Hotep + God Flag + Crook + Pillar (𓊹𓋾𓉺 "God, Ruler of Heliopolis", distinguishing Amenhotep II from Amenhotep III’s "Ruler of Thebes")!',
                options: [
                  'Amenhotep (II), "God, Ruler of Heliopolis",',
                  'Qliopadrat (Cleopatra VII),',
                  'Taharqa of Kush & Napata,',
                  'Sennedjem of Deir el-Medina,',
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
                options: ['forever!', 'briefly!', 'once!', 'at dusk!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv35-royal-mummy-cache',
        roomOrder: 3,
        name: 'Walled Side Chambers — Secret Cache of Nine Rescued Royal Mummies',
        egyptianName: 'ꜥt-Štꜣt n Nswjw ("Secret Sanctuary of the Rescued Kings")',
        atmosphere:
          'Off the right side of KV35’s burial hall opens the low side room where 21st-Dynasty High Priests secretly gathered and re-wrapped the mummies of Thutmose IV, Amenhotep III, Merenptah, Seti II, Siptah, Ramesses IV, Ramesses V, Ramesses VI, and Queen Tiye!',
        sentences: [
          {
            id: 'wb-kv35-r3',
            title: '21st-Dynasty Priestly Linen Docket Safeguarding the Royal Mummies',
            exactSpot: 'Hieratic & hieroglyphic linen re-wrapping dockets inside KV35’s side cache chamber',
            defaultDirection: 'ltr',
            fullTranslation:
              'Renewing the burial of the Great Kings—Nebmaatre (Amenhotep III), Baenre (Merenptah), and their fathers—in peace inside KV35!',
            historicalNote:
              'Thanks to the priests who walled up this side chamber around 1000 BCE, nine of Egypt’s greatest New Kingdom pharaohs and Queen Tiye survived tomb robbery intact to the modern day!',
            words: [
              {
                id: 'w1',
                layout: h(g('S29'), g('F35'), g('Q6')),
                transliteration: 'smꜣwj qrst',
                pronounce: 'semauy qereset',
                meaning: 'Renewing the sacred burial',
                partOfSpeech: 'Priestly Action',
                breakdown: 'Causative s + Nefer smꜣwj (𓋴𓄤 "renewing/restoring") + Coffin Sarcophagus qrst (𓊭 "burial")!',
                options: [
                  'Renewing the sacred burial',
                  'Launching the cedar fleet',
                  'Harvesting the flax marsh',
                  'Forging the bronze spears',
                ],
              },
              {
                id: 'w2',
                layout: h(g('N35'), g('M23'), g('Z2'), g('O29'), g('Z2')),
                transliteration: 'n nswjw ꜥꜣw',
                pronounce: 'en nesuiu aau',
                meaning: 'of the Great Kings:',
                partOfSpeech: 'Genitive Plural',
                breakdown: 'Wave n ("of") + Sedge & Plural nswjw (𓇓𓏥 "Kings") + Great Column & Plural ꜥꜣw (𓉻𓏥 "Great").',
                options: [
                  'of the Great Kings:',
                  'of the River Sailors:',
                  'of the Desert Hunters:',
                  'of the Market Bakers:',
                ],
              },
              {
                id: 'w3',
                layout: h(
                  cartouche('prenomen', g('N5'), g('C10'), g('V30')),
                  cartouche('prenomen', g('N5'), h(g('G29'), g('N35')))
                ),
                transliteration: 'nb-mꜣꜥt-rꜥ bꜣ-n-rꜥ',
                pronounce: 'Nebmaatre Baenre',
                meaning: 'Nebmaatre (Amenhotep III), Baenre (Merenptah),',
                partOfSpeech: 'Cached Royal Cartouches',
                breakdown: 'Sun-Maat-Basket Nebmaatre (Amenhotep III) + Sun-Ba-Stork-Wave Baenre (Merenptah)—both found resting side by side in KV35’s side room!',
                options: [
                  'Nebmaatre (Amenhotep III), Baenre (Merenptah),',
                  'Autokrator Kaisaros and Qliopadrat,',
                  'Chiefs of Retjenu and Kheta,',
                  'Sennedjem and Mayor Sennefer,',
                ],
              },
              {
                id: 'w4',
                layout: h(v(g('M17'), g('X1'), g('Z2')), g('S29'), g('N35')),
                transliteration: 'jtw.sn',
                pronounce: 'itu-sen',
                meaning: 'and their royal fathers & kin',
                partOfSpeech: 'Plural Kin',
                breakdown: 'Fathers jtw (𓇋𓏏𓏥) + Cloth-Wave .sn (𓋴𓈖 "their").',
                options: [
                  'and their royal fathers & kin',
                  'and ten herds of cattle',
                  'and five ships of cedar',
                  'and forty jars of beer',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), v(g('R4'), h(g('X1'), g('Q3'))), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'm ḥtp ḏt',
                pronounce: 'em hotep djet',
                meaning: 'in peace forever!',
                partOfSpeech: 'Closing Blessing',
                breakdown: 'Owl m ("in") + Hotep (𓊵𓏏𓊪 "peace") + Forever ḏt (𓆓𓏏𓇿).',
                options: ['in peace forever!', 'in winter storms!', 'for three days!', 'without linen!'],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV43 — THUTMOSE IV (Dream Stela King's Cliff Tomb)
  // ==========================================================================
  {
    id: 'wb-kv43-thutmose4',
    name: 'Tomb KV43 — Thutmose IV',
    egyptianName: 'KV43 · Ḥwt-Mn-Ḫprw-Rꜥ ("High Cliff Tomb of the Dream Stela Pharaoh")',
    category: 'kings-valley',
    area: 'Valley of the Kings · High Eastern Cliff Face',
    rulers: 'Thutmose IV, Father of Amenhotep III (18th Dynasty)',
    overview:
      'Cut high into the sheer cliff south of Ramesses VI and discovered by Howard Carter in 1903, KV43 makes TWO sharp 90-degree bends past a jewel-bright painted Well Chamber down to an immense red-quartzite sarcophagus.',
    rooms: [
      {
        id: 'kv43-painted-well',
        roomOrder: 1,
        name: 'Painted Well Chamber — Hathor, Osiris & Anubis Under the Stars',
        egyptianName: 'Šꜣḏt n Mn-Ḫprw-Rꜥ ("Painted Well of Thutmose IV")',
        atmosphere:
          'Unlike later tombs whose corridors are fully carved, KV43 concentrates delicate 18th-Dynasty paintings in the Well Chamber and Upper Antechamber, where Thutmose IV stands in crisp white kilts before Osiris, Anubis, and Hathor!',
        sentences: [
          {
            id: 'wb-kv43-r1',
            title: 'Hathor & Anubis Offering Life to Thutmose IV in the Well Room',
            exactSpot: 'Plastered walls above the deep protective shaft in KV43',
            defaultDirection: 'ltr',
            fullTranslation:
              'Hathor, Mistress of the West, and Anubis give all life and stability to Menkheperure (Thutmose IV), beloved of Ra!',
            historicalNote:
              'Notice the tiny difference between Thutmose III (`Men-kheper-Re`, singular scarab) and his grandson Thutmose IV (`Men-kheperu-Re`, scarab + 3 plural strokes `𓏥`)!',
            words: [
              {
                id: 'w1',
                layout: h(g('O10'), v(g('V30'), g('X1')), g('R14')),
                transliteration: 'ḥwt-ḥr nbt-jmntt',
                pronounce: 'Hathor nebet-Imentet',
                meaning: 'Hathor, Mistress of the West,',
                partOfSpeech: 'Deity 1',
                breakdown: 'Falcon-in-Mansion Hathor (𓉡) + Lady of the West (𓎟𓏏𓋿).',
                options: [
                  'Hathor, Mistress of the West,',
                  'Apep, Serpent of Darkness,',
                  'The Envoy of Babylon,',
                  'The Scribe of Cattle,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('M17'), v(g('N35'), g('Q3')), g('G43'), g('E15')),
                transliteration: 'jnpw',
                pronounce: 'Anpu',
                meaning: 'and Jackal-God Anubis',
                partOfSpeech: 'Deity 2',
                breakdown: 'J-N-P-W + Jackal on Shrine (𓃢).',
                options: ['and Jackal-God Anubis', 'and the Baker', 'and the Sailor', 'and the Weaver'],
              },
              {
                id: 'w3',
                layout: h(g('X8'), g('S34'), g('R11'), g('V30')),
                transliteration: 'dj ꜥnḫ ḏd nb',
                pronounce: 'di ankh djed neb',
                meaning: 'give all life and enduring stability',
                partOfSpeech: 'Verb + Blessings',
                breakdown: 'Give dj (𓏙) + Ankh (𓋹) + Djed Pillar (𓊽) + Basket nb (𓎟 "all").',
                options: [
                  'give all life and enduring stability',
                  'demand ten chests of bronze tools',
                  'close the canal of the northern farm',
                  'break the wheels of the war chariot',
                ],
              },
              {
                id: 'w4',
                layout: h(
                  g('N35'),
                  cartouche('prenomen', g('N5'), g('Y5'), g('L1'), g('Z2'))
                ),
                transliteration: 'n mn-ḫprw-rꜥ',
                pronounce: 'en Menkheperure',
                meaning: 'to Menkheperure (Thutmose IV),',
                partOfSpeech: 'Dative + Throne Cartouche',
                breakdown: 'Wave n ("to") + Sun + Senet Board + Scarab + 3 Plural Strokes (𓇳𓏠𓆣𓏥 Menkheperure = Thutmose IV)!',
                options: [
                  'to Menkheperure (Thutmose IV),',
                  'to Qliopadrat (Cleopatra VII),',
                  'to Userkhaure (Setnakhte),',
                  'to Shabaka of Kush,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('U7'), g('N5')),
                transliteration: 'mrj-rꜥ',
                pronounce: 'mery-Ra',
                meaning: 'beloved of Ra!',
                partOfSpeech: 'Solar Epithet',
                breakdown: 'Hoe mrj (𓌻 "beloved of") + Sun Disk Ra (𓇳).',
                options: ['beloved of Ra!', 'in the dry quarry!', 'without bread!', 'at market!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv43-upper-vestibule',
        roomOrder: 2,
        name: 'Two-Pillared Antechamber — Painted Deities & Hieratic Inspection Graffiti',
        egyptianName: 'Wsḫt-Ḥrt ("Upper Painted Hall of Osiris")',
        atmosphere:
          'Turning 90 degrees past the Well, KV43’s two-pillared Antechamber preserves luminous paintings of Thutmose IV adoring Osiris—plus an actual ink graffito dated Year 8 of Horemheb recording Maya’s official restoration of the tomb!',
        sentences: [
          {
            id: 'wb-kv43-r2',
            title: 'Thutmose IV Adoring Osiris & Horemheb’s Restoration Record',
            exactSpot: 'Painted wall of KV43’s Antechamber (beside Treasury Overseer Maya’s ink inspection note)',
            defaultDirection: 'rtl',
            fullTranslation:
              'The Son of Ra, Thutmose-Khakhau ("Shining of Crowns"), adores Osiris, Lord of Eternity, in the Great Place!',
            historicalNote:
              'When early thieves disturbed KV43, Tutankhamun’s famous treasurer Maya climbed up here under Pharaoh Horemheb, re-sealed the burial, and signed his name on the wall!',
            words: [
              {
                id: 'w1',
                layout: h(g('G39'), g('N5')),
                transliteration: 'zꜣ-rꜥ',
                pronounce: 'Sa-Ra',
                meaning: 'The Son of Ra,',
                partOfSpeech: 'Birth Title',
                breakdown: 'Duck zꜣ (𓅭) + Sun Ra (𓇳).',
                options: ['The Son of Ra,', 'The Mayor of Coptos,', 'The Ferryman,', 'The Brewer,'],
              },
              {
                id: 'w2',
                layout: cartouche('nomen', g('G26'), g('F31'), g('S29'), g('N28'), g('N28')),
                transliteration: 'ḏḥwtj-ms ḫꜥ-ḫꜥw',
                pronounce: 'Djehutymes Khakhau',
                meaning: 'Thutmose IV, "Shining of Diadems",',
                partOfSpeech: 'Birth Cartouche',
                breakdown: 'Thoth Ibis + Birth-tails (𓅝𓄟𓋴) + Double Sunrise Mound ḫꜥ-ḫꜥw (𓈍𓈍 "Shining of Crowns" = Thutmose IV’s unique birth epithet)!',
                options: [
                  'Thutmose IV, "Shining of Diadems",',
                  'Ramesses XI of KV4,',
                  'Emperor Augustus of Rome,',
                  'Artisan Sennedjem of TT1,',
                ],
              },
              {
                id: 'w3',
                layout: h(g('N14'), g('A30')),
                transliteration: 'dwꜣ',
                pronounce: 'dua',
                meaning: 'adores and worships',
                partOfSpeech: 'Verb',
                breakdown: 'Star + Worshipper dwꜣ (𓇼𓀢).',
                options: ['adores and worships', 'taxes and fines', 'breaks and scatters', 'sells and weighs'],
              },
              {
                id: 'w4',
                layout: h(g('Q1'), g('D4'), g('A40'), g('V30'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'wsjr nb-ḏt',
                pronounce: 'Wesir neb-djet',
                meaning: 'Osiris, Lord of Eternity,',
                partOfSpeech: 'Deity + Title',
                breakdown: 'Osiris (𓊨𓁹𓀭) + Basket nb ("Lord") + Eternity ḏt (𓆓𓏏𓇿).',
                options: [
                  'Osiris, Lord of Eternity,',
                  'Apep, Serpent of Storm,',
                  'The Chief of Retjenu,',
                  'The Guard of the Gate,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('G17'), g('N16'), v(g('Q1'), g('X1')), g('O29')),
                transliteration: 'm tꜣ-st-ꜥꜣt',
                pronounce: 'em Ta-Set-Aat',
                meaning: 'in the Great Place (Valley of the Kings)!',
                partOfSpeech: 'Valley Name',
                breakdown: 'Owl m ("in") + Land + Throne-t + Great Column (𓇾𓊨𓏏𓉻 "The Great Place", Valley of the Kings)!',
                options: [
                  'in the Great Place (Valley of the Kings)!',
                  'in the Harbor of Alexandria!',
                  'on the Road to Megiddo!',
                  'inside the weaving workshop!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv43-quartzite-hall',
        roomOrder: 3,
        name: 'Six-Pillared Burial Crypt & Red-Quartzite Royal Sarcophagus',
        egyptianName: 'Ḏbꜣt n Mn-Ḫprw-Rꜥ ("Sunken Crypt of the Quartzite Sarcophagus")',
        atmosphere:
          'At the lowest floor of KV43 stands Thutmose IV’s beautifully carved red-quartzite sarcophagus—still complete with its curved lid—encircled by incised figures of Isis, Nephthys, Nut, Anubis, and the Four Sons of Horus!',
        sentences: [
          {
            id: 'wb-kv43-r3',
            title: 'Nut, Isis & Nephthys Embracing Thutmose IV’s Quartzite Sarcophagus',
            exactSpot: 'Incised hieroglyphic bands around the red-quartzite sarcophagus in KV43',
            defaultDirection: 'ltr',
            fullTranslation:
              'Nut, Isis, and Nephthys protect the Osiris-King Menkheperure (Thutmose IV), True of Voice, living forever!',
            historicalNote:
              'Howard Carter also recovered part of Thutmose IV’s embossed leather-and-wood war chariot body inside KV43, showing the king charging Asiatic foes alongside falcon-god Montu!',
            words: [
              {
                id: 'w1',
                layout: h(v(g('W24'), g('X1')), g('N1'), v(g('Q1'), g('X1')), g('O9')),
                transliteration: 'nwt ꜣst nbt-ḥwt',
                pronounce: 'Nut Aset Nebet-hut',
                meaning: 'Goddesses Nut, Isis, and Nephthys',
                partOfSpeech: 'Triple Goddess Subject',
                breakdown: 'Nut (𓏌𓏏𓇯) + Throne-t Isis (𓊨𓏏) + Basket-in-Mansion Nephthys (𓉠)!',
                options: [
                  'Goddesses Nut, Isis, and Nephthys',
                  'Soldiers of Kush, Libya, and Hatti',
                  'Sailors, Carpenters, and Bakers',
                  'Horses, Donkeys, and Cattle',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D43'), g('Z2')),
                transliteration: 'ḫwj.sn',
                pronounce: 'khui-sen',
                meaning: 'protect and shield',
                partOfSpeech: 'Verb',
                breakdown: 'Flail-Arm + Plural ḫwj.sn (𓂤𓏥 "they protect").',
                options: ['protect and shield', 'abandon and flee', 'tax and measure', 'break and burn'],
              },
              {
                id: 'w3',
                layout: h(
                  g('Q1'),
                  g('D4'),
                  g('M23'),
                  cartouche('prenomen', g('N5'), g('Y5'), g('L1'), g('Z2'))
                ),
                transliteration: 'wsjr-nsw mn-ḫprw-rꜥ',
                pronounce: 'Wesir-nesu Menkheperure',
                meaning: 'the Osiris-King Menkheperure (Thutmose IV),',
                partOfSpeech: 'Deceased King Cartouche',
                breakdown: 'Osiris-King + Menkheperure cartouche!',
                options: [
                  'the Osiris-King Menkheperure (Thutmose IV),',
                  'the Vizier Rekhmire of TT100,',
                  'the Ferryman of the Canal,',
                  'the Merchant of Byblos,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('Aa11'), g('P8')),
                transliteration: 'mꜣꜥ-ḫrw',
                pronounce: 'maa-kheru',
                meaning: 'True of Voice,',
                partOfSpeech: 'Epithet',
                breakdown: 'Truth Plinth + Oar mꜣꜥ-ḫrw (𓐙𓊤).',
                options: ['True of Voice,', 'Slow of Foot,', 'Empty of Hand,', 'Cold of Heart,'],
              },
              {
                id: 'w5',
                layout: h(g('S34'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'ꜥnḫ ḏt',
                pronounce: 'ankh djet',
                meaning: 'living forever!',
                partOfSpeech: 'Eternity',
                breakdown: 'Ankh (𓋹 "living") + Eternity ḏt (𓆓𓏏𓇿).',
                options: ['living forever!', 'in winter!', 'for barley!', 'outside!'],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV47 — KING SIPTAH (Luminous Winged Maat Corridor & Cartouche Sarcophagus)
  // ==========================================================================
  {
    id: 'wb-kv47-siptah',
    name: 'Tomb KV47 — King Siptah',
    egyptianName: 'KV47 · Pr-Nḥḥ n ꜣḫ-n-Rꜥ Zꜣ-Ptḥ ("Luminous Tomb of Boy-King Siptah")',
    category: 'kings-valley',
    area: 'Valley of the Kings · Southwest Branch Beside KV34',
    rulers: 'King Siptah, Step-Son of Queen Tausert (Late 19th Dynasty)',
    overview:
      'Recently reopened after major conservation, KV47 boasts one of the brightest, best-preserved entrance corridors in the Valley—flying vultures overhead, kneeling winged Maat, luminous Litany of Ra discs, and a magnificent oval red-granite sarcophagus!',
    rooms: [
      {
        id: 'kv47-winged-maat-corridor',
        roomOrder: 1,
        name: 'First Corridor — Flying Vultures, Winged Maat & Litany of Ra',
        egyptianName: 'ꜥrrwt n ꜣḫ-n-Rꜥ ("Corridor of the Radiant Solar Disk")',
        atmosphere:
          'Right inside KV47’s sunlit portal, winged Goddess Maat kneels on golden baskets along the dado while Nekhbet vultures soar down the white ceiling and Ra-Horakhty sends life-giving rays toward young King Siptah!',
        sentences: [
          {
            id: 'wb-kv47-r1',
            title: 'Siptah Receiving Solar Life from Ra-Horakhty Under Nekhbet’s Wings',
            exactSpot: 'First descending corridor walls & vulture ceiling of KV47',
            defaultDirection: 'ltr',
            fullTranslation:
              'The Dual King Akhenre-Setepenre (Siptah) adores Ra-Horakhty while Maat spreads her wings of truth around him!',
            historicalNote:
              'Crowned as a teenager with a polio-weakened left leg and guided by stepmother Tausert and Chancellor Bay, Siptah died around age 19 after six years on the throne.',
            words: [
              {
                id: 'w1',
                layout: h(
                  v(g('M23'), g('X1')),
                  v(g('L2'), g('X1')),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('G25'), g('N35')),
                    v(g('U21'), g('N35'), g('N5'))
                  )
                ),
                transliteration: 'nsw-bjtj ꜣḫ-n-rꜥ stp-n-rꜥ',
                pronounce: 'nesu-bity Akhenre Setepenre',
                meaning: 'The Dual King Akhenre-Setepenre (King Siptah)',
                partOfSpeech: 'Title + Throne Cartouche',
                breakdown: 'Dual King + Sun + Crested Akh-Ibis + Wave (𓇳𓅜𓈖 "Radiant Spirit for Ra") + Chosen of Ra = Siptah!',
                options: [
                  'The Dual King Akhenre-Setepenre (King Siptah)',
                  'The Dual King Nebhepetre (Mentuhotep II)',
                  'The Dual King Kheperkare (Senusret I)',
                  'The Dual King Wahibre (Psamtik I)',
                ],
              },
              {
                id: 'w2',
                layout: h(g('N14'), g('A30')),
                transliteration: 'dwꜣ',
                pronounce: 'dua',
                meaning: 'adores and praises',
                partOfSpeech: 'Verb',
                breakdown: 'Star + Worshipper dwꜣ (𓇼𓀢).',
                options: ['adores and praises', 'fears and flees', 'breaks and hides', 'taxes and counts'],
              },
              {
                id: 'w3',
                layout: h(v(g('N5'), g('Z1')), g('G5'), v(g('N27'), g('N27'))),
                transliteration: 'rꜥ-ḥr-ꜣḫtj',
                pronounce: 'Ra-Horakhty',
                meaning: 'Ra-Horakhty (Falcon of the Two Horizons),',
                partOfSpeech: 'Solar Deity',
                breakdown: 'Sun + Falcon + Double Horizon Mountains (𓇳𓅃𓈌𓈌).',
                options: [
                  'Ra-Horakhty (Falcon of the Two Horizons),',
                  'Apep, Serpent of Midnight,',
                  'The Chief of the Sea Peoples,',
                  'The Overseer of the Kitchen,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('C10'), g('H6'), g('Q3'), g('G17'), g('D36'), g('D36')),
                transliteration: 'mꜣꜥt pšš ḏnḥwj.s',
                pronounce: 'Maat peshesh djenhuy-es',
                meaning: 'while Goddess Maat spreads her feathered wings',
                partOfSpeech: 'Circumstantial Clause',
                breakdown: 'Goddess Maat + Feather (𓁦𓆄) + spreads her dual wings/arms (𓂝𓂝)!',
                options: [
                  'while Goddess Maat spreads her feathered wings',
                  'while merchants unload cedar planks',
                  'while oxen trample the barley threshing-floor',
                  'while archers string their wooden bows',
                ],
              },
              {
                id: 'w5',
                layout: h(g('D2'), g('I9'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'ḥꜣ.f ḏt',
                pronounce: 'ha-ef djet',
                meaning: 'around him forever!',
                partOfSpeech: 'Protective Closing',
                breakdown: 'Around + Viper .f ("him") + Eternity ḏt (𓆓𓏏𓇿).',
                options: ['around him forever!', 'under water today!', 'for five loaves!', 'in Syria!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv47-anubis-pillared-hall',
        roomOrder: 2,
        name: 'Second & Third Corridors — Anubis Jackal Shrines & Amduat Sun Boats',
        egyptianName: 'ꜥrrwt n Jnpw ("Gallery of the Embalming Jackal")',
        atmosphere:
          'Walking deeper down KV47’s white-plastered corridors, Anubis tends the royal mummy on its lion-bier while crisp Book of the Dead vignettes and Amduat solar boats glide toward the pillared hall.',
        sentences: [
          {
            id: 'wb-kv47-r2',
            title: 'Anubis Guarding Merenptah-Siptah on the Lion Bier',
            exactSpot: 'Third corridor wall vignette of Anubis over the royal bier in KV47',
            defaultDirection: 'rtl',
            fullTranslation:
              'Anubis, Foremost of the Divine Booth, tends the Son of Ra, Merenptah-Siptah ("Son of Ptah"), restoring his limbs to life!',
            historicalNote:
              'Siptah originally took the name Ramesses-Siptah in Year 1 before changing his birth cartouche to Merenptah-Siptah—you can spot over-plastered cartouche edits right on KV47’s walls!',
            words: [
              {
                id: 'w1',
                layout: h(g('M17'), v(g('N35'), g('Q3')), g('G43'), g('E15'), g('W17'), g('O1'), g('R8')),
                transliteration: 'jnpw ḫntj-zḥ-nṯr',
                pronounce: 'Anpu Khenty-seh-netjer',
                meaning: 'Anubis, Foremost of the Divine Embalming Booth,',
                partOfSpeech: 'Deity + Classic Title',
                breakdown: 'Anubis Jackal (𓃢) + Foremost (𓏃) + Booth & God Flag zḥ-nṯr (𓉐𓊹 "the Divine Embalming Tent")!',
                options: [
                  'Anubis, Foremost of the Divine Embalming Booth,',
                  'Sobek, Swimmer of the Fayyum Lake,',
                  'Montu, Striker of Foreign Rebels,',
                  'Bes, Dancer of the Birth House,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D43'), g('G39'), g('N5')),
                transliteration: 'ḫwj zꜣ-rꜥ',
                pronounce: 'khui Sa-Ra',
                meaning: 'guards and tends the Son of Ra,',
                partOfSpeech: 'Verb + Title',
                breakdown: 'Protects ḫwj (𓂤) + Son of Ra (𓅭𓇳).',
                options: [
                  'guards and tends the Son of Ra,',
                  'pursues and binds the Chief of Kush,',
                  'hires and pays the Harbor Pilot,',
                  'taxes and weighs the Wheat Crop,',
                ],
              },
              {
                id: 'w3',
                layout: cartouche(
                  'nomen',
                  h(v(g('Q3'), g('X1')), g('V28')),
                  h(g('U7'), g('N35')),
                  h(g('G39'), v(g('Q3'), g('X1')), g('V28'))
                ),
                transliteration: 'mr-n-ptḥ zꜣ-ptḥ',
                pronounce: 'Merenptah Siptah',
                meaning: 'Merenptah-Siptah ("Beloved of Ptah, Son of Ptah"),',
                partOfSpeech: 'Birth Cartouche',
                breakdown: 'Ptah + Beloved (Merenptah) + Duck zꜣ + Ptah (𓅭𓊪𓏏𓎛 Zꜣ-Ptḥ = Si-Ptah, "Son of Ptah")!',
                options: [
                  'Merenptah-Siptah ("Beloved of Ptah, Son of Ptah"),',
                  'Qliopadrat (Cleopatra VII),',
                  'Kheperkare (Senusret I),',
                  'Wadjkheperre (Kamose),',
                ],
              },
              {
                id: 'w4',
                layout: h(g('S29'), g('S34'), g('D36'), g('Z2'), g('I9')),
                transliteration: 'sꜥnḫ ꜥwt.f',
                pronounce: 'sankh aut-ef',
                meaning: 'making his limbs live anew',
                partOfSpeech: 'Causative Verb + Object',
                breakdown: 'Causative s + Ankh sꜥnḫ (𓋴𓋹 "making live / reviving") + Limbs & Viper ꜥwt.f (𓂝𓏥𓆑 "his limbs")!',
                options: [
                  'making his limbs live anew',
                  'emptying his wine jars dry',
                  'selling his linen garments',
                  'closing his northern road',
                ],
              },
              {
                id: 'w5',
                layout: h(g('W19'), g('Q1'), g('D4'), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'mj wsjr ḏt',
                pronounce: 'mi Wesir djet',
                meaning: 'like Osiris forever!',
                partOfSpeech: 'Simile + Eternity',
                breakdown: 'Like mj (𓏇) + Osiris (𓊨𓁹) + Forever ḏt (𓆓𓏏𓇿).',
                options: ['like Osiris forever!', 'in battle today!', 'for silver!', 'at market!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv47-cartouche-sarcophagus',
        roomOrder: 3,
        name: 'Deep Burial Hall — Oval Cartouche-Shaped Red Granite Sarcophagus',
        egyptianName: 'Ḏbꜣt-Šnw n Zꜣ-Ptḥ ("Chamber of the Granite Cartouche Sarcophagus")',
        atmosphere:
          'At the far end of KV47’s 125-meter axis—cut right past an accidental breakthrough into Queen Tiaa’s neighboring KV32!—rests Siptah’s gleaming rose-granite sarcophagus sculpted in the oval ring of a cartouche with mummiform Siptah flanked by Isis and Nephthys on its lid!',
        sentences: [
          {
            id: 'wb-kv47-r3',
            title: 'Cartouche-Lid Inscription of Osiris-King Siptah Between Isis & Nephthys',
            exactSpot: 'Sculpted rose-granite cartouche sarcophagus lid in KV47’s inner burial hall',
            defaultDirection: 'ltr',
            fullTranslation:
              'Isis and Nephthys embrace the Osiris-King Akhenre-Setepenre (Siptah) inside his granite sarcophagus forever!',
            historicalNote:
              'Siptah’s mummy was later moved by priests into Amenhotep II’s KV35 cache, while his massive rose-granite cartouche sarcophagus still stands intact right here on KV47’s floor!',
            words: [
              {
                id: 'w1',
                layout: h(v(g('Q1'), g('X1')), g('B1'), g('O9'), g('B1')),
                transliteration: 'ꜣst nbt-ḥwt',
                pronounce: 'Aset Nebet-hut',
                meaning: 'Sister-Goddesses Isis and Nephthys',
                partOfSpeech: 'Dual Subject',
                breakdown: 'Throne-t Isis (𓊨𓏏𓁐) + Basket-in-Mansion Nephthys (𓉠𓁐)—carved standing on either side of Siptah on the granite lid!',
                options: [
                  'Sister-Goddesses Isis and Nephthys',
                  'Generals of the Northern Chariots',
                  'Merchants of Cedar and Copper',
                  'Watchmen of the Harbor Gate',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D36'), g('D36'), g('D2')),
                transliteration: 'ḥpt ḥr',
                pronounce: 'hepet her',
                meaning: 'clasp their arms in embrace over',
                partOfSpeech: 'Verb + Preposition',
                breakdown: 'Two Embracing Arms (𓂝𓂝) + Face ḥr (𓁷 "over").',
                options: [
                  'clasp their arms in embrace over',
                  'hurl their bronze spears against',
                  'demand heavy port taxes from',
                  'turn their backs away from',
                ],
              },
              {
                id: 'w3',
                layout: h(
                  g('Q1'),
                  g('D4'),
                  g('M23'),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('G25'), g('N35')),
                    v(g('U21'), g('N35'), g('N5'))
                  )
                ),
                transliteration: 'wsjr-nsw ꜣḫ-n-rꜥ stp-n-rꜥ',
                pronounce: 'Wesir-nesu Akhenre Setepenre',
                meaning: 'the Osiris-King Akhenre-Setepenre (Siptah)',
                partOfSpeech: 'Deceased King Cartouche',
                breakdown: 'Osiris-King + Akhenre-Setepenre cartouche!',
                options: [
                  'the Osiris-King Akhenre-Setepenre (Siptah)',
                  'the Artisan Sennedjem of TT1',
                  'the Emperor Augustus of Rome',
                  'the Envoy of Retjenu',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('Q6'), g('I9'), g('N35'), g('O39')),
                transliteration: 'm qrst.f n jnr',
                pronounce: 'em qereset-ef en iner',
                meaning: 'within his sarcophagus of granite stone',
                partOfSpeech: 'Locative Phrase',
                breakdown: 'Owl m ("within") + Sarcophagus & Viper qrst.f (𓊭𓆑 "his sarcophagus") + Wave n ("of") + Stone Block jnr (𓊌 "granite")!',
                options: [
                  'within his sarcophagus of granite stone',
                  'aboard his reed skiff on the canal',
                  'inside his tent on the battlefield',
                  'beside his oven in the courtyard',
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
                options: ['forever!', 'briefly!', 'twice!', 'at noon!'],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV57 — HOREMHEB (Master-Sculptor Grid Wall & Birthplace of Book of Gates)
  // ==========================================================================
  {
    id: 'wb-kv57-horemheb',
    name: 'Tomb KV57 — Horemheb',
    egyptianName: 'KV57 · Ḥwt-Ḏsr-Ḫprw-Rꜥ ("Sculptor’s Grid Tomb & First Book of Gates")',
    category: 'kings-valley',
    area: 'Valley of the Kings · West Branch Floor',
    rulers: 'Horemheb, Last Pharaoh of the 18th Dynasty',
    overview:
      'A pivotal masterpiece of Egyptian art: KV57 introduces the first straight royal tomb axis, the VERY FIRST Book of Gates in history, the first painted raised reliefs in the Valley, and walls frozen mid-carving showing every stage from red draftsmen’s grid squares to finished sculpture!',
    rooms: [
      {
        id: 'kv57-well-shrine-room',
        roomOrder: 1,
        name: 'Well Room & Antechamber — Vivid Raised Reliefs of Hathor, Isis & Horus',
        egyptianName: 'ꜥt n Ḥwt-Ḥr Ḥr ("Shrine Hall of Wine Offerings")',
        atmosphere:
          'Stepping into KV57’s Well Chamber and Antechamber feels like walking into a freshly painted jewel box: against a cool blue-grey background, delicately carved raised reliefs show Horemheb offering globular wine jars to Hathor, Isis, Osiris, Horus, and Anubis!',
        sentences: [
          {
            id: 'wb-kv57-r1',
            title: 'Horemheb Offering Wine to Hathor & Horus in Raised Relief',
            exactSpot: 'Blue-grey painted raised-relief walls of KV57’s Well Room & Antechamber',
            defaultDirection: 'ltr',
            fullTranslation:
              'Djeserkheperure-Setepenre (Horemheb) presents wine to Hathor, Lady of the West, and Horus, Son of Isis, given life like Ra!',
            historicalNote:
              'Before Horemheb, every 18th-Dynasty tomb in the Valley was painted on flat plaster; Horemheb’s KV57 pioneered carved raised limestone relief, setting the grand style for Seti I and Ramesses II!',
            words: [
              {
                id: 'w1',
                layout: cartouche(
                  'prenomen',
                  g('N5'),
                  h(g('D45'), g('L1'), g('Z2')),
                  v(g('U21'), g('N35'), g('N5'))
                ),
                transliteration: 'ḏsr-ḫprw-rꜥ stp-n-rꜥ',
                pronounce: 'Djeserkheperure Setepenre',
                meaning: 'Djeserkheperure-Setepenre (Pharaoh Horemheb)',
                partOfSpeech: 'Throne Cartouche',
                breakdown: 'Sun Ra (𓇳) + Sacred Wand-Arm ḏsr (𓂦 "Holy") + Scarab & Plural ḫprw (𓆣𓏥) + Chosen of Ra (𓍉𓈖𓇳) = Horemheb!',
                options: [
                  'Djeserkheperure-Setepenre (Pharaoh Horemheb)',
                  'Nebmaatre (Amenhotep III)',
                  'Maatkare (Hatshepsut)',
                  'Kaisaros (Augustus)',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D39'), g('W24'), g('W24')),
                transliteration: 'ḥnk jrp',
                pronounce: 'henek irep',
                meaning: 'presents jars of fine wine',
                partOfSpeech: 'Ritual Verb + Offering',
                breakdown: 'Offering Arm ḥnk (𓂠) + Two Wine Pots jrp (𓏌𓏌 "wine").',
                options: [
                  'presents jars of fine wine',
                  'quarries blocks of black granite',
                  'counts bundles of dry reeds',
                  'fires volleys of war arrows',
                ],
              },
              {
                id: 'w3',
                layout: h(g('N35'), g('O10'), v(g('V30'), g('X1')), g('R14')),
                transliteration: 'n ḥwt-ḥr nbt-jmntt',
                pronounce: 'en Hathor nebet-Imentet',
                meaning: 'to Hathor, Lady of the West,',
                partOfSpeech: 'Recipient 1',
                breakdown: 'Wave n ("to") + Hathor (𓉡) + Lady of the West (𓎟𓏏𓋿).',
                options: [
                  'to Hathor, Lady of the West,',
                  'to Apep, Foe of the Barque,',
                  'to the Chief of the Libyans,',
                  'to the Guard of the Granary,',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G5'), g('G39'), v(g('Q1'), g('X1'))),
                transliteration: 'ḥr zꜣ-ꜣst',
                pronounce: 'Hor sa-Aset',
                meaning: 'and Horus, Son of Isis,',
                partOfSpeech: 'Recipient 2',
                breakdown: 'Falcon Horus (𓅃) + Son (𓅭) + Throne-t Isis (𓊨𓏏).',
                options: [
                  'and Horus, Son of Isis,',
                  'and the Ferryman of Coptos,',
                  'and the Potter of Memphis,',
                  'and the Baker of Bread,',
                ],
              },
              {
                id: 'w5',
                layout: h(g('X8'), g('S34'), g('W19'), g('N5')),
                transliteration: 'dj ꜥnḫ mj rꜥ',
                pronounce: 'di ankh mi Ra',
                meaning: 'given life like Ra!',
                partOfSpeech: 'Solar Blessing',
                breakdown: 'Given dj (𓏙) + Ankh (𓋹 "life") + Like mj (𓏇) + Ra (𓇳).',
                options: ['given life like Ra!', 'under three cubits!', 'for ten copper rings!', 'at dusk!'],
              },
            ],
          },
        ],
      },
      {
        id: 'kv57-sculptor-grid-hall',
        roomOrder: 2,
        name: 'Six-Pillared Burial Hall — Unfinished Sculptor’s Grid & First Book of Gates',
        egyptianName: 'Wsḫt n Sbḫwt ("Workshop Wall of the First Book of Gates")',
        atmosphere:
          'Because Horemheb died before KV57 was finished, the burial hall is an open textbook of ancient craftsmanship: snapped red-ochre proportion grids, black master-scribe corrections, rough chisel outlines, and fully painted reliefs of the brand-new Book of Gates side by side!',
        sentences: [
          {
            id: 'wb-kv57-r2',
            title: 'Master Draftsman’s Book of Gates Caption for Horemheb',
            exactSpot: 'Red-grid & carved Book of Gates registers on the upper Burial Hall walls of KV57',
            defaultDirection: 'rtl',
            fullTranslation:
              'Horemheb ("Horus Is in Festival"), Beloved of Amun, passes through the secret gates of the Duat before Osiris!',
            historicalNote:
              'Theologians composed the Book of Gates specifically for Horemheb after the Amarna period to restore traditional judgment before Osiris—showing Egyptians, Nubians, Asiatics, and Libyans all protected by Ra in the afterlife!',
            words: [
              {
                id: 'w1',
                layout: cartouche(
                  'nomen',
                  h(g('M17'), v(g('Y5'), g('N35')), g('U7')),
                  h(g('G5'), g('G17'), g('W3'))
                ),
                transliteration: 'ḥr-m-ḥb mr-n-jmn',
                pronounce: 'Horemheb Merenamun',
                meaning: 'Horemheb ("Horus Is in Festival"), Beloved of Amun,',
                partOfSpeech: 'Birth Cartouche',
                breakdown: 'Beloved of Amun (honored at top) + Falcon Horus ḥr (𓅃) + Owl m (𓅓 "in") + Alabaster Festival Basin ḥb (𓎱 "festival") = Hor-em-heb!',
                options: [
                  'Horemheb ("Horus Is in Festival"), Beloved of Amun,',
                  'Qliopadrat (Cleopatra VII of Alexandria),',
                  'Autokrator Kaisaros (Emperor Augustus),',
                  'Sennedjem ("Sweet Brother") of TT1,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('S29'), g('N35'), g('D54')),
                transliteration: 'snj',
                pronounce: 'seni',
                meaning: 'passes safely through',
                partOfSpeech: 'Verb of Motion',
                breakdown: 'Cloth s + Wave n + Walking Legs snj (𓋴𓈖𓂻 "passes by / traverses")!',
                options: [
                  'passes safely through',
                  'stumbles backward before',
                  'forgets the password of',
                  'tears down the bricks of',
                ],
              },
              {
                id: 'w3',
                layout: h(g('O1'), g('Z2'), g('I14')),
                transliteration: 'sbḫwt štꜣwt',
                pronounce: 'sebekhut shetaut',
                meaning: 'the mysterious portals (gates)',
                partOfSpeech: 'Object',
                breakdown: 'Gateways + Plural sbḫwt (𓉐𓏥 "portals/gates") + Secret Serpent štꜣwt (𓆙 "mysterious/secret")!',
                options: [
                  'the mysterious portals (gates)',
                  'the noisy market stalls',
                  'the muddy irrigation ditches',
                  'the wooden chariot stables',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N35'), g('N15'), g('O1')),
                transliteration: 'n dwꜣt',
                pronounce: 'en Duat',
                meaning: 'of the Duat (Underworld)',
                partOfSpeech: 'Genitive',
                breakdown: 'Wave n ("of") + Star-in-Circle Duat (𓇽𓉐).',
                options: [
                  'of the Duat (Underworld)',
                  'of the Northern Delta',
                  'of the Red Sea Coast',
                  'of the Copper Smeltery',
                ],
              },
              {
                id: 'w5',
                layout: h(g('W17'), g('Q1'), g('D4'), g('A40')),
                transliteration: 'ḫft-ḥr wsjr',
                pronounce: 'khefet-her Wesir',
                meaning: 'into the presence of Osiris!',
                partOfSpeech: 'Preposition + Deity',
                breakdown: 'Before (𓏃) + Throne-Eye-God Osiris (𓊨𓁹𓀭).',
                options: [
                  'into the presence of Osiris!',
                  'for twenty sacks of grain!',
                  'aboard a merchant galley!',
                  'without any scribe!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'kv57-winged-sarcophagus',
        roomOrder: 3,
        name: 'Sunken Crypt — Corner-Goddess Red Quartzite Sarcophagus',
        egyptianName: 'Ḏbꜣt n Ḏsr-Ḫprw-Rꜥ ("Sarcophagus of the Four Winged Goddesses")',
        atmosphere:
          'At the center of KV57’s lower crypt stands Horemheb’s rich red-quartzite sarcophagus: sculpted in high relief at its four corners stand Isis, Nephthys, Neith, and Selket wrapping long feathered wings completely around the stone chest!',
        sentences: [
          {
            id: 'wb-kv57-r3',
            title: 'Four Winged Corner-Goddesses Protecting Horemheb’s Sarcophagus',
            exactSpot: 'Sculpted high-relief corners & upper rim of Horemheb’s red-quartzite sarcophagus in KV57',
            defaultDirection: 'ltr',
            fullTranslation:
              'Isis, Nephthys, Neith, and Selket wrap their wings around the Osiris-King Djeserkheperure (Horemheb) forever and ever!',
            historicalNote:
              'This four-corner winged-goddess sarcophagus design—pioneered during the post-Amarna restoration in Tutankhamun’s KV62, Ay’s WV23, and Horemheb’s KV57—remains one of the supreme sculptural achievements of New Kingdom Luxor.',
            words: [
              {
                id: 'w1',
                layout: h(v(g('Q1'), g('X1')), g('O9'), g('R24'), g('L7')),
                transliteration: 'ꜣst nbt-ḥwt nt srqt',
                pronounce: 'Aset Nebet-hut Neith Serqet',
                meaning: 'Goddesses Isis, Nephthys, Neith, and Selket',
                partOfSpeech: 'Four Canopic Goddesses',
                breakdown: 'Throne-t Isis (𓊨𓏏) + Basket-in-House Nephthys (𓉠) + Crossed-Arrows Neith (𓋋) + Water-Scorpion Selket (𓆫)!',
                options: [
                  'Goddesses Isis, Nephthys, Neith, and Selket',
                  'Charioteers of Memphis, Thebes, and Pi-Ramesses',
                  'Envoys of Syria, Nubia, and Punt',
                  'Scribes of Barley, Wine, and Cattle',
                ],
              },
              {
                id: 'w2',
                layout: h(g('Q3'), g('G17'), g('H6'), g('Z2'), g('D2')),
                transliteration: 'pšš ḏnḥw.sn ḥꜣ',
                pronounce: 'peshesh djenhu-sen ha',
                meaning: 'wrap their feathered wings around',
                partOfSpeech: 'Verb + Object + Prep.',
                breakdown: 'Spread pšš + Feathered Wings (𓆄𓏥) + around (𓁷)!',
                options: [
                  'wrap their feathered wings around',
                  'close their wooden shutters against',
                  'launch their swift arrows toward',
                  'weigh their silver rings beside',
                ],
              },
              {
                id: 'w3',
                layout: h(
                  g('Q1'),
                  g('D4'),
                  g('M23'),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('D45'), g('L1'), g('Z2')),
                    v(g('U21'), g('N35'), g('N5'))
                  )
                ),
                transliteration: 'wsjr-nsw ḏsr-ḫprw-rꜥ',
                pronounce: 'Wesir-nesu Djeserkheperure',
                meaning: 'the Osiris-King Djeserkheperure (Horemheb)',
                partOfSpeech: 'Deceased King Cartouche',
                breakdown: 'Osiris-King + Djeserkheperure Setepenre!',
                options: [
                  'the Osiris-King Djeserkheperure (Horemheb)',
                  'the Mayor Sennefer of TT96',
                  'the Potter of Elephantine',
                  'the Rebel Chief of Libya',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('S34'), g('U28'), g('S29')),
                transliteration: 'm ꜥnḫ wḏꜣ snb',
                pronounce: 'em ankh wedja seneb',
                meaning: 'in life, soundness, and health',
                partOfSpeech: 'Blessing Triad',
                breakdown: 'Owl m ("in") + Ankh (𓋹) + Fire-Drill wḏꜣ (𓍑) + Folded Cloth s for snb (𓋴)!',
                options: [
                  'in life, soundness, and health',
                  'in dust, shadow, and silence',
                  'in hunger, thirst, and exile',
                  'in iron, smoke, and storm',
                ],
              },
              {
                id: 'w5',
                layout: h(v(g('N35'), g('V28'), g('N5'), g('V28')), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'nḥḥ ḏt',
                pronounce: 'neheh djet',
                meaning: 'for solar eternity and linear forever!',
                partOfSpeech: 'Double Eternity Seal',
                breakdown: 'Cyclical Solar Eternity nḥḥ (𓈖𓎛𓇳𓎛) + Unchanging Linear Eternity ḏt (𓆓𓏏𓇿) = "forever and ever"!',
                options: [
                  'for solar eternity and linear forever!',
                  'until the harvest ends next month!',
                  'for three measures of olive oil!',
                  'outside the city gate tonight!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KV62 — TUTANKHAMUN (Intact Royal Burial Discovered in 1922)
  // ==========================================================================
  {
    id: 'wb-kv62-tutankhamun',
    name: 'Tomb KV62 — King Tutankhamun',
    egyptianName: 'KV62 · Ḥwt-Nbw n Twt-ꜥnḫ-Jmn ("House of Gold in the Great Valley")',
    category: 'kings-valley',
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
  // WV22 & WV23 — WEST VALLEY ("VALLEY OF THE MONKEYS": AMENHOTEP III & AY)
  // ==========================================================================
  {
    id: 'wb-wv22-wv23-west-valley',
    name: 'West Valley Tombs WV23 (Ay) & WV22 (Amenhotep III)',
    egyptianName: 'WV23 & WV22 · Jnt-Jmntt ("Valley of the Monkeys — West Valley")',
    category: 'kings-valley',
    area: 'West Valley of the Kings (Wadi el-Gurud)',
    rulers: 'Amenhotep III & Pharaoh Ay (Late 18th Dynasty)',
    overview:
      'Branching two kilometers west into a silent desert gorge ("Wadi el-Gurud", the Valley of the Monkeys) lie two extraordinary royal tombs: Amenhotep III’s palace-scaled WV22 and Pharaoh Ay’s WV23—famous for its 12 painted baboons and the ONLY marsh bird-hunting wall in any king’s tomb!',
    rooms: [
      {
        id: 'wv22-amenhotep3-hall',
        roomOrder: 1,
        name: 'Tomb WV22 — Painted Well & Starry Burial Hall of Amenhotep III',
        egyptianName: 'WV22 · Ḥwt-Nb-Mꜣꜥt-Rꜥ ("Western Gorge Tomb of Amenhotep the Magnificent")',
        atmosphere:
          'Begun by Thutmose IV and finished by his son Amenhotep III with side suites for Queens Tiye and Sitamun, WV22’s Well and Antechamber show Amenhotep III accompanied by his deceased father’s Ka-spirit before Hathor, Nut, and Osiris!',
        sentences: [
          {
            id: 'wb-wv22-r1',
            title: 'Amenhotep III & His Royal Ka Welcomed by Goddesses Hathor & Nut',
            exactSpot: 'Painted Well Chamber & Antechamber walls of Tomb WV22 in the West Valley',
            defaultDirection: 'ltr',
            fullTranslation:
              'Sky-Goddess Nut and Hathor embrace Nebmaatre (Amenhotep III) and his royal Ka-spirit with life and stability forever!',
            historicalNote:
              'WV22 was discovered in 1799 by engineers of Napoleon’s expedition; Japanese conservation teams from Waseda University have spent decades restoring its delicate 18th-Dynasty portraits!',
            words: [
              {
                id: 'w1',
                layout: h(v(g('W24'), g('X1')), g('N1'), g('O10'), g('B1')),
                transliteration: 'nwt ḥwt-ḥr',
                pronounce: 'Nut Hathor',
                meaning: 'Sky-Goddess Nut and Goddess Hathor',
                partOfSpeech: 'Dual Goddess Subject',
                breakdown: 'Nu-Pot-t-Sky Nut (𓏌𓏏𓇯) + Falcon-in-Mansion Hathor (𓉡𓁐).',
                options: [
                  'Sky-Goddess Nut and Goddess Hathor',
                  'Charioteers of Hatti and Mitanni',
                  'Sailors of the Red Sea Harbor',
                  'Masons of the Limestone Quarry',
                ],
              },
              {
                id: 'w2',
                layout: h(g('D36'), g('D36'), cartouche('prenomen', g('N5'), g('C10'), g('V30'))),
                transliteration: 'ḥpt nb-mꜣꜥt-rꜥ',
                pronounce: 'hepet Nebmaatre',
                meaning: 'embrace Nebmaatre (Amenhotep III)',
                partOfSpeech: 'Verb + Throne Cartouche',
                breakdown: 'Embracing Arms (𓂝𓂝) + Sun-Maat-Basket Nebmaatre (𓇳𓁦𓎟 = Amenhotep III)!',
                options: [
                  'embrace Nebmaatre (Amenhotep III)',
                  'pursue the Rebel of Kush',
                  'tax the Merchant of Coptos',
                  'banish the Serpent Apep',
                ],
              },
              {
                id: 'w3',
                layout: h(g('D28'), g('M23'), g('I9'), g('S34')),
                transliteration: 'kꜣ-nsw.f ꜥnḫ',
                pronounce: 'ka-nesu-ef ankh',
                meaning: 'and his living Royal Ka-spirit',
                partOfSpeech: 'Companion Spirit',
                breakdown: 'Upraised Ka-Arms + Sedge + Viper kꜣ-nsw.f (𓂓𓇓𓆑 "his royal Ka") + Ankh (𓋹 "living")—painted standing directly behind the king in WV22!',
                options: [
                  'and his living Royal Ka-spirit',
                  'and his herd of desert donkeys',
                  'and his chest of bronze axes',
                  'and his sack of barley grain',
                ],
              },
              {
                id: 'w4',
                layout: h(g('G17'), g('S34'), g('R11'), g('S40')),
                transliteration: 'm ꜥnḫ ḏd wꜣs',
                pronounce: 'em ankh djed was',
                meaning: 'with life, stability, and dominion',
                partOfSpeech: 'Blessing Triad',
                breakdown: 'Owl m ("with") + Ankh (𓋹) + Djed Pillar (𓊽) + Was Scepter (𓌀).',
                options: [
                  'with life, stability, and dominion',
                  'with dust, hunger, and thirst',
                  'with chains, spears, and shields',
                  'with mud, straw, and bricks',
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
        id: 'wv23-ay-marsh-wall',
        roomOrder: 2,
        name: 'Tomb WV23 — Pharaoh Ay & Queen Tey Hunting Birds in the Papyrus Marshes',
        egyptianName: 'WV23 · Sḫt-Wꜣḏt n Jt-Nṯr Jj ("Papyrus Marsh Wall of Pharaoh Ay")',
        atmosphere:
          'Originally begun for young Tutankhamun before Ay took it over as pharaoh, WV23’s golden burial chamber features a scene completely unique in the Valley of the Kings: Pharaoh Ay and Queen Tey gliding in a reed skiff hurling throwsticks at wildfowl in a lush papyrus thicket!',
        sentences: [
          {
            id: 'wb-wv23-r2',
            title: 'Pharaoh Ay & Queen Tey Fowling in the Lush Papyrus Marshes',
            exactSpot: 'Entrance wall inside WV23’s yellow-gold Burial Chamber (West Valley)',
            defaultDirection: 'ltr',
            fullTranslation:
              'God’s Father Ay, Divine Ruler of Thebes, enjoys hunting wildfowl in the green papyrus marshes with his Great Royal Wife Tey!',
            historicalNote:
              'Marsh-fowling scenes are famous in nobles’ tombs (like Menna and Nakht), symbolizing triumph over chaos and joyful rebirth—yet Ay is the ONLY pharaoh in the entire Valley of the Kings to paint one on his royal burial wall!',
            words: [
              {
                id: 'w1',
                layout: cartouche(
                  'nomen',
                  h(g('R8'), v(g('M17'), g('X1'), g('I9'))),
                  h(g('M17'), g('M17'), g('A40')),
                  h(g('R8'), g('S38'), g('R19'))
                ),
                transliteration: 'jt-nṯr jj nṯr-ḥqꜣ-wꜣst',
                pronounce: 'It-netjer Ay Netjer-Heqa-Waset',
                meaning: 'God’s Father Ay, Divine Ruler of Thebes,',
                partOfSpeech: 'Unique Birth Cartouche',
                breakdown: 'God’s Father title INSIDE the cartouche (𓊹𓇋𓏏𓆑) + Double Reed Ay (𓇋𓇋𓀭) + God-Crook-Waset ("Divine Ruler of Luxor")!',
                options: [
                  'God’s Father Ay, Divine Ruler of Thebes,',
                  'Emperor Augustus of Alexandria,',
                  'High Priest Herihor of Khonsu,',
                  'King Shabaka of the 25th Dynasty,',
                ],
              },
              {
                id: 'w2',
                layout: h(g('S29'), g('D4'), g('F34'), g('G17'), g('H1'), g('Z2')),
                transliteration: 'sḏꜣj-ḥr m ꜣpdw',
                pronounce: 'sedjai-her em apedu',
                meaning: 'delights his heart hunting wildfowl',
                partOfSpeech: 'Idiom + Quarry',
                breakdown: 'Recreating/delighting the heart + Owl m ("with/among") + Duck Head & Plural ꜣpdw (𓅿𓏥 "marsh birds / wildfowl")!',
                options: [
                  'delights his heart hunting wildfowl',
                  'spends his night counting copper taxes',
                  'marches his army across dry gravel',
                  'locks his silver inside dark chests',
                ],
              },
              {
                id: 'w3',
                layout: h(g('G17'), g('M13'), g('Z2'), g('M8')),
                transliteration: 'm wꜣḏw šꜣ',
                pronounce: 'em wadju sha',
                meaning: 'in the green papyrus thickets and lotus pools',
                partOfSpeech: 'Marsh Setting',
                breakdown: 'Owl m ("in") + Green Papyrus Stems wꜣḏw (𓇅𓏥 "green papyrus") + Blooming Lotus Pool šꜣ (𓆷)!',
                options: [
                  'in the green papyrus thickets and lotus pools',
                  'inside the smoky bronze foundry',
                  'atop the barren granite quarry',
                  'behind the locked fortress prison',
                ],
              },
              {
                id: 'w4',
                layout: h(v(g('V28'), g('N35'), g('D36')), v(g('N41'), g('X1')), g('M23'), g('G36')),
                transliteration: 'ḥnꜥ ḥmt-nsw wrt',
                pronounce: 'hena hemet-nesu weret',
                meaning: 'together with his Great Royal Wife',
                partOfSpeech: 'Companion Title',
                breakdown: 'Together with ḥnꜥ (𓎛𓈖𓂝) + Great King’s Wife (𓈟𓏏𓇓𓅨).',
                options: [
                  'together with his Great Royal Wife',
                  'against the Hittite Chariot Host',
                  'under the supervision of the Vizier',
                  'without any reed boat or paddle',
                ],
              },
              {
                id: 'w5',
                layout: h(cartouche('nomen', g('X1'), g('M17'), g('M17'), g('B1')), v(g('I10'), h(g('X1'), g('N17')))),
                transliteration: 'tjj ḏt',
                pronounce: 'Tey djet',
                meaning: 'Queen Tey forever!',
                partOfSpeech: 'Queen Cartouche + Eternity',
                breakdown: 'Loaf T + Double Reed Y + Seated Queen (𓏏𓇋𓇋𓁐 = Queen Tey, Ay’s wife and former wet-nurse of Nefertiti!) + Forever ḏt!',
                options: [
                  'Queen Tey forever!',
                  'King Taharqa today!',
                  'Prince Khaemwaset twice!',
                  'General Montu now!',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'wv23-twelve-baboons-wall',
        roomOrder: 3,
        name: 'Tomb WV23 — Wall of the Twelve Sacred Baboons ("Valley of the Monkeys")',
        egyptianName: 'WV23 · Jꜥnw 12 n Dwꜣt ("The 12 Night-Hour Baboons & Winged Sarcophagus")',
        atmosphere:
          'Facing Ay’s restored red-granite winged-goddess sarcophagus is the iconic golden wall that gave the entire West Valley its Arabic name ("Wadi el-Gurud", Valley of the Monkeys): twelve seated sacred baboons (`𓃷`) arranged in three neat rows!',
        sentences: [
          {
            id: 'wb-wv23-r3',
            title: 'The Twelve Sacred Baboons Opening the Night Gates for Pharaoh Ay',
            exactSpot: 'West Wall of WV23’s Burial Chamber ( virtually identical in layout to Tutankhamun’s KV62!)',
            defaultDirection: 'rtl',
            fullTranslation:
              'The twelve sacred baboons of the First Hour of Night open the portals of the Duat for Kheperkheperure (Pharaoh Ay)!',
            historicalNote:
              'Because the exact same Deir el-Medina painters decorated KV62 for Tutankhamun and WV23 for Ay just four years apart, both tombs share the exact same yellow background and 12-baboon West Wall!',
            words: [
              {
                id: 'w1',
                layout: h(g('E32'), g('E32'), g('E32'), g('V20'), g('Z1'), g('Z1')),
                transliteration: 'jꜥnw 12',
                pronounce: 'ianu medju-senwy',
                meaning: 'The twelve sacred baboons',
                partOfSpeech: 'Subject + Number 12',
                breakdown: 'Three Sacred Hamadryas Baboons jꜥnw (𓃷𓃷𓃷) + Arch 10 & Two Strokes (𓎆𓏤𓏤 = 12)!',
                options: [
                  'The twelve sacred baboons',
                  'The forty chariot horses',
                  'The seven merchant galleys',
                  'The hundred temple bakers',
                ],
              },
              {
                id: 'w2',
                layout: h(g('N35'), g('N14'), g('X1'), g('D1'), g('N35'), g('N1')),
                transliteration: 'n wnwt tpjt n grḥ',
                pronounce: 'en wenut tepit en gereh',
                meaning: 'of the First Hour of the Night',
                partOfSpeech: 'Amduat Hour Genitive',
                breakdown: 'Wave n ("of") + Star-t wnwt (𓇼𓏏 "Hour") + Head tpjt (𓁶 "First") + of Night Sky (𓈖𓇯)!',
                options: [
                  'of the First Hour of the Night',
                  'of the Southern Barley Granary',
                  'of the Royal Chariot Workshop',
                  'of the Eastern Copper Quarry',
                ],
              },
              {
                id: 'w3',
                layout: h(g('F13'), g('Z2'), g('O1'), g('Z2')),
                transliteration: 'wp.sn sbꜣw',
                pronounce: 'wep-sen sebau',
                meaning: 'open wide the portals',
                partOfSpeech: 'Verb + Object',
                breakdown: 'Spreading Ox-Horns wp.sn (𓄋𓏥 "they open") + Gateways sbꜣw (𓉐𓏥 "doors/portals")!',
                options: [
                  'open wide the portals',
                  'shatter all the pottery',
                  'collect double the taxes',
                  'burn down the reed huts',
                ],
              },
              {
                id: 'w4',
                layout: h(g('N35'), g('N15'), g('O1')),
                transliteration: 'n dwꜣt',
                pronounce: 'en Duat',
                meaning: 'of the Duat (Underworld)',
                partOfSpeech: 'Genitive',
                breakdown: 'Wave n ("of") + Star-in-Circle Duat (𓇽𓉐).',
                options: [
                  'of the Duat (Underworld)',
                  'of the Syrian Harbor',
                  'of the Linen Loom',
                  'of the Beer Brewery',
                ],
              },
              {
                id: 'w5',
                layout: h(
                  g('N35'),
                  cartouche(
                    'prenomen',
                    g('N5'),
                    h(g('L1'), g('L1'), g('Z2')),
                    h(g('D4'), g('C10'))
                  )
                ),
                transliteration: 'n ḫpr-ḫprw-rꜥ jr-mꜣꜥt',
                pronounce: 'en Kheperkheperure Irmaat',
                meaning: 'for Kheperkheperure (Pharaoh Ay)!',
                partOfSpeech: 'Beneficiary Cartouche',
                breakdown: 'Wave n ("for") + Sun + Double-Scarab & Plural + Eye-Maat (𓇳𓆣𓆣𓏥𓁹𓁦 = Pharaoh Ay)!',
                options: [
                  'for Kheperkheperure (Pharaoh Ay)!',
                  'for Qliopadrat (Cleopatra VII)!',
                  'for Autokrator Kaisaros!',
                  'for Mayor Sennefer!',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
