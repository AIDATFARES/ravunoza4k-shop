'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Dark "R" on a sunflower tile (same drawing as public/brand/ravunoza4k-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="14" fill="#f5c518" />
      <path d="M22 48V16h13a9.5 9.5 0 0 1 0 19H22M33 35l11 13" stroke="#101c1e" strokeWidth="6" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

/** Ravunoza4K logo → homepage (on the homepage it scrolls back to the top). */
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
    <Link href="/" className="mi-logo" aria-label="Ravunoza4K, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Ravunoza</span>
        <span className="mi-logo__sub">4K</span>
      </span>
    </Link>
  );
}
