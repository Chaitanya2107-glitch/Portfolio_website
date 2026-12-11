import type { ParallaxOffset } from '../hooks/useCursorParallax';
import {
  RooftopRunnerSilhouette,
  SwordsmanSilhouette,
  VocalistGuitaristSilhouette,
} from './AnimeSilhouettes';
import {
  CircuitTraces,
  ElectricGuitarLineArt,
  EqualizerEdge,
  FloatingTerminalBg,
  HeadphoneLineArt,
  MarginSystemAlert,
  MicrophoneLineArt,
  PerspectiveWireframeGrid,
  SheetMusicStaff,
  TargetingReticle,
  VinylRecordLineArt,
} from './MusicTechVectors';

export type SectionVariant =
  | 'boot'
  | 'profile'
  | 'education'
  | 'skills'
  | 'quests'
  | 'achievements'
  | 'resume'
  | 'comms';

interface SectionBackdropProps {
  variant: SectionVariant;
  parallax: ParallaxOffset;
}

export function SectionBackdrop({ variant, parallax }: SectionBackdropProps) {
  const px1 = (parallax.x * 16).toFixed(1);
  const py1 = (parallax.y * 12).toFixed(1);
  const px2 = (-parallax.x * 10).toFixed(1);
  const py2 = (-parallax.y * 8).toFixed(1);

  return (
    <div
      className="pointer-events-none absolute -inset-x-4 -inset-y-6 overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {variant === 'boot' && (
        <>
          <div className="absolute inset-0 manga-halftone opacity-20" />
          {/* Anime Swordsman Silhouette + Sharp Shonen Auras with cursor parallax */}
          <div
            className="absolute right-[-4%] top-[-8%] w-[300px] md:w-[480px] opacity-[0.16] transition-transform duration-150 ease-out"
            style={{ transform: `translate3d(${px1}px, ${py1}px, 0)` }}
          >
            <SwordsmanSilhouette className="w-full h-auto" />
          </div>
          {/* Floating Hex / Terminal & Katakana ornament */}
          <span className="hidden md:block absolute left-3 top-2 font-label text-label-sm tracking-[0.35em] text-primary opacity-[0.18]">
            システム起動 // 0xC6FF3D
          </span>
          <div
            className="hidden md:block absolute left-4 bottom-2 w-56 opacity-[0.14]"
            style={{ transform: `translate3d(${px2}px, ${py2}px, 0)` }}
          >
            <EqualizerEdge color="primary" />
          </div>
        </>
      )}

      {variant === 'profile' && (
        <>
          <div className="absolute inset-0 manga-halftone-ember opacity-15" />
          {/* Hooded Rooftop Runner Silhouette */}
          <div
            className="absolute right-0 bottom-[-10%] w-[280px] md:w-[460px] opacity-[0.16] transition-transform duration-150 ease-out"
            style={{ transform: `translate3d(${px1}px, ${py1}px, 0)` }}
          >
            <RooftopRunnerSilhouette className="w-full h-auto" />
          </div>
          <FloatingTerminalBg
            title="DOSSIER // STREAM"
            className="hidden lg:block absolute left-2 bottom-4 w-64 opacity-[0.16]"
          />
          <MarginSystemAlert label="[SYS_ALERT] BIO_AUTH_OK" accent="primary" className="hidden md:block absolute right-4 top-4" />
          <span className="hidden md:block absolute right-6 bottom-3 font-label text-label-sm tracking-[0.3em] text-secondary opacity-[0.16]">
            プロフィール // UNIT_01
          </span>
        </>
      )}

      {variant === 'education' && (
        <>
          {/* Diagonal manga panel-border cut */}
          <div className="absolute inset-x-0 top-0 h-8 bg-primary/10 manga-panel-cut" />
          <div
            className="absolute right-2 top-6 w-[280px] md:w-[420px] text-primary opacity-[0.15]"
            style={{ transform: `translate3d(${px2}px, ${py2}px, 0)` }}
          >
            <CircuitTraces className="w-full h-auto" />
          </div>
          <div className="hidden md:block absolute left-6 bottom-2 w-72 opacity-[0.16]">
            <SheetMusicStaff bpm="116 BPM" timecode="TC 01:08:44" />
          </div>
          <span className="hidden md:block absolute right-4 bottom-2 font-label text-label-sm tracking-[0.3em] text-on-surface opacity-[0.14]">
            ミッション・ログ // EDU
          </span>
        </>
      )}

      {variant === 'skills' && (
        <>
          {/* Receding 3D wireframe grid */}
          <div className="absolute inset-x-0 bottom-0 h-44 text-primary opacity-[0.15]">
            <PerspectiveWireframeGrid className="w-full h-full object-cover" />
          </div>
          {/* PCB Circuit traces */}
          <div
            className="absolute left-0 top-4 w-[320px] md:w-[460px] text-primary opacity-[0.14]"
            style={{ transform: `translate3d(${px1}px, ${py1}px, 0)` }}
          >
            <CircuitTraces className="w-full h-auto" />
          </div>
          <TargetingReticle className="hidden md:block absolute right-8 top-6 w-20 h-20 text-secondary opacity-[0.18]" />
          <div className="hidden md:block absolute right-4 bottom-2 opacity-[0.18]">
            <EqualizerEdge color="secondary" />
          </div>
          <span className="hidden md:block absolute left-6 bottom-3 font-label text-label-sm text-primary opacity-[0.15]">
            0x4A 0x9F 0xC6 0xFF // スキルツリー
          </span>
        </>
      )}

      {variant === 'quests' && (
        <>
          {/* Manga panel cuts + halftone */}
          <div className="absolute inset-0 manga-halftone-lime opacity-15" />
          <div className="absolute inset-x-0 top-0 h-6 bg-secondary/15 manga-panel-cut-rev" />
          <FloatingTerminalBg
            title="QUEST_EXEC // STDOUT"
            className="hidden lg:block absolute right-4 top-6 w-72 opacity-[0.17]"
          />
          <div
            className="absolute left-[-2%] bottom-[-4%] w-[240px] md:w-[340px] opacity-[0.12]"
            style={{ transform: `translate3d(${px2}px, ${py2}px, 0)` }}
          >
            <SwordsmanSilhouette className="w-full h-auto" />
          </div>
          <MarginSystemAlert label="[SYS_ALERT] 5_QUESTS_ACTIVE" accent="secondary" className="hidden md:block absolute left-6 top-8" />
          <span className="hidden md:block absolute right-6 bottom-2 font-label text-label-sm tracking-[0.35em] text-secondary opacity-[0.16]">
            クエストボード // 05_ACTIVE
          </span>
        </>
      )}

      {variant === 'achievements' && (
        <>
          {/* Outlined rotating Vinyl Record prop with parallax */}
          <div
            className="absolute right-[-2%] top-2 w-[180px] md:w-[250px] text-primary opacity-[0.16]"
            style={{ transform: `translate3d(${px1}px, ${py1}px, 0)` }}
          >
            <VinylRecordLineArt className="w-full h-auto" />
          </div>
          <div className="hidden md:block absolute left-4 bottom-2 w-80 opacity-[0.15]">
            <SheetMusicStaff bpm="132 BPM" timecode="TC 09:09:00" />
          </div>
          <TargetingReticle className="hidden md:block absolute left-8 top-6 w-16 h-16 text-primary opacity-[0.18]" />
          <MarginSystemAlert label="[VERIFIED] 09/09_UNLOCKED" accent="primary" className="hidden md:block absolute right-10 bottom-4" />
        </>
      )}

      {variant === 'resume' && (
        <>
          <div className="absolute inset-0 manga-halftone opacity-15" />
          {/* Outlined Headphones line art with parallax */}
          <div
            className="absolute right-4 top-[-6%] w-[160px] md:w-[220px] text-secondary opacity-[0.17]"
            style={{ transform: `translate3d(${px2}px, ${py2}px, 0)` }}
          >
            <HeadphoneLineArt className="w-full h-auto" />
          </div>
          <div className="hidden md:block absolute left-4 top-2 w-[300px] text-primary opacity-[0.14]">
            <CircuitTraces className="w-full h-auto" />
          </div>
          <div className="hidden md:block absolute left-6 bottom-2 opacity-[0.16]">
            <EqualizerEdge color="primary" />
          </div>
        </>
      )}

      {variant === 'comms' && (
        <>
          {/* Original Vocalist/Guitarist under spotlight + Microphone & Electric Guitar line art */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[300px] md:w-[440px] opacity-[0.15]">
            <div style={{ transform: `translate3d(${px1}px, ${py1}px, 0)` }}>
              <VocalistGuitaristSilhouette className="w-full h-auto" />
            </div>
          </div>
          <div
            className="hidden md:block absolute left-2 top-8 w-[150px] text-primary opacity-[0.16]"
            style={{ transform: `translate3d(${px2}px, ${py2}px, 0)` }}
          >
            <MicrophoneLineArt className="w-full h-auto" />
          </div>
          <div
            className="hidden md:block absolute right-4 bottom-2 w-[190px] text-secondary opacity-[0.16]"
            style={{ transform: `translate3d(${px1}px, ${py1}px, 0)` }}
          >
            <ElectricGuitarLineArt className="w-full h-auto" />
          </div>
          <div className="absolute left-4 bottom-1 opacity-[0.18]">
            <EqualizerEdge color="secondary" />
          </div>
          <div className="hidden md:block absolute right-6 top-4 w-64 opacity-[0.16]">
            <SheetMusicStaff bpm="140 BPM" timecode="UPLINK // LIVE" />
          </div>
          <span className="hidden md:block absolute left-6 top-2 font-label text-label-sm tracking-[0.3em] text-primary opacity-[0.15]">
            通信チャンネル // AUDIO_SYNC
          </span>
        </>
      )}
    </div>
  );
}
