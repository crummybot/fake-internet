#!/usr/bin/env node
// Fake Internet Progress Checker
// Usage: node scripts/check-progress.js  (run from repo root)
// Also used by the hourly cron wrapper ~/.hermes/scripts/run-progress-check.sh

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Resolve project root from this file's location (works regardless of cwd)
const projectRoot = path.join(__dirname, '..');

const phaseMarkers = {
  '0': path.join(projectRoot, 'phase-0.completed'),
  '1': path.join(projectRoot, 'phase-1.completed'),
  '2': path.join(projectRoot, 'phase-2.completed'),
  '3': path.join(projectRoot, 'phase-3.completed'),
  '4': path.join(projectRoot, 'phase-4.completed'),
  '5': path.join(projectRoot, 'phase-5.completed'),
  '6': path.join(projectRoot, 'phase-6.completed')
};

const phaseNames = [
  'Phase 0 Scaffolding',
  'Phase 1 Content Generation',
  'Phase 2 Fakebook',
  'Phase 3 Blamazon',
  'Phase 4 FoodSnatch',
  'Phase 5 Landing & Polish',
  'Phase 6 Cron & Extensibility'
];

function checkPhase(phaseNum) {
  return fs.existsSync(phaseMarkers[phaseNum]);
}

function main() {
  console.log('Fake Internet Project Status:');
  let allComplete = true;
  Object.keys(phaseMarkers).forEach((phase) => {
    const completed = checkPhase(phase);
    if (!completed) allComplete = false;
    const status = completed ? 'COMPLETE' : 'IN PROGRESS';
    console.log(`  ${phaseNames[phase]}: ${status}`);
  });
  if (allComplete) {
    console.log('ALL PHASES COMPLETE - Project deployed!');
  } else {
    console.log('Work in progress...');
  }
}

main();
