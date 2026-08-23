import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';

// ---------- localStorage hook ----------
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  const set = useCallback(
    (v: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const next = typeof v === 'function' ? (v as (p: T) => T)(prev) : v;
        try {
          localStorage.setItem(key, JSON.stringify(next));
        } catch {
          // storage full or unavailable — state still works for the session
        }
        return next;
      });
    },
    [key]
  );

  return [value, set] as const;
}

// ---------- Toast system ----------
interface ToastItem {
  id: number;
  message: string;
}

const ToastContext = createContext<(message: string) => void>(() => {});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const push = useCallback((message: string) => {
    const id = ++idRef.current;
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 2600);
  }, []);

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[100] flex flex-col items-center gap-2 px-4 md:bottom-8">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="toast-enter pointer-events-auto max-w-sm rounded-lg bg-neutral-900/95 px-4 py-3 text-sm font-medium text-white shadow-lg"
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

// ---------- Button ----------
type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] active:scale-[0.98]',
    secondary:
      'bg-[var(--btn-secondary-bg,var(--card-bg))] text-[var(--text)] border border-[var(--border)] hover:bg-black/5',
    danger: 'bg-[var(--deal,#CC0C39)] text-white hover:opacity-90',
    ghost: 'bg-transparent text-[var(--text-secondary)] hover:bg-black/5',
  };
  return (
    <button
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

// ---------- Card ----------
export function Card({
  className = '',
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl bg-[var(--card-bg)] shadow-[var(--shadow-sm)] transition-shadow duration-200 hover:shadow-[var(--shadow-md)] ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

// ---------- Badge ----------
export function Badge({
  color = 'neutral',
  className = '',
  children,
}: {
  color?: 'neutral' | 'accent' | 'success' | 'warning';
  className?: string;
  children: React.ReactNode;
}) {
  const colors = {
    neutral: 'bg-black/10 text-[var(--text-secondary)]',
    accent: 'bg-[var(--accent,#E4405F)]/10 text-[var(--accent,#E4405F)]',
    success: 'bg-[var(--success,#067D62)]/10 text-[var(--success,#067D62)]',
    warning: 'bg-amber-500/15 text-amber-700',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors[color]} ${className}`}
    >
      {children}
    </span>
  );
}

// ---------- Skeleton ----------
export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton rounded-lg bg-black/10 ${className}`} aria-hidden />;
}

// ---------- Spinner ----------
export function Spinner({ className = '' }: { className?: string }) {
  return (
    <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" fill="none" aria-label="Loading">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

// ---------- Modal ----------
export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="modal-enter w-full max-w-lg rounded-xl bg-[var(--card-bg)] p-5 shadow-[var(--shadow-lg)]"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[var(--text)]">{title}</h2>
            <button
              onClick={onClose}
              aria-label="Close"
              className="min-h-[44px] min-w-[44px] rounded-full p-2 text-[var(--text-secondary)] hover:bg-black/5"
            >
              ✕
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
