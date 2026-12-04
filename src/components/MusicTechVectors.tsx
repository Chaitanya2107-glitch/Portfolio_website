interface VectorProps {
  className?: string;
}

export function HeadphoneLineArt({ className = '' }: VectorProps) {
  return (
    <svg viewBox="0 0 260 240" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M46 136 V112 C46 64 84 28 130 28 C176 28 214 64 214 112 V136" />
      <path d="M58 134 V114 C58 74 90 42 130 42 C170 42 202 74 202 114 V134" strokeDasharray="6 4" />
      <rect x="28" y="128" width="32" height="72" rx="4" />
      <rect x="60" y="138" width="12" height="52" rx="2" />
      <rect x="200" y="128" width="32" height="72" rx="4" />
      <rect x="188" y="138" width="12" height="52" rx="2" />
      <line x1="44" y1="200" x2="44" y2="232" strokeDasharray="3 3" />
    </svg>
  );
}

export function MicrophoneLineArt({ className = '' }: VectorProps) {
  return (
    <svg viewBox="0 0 200 280" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <rect x="74" y="22" width="52" height="86" rx="26" />
      <line x1="76" y1="48" x2="124" y2="48" />
      <line x1="74" y1="64" x2="126" y2="64" />
      <line x1="76" y1="80" x2="124" y2="80" />
      <path d="M56 78 V96 C56 122 76 142 100 142 C124 142 144 122 144 96 V78" />
      <line x1="100" y1="142" x2="100" y2="246" />
      <line x1="62" y1="246" x2="138" y2="246" />
      <circle cx="100" cy="184" r="7" />
    </svg>
  );
}

export function ElectricGuitarLineArt({ className = '' }: VectorProps) {
  return (
    <svg viewBox="0 0 260 320" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      {/* Headstock & Neck */}
      <polygon points="184,20 222,12 214,44 192,48" />
      <line x1="194" y1="44" x2="122" y2="164" strokeWidth="2.2" />
      <line x1="202" y1="48" x2="130" y2="168" strokeWidth="2.2" />
      {/* Angular electric guitar body */}
      <polygon points="94,154 142,148 164,186 146,244 102,292 48,266 36,210 68,186" />
      {/* Pickups & bridge */}
      <rect x="92" y="192" width="28" height="10" transform="rotate(-32 92 192)" />
      <rect x="76" y="216" width="28" height="10" transform="rotate(-32 76 216)" />
      <circle cx="118" cy="250" r="4" />
      <circle cx="130" cy="238" r="4" />
    </svg>
  );
}

export function VinylRecordLineArt({ className = '' }: VectorProps) {
  return (
    <svg viewBox="0 0 260 260" fill="none" stroke="currentColor" strokeWidth="1.4" className={`vinyl-spin ${className}`} aria-hidden="true">
      <circle cx="130" cy="130" r="116" />
      <circle cx="130" cy="130" r="96" strokeDasharray="18 10" />
      <circle cx="130" cy="130" r="78" />
      <circle cx="130" cy="130" r="60" strokeDasharray="12 8" />
      <circle cx="130" cy="130" r="38" strokeWidth="2" />
      <circle cx="130" cy="130" r="8" />
      <line x1="130" y1="14" x2="130" y2="92" strokeDasharray="2 6" />
      <line x1="130" y1="168" x2="130" y2="246" strokeDasharray="2 6" />
    </svg>
  );
}

export function SheetMusicStaff({ bpm = '128 BPM', timecode = 'TC 03:42:18', className = '' }: VectorProps & { bpm?: string; timecode?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 420 76" fill="none" className="w-full h-auto">
        {[16, 26, 36, 46, 56].map((y) => (
          <line key={y} x1="0" y1={y} x2="420" y2={y} stroke="#EDEBE4" strokeOpacity="0.4" strokeWidth="0.9" />
        ))}
        {/* Minimal geometric note heads & stems */}
        <ellipse cx="64" cy="46" rx="6" ry="4.5" fill="#C6FF3D" />
        <line x1="70" y1="46" x2="70" y2="18" stroke="#C6FF3D" strokeWidth="1.5" />
        <ellipse cx="122" cy="36" rx="6" ry="4.5" fill="#FF5A1F" />
        <line x1="128" y1="36" x2="128" y2="10" stroke="#FF5A1F" strokeWidth="1.5" />
        <ellipse cx="182" cy="26" rx="6" ry="4.5" fill="#C6FF3D" />
        <line x1="188" y1="26" x2="188" y2="4" stroke="#C6FF3D" strokeWidth="1.5" />
        <line x1="128" y1="10" x2="188" y2="4" stroke="#C6FF3D" strokeWidth="2" />
        <ellipse cx="268" cy="41" rx="6" ry="4.5" fill="#EDEBE4" />
        <line x1="274" y1="41" x2="274" y2="14" stroke="#EDEBE4" strokeWidth="1.5" />
        <ellipse cx="334" cy="31" rx="6" ry="4.5" fill="#FF5A1F" />
        <line x1="340" y1="31" x2="340" y2="6" stroke="#FF5A1F" strokeWidth="1.5" />
      </svg>
      <div className="flex items-center justify-between font-label text-label-sm text-primary mt-1">
        <span>{bpm}</span>
        <span className="text-secondary">{timecode}</span>
      </div>
    </div>
  );
}

