import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import '../../../shared/styles.css';

// Fakebook — social media simulator. Palette: Facebook blues.

const NAV = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/friends', label: 'Friends', icon: '👋' },
  { to: '/notifications', label: 'Notifications', icon: '🔔' },
  { to: '/profile', label: 'Profile', icon: '👤' },
];

function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--card-bg)] shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <NavLink to="/" className="text-2xl font-extrabold tracking-tight text-[var(--primary)]">
          fakebook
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
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-8 md:pb-12">
      <h1 className="text-2xl font-bold text-[var(--text)]">{title}</h1>
      <p className="mt-2 text-[var(--text-secondary)]">Coming in Phase 2.</p>
    </div>
  );
}

function App() {
  return (
    // Design tokens for Fakebook (Facebook-inspired)
    <div
      style={
        {
          '--primary': '#1877F2',
          '--primary-hover': '#166FE5',
          '--bg': '#F0F2F5',
          '--card-bg': '#FFFFFF',
          '--text': '#050505',
          '--text-secondary': '#65676B',
          '--border': '#CED0D4',
          '--positive': '#2A9D8F',
          '--accent': '#E4405F',
        } as React.CSSProperties
      }
      className="min-h-screen bg-[var(--bg)] pb-16 md:pb-0"
    >
      <TopBar />
      <Routes>
        <Route path="/" element={<Placeholder title="News Feed" />} />
        <Route path="/profile" element={<Placeholder title="My Profile" />} />
        <Route path="/friends" element={<Placeholder title="Friends" />} />
        <Route path="/notifications" element={<Placeholder title="Notifications" />} />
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
