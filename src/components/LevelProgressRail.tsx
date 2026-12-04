import { NAV_LEVELS } from '../data/portfolio';

interface LevelProgressRailProps {
  activeSectionId: string;
  activeLevelLabel: string;
}

const RAIL_ITEMS = [
  { id: 'boot', ariaLabel: 'Jump to Boot', isComms: false },
  ...NAV_LEVELS.map((n) => ({ id: n.id, ariaLabel: n.ariaLabel, isComms: n.accent === 'secondary' })),
];

export function LevelProgressRail({ activeSectionId, activeLevelLabel }: LevelProgressRailProps) {
  return (
    <aside
      aria-label="Scroll level progress"
      className="fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end gap-gutter-sm"
    >
      <span className="font-label text-label-md text-on-surface-variant mb-1 tabular-nums" id="hud-level-readout">
        {activeLevelLabel}
      </span>
      {RAIL_ITEMS.map((item) => {
        const active = activeSectionId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-level-dot={item.id}
            aria-label={item.ariaLabel}
            data-cursor="interactive"
            className={`w-2.5 h-6 border transition-colors ${
              active
                ? 'bg-primary border-primary'
                : item.isComms
                  ? 'bg-surface-container border-outline hover:border-secondary'
                  : 'bg-surface-container border-outline hover:border-primary'
            }`}
          />
        );
      })}
    </aside>
  );
}
