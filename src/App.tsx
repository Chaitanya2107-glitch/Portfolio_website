/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { DecodeHeading } from './components/DecodeHeading';
import { DetailModal, type InspectedItem } from './components/DetailModal';
import { HudCursor } from './components/HudCursor';
import { HudHeader } from './components/HudHeader';
import { HudTilt } from './components/HudTiltCard';
import { InteractiveBackdropCanvas } from './components/InteractiveBackdropCanvas';
import { LevelProgressRail } from './components/LevelProgressRail';
import { SectionBackdrop } from './components/SectionBackdrop';
import {
  ACHIEVEMENTS,
  DIRECT_LINKS,
  EDUCATION_LOG,
  IN_PROGRESS_SKILLS,
  PROFILE_BIO,
  PROFILE_CHIPS,
  QUESTS,
  TELEMETRY_ROWS,
  UNLOCKED_SKILLS,
} from './data/portfolio';
import { useCursorParallax } from './hooks/useCursorParallax';
import { downloadResumePdf } from './utils/pdfGenerator';

interface TransmissionRecord {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

const SECTION_LEVELS: Record<string, string> = {
  boot: 'LVL 00',
  profile: 'LVL 01',
  education: 'LVL 02',
  skills: 'LVL 03',
  quests: 'LVL 04',
  achievements: 'LVL 05',
  resume: 'LVL 06',
  comms: 'LVL 07',
};

function MangaPanelDivider({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="relative h-6 -my-4 md:-my-12 pointer-events-none select-none overflow-hidden" aria-hidden="true">
      <div
        className={`h-full w-full border-y border-outline-variant bg-surface-container/60 ${
          reverse ? 'manga-panel-cut-rev' : 'manga-panel-cut'
        }`}
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 font-label text-label-sm text-outline opacity-60">
        // PANEL_SLICE
      </span>
    </div>
  );
}

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('boot');
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({ boot: true });
  const [expandedQuests, setExpandedQuests] = useState<Record<string, boolean>>({});
  const [inspectedItem, setInspectedItem] = useState<InspectedItem | null>(null);
  const [resumeStatus, setResumeStatus] = useState<string | null>(null);
  const [impactFlashKey, setImpactFlashKey] = useState<number>(0);

  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [lastTransmission, setLastTransmission] = useState<TransmissionRecord | null>(null);

