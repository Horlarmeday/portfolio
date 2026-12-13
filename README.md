# Mahmud Ajao — Portfolio

Source for https://horlarmeday.github.io/portfolio/, built with React 19 and Vite on the [developerFolio](https://github.com/saadpasta/developerFolio) theme.

## Develop

```bash
npm install
npm run fetch:github   # optional: writes public/github.json for the Open Source section
npm run dev
```

`fetch:github` uses `GITHUB_TOKEN` when set to read pinned repositories; without it, it falls back to the most-starred public repositories. The token is only used at build time and is never shipped to the browser.

## Edit content

All content lives in `src/portfolio.js`. The GitHub username is in `src/data/github.js`. The résumé is `public/resume.pdf`.

## Checks

```bash
npm run lint
npm run format:check
npm run build && npm run preview
```

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`, which lints, fetches GitHub data, builds, scans the output for credentials and deploys to GitHub Pages. It also runs weekly to refresh the GitHub data. Pages must be set to **Source: GitHub Actions** in the repository settings.
