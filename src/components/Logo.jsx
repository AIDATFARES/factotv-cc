'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Gold F with a play-triangle middle arm on a green tile (same drawing as public/brand/factotv-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="12" fill="#1f5c3a" />
      <path d="M18 14h30v9H28v6h-10z" fill="#d4a21f" />
      <path d="M18 29h10v21H18z" fill="#d4a21f" />
      <path d="M33 31l15 8.5-15 8.5z" fill="#fbf8f1" />
    </svg>
  );
}

/** Facto TV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Facto TV — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Facto</span>
        <span className="mi-logo__sub">TV</span>
      </span>
    </Link>
  );
}