  const skillsTrackRef = useRef<HTMLDivElement>(null);
  const parallax = useCursorParallax();

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    if (!('IntersectionObserver' in window)) {
      const allVisible: Record<string, boolean> = {};
      sections.forEach((sec) => {
        allVisible[sec.id] = true;
      });
      setVisibleSections(allVisible);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setVisibleSections((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            setActiveSectionId(id);
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const triggerImpactFlash = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;
    setImpactFlashKey((k) => k + 1);
  };

  const toggleQuest = (id: string) => {
    triggerImpactFlash();
    setExpandedQuests((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const panSkillsTrack = (delta: number) => {
    const track = skillsTrackRef.current;
    if (!track) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: delta, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const handleResumeDownload = () => {
    triggerImpactFlash();
    downloadResumePdf();
    setResumeStatus('[OK] CHAITANYA_S_RESUME.PDF compiled and download initiated.');
  };

  const handleCommsSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    triggerImpactFlash();
    const record: TransmissionRecord = {
      id: `TX-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      name: formName.trim(),
      email: formEmail.trim(),
      message: formMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setLastTransmission(record);
    setFormName('');
    setFormEmail('');
    setFormMessage('');
  };

  const activeLevelLabel = SECTION_LEVELS[activeSectionId] ?? 'LVL 00';

  return (
    <>
      <HudCursor />

      {/* Background Grid, Interactive Code Rain + Cursor Speed Lines, & Scanline Layer */}
      <div className="fixed inset-0 pointer-events-none hud-grid-bg opacity-60 z-0" aria-hidden="true" />
      <InteractiveBackdropCanvas />
      <div className="fixed inset-0 pointer-events-none hud-scanlines z-40" aria-hidden="true" />

      {/* Brief Manga Impact-Frame Inversion Flash on major action */}
      {impactFlashKey > 0 && (
        <div
          key={impactFlashKey}
          className="fixed inset-0 pointer-events-none z-50 bg-on-surface mix-blend-difference impact-flash-active"
          aria-hidden="true"
        />
      )}

      <HudHeader activeSectionId={activeSectionId} />

      <LevelProgressRail activeSectionId={activeSectionId} activeLevelLabel={activeLevelLabel} />

      <main className="relative z-10 min-h-screen max-w-7xl mx-auto px-gutter-md md:px-gutter-lg pt-20 md:pt-24 pb-16 md:pb-24 flex flex-col gap-12 md:gap-24">
        {/* LVL 00 // SYSTEM BOOT & HERO */}
        <section id="boot" data-level="LVL 00" className="relative md:pt-8 md:pb-12 md:border-b md:border-outline-variant">
          <SectionBackdrop variant="boot" parallax={parallax} />

          <div className="relative z-10 bg-surface-container/90 border border-outline p-gutter-lg md:p-gutter-xl">
            {/* Corner Reticles */}
            <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 md:w-4 md:h-4 border-t-2 border-l-2 border-primary" aria-hidden="true" />
            <span className="pointer-events-none absolute top-0 right-0 hidden md:block w-4 h-4 border-t-2 border-r-2 border-primary" aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-0 left-0 hidden md:block w-4 h-4 border-b-2 border-l-2 border-primary" aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 md:w-4 md:h-4 border-b-2 border-r-2 border-primary" aria-hidden="true" />

            {/* Desktop Boot Sequence Terminal Log */}
            <div className="hidden md:flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md mb-gutter-xl">
              <div className="flex flex-col gap-gutter-xs font-label text-label-md">
                <span className="text-primary">[BOOT_SEQ] INITIALIZING CHAITANYA_OS // B.TECH CSE (AI/ML)</span>
                <span className="text-on-surface-variant">
                  &gt; MOUNTING: PLAYER_PROFILE, MISSION_LOG, SKILL_TREE, QUEST_BOARD ...{' '}
                  <span className="text-primary">OK</span>
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span role="status" aria-label="System online" className="inline-block w-2.5 h-2.5 bg-primary" />
                <span className="font-label text-label-md text-primary uppercase">SYS.ONLINE</span>
              </div>
            </div>

            {/* Mobile Boot Header */}
            <div className="flex md:hidden items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm mb-gutter-md">
              <span className="font-label text-label-md text-primary uppercase">[BOOT_SEQ] OK</span>
              <span className="font-label text-label-md text-secondary uppercase">LVL 00</span>
            </div>

            {/* Display Name & Hero Copy */}
            <div className="flex flex-col gap-gutter-md md:gap-gutter-lg">
              <span className="hidden md:inline font-label text-label-lg text-secondary uppercase tracking-widest">
                LVL 00 // SYSTEM BOOT
              </span>
              <DecodeHeading
                as="h1"
                text="CHAITANYA S"
                prefix="root@chaitanya:~$ ./boot_unit --ai-ml"
                statusTag="[ OK ]"
                isVisible={Boolean(visibleSections.boot)}
                className="text-display-lg-mobile md:text-display-lg uppercase text-on-surface"
              />
              <p className="font-label text-label-md md:text-label-lg text-on-surface-variant max-w-4xl">
                Aspiring Developer | Hackathon Runner-Up | Student Mentor | Lead Vocalist
              </p>

              {/* Segmented Boot Progress Bar */}
              <div className="hidden md:flex items-center gap-gutter-xs max-w-md pt-gutter-xs" aria-hidden="true">
                <span className="h-2 flex-1 bg-primary" />
                <span className="h-2 flex-1 bg-primary" />
                <span className="h-2 flex-1 bg-primary" />
                <span className="h-2 flex-1 bg-primary" />
                <span className="h-2 flex-1 bg-primary" />
                <span className="h-2 flex-1 bg-secondary" />
                <span className="h-2 flex-1 bg-outline-variant" />
                <span className="h-2 flex-1 bg-outline-variant" />
              </div>

              {/* Primary Hero CTAs */}
              <div className="flex flex-col md:flex-row md:flex-wrap md:items-center gap-gutter-sm md:gap-gutter-md pt-gutter-xs md:pt-gutter-md">
                <a
                  href="#quests"
                  data-cursor="interactive"
                  onClick={triggerImpactFlash}
                  className="hud-chamfer w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary py-3 md:py-4 md:px-gutter-xl font-label text-label-lg uppercase transition-colors duration-press-snap ease-press-snap hover:bg-on-surface active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary whitespace-nowrap shrink-0"
                >
                  <span>VIEW PROJECTS</span>
                </a>

                <a
                  href="#resume"
                  data-cursor="interactive"
                  className="hud-chamfer w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm bg-surface text-on-surface border border-outline py-3 md:py-4 md:px-gutter-xl font-label text-label-lg uppercase transition-colors duration-press-snap ease-press-snap hover:border-secondary hover:text-secondary active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
                >
                  <span>DOWNLOAD RESUME</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <MangaPanelDivider />

        {/* LVL 01 // PLAYER PROFILE */}
        <section
          id="profile"
          data-level="LVL 01"
          className={`relative level-reveal flex flex-col gap-gutter-md md:gap-gutter-lg ${
            visibleSections.profile ? 'is-visible' : ''
          }`}
        >
          <SectionBackdrop variant="profile" parallax={parallax} />

          <div className="relative z-10 flex items-end justify-between border-b border-outline-variant pb-gutter-xs md:pb-gutter-sm">
            <div>
              <span className="font-label text-label-md text-primary uppercase">LVL 01 // ABOUT</span>
              <DecodeHeading
                text="PLAYER PROFILE"
                prefix="> ACCESSING_PROFILE..."
                statusTag="[ OK ]"
                isVisible={Boolean(visibleSections.profile)}
                className="text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface mt-1"
              />
            </div>
            <span className="hidden md:inline font-label text-label-md text-on-surface-variant">
              COORD: 12.9716 N // 77.5946 E
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            {/* Character Select Bio Panel */}
            <HudTilt className="lg:col-span-8 relative bg-surface-container/90 border border-outline p-gutter-md md:p-gutter-xl flex flex-col justify-between gap-gutter-md md:gap-gutter-lg">
              <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-0 right-0 hidden md:block w-3 h-3 border-b-2 border-r-2 border-primary" aria-hidden="true" />

              <div className="flex flex-col gap-gutter-md">
                <div className="hidden md:flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-secondary uppercase">UNIT BIO // ACTIVE DOSSIER</span>
                  <span className="font-label text-label-md text-primary uppercase">CLASS: B.TECH CSE (AI/ML)</span>
                </div>
                <p className="text-body-md md:text-body-lg text-on-surface max-w-prose text-pretty">
                  {PROFILE_BIO}
                </p>
              </div>

              {/* Stat Chips Row */}
              <div className="flex flex-wrap items-center gap-gutter-sm md:gap-gutter-md pt-gutter-sm md:pt-gutter-md border-t border-outline-variant">
                {PROFILE_CHIPS.map((chip) => (
                  <span
                    key={chip.label}
                    className={`inline-flex items-center gap-gutter-sm bg-surface border border-outline px-gutter-sm md:px-gutter-md py-1 md:py-gutter-xs font-label text-label-md ${chip.colorClass} uppercase`}
                  >
                    <span className={`hidden md:inline-block w-2 h-2 ${chip.dotClass}`} aria-hidden="true" />
                    <span>{chip.label}</span>
                  </span>
                ))}
              </div>
            </HudTilt>

            {/* Tactical Telemetry Card */}
            <aside className="lg:col-span-4 bg-surface-container/90 border border-outline p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-label text-label-md text-primary uppercase">CHARACTER TELEMETRY</span>
                <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md font-label text-label-md">
                  {TELEMETRY_ROWS.map((row) => (
                    <div key={row.label} className="flex justify-between gap-gutter-sm">
                      <span className="text-on-surface-variant">{row.label}</span>
                      <span className={`${row.valueClass} text-right`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant uppercase">
                  SYS.READY // HANDS-ON MODE
                </span>
                <div className="flex items-center gap-gutter-xs" aria-hidden="true">
                  <span className="h-1.5 flex-1 bg-primary" />
                  <span className="h-1.5 flex-1 bg-primary" />
                  <span className="h-1.5 flex-1 bg-primary" />
                  <span className="h-1.5 flex-1 bg-secondary" />
                </div>
              </div>
            </aside>
          </div>
        </section>

        <MangaPanelDivider reverse />

        {/* LVL 02 // MISSION LOG (EDUCATION) */}
        <section
          id="education"
          data-level="LVL 02"
          className={`relative level-reveal flex flex-col gap-gutter-md md:gap-gutter-lg ${
            visibleSections.education ? 'is-visible' : ''
          }`}
        >
          <SectionBackdrop variant="education" parallax={parallax} />

          <div className="relative z-10 flex items-end justify-between border-b border-outline-variant pb-gutter-xs md:pb-gutter-sm">
            <div>
              <span className="font-label text-label-md text-primary uppercase">LVL 02 // EDUCATION</span>
              <DecodeHeading
                text="MISSION LOG"
                prefix="root@chaitanya:~$ cat /var/log/edu.log"
                statusTag="[ OK ]"
                isVisible={Boolean(visibleSections.education)}
                className="text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface mt-1"
              />
            </div>
            <span className="hidden md:inline font-label text-label-md text-on-surface-variant">
              TIMELINE // 02 ENTRIES
            </span>
          </div>

          <div className="relative z-10 pl-5 md:pl-8 border-l-2 border-outline flex flex-col gap-gutter-md md:gap-gutter-lg">
            {EDUCATION_LOG.map((entry) => (
              <HudTilt
                key={entry.id}
                className="relative bg-surface-container/90 border border-outline p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs md:gap-gutter-sm"
              >
                <span
                  className={`absolute -left-7 md:-left-10 top-5 md:top-6 w-3 h-3 md:w-4 md:h-4 border-2 ${
                    entry.isCurrent ? 'bg-primary border-surface' : 'bg-surface-container border-outline'
                  }`}
                  aria-hidden="true"
                />
                {/* Desktop Status Row */}
                <div className="hidden md:flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span
                    className={`font-label text-label-md px-gutter-sm py-gutter-xs uppercase border ${
                      entry.isCurrent
                        ? 'bg-acid-lime-tint border-primary text-primary'
                        : 'bg-surface border-outline text-on-surface-variant'
                    }`}
                  >
                    {entry.status}
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant">{entry.id}</span>
                </div>

                {/* Mobile Status Label */}
                <span
                  className={`md:hidden font-label text-label-md uppercase ${
                    entry.isCurrent ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {entry.mobileStatus}
                </span>

                <h3 className="font-headline text-title-lg md:text-headline-md uppercase text-on-surface md:mt-1">
                  {entry.degree}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  <span className="hidden md:inline">{entry.description}</span>
                  <span className="md:hidden">{entry.mobileInstitution}</span>
                </p>
              </HudTilt>
            ))}
          </div>
        </section>

        <MangaPanelDivider />

        {/* LVL 03 // SKILL TREE */}
        <section
          id="skills"
          data-level="LVL 03"
          className={`relative level-reveal flex flex-col gap-gutter-md md:gap-gutter-lg ${
            visibleSections.skills ? 'is-visible' : ''
          }`}
        >
          <SectionBackdrop variant="skills" parallax={parallax} />

          <div className="relative z-10 flex items-end justify-between border-b border-outline-variant pb-gutter-xs md:pb-gutter-sm">
            <div>
              <span className="font-label text-label-md text-primary uppercase">LVL 03 // TECHNICAL ARSENAL</span>
              <DecodeHeading
                text="SKILL TREE"
                prefix="> LOADING_SKILL_MATRIX..."
                statusTag="[ OK ]"
                isVisible={Boolean(visibleSections.skills)}
                className="text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface mt-1"
              />
            </div>
            <div className="hidden md:flex items-center gap-gutter-sm">
              <button
                type="button"
                id="skills-scroll-left"
                onClick={() => panSkillsTrack(-240)}
                className="bg-surface-container border border-outline px-gutter-md py-gutter-xs font-label text-label-md text-on-surface hover:border-primary hover:text-primary transition-colors whitespace-nowrap shrink-0"
                data-cursor="interactive"
                aria-label="Scroll skills left"
              >
                &lt; PAN
              </button>
              <button
                type="button"
                id="skills-scroll-right"
                onClick={() => panSkillsTrack(240)}
                className="bg-surface-container border border-outline px-gutter-md py-gutter-xs font-label text-label-md text-on-surface hover:border-primary hover:text-primary transition-colors whitespace-nowrap shrink-0"
                data-cursor="interactive"
                aria-label="Scroll skills right"
              >
                PAN &gt;
              </button>
            </div>
          </div>

          {/* Desktop Horizontal Skill Track */}
          <div id="skills-track" ref={skillsTrackRef} className="relative z-10 hidden md:flex flex-col gap-gutter-xl overflow-x-auto pb-gutter-sm">
            {/* Group 1: Unlocked */}
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-2.5 h-2.5 bg-primary inline-block" aria-hidden="true" />
                <h3 className="font-label text-label-lg text-primary uppercase">CORE INVENTORY // UNLOCKED</h3>
              </div>
              <div className="grid grid-cols-5 gap-gutter-md min-w-[960px]">
                {UNLOCKED_SKILLS.map((skill) => (
                  <HudTilt
                    key={skill.code}
                    data-cursor="card"
                    data-cursor-text="VIEW"
                    onClick={() => setInspectedItem({ type: 'skill', data: skill })}
                    className="bg-surface-container/90 border border-outline p-gutter-lg flex flex-col justify-between gap-gutter-md cursor-pointer hover:border-primary transition-colors"
                  >
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="font-label text-label-md text-on-surface-variant">{skill.code}</span>
                      <span
                        role="status"
                        className="bg-acid-lime-tint border border-primary text-primary px-gutter-xs py-0.5 font-label text-label-md uppercase whitespace-nowrap"
                      >
                        {skill.status}
                      </span>
                    </div>
                    <h4 className="font-headline text-title-lg uppercase text-on-surface">{skill.name}</h4>
                    <div className="flex gap-1" aria-hidden="true">
                      <span className="h-1.5 flex-1 bg-primary" />
                      <span className="h-1.5 flex-1 bg-primary" />
                      <span className="h-1.5 flex-1 bg-primary" />
                      <span className="h-1.5 flex-1 bg-primary" />
                    </div>
                  </HudTilt>
                ))}
              </div>
            </div>

            {/* Group 2: Currently Leveling Up */}
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-2.5 h-2.5 bg-secondary inline-block" aria-hidden="true" />
                <h3 className="font-label text-label-lg text-secondary uppercase">
                  CURRENTLY LEVELING UP // IN PROGRESS
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-gutter-md">
                {IN_PROGRESS_SKILLS.map((skill) => (
                  <HudTilt
                    key={skill.code}
                    data-cursor="card"
                    data-cursor-text="VIEW"
                    onClick={() => setInspectedItem({ type: 'skill', data: skill })}
                    className="bg-surface-container/90 border border-outline p-gutter-lg flex flex-col justify-between gap-gutter-md cursor-pointer hover:border-secondary transition-colors"
                  >
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="font-label text-label-md text-on-surface-variant">{skill.code}</span>
                      <span
                        role="status"
                        className="bg-ember-tint border border-secondary text-secondary px-gutter-xs py-0.5 font-label text-label-md uppercase whitespace-nowrap"
                      >
                        {skill.status}
                      </span>
                    </div>
                    <h4 className="font-headline text-title-lg uppercase text-on-surface">{skill.name}</h4>
                    <div className="flex gap-1" aria-hidden="true">
                      <span className="h-1.5 flex-1 bg-secondary" />
                      <span className="h-1.5 flex-1 bg-secondary" />
                      <span className="h-1.5 flex-1 bg-outline-variant" />
                      <span className="h-1.5 flex-1 bg-outline-variant" />
                    </div>
                  </HudTilt>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Stacked Skill Lists */}
          <div className="relative z-10 flex md:hidden flex-col gap-gutter-md">
            <span className="font-label text-label-md text-primary uppercase">UNLOCKED</span>
            <div className="grid grid-cols-1 gap-gutter-sm">
              {UNLOCKED_SKILLS.map((skill) => (
                <button
                  key={skill.code}
                  type="button"
                  onClick={() => setInspectedItem({ type: 'skill', data: skill })}
                  className="w-full text-left bg-surface-container/90 border border-outline p-gutter-md flex items-center justify-between gap-gutter-sm hover:border-primary transition-colors"
                >
                  <span className="font-headline text-title-lg uppercase text-on-surface">{skill.name}</span>
                  <span className="bg-acid-lime-tint border border-primary text-primary px-gutter-xs py-0.5 font-label text-label-md uppercase whitespace-nowrap shrink-0">
                    {skill.status}
                  </span>
                </button>
              ))}
            </div>

            <span className="font-label text-label-md text-secondary uppercase pt-gutter-xs">
              CURRENTLY LEVELING UP
            </span>
            <div className="grid grid-cols-1 gap-gutter-sm">
              {IN_PROGRESS_SKILLS.map((skill) => (
                <button
                  key={skill.code}
                  type="button"
                  onClick={() => setInspectedItem({ type: 'skill', data: skill })}
                  className="w-full text-left bg-surface-container/90 border border-outline p-gutter-md flex items-center justify-between gap-gutter-sm hover:border-secondary transition-colors"
                >
                  <span className="font-headline text-title-lg uppercase text-on-surface">{skill.name}</span>
                  <span className="bg-ember-tint border border-secondary text-secondary px-gutter-xs py-0.5 font-label text-label-md uppercase whitespace-nowrap shrink-0">
                    {skill.status}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <MangaPanelDivider reverse />

        {/* LVL 04 // QUEST BOARD (PROJECTS) */}
        <section
          id="quests"
          data-level="LVL 04"
          className={`relative level-reveal flex flex-col gap-gutter-md md:gap-gutter-lg ${
            visibleSections.quests ? 'is-visible' : ''
          }`}
        >
          <SectionBackdrop variant="quests" parallax={parallax} />

          <div className="relative z-10 flex items-end justify-between border-b border-outline-variant pb-gutter-xs md:pb-gutter-sm">
            <div>
              <span className="font-label text-label-md text-primary uppercase">LVL 04 // PROJECTS &amp; HACKATHONS</span>
              <DecodeHeading
                text="QUEST BOARD"
                prefix="root@chaitanya:~$ ls -la ./quests"
                statusTag="[ OK ]"
                isVisible={Boolean(visibleSections.quests)}
                className="text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface mt-1"
              />
            </div>
            <span className="hidden md:inline font-label text-label-md text-on-surface-variant">
              CLICK CARD TO EXPAND BRIEF
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
            {QUESTS.map((quest) => {
              const isExpanded = Boolean(expandedQuests[quest.id]);
              const isPrimary = quest.accent === 'primary';
              const isSecondary = quest.accent === 'secondary';

              const hoverBorderClass = isPrimary ? 'hover:border-primary' : 'hover:border-secondary';
              const cornerBorderClass = isPrimary ? 'border-primary' : 'border-secondary';
              const labelColorClass = isPrimary ? 'text-primary' : 'text-secondary';
              const badgeClasses = isPrimary
                ? 'bg-acid-lime-tint border-primary text-primary'
                : isSecondary
                  ? 'bg-ember-tint border-secondary text-secondary'
                  : 'bg-surface border-outline text-on-surface';

              return (
                <HudTilt
                  key={quest.id}
                  data-cursor="card"
                  data-cursor-text={isExpanded ? 'CLOSE' : 'OPEN'}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest('a')) return;
                    toggleQuest(quest.id);
                  }}
                  className={`quest-card relative bg-surface-container/90 border border-outline p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-sm md:gap-gutter-md transition-colors duration-hud-hover ease-hud-hover ${hoverBorderClass} cursor-pointer`}
                >
                  <span
                    className={`pointer-events-none hidden md:block absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 ${cornerBorderClass}`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-col gap-gutter-sm">
                    <header className="flex items-start justify-between gap-gutter-sm">
                      <div>
                        <span className={`hidden md:block font-label text-label-md ${labelColorClass} uppercase`}>
                          {quest.numberLabel}
                        </span>
                        <h3 className="font-headline text-title-lg md:text-headline-md uppercase text-on-surface md:mt-1">
                          {quest.title}
                        </h3>
                      </div>
                      <span className={`font-label text-label-md border px-gutter-xs md:px-gutter-sm py-0.5 md:py-gutter-xs uppercase whitespace-nowrap shrink-0 ${badgeClasses}`}>
                        <span className="hidden md:inline">{quest.badgeDesktop}</span>
                        <span className="md:hidden">{quest.badgeMobile}</span>
                      </span>
                    </header>

                    <p className="text-body-md text-on-surface-variant">{quest.summary}</p>

                    {isExpanded && (
                      <div className="quest-details pt-gutter-sm border-t border-outline-variant text-body-md text-on-surface flex flex-col gap-gutter-sm">
                        <p>{quest.details}</p>
                        <div className="flex flex-wrap gap-gutter-xs font-label text-label-sm text-on-surface-variant uppercase">
                          {quest.stack.map((tech, idx) => (
                            <span key={tech}>
                              {tech}
                              {idx < quest.stack.length - 1 ? ' ·' : ''}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                    <a
                      href={quest.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="interactive"
                      className="hud-chamfer-sm inline-flex items-center gap-gutter-xs md:bg-surface md:border md:border-outline md:px-gutter-md md:py-gutter-xs font-label text-label-md text-primary uppercase hover:border-primary hover:bg-acid-lime-tint transition-colors whitespace-nowrap shrink-0"
                    >
                      <span className="hidden md:inline">{quest.githubLabelDesktop}</span>
                      <span className="md:hidden">{quest.githubLabelMobile}</span>
                    </a>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleQuest(quest.id);
                      }}
                      className={`quest-toggle font-label text-label-md text-on-surface-variant uppercase whitespace-nowrap shrink-0 ${
                        isPrimary ? 'hover:text-primary' : 'hover:text-secondary'
                      }`}
                    >
                      {isExpanded ? '- COLLAPSE' : '+ EXPAND'}
                    </button>
                  </footer>
                </HudTilt>
              );
            })}
          </div>
        </section>

        <MangaPanelDivider />

        {/* LVL 05 // ACHIEVEMENTS UNLOCKED */}
        <section
          id="achievements"
          data-level="LVL 05"
          className={`relative level-reveal flex flex-col gap-gutter-md md:gap-gutter-lg ${
            visibleSections.achievements ? 'is-visible' : ''
          }`}
        >
          <SectionBackdrop variant="achievements" parallax={parallax} />

          <div className="relative z-10 flex items-end justify-between border-b border-outline-variant pb-gutter-xs md:pb-gutter-sm">
            <div>
              <span className="font-label text-label-md text-primary uppercase">LVL 05 // CERTIFICATES &amp; HONORS</span>
              <DecodeHeading
                text="ACHIEVEMENTS UNLOCKED"
                prefix="> VERIFYING_BADGE_HASHES..."
                statusTag="[ 9/9 OK ]"
                isVisible={Boolean(visibleSections.achievements)}
                className="text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface mt-1"
              />
            </div>
            <span className="hidden md:inline font-label text-label-md text-primary tabular-nums">
              09 / 09 VERIFIED
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-gutter-sm md:gap-gutter-md items-stretch">
            {ACHIEVEMENTS.map((ach) => (
              <HudTilt
                key={ach.index}
                data-cursor="card"
                data-cursor-text="VIEW"
                onClick={() => setInspectedItem({ type: 'achievement', data: ach })}
                className="bg-surface-container/90 border border-outline p-gutter-sm md:p-gutter-md flex items-center md:items-start gap-gutter-sm md:gap-gutter-md cursor-pointer hover:border-primary transition-colors"
              >
                <span className="font-label text-label-md text-primary md:bg-acid-lime-tint md:border md:border-primary md:px-2 md:py-1 tabular-nums shrink-0">
                  {ach.index}
                </span>
                <span className="font-body text-body-md text-on-surface">{ach.title}</span>
              </HudTilt>
            ))}
          </div>
        </section>

        <MangaPanelDivider reverse />

        {/* LVL 06 // DATA FILE (RESUME) */}
        <section
          id="resume"
          data-level="LVL 06"
          className={`relative level-reveal flex flex-col gap-gutter-md md:gap-gutter-lg ${
            visibleSections.resume ? 'is-visible' : ''
          }`}
        >
          <SectionBackdrop variant="resume" parallax={parallax} />

          <div className="relative z-10 flex items-end justify-between border-b border-outline-variant pb-gutter-xs md:pb-gutter-sm">
            <div>
              <span className="font-label text-label-md text-primary uppercase">LVL 06 // ARCHIVE</span>
              <DecodeHeading
                text="DATA FILE"
                prefix="root@chaitanya:~$ ./export_dossier.sh"
                statusTag="[ READY ]"
                isVisible={Boolean(visibleSections.resume)}
                className="text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface mt-1"
              />
            </div>
            <span className="hidden md:inline font-label text-label-md text-on-surface-variant">
              FORMAT: PDF // DOSSIER
            </span>
          </div>

          <div className="relative z-10 bg-surface-container/90 border border-outline p-gutter-md md:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md md:gap-gutter-lg">
            <span className="pointer-events-none hidden md:block absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-secondary" aria-hidden="true" />
            <span className="pointer-events-none hidden md:block absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-secondary" aria-hidden="true" />

            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md text-secondary uppercase">CHAITANYA_S_RESUME.PDF</span>
              <p className="text-body-md text-on-surface-variant text-pretty">
                Complete academic record, hackathon placements, technical stack, and mentoring experience compiled into a single portable dossier.
              </p>
              {resumeStatus && (
                <span id="resume-status" className="font-label text-label-md text-primary pt-1" role="status">
                  {resumeStatus}
                </span>
              )}
            </div>

            <button
              id="resume-download-btn"
              type="button"
              onClick={handleResumeDownload}
              data-cursor="interactive"
              className="hud-chamfer w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary py-3 md:py-4 md:px-gutter-xl font-label text-label-lg uppercase transition-colors duration-press-snap ease-press-snap hover:bg-on-surface active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary whitespace-nowrap"
            >
              <span>DOWNLOAD RESUME (PDF)</span>
            </button>
          </div>
        </section>

        <MangaPanelDivider />

        {/* LVL 07 // OPEN COMMS CHANNEL (CONTACT) */}
        <section
          id="comms"
          data-level="LVL 07"
          className={`relative level-reveal flex flex-col gap-gutter-md md:gap-gutter-lg ${
            visibleSections.comms ? 'is-visible' : ''
          }`}
        >
          <SectionBackdrop variant="comms" parallax={parallax} />

          <div className="relative z-10 flex items-end justify-between border-b border-outline-variant pb-gutter-xs md:pb-gutter-sm">
            <div>
              <span className="font-label text-label-md text-secondary uppercase">LVL 07 // CONTACT TERMINAL</span>
              <DecodeHeading
                text="OPEN COMMS CHANNEL"
                prefix="> OPENING_AUDIO_UPLINK..."
                statusTag="[ OK ]"
                isVisible={Boolean(visibleSections.comms)}
                className="text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface mt-1"
              />
            </div>
            <span className="hidden md:inline font-label text-label-md text-primary">ENCRYPTION // DIRECT</span>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-md md:gap-gutter-lg items-stretch">
            {/* Direct Channels */}
            <aside className="lg:col-span-5 md:bg-surface-container/90 md:border md:border-outline md:p-gutter-lg flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm md:gap-gutter-md">
                <span className="hidden md:inline font-label text-label-md text-primary uppercase">DIRECT UPLINKS</span>
                <div className="flex flex-col gap-gutter-sm md:gap-gutter-md font-label text-label-md">
                  <a
                    href={`mailto:${DIRECT_LINKS.email}`}
                    data-cursor="interactive"
                    className="bg-surface-container/90 md:bg-surface border border-outline p-gutter-sm md:p-gutter-md flex flex-col gap-1 hover:border-primary transition-colors"
                  >
                    <span className="hidden md:inline text-on-surface-variant">EMAIL //</span>
                    <span className="text-primary break-all">
                      <span className="md:hidden">EMAIL: </span>
                      {DIRECT_LINKS.email}
                    </span>
                  </a>
                  <a
                    href={DIRECT_LINKS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="interactive"
                    className="bg-surface-container/90 md:bg-surface border border-outline p-gutter-sm md:p-gutter-md flex flex-col gap-1 hover:border-primary transition-colors"
                  >
                    <span className="hidden md:inline text-on-surface-variant">GITHUB //</span>
                    <span className="text-on-surface break-all">
                      <span className="md:hidden">GITHUB: </span>
                      {DIRECT_LINKS.githubDisplay}
                    </span>
                  </a>
                  <a
                    href={DIRECT_LINKS.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="interactive"
                    className="bg-surface-container/90 md:bg-surface border border-outline p-gutter-sm md:p-gutter-md flex flex-col gap-1 hover:border-secondary transition-colors"
                  >
                    <span className="hidden md:inline text-on-surface-variant">LINKEDIN //</span>
                    <span className="text-on-surface break-all">
                      <span className="md:hidden">LINKEDIN: </span>
                      {DIRECT_LINKS.linkedinDisplay}
                    </span>
                  </a>
                </div>
              </div>
              <span className="hidden md:inline font-label text-label-md text-on-surface-variant">
                END_OF_LINE // CHAITANYA S
              </span>
            </aside>

            {/* Terminal Message Form */}
            <form
              id="comms-form"
              onSubmit={handleCommsSubmit}
              className="lg:col-span-7 bg-surface-container/90 border border-outline p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
            >
              <span className="hidden md:inline font-label text-label-md text-secondary uppercase">
                TRANSMISSION BUFFER
              </span>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary uppercase">
                  <span className="hidden md:inline">NAME // CALLSIGN</span>
                  <span className="md:hidden">NAME</span>
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-surface text-on-surface border border-outline px-gutter-sm md:px-gutter-md py-2.5 md:py-3 font-body text-body-md placeholder:text-on-surface-variant focus:border-primary focus:ring-0 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary uppercase">
                  <span className="hidden md:inline">EMAIL // FREQUENCY</span>
                  <span className="md:hidden">EMAIL</span>
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full bg-surface text-on-surface border border-outline px-gutter-sm md:px-gutter-md py-2.5 md:py-3 font-body text-body-md placeholder:text-on-surface-variant focus:border-primary focus:ring-0 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-primary uppercase">
                  <span className="hidden md:inline">MESSAGE // PAYLOAD</span>
                  <span className="md:hidden">MESSAGE</span>
                </span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full bg-surface text-on-surface border border-outline px-gutter-sm md:px-gutter-md py-2.5 md:py-3 font-body text-body-md placeholder:text-on-surface-variant focus:border-primary focus:ring-0 focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                <button
                  type="submit"
                  data-cursor="interactive"
                  className="hud-chamfer w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm bg-secondary text-on-secondary py-3 md:px-gutter-xl font-label text-label-lg uppercase transition-colors duration-press-snap ease-press-snap hover:bg-primary hover:text-on-primary active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
                >
                  <svg className="hidden md:block w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M2 8h10M8 3l5 5-5 5" />
                  </svg>
                  <span>TRANSMIT</span>
                </button>

                {lastTransmission && (
                  <div id="comms-feedback" className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-primary" role="status">
                    <span>
                      &gt; TRANSMISSION QUEUED [OK] // {lastTransmission.id} ({lastTransmission.timestamp})
                    </span>
                    <a
                      href={`mailto:${DIRECT_LINKS.email}?subject=${encodeURIComponent(
                        `Portfolio Contact from ${lastTransmission.name}`
                      )}&body=${encodeURIComponent(
                        `${lastTransmission.message}\n\nReply to: ${lastTransmission.email}`
                      )}`}
                      data-cursor="interactive"
                      className="underline text-secondary hover:text-primary uppercase"
                    >
                      SEND VIA MAIL APP -&gt;
                    </a>
                  </div>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      <DetailModal item={inspectedItem} onClose={() => setInspectedItem(null)} />
    </>
  );
}
