#!/usr/bin/env node
// Post-build step: flatten dist/packages/<app>/ -> dist/<app>/ and rewrite
// asset paths so GitHub Pages serves:
//   /fake-internet/            (landing)
//   /fake-internet/fakebook/   (Fakebook)
//   /fake-internet/blamazon/   (Blamazon)
//   /fake-internet/foodsnatch/ (FoodSnatch)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, '..', 'dist');
const packagesDir = path.join(dist, 'packages');

if (!fs.existsSync(packagesDir)) {
  console.error('dist/packages not found — run vite build first.');
  process.exit(1);
}

for (const app of fs.readdirSync(packagesDir)) {
  const src = path.join(packagesDir, app);
  if (!fs.statSync(src).isDirectory()) continue;
  const dest = path.join(dist, app);
  if (fs.existsSync(dest)) {
    fs.rmSync(dest, { recursive: true });
  }
  fs.renameSync(src, dest);

  // NOTE: no URL rewriting needed — Vite's base '/fake-internet/' already emits
  // absolute asset URLs (/fake-internet/assets/...), which are correct after
  // flattening since dist/assets lives at the gh-pages repo root.
  console.log(`flattened dist/${app}/`);
}

fs.rmdirSync(packagesDir);

// Verify required entry points
const required = [
  'index.html',
  'fakebook/index.html',
  'blamazon/index.html',
  'foodsnatch/index.html',
];
let ok = true;
for (const rel of required) {
  if (!fs.existsSync(path.join(dist, rel))) {
    console.error(`MISSING: dist/${rel}`);
    ok = false;
  }
}

// Landing page must reference assets with the GitHub Pages base prefix
const indexHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (/src="\/assets\//.test(indexHtml) || /href="\/assets\//.test(indexHtml)) {
  console.error('WARNING: landing index.html references unprefixed /assets/ — check base config');
  ok = false;
}
if (/\/src\//.test(indexHtml)) {
  console.error('WARNING: raw /src/ reference in dist/index.html');
  ok = false;
}

if (!ok) process.exit(1);
console.log('dist layout OK:', required.join(', '));
