# Portfolio refresh: recover source, modernize, update content

Live site: https://horlarmeday.github.io/portfolio/ (repo `Horlarmeday/portfolio`, served from `master` root).

## Findings

- `master` holds only the CRA production build. The original source was recovered in full from the shipped source maps:
  46 app files (components, containers, `portfolio.js`, compiled CSS), 16 images (3 were inlined as base64), 2 fonts,
  and 4 Lottie animations (extracted from the bundle and mapped to Greeting / Skills / Proficiency / Contact).
- The app is the open-source **developerFolio** template (CRA, React 16 era, `apollo-boost`, `react-twitter-embed`). CRA is deprecated.
- Styles were authored in SCSS; only the compiled CSS is recoverable. The compiled CSS is used as-is.
- **Security:** a GitHub personal access token (`df18200d…c476`) is baked into the public bundle (`githubConvertedToken`).
  It is in git history too. **Owner action: revoke it.** The new build never sends a token to the browser.
- Bugs in the current site: the first work entry says "Borome Limited" with the Atix Lab logo and description, and its dates overlap the
  next entry; font preloads point to `/static/media/...` (missing the `/portfolio` base path, so they 404); the `og:image` points
  to the template author's site; the Twitter embed is broken by X API changes; the template author's blog, talk and podcast data is still in the source (hidden).

## Decisions (confirmed with owner)

- Keep the design and sections; modernize the toolchain.
- Content comes from the owner's current resume file.
- Source lives on `master`; a GitHub Actions workflow builds and deploys to Pages.

## Tasks

- [x] 1. **Restore source into repo** (S). Remove the old build artifacts from the root of `master`; add the recovered `src/`, assets, `public/` (favicons, manifest, robots).
      Accept: the repo contains source only, with no hashed build files.
- [x] 2. **Toolchain → Vite 8 + React 19** (deviation: React 19 instead of 18; `react-headroom` replaced, see review) (M). Convert `require()` image imports to ES imports, `process.env.REACT_APP_*` to build-time data,
      and CSS imports (unchanged); set `base: '/portfolio/'`; drop the CRA service worker (it caches stale versions); add ESLint + Prettier.
      Accept: `npm run build` succeeds with zero warnings; `npm run preview` renders every section at `/portfolio/`.
- [x] 3. **Remove dead/unsafe code** (S). Delete the Twitter section, template-author blog/talk/podcast data, and `apollo-boost`.
      Replace client-side GitHub GraphQL calls with a build-time script (`scripts/fetch-github.mjs`) that writes `profile.json`/pinned repos,
      using the Action's `GITHUB_TOKEN`, and ships no token. The GitHub sections hide themselves cleanly if the data is missing.
      Accept: grepping `dist/` for `token|Bearer|ghp_` finds nothing; the page works with and without fetched data.
- [x] 4. **Update content from resume** (M). Rewrite `portfolio.js`: greeting, résumé link, socials, skills, proficiency, experience (fix the Atix/Borome mix-up),
      projects, open source, education, contact. Add/replace logos as needed.
      Accept: every fact on the page traces to the resume or to the owner's confirmation; no template-author content remains.
- [x] 5. **SEO/meta fixes** (S). Correct font preload paths, own `og:image`/description, and a real `<meta name="description">`.
      Accept: no 404s in the network tab; OG tags point to the owner's assets.
- [~] 6. **Deploy pipeline** (S). Workflow written and validated; push and Pages setting await owner approval. Add `.github/workflows/deploy.yml` (build → `actions/deploy-pages`). Set Pages source to "GitHub Actions" (repo setting, owner action or `gh api`).
  Accept: a push to `master` deploys and the live URL serves the new build.
- [~] 7. **Verify** (S). Local production preview done; live-site check pending deploy. Run the production preview in a browser: click the nav links, dark-mode toggle, résumé button and project links; test mobile width;
  check that the console has no errors; run a Lighthouse pass. Then verify the live site after deploy.

## Review

### Summary of changes

- Source restored on branch `portfolio-refresh`: the 24 build artifacts were removed; favicons, manifest, robots and browserconfig moved to `public/`; and recovered components, CSS, images, fonts and Lottie files were added under `src/`.
- Toolchain: Vite 8, React 19, ESLint 10 (`no-console` enforced), Prettier. JSX files were renamed to `.jsx`; `require()` calls became ES imports.
- Dependencies replaced:
  - `react-reveal` → `components/reveal/Reveal.jsx` (IntersectionObserver; respects `prefers-reduced-motion`).
  - `react-headroom` (no React 19 support) → `useHideOnScroll` + sticky CSS.
  - `react-lottie` → `lottie-react` v3 `LottieSvg`, lazy-loaded; animations are served as URL assets, not bundled.
  - `react-easy-emoji` (its twemoji MaxCDN is dead) → native emoji.
  - Font Awesome CDN 5.13 → self-hosted `@fortawesome/fontawesome-free` 7 (brands + solid only).
  - Skill icons → Devicon SVGs via CSS mask (keeps the grey and purple-hover look; the old `fa-graphql` never existed in Font Awesome).
