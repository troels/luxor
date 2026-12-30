# Luxor Hieroglyphics Memorization & Monument Reader — Implementation Plan

## Goal Description

Build a **mobile-first**, responsive, zero-backend single-page web application designed to teach a traveler to read real Egyptian hieroglyphic inscriptions on statues, obelisks, pylons, and temple walls in **Luxor** (Karnak, Luxor Temple, Deir el-Bahari, Medinet Habu, Colossi of Memnon, Valley of the Kings, and Luxor Museum).

The application is engineered equally for **one-handed phone use** (on a flight or standing directly in front of a statue in Luxor) and desktop study. It combines **Anki-style SM-2 spaced repetition**, **interactive quiz & word-building drills**, a **Statue & Cartouche Decoder** (teaching authentic quadrat stacking, honorific transposition, vertical columns, and mirrored Right-to-Left reading direction), an **Arcade streak mode**, and an **on-site Field Guide & Pharaoh Cartouche Spotter**. It runs as a static TypeScript + React + Vite + Tailwind CSS app with a bundled Egyptian Hieroglyphs webfont (`@fontsource/noto-sans-egyptian-hieroglyphs`), persists progress in `localStorage`, and deploys automatically to **GitHub Pages** via GitHub Actions.

---

## Key Architectural Decisions

- **GitHub Pages Base Path & Routing**: Vite uses `base: './'` with hash-based URL state (`#/`, `#/study`, `#/drills`, `#/decoder`, `#/arcade`, `#/guide`). Assets and deep links work out-of-the-box on GitHub Pages under any public repository name (e.g., `https://<user>.github.io/anki-hieroglyphics/`) or custom domain without `404.html` redirect hacks.
- **Persistence**: Responsive web app with `localStorage` persistence (`anki-hieroglyphics:v1`, no PWA service worker), plus a safe reset option in settings.
- **Progression Unlock Flexibility**: Tiers unlock progressively once ~60% of the preceding tier is introduced, paired with a one-click **"Unlock All Tiers"** toggle so the user can jump straight to Pharaoh Cartouches or Statue Decoding anytime.

---

## Mobile-First UX & Phone Ergonomics

Because this app will be used on mobile phones (including outdoors on-site at Luxor temples), mobile ergonomics are primary design constraints:

1. **Dynamic Viewport & Safe Areas (`100dvh` + iOS/Android Insets)**:
   - `index.html` uses `viewport-fit=cover`, and full-height study screens use `min-h-dvh` plus `pb-[env(safe-area-inset-bottom)]` so iOS Safari and Android Chrome dynamic address bars and home indicators never clip the Anki rating bar or navigation tabs.
2. **One-Handed Thumb-Zone Layout**:
   - **Mobile (`< 768px`)**: Fixed bottom navigation bar (*Home*, *Study*, *Drills*, *Decoder*, *Guide*, with *Arcade* accessible from the Home action grid and header badge) and bottom-anchored answer/rating controls so every core action sits within natural thumb reach.
   - **Tablet / Desktop (`>= 768px`)**: Clean top navigation bar with keyboard shortcuts (`Space` to flip, `1–4` to grade/answer).
   - **Single-Screen Study Fit**: Flashcards, 4-button Anki grading (`Again / Hard / Good / Easy`), and 2×2 / 4-row quiz options fit comfortably on `360px–430px` wide phone screens without scrolling between the hieroglyph prompt and answer buttons.
3. **Touch-First Controls (Zero Hover-Only Features)**:
   - Every interactive button, glyph tile, and filter pill has at least a `44×44px` (`min-h-11`) hit area and `touch-action: manipulation` (preventing accidental double-tap zoom during fast Arcade or Sign-Builder taps).
   - **Tap-to-Inspect Sign Breakdown**: No desktop-only hover tooltips—tapping any glyph or quadrat inside a cartouche or monument inscription highlights it and displays its Gardiner code, phonetic value, and literal depiction in a mobile-friendly inline card / bottom drawer.
   - **Tap-to-Assemble Word Builder**: Tapping tiles appends/removes glyphs cleanly without requiring finicky touch drag-and-drop.
4. **Bright-Sunlight "Luxor Daylight" Contrast & Fluid Glyph Scaling**:
   - High-contrast warm limestone light theme (deep carved charcoal glyphs on pale sandstone with crisp borders) designed to stay readable outdoors in bright Egyptian sun, alongside a low-glare obsidian/gold dark mode for flights and evening review.
   - Fluid `clamp()` glyph sizing and responsive column/row wrappers ensure vertical columns and multi-clause cartouches never cause unintended horizontal page overflow on narrow `360px` phones.