const EQ_HEIGHTS = [42, 78, 30, 92, 56, 84, 38, 96, 62, 48, 86, 34, 74, 52, 88, 40, 68, 94, 46, 72];

export function EqualizerEdge({ color = 'primary', className = '' }: VectorProps & { color?: 'primary' | 'secondary' }) {
  const barColor = color === 'primary' ? 'bg-primary' : 'bg-secondary';
  return (
    <div className={`flex items-end gap-1 h-12 pointer-events-none ${className}`} aria-hidden="true">
      {EQ_HEIGHTS.map((h, i) => (
        <span
          key={i}
          className={`eq-bar w-1 ${barColor}`}
          style={{
            height: `${h}%`,
            animationDelay: `${(i % 7) * 0.14}s`,
            animationDuration: `${0.9 + (i % 5) * 0.22}s`,
          }}
        />
      ))}
    </div>
  );
}

export function CircuitTraces({ className = '' }: VectorProps) {
  return (
    <svg viewBox="0 0 420 260" fill="none" stroke="currentColor" strokeWidth="1.3" className={className} aria-hidden="true">
      <path d="M12 40 H110 L144 74 H260 L294 40 H396" />
      <path d="M12 108 H84 L126 150 H228 L266 112 H396" stroke="#FF5A1F" />
      <path d="M40 218 H152 L192 178 H318 L352 212 H408" />
      <circle cx="110" cy="40" r="4" fill="currentColor" />
      <circle cx="260" cy="74" r="4" fill="currentColor" />
      <circle cx="126" cy="150" r="4" fill="#FF5A1F" />
      <circle cx="266" cy="112" r="4" fill="#FF5A1F" />
      <rect x="186" y="172" width="12" height="12" />
      <rect x="346" y="206" width="10" height="10" />
    </svg>
  );
}

export function PerspectiveWireframeGrid({ className = '' }: VectorProps) {
  return (
    <svg viewBox="0 0 640 240" fill="none" stroke="currentColor" strokeWidth="1" className={className} aria-hidden="true">
      {/* Horizon line */}
      <line x1="0" y1="24" x2="640" y2="24" stroke="#FF5A1F" strokeWidth="1.4" />
      {/* Receding perspective rays */}
      {[-360, -240, -140, -60, 0, 60, 140, 240, 360].map((dx, i) => (
        <line key={i} x1="320" y1="24" x2={320 + dx * 1.45} y2="240" />
      ))}
      {/* Depth horizontals */}
      {[42, 64, 92, 128, 174, 224].map((y, i) => (
        <line key={i} x1="0" y1={y} x2="640" y2={y} />
      ))}
    </svg>
  );
}

const LOG_LINES = [
  '[00:01] INIT // CHAITANYA_OS KERNEL v4',
  '[00:02] LOAD MODULE: PYTHON_AI_AGENT',
  '[00:03] 0x7FA4 0xC6FF 0x3D00 0x5A1F',
  '[00:04] MOUNT /dev/quest_board [OK]',
  '[00:05] SYNC AUDIO_BUS -> 128 BPM',
  '[00:06] CHECKSUM VERIFIED: 9/9 BADGES',
  '[00:07] UPLINK READY // PORT 3000',
  '[00:08] 0x9B2C 0x0B0A 0xEDEB 0xE400',
];

export function FloatingTerminalBg({ title = 'TERM // LOG_STREAM', className = '' }: VectorProps & { title?: string }) {
  return (
    <div className={`border border-outline bg-surface/80 font-label text-label-sm overflow-hidden select-none pointer-events-none ${className}`} aria-hidden="true">
      <div className="border-b border-outline-variant px-2 py-1 flex items-center justify-between text-primary">
        <span>{title}</span>
        <span className="text-secondary">[LIVE]</span>
      </div>
      <div className="h-24 overflow-hidden px-2 py-1 relative">
        <div className="terminal-scroll flex flex-col gap-1 text-on-surface-variant">
          {[...LOG_LINES, ...LOG_LINES].map((line, i) => (
            <span key={i} className="whitespace-nowrap">
              {line}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TargetingReticle({ className = '' }: VectorProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden="true">
      <circle cx="40" cy="40" r="24" strokeDasharray="6 4" />
      <circle cx="40" cy="40" r="10" />
      <line x1="40" y1="4" x2="40" y2="20" />
      <line x1="40" y1="60" x2="40" y2="76" />
      <line x1="4" y1="40" x2="20" y2="40" />
      <line x1="60" y1="40" x2="76" y2="40" />
    </svg>
  );
}

export function MarginSystemAlert({ label, accent = 'secondary', className = '' }: { label: string; accent?: 'primary' | 'secondary'; className?: string }) {
  const colorClass = accent === 'primary' ? 'border-primary text-primary' : 'border-secondary text-secondary';
  return (
    <div
      className={`alert-blink pointer-events-none select-none border px-2 py-1 font-label text-label-sm uppercase bg-surface/80 ${colorClass} ${className}`}
      aria-hidden="true"
    >
      {label}
    </div>
  );
}
