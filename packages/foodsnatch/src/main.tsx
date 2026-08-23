import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import '../../../shared/styles.css';

// FoodSnatch — food delivery simulator. Palette: DoorDash reds.

const NAV = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/orders', label: 'Orders', icon: '🧾' },
  { to: '/account', label: 'Account', icon: '👤' },
];

function TopBar() {
  return (
    <header className="sticky top-0 z-40 bg-[var(--card-bg)] shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <NavLink to="/" className="text-2xl font-extrabold tracking-tight text-[var(--primary)]">
          foodsnatch
        </NavLink>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                `min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[var(--primary)]/10 text-[var(--primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-black/5'
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function BottomNav() {
  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-[var(--border)] bg-[var(--card-bg)] md:hidden"
    >
      {NAV.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          end={n.to === '/'}
          className={({ isActive }) =>
            `flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium ${
              isActive ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)]'
            }`
          }
        >
          <span aria-hidden className="text-lg leading-none">{n.icon}</span>
          {n.label}
        </NavLink>
      ))}
    </nav>
  );
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-8 md:pb-12">
      <h1 className="text-2xl font-bold text-[var(--text)]">{title}</h1>
      <p className="mt-2 text-[var(--text-secondary)]">Coming in Phase 4.</p>
    </div>
  );
}

function App() {
  return (
    // Design tokens for FoodSnatch (DoorDash-inspired)
    <div
      style={
        {
          '--primary': '#FF3008',
          '--primary-hover': '#E02A07',
          '--bg': '#F5F5F5',
          '--card-bg': '#FFFFFF',
          '--text': '#1C1C1C',
          '--text-secondary': '#6B6B6B',
          '--border': '#E8E8E8',
          '--rating': '#FF9500',
          '--delivery': '#31B057',
        } as React.CSSProperties
      }
      className="min-h-screen bg-[var(--bg)] pb-16 md:pb-0"
    >
      <TopBar />
      <Routes>
        <Route path="/" element={<Placeholder title="FoodSnatch Home" />} />
        <Route path="/orders" element={<Placeholder title="Your Orders" />} />
        <Route path="/account" element={<Placeholder title="Account" />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Routes>
      <BottomNav />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
