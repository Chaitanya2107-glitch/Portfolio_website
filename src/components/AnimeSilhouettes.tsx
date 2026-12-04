interface SilhouetteProps {
  className?: string;
}

/**
 * Original spiky-haired swordsman silhouette mid-slash with sharp shonen lime & ember energy shards.
 */
export function SwordsmanSilhouette({ className = '' }: SilhouetteProps) {
  return (
    <svg
      viewBox="0 0 520 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sharp shonen flame & lightning shards (Lime & Ember only, no soft glow) */}
      <polygon points="340,24 295,120 330,115 268,215 322,195 280,295 365,170 325,178 388,82 342,90" fill="#C6FF3D" fillOpacity="0.45" />
      <polygon points="150,70 198,145 168,155 218,245 152,190 175,172 122,102" fill="#FF5A1F" fillOpacity="0.45" />
      <polygon points="410,120 482,62 448,145 504,132 425,212 446,162" fill="#FF5A1F" fillOpacity="0.38" />
      {/* Dynamic blade slash arc */}
      <path d="M56 310 L468 48 L430 92 L95 330 Z" fill="#C6FF3D" fillOpacity="0.65" />
      <path d="M90 342 L488 76 L455 104 L118 352 Z" fill="#EDEBE4" fillOpacity="0.55" />

      {/* Original spiky-haired swordsman figure (unnamed generic design) */}
      <g fill="#EDEBE4">
        {/* Spiky hair crown */}
        <polygon points="248,108 232,82 256,94 264,66 276,92 302,74 292,104 316,102 296,120 310,136 286,136 254,134 238,122" />
        {/* Head & jaw profile */}
        <polygon points="256,122 288,122 294,146 280,162 258,158 250,140" />
        {/* Dynamic coat collar & flowing tails */}
        <polygon points="242,158 298,162 320,218 354,322 298,298 282,368 242,356 232,272 162,332 138,312 208,236 226,184" />
        {/* Extended sword arm & hilt */}
        <polygon points="244,174 178,202 128,266 146,280 202,224 252,198" />
        {/* Rear trailing arm */}
        <polygon points="292,172 356,214 398,208 386,230 340,236 286,196" />
        {/* Stance legs */}
        <polygon points="240,292 204,414 232,418 264,316" />
        <polygon points="274,292 332,404 358,394 296,286" />
      </g>
    </svg>
  );
}

/**
 * Original hooded runner leaping across geometric rooftops with sharp speed energy.
 */
export function RooftopRunnerSilhouette({ className = '' }: SilhouetteProps) {
  return (
    <svg
      viewBox="0 0 540 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sharp shonen motion shards */}
      <polygon points="36,162 184,124 148,154 226,144 108,196 134,168" fill="#FF5A1F" fillOpacity="0.5" />
      <polygon points="62,216 196,182 166,204 236,196 122,238" fill="#C6FF3D" fillOpacity="0.45" />

      {/* Geometric stepped skyline rooftops */}
      <polygon points="0,336 168,336 168,420 0,420" fill="#1C1C1A" stroke="#C6FF3D" strokeOpacity="0.4" strokeWidth="1.5" />
      <polygon points="338,292 540,292 540,420 338,420" fill="#1C1C1A" stroke="#FF5A1F" strokeOpacity="0.4" strokeWidth="1.5" />
      <rect x="378" y="252" width="44" height="40" fill="#151513" stroke="#474745" strokeWidth="1.2" />

      {/* Leaping hooded runner silhouette */}
      <g fill="#EDEBE4">
        {/* Pointed hood & scarf tail */}
        <polygon points="246,96 276,86 306,104 302,132 270,136 244,122" />
        <polygon points="246,120 156,144 134,132 182,118 242,108" />
        {/* Torso leaning forward in parkour leap */}
        <polygon points="256,132 302,140 282,218 232,204" />
        {/* Forward reach arm */}
        <polygon points="292,144 358,132 372,146 306,164" />
        {/* Trailing balance arm */}
        <polygon points="256,142 194,174 186,158 246,128" />
        {/* Tucking front leg */}
        <polygon points="274,208 338,228 326,274 302,268 310,240 264,224" />
        {/* Trailing kick leg */}
        <polygon points="236,200 176,264 132,284 142,302 194,278 252,218" />
      </g>
    </svg>
  );
}

/**
 * Original guitarist/vocalist silhouette with microphone under a sharp geometric spotlight.
 */
export function VocalistGuitaristSilhouette({ className = '' }: SilhouetteProps) {
  return (
    <svg
      viewBox="0 0 500 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sharp angular spotlight cone */}
      <polygon points="248,0 74,440 426,440" fill="#C6FF3D" fillOpacity="0.14" />
      <polygon points="248,0 138,440 362,440" fill="#FF5A1F" fillOpacity="0.1" />

      {/* Sharp shonen sound-wave shards */}
      <polygon points="94,148 158,128 134,158 182,154 114,186" fill="#FF5A1F" fillOpacity="0.52" />
      <polygon points="402,136 338,118 362,148 314,144 382,176" fill="#C6FF3D" fillOpacity="0.52" />

      {/* Mic stand & silhouette */}
      <g fill="#EDEBE4">
        {/* Head */}
        <polygon points="232,96 254,84 274,98 272,126 250,136 232,124" />
        {/* Torso */}
        <polygon points="222,138 282,142 276,256 218,252" />
        {/* Guitar body & neck angled across torso */}
        <polygon points="182,216 256,184 316,204 282,256 202,254" fill="#FF5A1F" fillOpacity="0.72" />
        <polygon points="282,196 368,142 378,152 294,208" fill="#C6FF3D" fillOpacity="0.78" />
        {/* Mic stand pole & capsule */}
        <rect x="200" y="138" width="4" height="296" />
        <polygon points="188,136 216,130 218,142 190,148" />
        <polygon points="164,432 240,432 244,440 160,440" />
        {/* Legs */}
        <polygon points="220,252 192,428 220,428 242,272" />
        <polygon points="254,252 288,428 316,428 276,262" />
      </g>
    </svg>
  );
}
