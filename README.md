# Medew Neter — Read the Hieroglyphs of Luxor

**Live Web App:** [https://troels.github.io/luxor/](https://troels.github.io/luxor/)

A mobile-first hieroglyphics memorization game and epigraphic monument decoder built specifically to help you read carved inscriptions on statues, obelisks, pylons, and temple walls in **Luxor** (Karnak, Luxor Temple, Deir el-Bahari, Medinet Habu, Colossi of Memnon, Valley of the Kings, and Luxor Museum).

Runs 100% client-side with bundled Egyptian Hieroglyphs typography (`@fontsource/noto-sans-egyptian-hieroglyphs`), `localStorage` spaced-repetition persistence, and automated static hosting on **GitHub Pages**.

---

## Features

- **7-Tier "Read Luxor Statues" Curriculum (~120 SRS Cards + 8 Full Monument Inscriptions)**
  1. **Uniliteral Alphabet** — 28 phonetic consonant signs & animal/human reading-direction cues
  2. **Core Monument Signs** — High-frequency biliterals, triliterals & determinatives (`ꜥnḫ`, `nfr`, `mꜣꜥt`, `ḫpr`, `wsr`, `stp`, `wꜣst` = Luxor, etc.)
  3. **Monumental Numbers** — Powers of 10 from `1` to `1,000,000` ("Millions of Years")
  4. **Royal Titles & Statue Formulae** — *King of Upper & Lower Egypt*, *Son of Ra*, *Lord of the Two Lands*, *Given all life, stability, and dominion like Ra forever*, *Hotep-di-nesu* offering prayer, *Karnak (Ipet-Sut)*
  5. **Gods of Luxor & Egypt** — Amun-Ra, Mut, Khonsu, Montu, Ptah, Osiris, Isis, Horus, Ra-Horakhty, Hathor, Thoth, Anubis, Sobek, Aten
  6. **Luxor Pharaoh Cartouches** — Throne (*Prenomen*) & Birth (*Nomen*) cartouches for **Ramesses II, Amenhotep III, Hatshepsut, Thutmose III, Tutankhamun, Seti I, Ramesses III, Horemheb, Thutmose I, Merenptah, and Alexander the Great** (with honorific transposition callouts & 2-second spotter clues!)
  7. **Luxor Statue & Obelisk Decoder** — Multi-clause inscriptions in vertical columns and mirrored Right-to-Left carvings
- **Anki-Style Spaced Repetition (SM-2)** — Guided 5-card new lessons + 4-button active recall grading (`Again`, `Hard`, `Good`, `Easy`) with interval previews
- **Mixed Quiz Drills & Tap-to-Assemble Sign Builder** — Glyph→Meaning, Meaning→Glyph 2×2 stone grid, and multi-sign royal phrase/cartouche assembly
- **Arcade Streak Challenge** — 60-Second Temple Blitz (combo multiplier) & 3-Life Survival Streak
- **On-Site Mobile Field Guide** — Pharaoh Cartouche Spotter, visual shape filters (*Birds*, *Crowns & Scepters*, *Animals*, etc.), and a **1-Tap `Wall LTR ↔ Wall RTL` Mirror Toggle** so signs match whichever side of a temple doorway you are facing!

---

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm test         # Run Vitest suite (dataset Unicode validation, SRS, RTL mirroring, UI)
npm run build    # Type-check and build portable static bundle into dist/
npm run deploy   # Build and deploy dist/ directly to the gh-pages branch
npm run preview  # Preview production build locally
```

---

## Deploying to GitHub Pages

This repository includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and uses relative asset paths (`base: './'`) plus hash navigation (`#/study`, `#/decoder`, `#/guide`) so it works automatically under any public GitHub Pages URL.

1. Push this repository to GitHub (default branch `main`).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` runs `npm test`, builds `dist/`, and publishes your live web app at `https://<your-username>.github.io/<repo-name>/`.