- Removed: `apollo-boost`, `react-twitter-embed`, the Twitter/Blogs/Talks/Podcast sections and their template-author data, and the CRA service worker.
- GitHub data: `scripts/fetch-github.mjs` runs at build time. It uses the Action's `GITHUB_TOKEN` for pinned repos, falls back to the top-starred repos, and writes `public/github.json`. The browser only fetches that static file.
- Content: `portfolio.js` was rewritten from the CV (7 roles, Selected Work incl. agent tooling, Built for Shopify, skills, contact). The résumé is published at `/portfolio/resume.pdf` (owner's choice).
- Bugs fixed beyond the plan:
  - The Contact email link was empty (`email_address` vs `emailAddress`).
  - The GitHub profile showed hireable as always "Yes".
  - The achievement card read the wrong data keys.
  - The theme toggle was out of sync with the OS dark preference; the theme now persists in `localStorage`.
  - The mobile menu now closes on link tap.
  - The Top button no longer reassigns `window.onscroll` on every render.
  - `window.open` spans became real `<a>` links (keyboard, middle-click; no null crash under popup blockers).
  - The Montserrat `@font-face` declared `woff` for a `.ttf`.
  - The LinkedIn URL was wrong (`/mahmud-ajao/71b5a0125`).
  - Manifest and browserconfig icon paths were missing the `/portfolio` base.
- Accessibility: section titles are now `h2` and cards `h3`, with UA sizes pinned so the look is unchanged; the grey text moved from `#868e96` to `#6a737d` (3.3:1 → 4.6:1); the mobile menu checkbox is focusable and labelled.

### Technical decisions

- Lottie: two animations take their colours from AE expressions, so `LottieLight` (no `eval`) renders them wrong. The SVG-only player is kept; its parse-time `EVAL` warning from `lottie-web` is filtered by exact module path in `vite.config.js`. The canvas and hybrid renderers are tree-shaken out (verified in the output).
- Companies without logos (Brunwig, Lybertine, Prismaspark) use an initials badge with a `bannerColor` from data; logo companies keep colorthief-extracted banners.
- `showGithubProfile` is false: the Contact section (phone, email, location) is richer than the GitHub profile card. The card code still works if it is switched on.
- Deploy workflow: lint, format check, fetch, build, credential grep of `dist`, then Pages. It runs on push to `master`, weekly (to refresh GitHub data) and on manual dispatch. Actions are pinned to current majors (checkout v7, setup-node v7, configure-pages v6, upload-pages-artifact v5, deploy-pages v5).

### Testing evidence

- `npm ci`, `npm run lint`, `npm run format:check` and `npm run build` all pass with zero warnings. Main JS is 302 kB (102 kB gzip); the Lottie player chunk (258 kB) is lazy.
- Playwright on `vite preview` at `/portfolio/`:
  - No console errors; all 25 requests return 200.
  - All sections render after scrolling (0 un-revealed).
  - The nav jump lands at 90px under the sticky header; the header hides on scroll down.
  - Dark mode toggles, persists across reload and keeps the toggle in sync.
  - At 390px the mobile menu opens, closes on link tap, and there is no horizontal overflow.
  - At 1440px the Contact animation renders.
  - `tel:`/`mailto:` hrefs are correct; `/portfolio/resume.pdf` serves `application/pdf`, byte-identical to the CV.
- With `github.json` removed, Open Source hides and there are no errors.
- `fetch-github` tested without a token (top-starred), with a valid token (5 pinned), with an invalid token (soft skip), and confirmed the token is not in the output.
- Lighthouse (mobile): Accessibility 100, Best Practices 100, SEO 100, Agentic Browsing 100.
- External links checked: the Shopify apps, Packagist, GitLab, X, Topclass and the Shopify BFS docs return 200; npm and Stack Overflow were verified via their APIs. `mkan-abuja.netlify.com` (404) and `borome.ng` (no response) were removed.

### Limitations / owner follow-ups

- **Revoke the leaked token** `df18200d…c476`. It remains in git history on `master`.
- Pages source must be switched to "GitHub Actions" for the workflow to deploy.
- No logos for Brunwig, Lybertine or Prismaspark: drop PNGs in `src/assets/images` and set `companylogo`.
- Proficiency percentages (90/60/80) are the owner's original self-ratings; the CV has no equivalent.
- Removed from the old site: the Facebook link, the MKAN and Borome project cards (dead links), and the Twitter embed.
- Pinned repos shown include `multi-tenant-invoicing-vulnerable` and `test-suite`; change pins on GitHub to change the section.
- The "Open Source" nav link stays visible even when the GitHub data is unavailable (the section itself hides).
