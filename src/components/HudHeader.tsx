import { useState } from 'react';
import { NAV_LEVELS } from '../data/portfolio';

interface HudHeaderProps {
  activeSectionId: string;
}

export function HudHeader({ activeSectionId }: HudHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-30 bg-surface border-b border-outline-variant">
      {/* Desktop & Tablet Header */}
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-14 md:h-16 flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
        <a
          href="#boot"
          onClick={() => setDrawerOpen(false)}
          className="flex items-center gap-gutter-xs md:gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary whitespace-nowrap shrink-0"
          data-cursor="interactive"
        >
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 bg-primary inline-block" aria-hidden="true" />
          <span className="font-headline text-title-lg uppercase tracking-tight text-on-surface group-hover:text-primary transition-colors duration-press-snap">
            CHAITANYA S
          </span>
          <span className="font-label text-label-md text-on-surface-variant hidden xl:inline">
            // AI_ML_UNIT
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Level navigation" className="hidden md:flex items-center gap-gutter-md lg:gap-gutter-lg">
          {NAV_LEVELS.map((item) => {
            const isActive = activeSectionId === item.id;
            const isComms = item.accent === 'secondary';
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-cursor="interactive"
                className={`font-label text-label-md uppercase transition-colors duration-press-snap whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-primary underline underline-offset-4'
                    : isComms
                      ? 'text-secondary hover:text-primary'
                      : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.navLabel}
              </a>
            );
          })}
        </nav>

        {/* Mobile HUD Drawer Toggle */}
        <button
          id="mobile-menu-btn"
          type="button"
          aria-expanded={drawerOpen}
          aria-controls="mobile-hud-drawer"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="md:hidden bg-surface-container border border-outline px-gutter-sm py-1.5 min-h-[40px] font-label text-label-md text-primary uppercase whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
        >
          {drawerOpen ? 'HUD // CLOSE' : 'HUD // MENU'}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <nav
          id="mobile-hud-drawer"
          aria-label="Mobile level navigation"
          className="md:hidden bg-surface-container border-t border-outline-variant px-gutter-md py-gutter-md grid grid-cols-2 gap-gutter-sm"
        >
          {NAV_LEVELS.map((item) => {
            const isComms = item.accent === 'secondary';
            const isActive = activeSectionId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setDrawerOpen(false)}
                className={`font-label text-label-md uppercase py-2 min-h-[44px] flex items-center ${
                  isComms ? 'col-span-2 text-secondary' : isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.mobileNavLabel}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
