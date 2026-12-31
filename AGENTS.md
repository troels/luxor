# Project Guidelines (`AGENTS.md`)

## Publishing & Deployment (Auto-Authorized)

- **Publish without asking for confirmation**: Whenever you complete a user-requested feature, content update, or fix in this repository, you have standing permission to run tests (`npm test`), build the production bundle into `docs/` (`npm run build`), commit the changes (`git add -A && git commit ...`), and push directly to GitHub (`git push origin main`) without asking for permission first.
- **Direct branch publishing (`main` -> `/docs`)**:
  - `vite.config.ts` outputs the production static bundle straight into `docs/`.
  - GitHub Pages (`https://troels.github.io/luxor/`) is configured for classic branch publishing from `main` (`/docs`) with GitHub Actions disabled on the repository—do not add `.github/workflows/` files.
- **Keep `git push` prefix-matchable**: Always invoke `git push origin main` as its own standalone command (no `&&` chains, shell variables, or subshells) so CLI "Always allow" prefix approval runs unattended without re-prompting.

## Project & Epigraphic Conventions

- **Unicode verification**: Every hieroglyph in `src/data/signs.ts` must map to a verified Gardiner codepoint in the Unicode Egyptian Hieroglyphs block (`U+13000–U+1342F`), enforced by `npm test`.
- **Drills scope**: Drills (`src/components/modes/DrillSession.tsx`) must strictly test and draw distractors only from lesson cards the user has already passed (`isCardPassed`).
- **Mobile-first ergonomics**: Preserve `44px+` touch targets, thumb-zone mobile navigation, zero hover-only interactions, and `LTR ↔ RTL` mirroring (`scaleX(-1)`) on asymmetrical figures.
