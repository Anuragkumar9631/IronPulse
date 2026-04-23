'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  {
    href: '/', label: 'Home',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    )
  },
  {
    href: '/exercises', label: 'Exercises',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 6.5h11M6.5 17.5h11M3 10h3.5M17.5 10H21M3 14h3.5M17.5 14H21" />
      </svg>
    )
  },
  {
    href: '/progress', label: 'Progress',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    )
  },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <>
      {/* Desktop top nav */}
      <header className="top-nav">
        <div className="top-nav__inner">
          <Link href="/" className="brand">
            <svg className="brand__dumbbell" width="44" height="28" viewBox="0 0 52 28" fill="none">
              <defs>
                <linearGradient id="dbGradNav" x1="0" y1="0" x2="52" y2="28" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F97316" />
                  <stop offset="100%" stopColor="#DC2626" />
                </linearGradient>
              </defs>
              <rect x="0"  y="3"  width="8" height="22" rx="3" fill="url(#dbGradNav)" />
              <rect x="8"  y="7"  width="5" height="14" rx="2" fill="url(#dbGradNav)" />
              <rect x="13" y="11" width="26" height="6"  rx="3" fill="url(#dbGradNav)" />
              <rect x="39" y="7"  width="5" height="14" rx="2" fill="url(#dbGradNav)" />
              <rect x="44" y="3"  width="8" height="22" rx="3" fill="url(#dbGradNav)" />
            </svg>
            <span className="brand__name">IronPulse</span>
          </Link>
          <nav className="top-nav__links">
            {NAV_ITEMS.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`top-nav__link${pathname === item.href ? ' top-nav__link--active' : ''}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav className="bottom-nav">
        {NAV_ITEMS.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={`bottom-nav__item${pathname === item.href ? ' bottom-nav__item--active' : ''}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </>
  )
}
