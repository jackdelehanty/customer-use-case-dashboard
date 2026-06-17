import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navItems, opportunityProfile } from '../data/roadmap'

export function HeaderNav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="app-rail relative flex items-center justify-between gap-4 py-3">
        <a
          aria-label={`${opportunityProfile.customerName} and UiPath dashboard overview`}
          className="flex min-w-0 items-center gap-3"
          href="#overview"
          onClick={() => setMenuOpen(false)}
        >
          <span className="max-w-[9rem] truncate rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-950 sm:max-w-xs">
            {opportunityProfile.customerName}
          </span>
          <span className="h-9 w-px bg-slate-200" aria-hidden="true" />
          <span className="text-base font-semibold text-orange-600 sm:text-lg">UiPath</span>
          <span className="hidden border-l border-slate-200 pl-3 text-sm font-semibold text-slate-950 xl:inline">
            Opportunity Dashboard
          </span>
        </a>

        <div className="hidden shrink-0 items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="header-nav-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 xl:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="h-4 w-4" />
          ) : (
            <Menu aria-hidden="true" className="h-4 w-4" />
          )}
          Menu
        </button>

        {menuOpen && (
          <div
            id="header-nav-menu"
            className="absolute left-4 right-4 top-[calc(100%+0.5rem)] rounded-lg border border-slate-200 bg-white p-2 shadow-lg xl:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                className="block rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
