import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import '../../../shared/styles.css';

// Landing portal — links to the three fake sites.
// Deployed at /fake-internet/ (GitHub Pages root of the repo).

const sites = [
  {
    name: 'Fakebook',
    tagline: 'Keep up with friends and family',
    href: './fakebook/',
    color: '#1877F2',
    emoji: '👥',
  },
  {
    name: 'Blamazon',
    tagline: 'Shop deals from the comfort of home',
    href: './blamazon/',
    color: '#FF9900',
    emoji: '🛒',
  },
  {
    name: 'FoodSnatch',
    tagline: 'Your favorite food, delivered fast',
    href: './foodsnatch/',
    color: '#FF3008',
    emoji: '🍜',
  },
];

function App() {
  return (
    <main className="min-h-screen bg-slate-900 text-white">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 py-16">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
          Welcome to
        </p>
        <h1 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
          The Fake Internet
        </h1>
        <p className="mt-4 max-w-md text-center text-slate-300">
          Three friendly apps for browsing, shopping, and ordering — just for fun.
        </p>

        <div className="mt-12 grid w-full gap-5 sm:grid-cols-3">
          {sites.map((s) => (
            <Link
              key={s.name}
              to={s.href}
              className="hover-lift group flex min-h-[44px] flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-sm"
            >
              <span
                className="flex h-16 w-16 items-center justify-center rounded-full text-3xl"
                style={{ backgroundColor: `${s.color}22`, color: s.color }}
              >
                {s.emoji}
              </span>
              <span className="mt-4 text-xl font-bold" style={{ color: s.color }}>
                {s.name}
              </span>
              <span className="mt-1 text-sm text-slate-300">{s.tagline}</span>
              <span
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold opacity-80 transition-opacity group-hover:opacity-100"
                style={{ color: s.color }}
              >
                Open <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>

        <footer className="mt-16 text-xs text-slate-500">
          A private family playground. Nothing here costs money.
        </footer>
      </div>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
        <Route path="*" element={<App />} />
      </Routes>
    </HashRouter>
  </React.StrictMode>
);
