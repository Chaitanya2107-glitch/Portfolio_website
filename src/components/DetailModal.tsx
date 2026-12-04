import { useEffect } from 'react';
import type { AchievementItem, SkillNode } from '../data/portfolio';

export type InspectedItem =
  | { type: 'skill'; data: SkillNode }
  | { type: 'achievement'; data: AchievementItem };

interface DetailModalProps {
  item: InspectedItem | null;
  onClose: () => void;
}

export function DetailModal({ item, onClose }: DetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const isSkill = item.type === 'skill';
  const isSecondary = isSkill && item.data.status === 'IN PROGRESS';

  return (
    <div
      className="fixed inset-0 z-50 bg-surface/85 backdrop-blur-xs flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hud-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-surface-container border border-outline p-gutter-xl flex flex-col gap-gutter-md"
        onClick={(e) => e.stopPropagation()}
      >
        <span
          className={`pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 ${
            isSecondary ? 'border-secondary' : 'border-primary'
          }`}
          aria-hidden="true"
        />
        <span
          className={`pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 ${
            isSecondary ? 'border-secondary' : 'border-primary'
          }`}
          aria-hidden="true"
        />

        <div className="flex items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-sm">
          <div className="flex flex-col gap-1">
            <span
              className={`font-label text-label-md uppercase ${
                isSecondary ? 'text-secondary' : 'text-primary'
              }`}
            >
              {isSkill ? `${item.data.code} // ${item.data.category}` : `BADGE_${item.data.index} // ${item.data.category}`}
            </span>
            <h3 id="hud-modal-title" className="font-headline text-headline-md uppercase text-on-surface">
              {isSkill ? item.data.name : item.data.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-cursor="interactive"
            className="bg-surface border border-outline px-gutter-sm py-1 font-label text-label-md text-on-surface-variant hover:border-primary hover:text-primary uppercase whitespace-nowrap shrink-0"
          >
            [ESC] CLOSE
          </button>
        </div>

        <div className="flex items-center justify-between gap-gutter-sm">
          {isSkill ? (
            <>
              <span
                className={`px-gutter-xs py-0.5 font-label text-label-md uppercase border ${
                  isSecondary
                    ? 'bg-ember-tint border-secondary text-secondary'
                    : 'bg-acid-lime-tint border-primary text-primary'
                }`}
              >
                {item.data.status}
              </span>
              <div className="flex gap-1 w-28" aria-label={`Proficiency ${item.data.level} out of 4`}>
                {[1, 2, 3, 4].map((seg) => (
                  <span
                    key={seg}
                    className={`h-1.5 flex-1 ${
                      seg <= item.data.level
                        ? isSecondary
                          ? 'bg-secondary'
                          : 'bg-primary'
                        : 'bg-outline-variant'
                    }`}
                  />
                ))}
              </div>
            </>
          ) : (
            <>
              <span className="bg-acid-lime-tint border border-primary text-primary px-gutter-xs py-0.5 font-label text-label-md uppercase">
                VERIFIED CREDENTIAL
              </span>
              <span className="font-label text-label-md text-on-surface-variant uppercase">
                ISSUER: {item.data.issuer}
              </span>
            </>
          )}
        </div>

        <p className="text-body-md text-on-surface text-pretty">{item.data.summary}</p>

        {isSkill && (
          <div className="border-t border-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface-variant uppercase">ACTIVE FOCUS MODULES</span>
            <div className="flex flex-wrap gap-gutter-sm">
              {item.data.focusAreas.map((area) => (
                <span
                  key={area}
                  className="bg-surface border border-outline px-gutter-sm py-1 font-label text-label-md text-on-surface"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