---

## 7-Tier "Read Luxor Statues" Curriculum

| Tier | Title | Scope | Why It Matters in Luxor |
| :--- | :--- | :--- | :--- |
| **1** | **Uniliteral Alphabet** | ~26 core single-sound signs (`ꜣ`, `j`, `ꜥ`, `w`, `b`, `p`, `f`, `m`, `n`, `r`, `h`, `ḥ`, `ḫ`, `ẖ`, `z`, `s`, `š`, `q`, `k`, `g`, `t`, `ṯ`, `d`, `ḏ`) | Foundation for phonetic complements, names (including Alexander's shrine in Luxor Temple), and orientation cues |
| **2** | **Core Monument Signs** | ~28 high-frequency biliterals, triliterals & determinatives (`ꜥnḫ`, `nfr`, `nṯr`, `nb`, `ḫpr`, `rꜥ`, `mꜣꜥt`, `wꜣs`, `wꜣst`, `ḏd`, `ḥtp`, `dj`, `mr`, `mn`, `wsr`, `stp`, `ms`, `ḥqꜣ`, `nsw`, `bjt`, `zꜣ`, `kꜣ`, `tꜣ`, `ḫꜥ`, `pr`, `A40`, `O49`, `Z2`) | Building blocks inside almost every New Kingdom cartouche and epithet |
| **3** | **Monumental Numbers** | ~10 signs (`1` to `1,000,000` plus `ḥꜣt-sp` "Regnal Year") | Read dates, festival offerings, and battle tallies at Karnak & Medinet Habu |
| **4** | **Royal Titles & Statue Formulae** | ~18 recurring multi-sign phrases (`nsw-bjtj`, `zꜣ-rꜥ`, `nb-tꜣwj`, `nb-ḫꜥw`, `nṯr-nfr`, `ḥqꜣ-wꜣst`, `dj ꜥnḫ`, `ḏd wꜣs`, `mj rꜥ ḏt`, `mrj jmn-rꜥ`, `ḥtp-dj-nsw`, `mꜣꜥ-ḫrw`, *Ipet-Sut*, *Ipet-Resyt*) | Immediately frames cartouches and explains the standard blessings before and after royal names |
| **5** | **Gods of Thebes & Egypt** | ~15 deities (Amun-Ra, Mut, Khonsu, Montu, Ptah, Ra-Horakhty, Osiris, Isis, Horus, Hathor, Thoth, Anubis, Maat, Sobek, Aten) | Recognize which god a statue or relief depicts and decode *"beloved of [God]"* |
| **6** | **Luxor Pharaoh Cartouches** | ~22 Throne (*Prenomen*) & Birth (*Nomen*) cartouches: Ramesses II, Amenhotep III, Hatshepsut, Thutmose III, Tutankhamun, Seti I, Ramesses III, Horemheb, Thutmose I, Merenptah, Alexander the Great | Identify who commissioned—or usurped—colossi, obelisks, and temple walls across Luxor |
| **7** | **Monument Inscription Decoder** | ~12 multi-clause inscriptions modeled on real statues & obelisks in Luxor | Practice reading direction (LTR, mirrored RTL, vertical columns) and segmenting full inscriptions |

---

## Planned File Structure

1. **Project Scaffolding, Styling & CI/CD**
   - `package.json`: Vite, React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`, `@fontsource/noto-sans-egyptian-hieroglyphs`, Vitest + Testing Library + jsdom.
   - `vite.config.ts`: `base: './'`, React + Tailwind plugins, Vitest config.
   - `index.html`: Mobile viewport (`viewport-fit=cover`), title, theme-color metadata.
   - `src/index.css`: Tailwind + `@fontsource/noto-sans-egyptian-hieroglyphs`, `.font-hieroglyph`, safe-area padding utilities, `touch-action: manipulation`, daylight limestone & night obsidian themes, RTL glyph mirroring helpers.
   - `.github/workflows/deploy.yml`: Automated `npm ci` -> `npm test` -> `npm run build` -> GitHub Pages deployment on pushes to `main`.
   - `README.md`: Setup, mobile tips, GitHub Pages activation instructions, curriculum overview.

2. **Epigraphic Type System & Dataset**
   - `src/types/hieroglyph.ts`: `ReadingDirection`, `VisualCategory`, `GlyphSign`, recursive `QuadratNode` (`glyph`, `h`, `v`, `cartouche`), `CurriculumCard`, `MonumentInscription`.
   - `src/types/srs.ts`: `ReviewRating`, `CardProgress`, `ArcadeRecord`, `AppSettings`, `PersistedAppState`.
   - `src/data/signs.ts`: Verified Gardiner Unicode (`U+13000–U+1342F`) signs across Tiers 1–3 with `asymmetrical` flags, shape categories, depictions, and mnemonics.
   - `src/data/titlesAndGods.ts`: Tiers 4–5 quadrat-composed titles, formulae, and Luxor deities.
   - `src/data/pharaohs.ts`: Tier 6 Prenomen & Nomen cartouches for 11 Luxor rulers with honorific transposition notes, spotter tips, and Luxor locations.
   - `src/data/inscriptions.ts`: Tier 7 authentic multi-clause Luxor statue, obelisk, and shrine inscriptions.
   - `src/data/curriculum.ts`: Aggregated deck lookups and helper indices.

3. **Core Engines**
   - `src/lib/srs.ts`: SM-2 scheduler (`again | hard | good | easy`), interval preview labels, due-card queue, 60% tier unlock logic.
   - `src/lib/quizEngine.ts`: Same-kind smart distractor selection, word/cartouche tap-builder challenge generator.
   - `src/lib/storage.ts`: Schema-safe `localStorage` persistence (`anki-hieroglyphics:v1`), daily streak tracking, settings, and reset support.

4. **Monument Renderers & Mobile-First Game Views**
   - `src/components/hieroglyphs/QuadratRenderer.tsx`: Recursive stacked/side-by-side quadrat layout with automatic horizontal mirroring (`scaleX(-1)`) on asymmetrical signs in `rtl` / `col-rtl` modes.
   - `src/components/hieroglyphs/CartoucheFrame.tsx`: Authentic `shenu` oval ring + trailing knot bar for horizontal LTR, horizontal RTL, and vertical columns.
   - `src/components/hieroglyphs/SignInspector.tsx`: Tap-to-inspect constituent glyph breakdown strip/drawer (zero hover dependency).
   - `src/components/Dashboard.tsx`: Due reviews, 5-card New Lesson launcher, Arcade launcher, streak/mastery metrics, 7-tier roadmap.
   - `src/components/modes/SrsSession.tsx`: Guided 5-card New Lessons + Anki 4-button active recall review (thumb-zone buttons on mobile + `Space`/`1–4` on desktop).
   - `src/components/modes/DrillSession.tsx`: Glyph->Meaning, Meaning->Glyph (2×2 mobile grid), and Tap-to-Assemble Sign Builder.
   - `src/components/modes/StatueDecoder.tsx`: Portrait-friendly vertical columns & horizontal friezes; Step 1 spot reading direction from animal/human faces, Step 2 decode clauses in order, Step 3 Luxor monument reveal + tap-any-sign breakdown.
   - `src/components/modes/ArcadeMode.tsx`: 60-Second Temple Blitz & 3-Heart Survival Streak with high scores.
   - `src/components/modes/FieldGuide.tsx`: Swipeable visual shape filters, sticky instant search, 1-tap `← / →` direction mirror toggle, and Pharaoh Cartouche Spotter cheat-sheet.
   - `src/App.tsx` & `src/main.tsx`: Mobile bottom nav + desktop top nav, hash routing, theme toggle, settings sheet.

---

## Verification Plan

1. **Automated Vitest Suite (`npm test`)**:
   - Validate all Gardiner codes & Unicode Egyptian Hieroglyph codepoints (`U+13000–U+1342F`) and verify every `QuadratNode` reference across all cards and inscriptions.
   - Test SM-2 scheduling transitions, interval previews, and tier unlock thresholds.
   - Test quiz distractor generation, Sign-Builder token shuffling, and `localStorage` persistence/recovery.
   - Test `QuadratRenderer` / `CartoucheFrame` RTL mirroring and tap-to-inspect interaction without hover.
2. **Production Build & Mobile Viewport Check (`npm run build` & `npm run preview`)**:
   - Confirm zero TypeScript/Vite build errors and bundled `.woff2` hieroglyph fonts under `./assets/`.
   - Verify mobile (`360×800`, `375×667`, `390×844`) and desktop layouts for zero horizontal overflow, thumb-reachable controls, crisp glyph rendering, and `localStorage` state survival across reloads.
