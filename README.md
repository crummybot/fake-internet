# Fake Internet

Three safe, self-contained "fake" websites — **Fakebook**, **Blamazon**, **FoodSnatch** — built for family members with dementia/Alzheimer's. They simulate the look, feel, and dopamine loops of real social media / shopping / food delivery with **zero real money, zero ads, zero external links**.

**Live:** https://crummybot.github.io/fake-internet/

## Structure

- `index.html` + `packages/landing/` — portal page at repo root
- `packages/fakebook/` — social media simulator (`/fakebook/`)
- `packages/blamazon/` — e-commerce simulator (`/blamazon/`)
- `packages/foodsnatch/` — food delivery simulator (`/foodsnatch/`)
- `shared/` — shared UI components + design tokens
- `public/data/` — pre-generated JSON content (posts, products, menus)
- `public/images/` — AI-generated photos (profiles, products, food)
- `scripts/` — content generation, build verification, deploy

## Commands

```bash
npm install          # once
npm run dev          # dev server
npm run build        # type-check + build all 4 entry points to dist/
bash scripts/deploy.sh   # build + git subtree push to gh-pages branch
```

## Content pipeline

Images are generated with the image_gen tool (Gemini Flash Image). Node scripts in
`scripts/` generate the JSON data and an image manifest; images are generated from
the manifest and optimized to WebP before deploy.

## Safety

- No payments, no credentials, no tracking — state lives in `localStorage` only.
- Credit-card forms are decorative; nothing is captured or transmitted.
- Every link stays inside the fake-internet domain.

## Deploy layout

- `main` branch: source code
- `gh-pages` branch: build output only (pushed via `git subtree push --prefix dist origin gh-pages`)
