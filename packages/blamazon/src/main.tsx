import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import '../../../shared/styles.css';

// Blamazon — e-commerce simulator. Palette: Amazon oranges.

const NAV = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/cart', label: 'Cart', icon: '🛒' },
  { to: '/orders', label: 'Orders', icon: '📦' },
];

function TopBar() {
  return (
    <header className="sticky top-0 z-40 bg-[#131921] text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <NavLink to="/" className="text-2xl font-extrabold tracking-tight">
          <span className="text-white">bla</span>
          <span className="text-[var(--primary)]">maz</span>
          <span className="text-white">on</span>
        </NavLink>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                `min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive ? 'bg-white/10 text-[var(--primary)]' : 'text-white/90 hover:bg-white/10'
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
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-white/10 bg-[#131921] md:hidden"
    >
      {NAV.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          end={n.to === '/'}
          className={({ isActive }) =>
            `flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium ${
              isActive ? 'text-[var(--primary)]' : 'text-white/80'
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
      <p className="mt-2 text-[var(--text-secondary)]">Coming in Phase 3.</p>
    </div>
  );
}

function App() {
  return (
    // Design tokens for Blamazon (Amazon-inspired)
    <div
      style={
        {
          '--primary': '#FF9900',
          '--primary-hover': '#E88C00',
          '--bg': '#EAEDED',
          '--card-bg': '#FFFFFF',
          '--text': '#0F1111',
          '--text-secondary': '#565959',
          '--border': '#DDDDDD',
          '--deal': '#CC0C39',
          '--success': '#067D62',
        } as React.CSSProperties
      }
      className="min-h-screen bg-[var(--bg)] pb-16 md:pb-0"
    >
      <TopBar />
      <Routes>
        <Route path="/" element={<Placeholder title="Blamazon Home" />} />
        <Route path="/cart" element={<Placeholder title="Shopping Cart" />} />
        <Route path="/orders" element={<Placeholder title="Your Orders" />} />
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
