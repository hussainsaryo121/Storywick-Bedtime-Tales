import React from 'react';
import type { SceneMotif, SkyMood, Story } from '../types/story';

interface StoryIllustrationProps {
  story: Story;
  pageIndex?: number;
  skyMood?: SkyMood;
  accentProp?: 'moon' | 'stars' | 'lantern' | 'cloud' | 'waves' | 'spark';
  variant?: 'cover' | 'page';
  className?: string;
}

const SKY_SHIFT: Record<SkyMood, { topMix: string; starOpacity: number; moonY: number }> = {
  dusk: { topMix: '0.18', starOpacity: 0.45, moonY: 62 },
  twilight: { topMix: '0.12', starOpacity: 0.65, moonY: 52 },
  midnight: { topMix: '0.06', starOpacity: 0.85, moonY: 42 },
  starlight: { topMix: '0.04', starOpacity: 0.95, moonY: 38 },
  dream: { topMix: '0.10', starOpacity: 0.78, moonY: 46 },
};

function renderMotifArt(
  motif: SceneMotif,
  palette: Story['palette'],
  pageOffset: number,
): React.ReactNode {
  const { glow, foreground, accent } = palette;
  const shiftX = (pageOffset % 3) * 8 - 8;

  switch (motif) {
    case 'lantern-fox':
      return (
        <g transform={`translate(${shiftX}, 0)`}>
          {/* Distant pine silhouettes */}
          <path d="M0 190 L38 112 L74 190 Z M55 190 L98 96 L142 190 Z M265 190 L306 105 L348 190 Z M325 190 L370 120 L405 190 Z" fill={foreground} opacity="0.65" />
          {/* Rolling mossy hill */}
          <path d="M0 185 Q120 156 220 172 T400 176 L400 220 L0 220 Z" fill={foreground} />
          {/* Little fox silhouette with curled tail */}
          <g transform="translate(170, 128)">
            <ellipse cx="22" cy="34" rx="18" ry="12" fill={accent} />
            <path d="M35 34 Q58 26 52 42 Q42 46 28 40 Z" fill={accent} />
            <path d="M48 34 Q56 36 52 42 Q47 43 44 40 Z" fill="#f8efe2" />
            <circle cx="12" cy="20" r="10" fill={accent} />
            <polygon points="4,13 7,2 13,11" fill={accent} />
            <polygon points="13,11 19,2 21,14" fill={accent} />
            {/* Hanging glowing lantern */}
            <line x1="2" y1="26" x2="-12" y2="22" stroke="#d8c3a5" strokeWidth="1.8" />
            <line x1="-12" y1="22" x2="-12" y2="30" stroke="#d8c3a5" strokeWidth="1.4" />
            <circle cx="-12" cy="36" r="16" fill={glow} opacity="0.22" />
            <rect x="-17" y="30" width="10" height="12" rx="3" fill={glow} />
          </g>
        </g>
      );

    case 'sleepy-cloud':
      return (
        <g transform={`translate(${shiftX * 0.8}, 0)`}>
          {/* Rooftops */}
          <path d="M0 220 L0 168 L58 144 L116 172 L116 220 Z M130 220 L130 178 L195 154 L250 180 L250 220 Z M270 220 L270 164 L340 140 L400 168 L400 220 Z" fill={foreground} />
          <rect x="46" y="175" width="14" height="16" rx="2" fill={glow} opacity="0.7" />
          <rect x="184" y="182" width="12" height="14" rx="2" fill={glow} opacity="0.55" />
          {/* Plump pillow cloud */}
          <g transform="translate(115, 62)">
            <g className="animate-gentle-float">
              <ellipse cx="85" cy="40" rx="68" ry="26" fill="#ebe3d5" opacity="0.92" />
              <circle cx="48" cy="28" r="24" fill="#f3ede2" />
              <circle cx="90" cy="20" r="28" fill="#f7f2e8" />
              <circle cx="128" cy="30" r="22" fill="#ebe3d5" />
              {/* Sleepy closed eyes on cloud */}
              <path d="M68 28 Q74 33 80 28" stroke="#4e4666" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <path d="M96 28 Q102 33 108 28" stroke="#4e4666" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <circle cx="88" cy="37" r="2.8" fill="#d99a7e" opacity="0.7" />
            </g>
          </g>
        </g>
      );

    case 'teacup-dragon':
      return (
        <g transform={`translate(${shiftX}, 0)`}>
          {/* Wooden kitchen table horizon */}
          <rect x="0" y="166" width="400" height="54" fill={foreground} />
          <line x1="0" y1="166" x2="400" y2="166" stroke={glow} strokeWidth="1" opacity="0.25" />
          {/* Porcelain teacup */}
          <g transform="translate(148, 102)">
            <path d="M18 32 C18 60, 86 60, 86 32 Z" fill="#efe7da" />
            <path d="M84 35 C98 35, 98 50, 82 50" fill="none" stroke="#efe7da" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="52" cy="64" rx="46" ry="7" fill="#dfd3c0" />
            {/* Tiny dragon peeking out */}
            <path d="M38 33 Q40 12 56 12 Q68 12 66 33 Z" fill={accent} />
            <polygon points="46,12 43,4 50,10" fill={glow} />
            <polygon points="58,12 62,4 54,10" fill={glow} />
            {/* Tiny wing */}
            <path d="M63 22 Q78 10 74 28 Z" fill={glow} opacity="0.8" />
            {/* Warm ember spark */}
            <circle cx="30" cy="18" r="11" fill={glow} opacity="0.25" />
            <circle cx="30" cy="18" r="3.5" fill={glow} />
          </g>
        </g>
      );

    case 'star-whale':
      return (
        <g transform={`translate(${shiftX * 0.7}, 0)`}>
          {/* Ocean waves */}
          <path d="M0 164 Q50 154 100 164 T200 164 T300 164 T400 164 L400 220 L0 220 Z" fill={foreground} opacity="0.8" />
          <path d="M0 178 Q60 168 120 178 T240 178 T360 178 L400 178 L400 220 L0 220 Z" fill={foreground} />
          {/* Gentle arched whale */}
          <g transform="translate(82, 86)">
            <g className="animate-gentle-float">
              <path d="M20 55 C45 14, 145 12, 186 44 C198 52, 214 48, 224 36 C222 50, 214 58, 204 60 C216 66, 226 62, 232 54 C226 70, 206 72, 188 64 C136 74, 48 76, 20 55 Z" fill={accent} />
              <path d="M34 57 C68 68, 128 67, 165 56 C130 52, 72 52, 34 57 Z" fill={glow} opacity="0.45" />
              <circle cx="52" cy="45" r="2.6" fill="#101d32" />
              {/* Soft mist spout */}
              <path d="M62 24 Q58 6 44 4 M66 24 Q72 6 86 4" stroke={glow} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
            </g>
          </g>
        </g>
      );

    case 'blanket-fort':
      return (
        <g transform={`translate(${shiftX}, 0)`}>
          <rect x="0" y="176" width="400" height="44" fill={foreground} />
          {/* Tent-like quilt fort */}
          <polygon points="84,178 200,74 316,178" fill={accent} opacity="0.85" />
          <polygon points="154,178 200,104 246,178" fill="#1b1218" />
          {/* Warm inner glow */}
          <ellipse cx="200" cy="158" rx="34" ry="20" fill={glow} opacity="0.55" />
          <circle cx="200" cy="152" r="9" fill={glow} />
          {/* String of pennant bunting */}
          <path d="M84 178 Q140 130 200 74 Q260 130 316 178" stroke={glow} strokeWidth="1.5" fill="none" opacity="0.6" />
        </g>
      );

    case 'clockwork-owl':
      return (
        <g transform={`translate(${shiftX}, 0)`}>
          {/* Maple branch */}
          <path d="M0 158 Q140 144 260 156 T400 142 L400 172 Q260 180 140 172 L0 184 Z" fill={foreground} />
          {/* Plump owl */}
          <g transform="translate(166, 78)">
            <ellipse cx="34" cy="48" rx="26" ry="32" fill={accent} />
            <ellipse cx="34" cy="54" rx="16" ry="20" fill="#efe2cc" opacity="0.88" />
            <polygon points="14,22 18,8 26,18" fill={accent} />
            <polygon points="54,22 50,8 42,18" fill={accent} />
            {/* Big expressive owl eyes */}
            <circle cx="24" cy="34" r="9" fill="#f7f1e5" />
            <circle cx="44" cy="34" r="9" fill="#f7f1e5" />
            <circle cx="25" cy="34" r="4" fill="#1d222b" />
            <circle cx="43" cy="34" r="4" fill="#1d222b" />
            <polygon points="31,40 37,40 34,47" fill={glow} />
          </g>
        </g>
      );

    case 'paper-boat':
      return (
        <g transform={`translate(${shiftX}, 0)`}>
          {/* Creek ripples */}
          <path d="M0 166 Q100 158 200 166 T400 166 L400 220 L0 220 Z" fill={foreground} />
          <path d="M40 184 Q120 178 200 184 T360 184" stroke={glow} strokeWidth="1.4" fill="none" opacity="0.45" />
          {/* Folded paper boat */}
          <g transform="translate(142, 114)">
            <g className="animate-gentle-float">
              <polygon points="14,42 102,42 86,58 30,58" fill="#efe5d4" />
              <polygon points="58,6 58,42 22,42" fill="#f7f2e8" />
              <polygon points="58,14 58,42 92,42" fill="#ddd0ba" />
              <line x1="58" y1="6" x2="58" y2="58" stroke="#b9ab94" strokeWidth="1.2" />
            </g>
          </g>
        </g>
      );

    case 'firefly-jar':
      return (
        <g transform={`translate(${shiftX * 0.6}, 0)`}>
          <rect x="0" y="176" width="400" height="44" fill={foreground} />
          {/* Glass jar */}
          <g transform="translate(160, 84)">
            <rect x="20" y="0" width="40" height="10" rx="3" fill="#9c8a72" />
            <rect x="10" y="10" width="60" height="78" rx="14" fill="#fff8e8" fillOpacity="0.12" stroke="#e8dcc8" strokeWidth="2" />
            <circle cx="34" cy="42" r="14" fill={glow} opacity="0.28" />
            <circle cx="50" cy="58" r="12" fill={glow} opacity="0.24" />
            <circle cx="34" cy="42" r="4" fill={glow} className="animate-star-twinkle" />
            <circle cx="50" cy="58" r="3.5" fill={glow} className="animate-star-twinkle" />
            <circle cx="42" cy="30" r="2.6" fill={glow} />
          </g>
        </g>
      );

    case 'dandelion-bear':
      return (
        <g transform={`translate(${shiftX}, 0)`}>
          <path d="M0 184 Q160 158 400 182 L400 220 L0 220 Z" fill={foreground} />
          {/* Fluffy dandelion seeds floating */}
          <g transform="translate(168, 66)">
            <g className="animate-gentle-float">
              <circle cx="32" cy="24" r="24" fill="#f6efe4" opacity="0.25" />
              <line x1="32" y1="24" x2="32" y2="74" stroke="#f0e5d2" strokeWidth="1.6" />
              <path d="M10 18 Q32 2 54 18" stroke="#f7f1e6" strokeWidth="2" fill="none" />
              <path d="M16 26 Q32 10 48 26" stroke="#f7f1e6" strokeWidth="1.6" fill="none" />
              {/* Tiny passenger seed basket */}
              <circle cx="32" cy="80" r="8" fill={accent} />
              <circle cx="28" cy="72" r="3" fill={accent} />
              <circle cx="36" cy="72" r="3" fill={accent} />
            </g>
          </g>
        </g>
      );

    case 'moon-bakery':
      return (
        <g transform={`translate(${shiftX}, 0)`}>
          <path d="M0 178 Q200 162 400 178 L400 220 L0 220 Z" fill={foreground} />
          {/* Cozy bakery cottage & warm chimney */}
          <g transform="translate(136, 98)">
            <rect x="92" y="0" width="16" height="32" fill="#4f383f" />
            <circle cx="102" cy="-12" r="9" fill="#f2e6d8" opacity="0.45" />
            <circle cx="110" cy="-26" r="12" fill="#f2e6d8" opacity="0.3" />
            <polygon points="0,42 64,6 128,42" fill={accent} />
            <rect x="14" y="42" width="100" height="44" fill="#3a282e" />
            <rect x="30" y="52" width="24" height="22" rx="4" fill={glow} />
            <rect x="74" y="50" width="22" height="36" rx="10" fill={glow} opacity="0.8" />
          </g>
        </g>
      );

    case 'whispering-train':
      return (
        <g transform={`translate(${shiftX * 1.1}, 0)`}>
          {/* Viaduct bridge */}
          <rect x="0" y="168" width="400" height="12" fill={foreground} />
          <path d="M25 220 L25 180 A26 26 0 0 1 77 180 L77 220 M125 220 L125 180 A26 26 0 0 1 177 180 L177 220 M225 220 L225 180 A26 26 0 0 1 277 180 L277 220 M325 220 L325 180 A26 26 0 0 1 377 180 L377 220" fill={foreground} />
          {/* Velvet night train */}
          <g transform="translate(88, 120)">
            <rect x="0" y="14" width="96" height="30" rx="5" fill={accent} />
            <rect x="104" y="18" width="108" height="26" rx="5" fill="#414c63" />
            <rect x="14" y="21" width="14" height="12" rx="2" fill={glow} />
            <rect x="36" y="21" width="14" height="12" rx="2" fill={glow} />
            <rect x="118" y="24" width="16" height="10" rx="2" fill={glow} />
            <rect x="144" y="24" width="16" height="10" rx="2" fill={glow} />
            <rect x="170" y="24" width="16" height="10" rx="2" fill={glow} />
            <rect x="14" y="2" width="12" height="14" rx="2" fill="#2c3445" />
            <circle cx="18" cy="46" r="6" fill="#212633" />
            <circle cx="48" cy="46" r="6" fill="#212633" />
            <circle cx="80" cy="46" r="6" fill="#212633" />
            <circle cx="128" cy="46" r="6" fill="#212633" />
            <circle cx="186" cy="46" r="6" fill="#212633" />
          </g>
        </g>
      );

    case 'umbrella-hedgehog':
      return (
        <g transform={`translate(${shiftX}, 0)`}>
          {/* Big garden puddle */}
          <rect x="0" y="168" width="400" height="52" fill={foreground} />
          <ellipse cx="200" cy="182" rx="135" ry="18" fill="#5e7f8c" opacity="0.45" />
          {/* Upside-down umbrella boat */}
          <g transform="translate(148, 120)">
            <g className="animate-gentle-float">
              <path d="M8 38 Q52 72 96 38 Z" fill={accent} />
              <line x1="52" y1="54" x2="52" y2="14" stroke="#efe2cd" strokeWidth="2.6" />
              <path d="M52 14 Q62 6 66 15" stroke="#efe2cd" strokeWidth="2.6" fill="none" strokeLinecap="round" />
              {/* Little hedgehog */}
              <ellipse cx="38" cy="36" rx="14" ry="11" fill="#6b5444" />
              <circle cx="48" cy="35" r="7" fill="#c7ab8e" />
              <circle cx="51" cy="34" r="1.5" fill="#1e1812" />
            </g>
          </g>
        </g>
      );

    case 'pebble-lighthouse':
      return (
        <g transform={`translate(${shiftX}, 0)`}>
          <path d="M0 174 Q120 162 240 174 T400 170 L400 220 L0 220 Z" fill={foreground} />
          {/* Stacked smooth beach pebbles */}
          <g transform="translate(172, 92)">
            {/* Golden beam */}
            <polygon points="28,16 180,-12 180,38" fill={glow} opacity="0.22" />
            <polygon points="28,16 -140,-10 -140,34" fill={glow} opacity="0.16" />
            <ellipse cx="28" cy="76" rx="28" ry="11" fill="#6d7882" />
            <ellipse cx="28" cy="58" rx="22" ry="10" fill="#828e98" />
            <ellipse cx="28" cy="42" rx="17" ry="9" fill="#98a3ad" />
            <ellipse cx="28" cy="28" rx="13" ry="7" fill="#b3bec7" />
            {/* Glowing shell lamp */}
            <circle cx="28" cy="14" r="14" fill={glow} opacity="0.35" />
            <circle cx="28" cy="14" r="6" fill={glow} />
          </g>
        </g>
      );

    case 'pajama-octopus':
      return (
        <g transform={`translate(${shiftX}, 0)`}>
          <path d="M0 176 Q100 164 200 176 T400 176 L400 220 L0 220 Z" fill={foreground} />
          {/* Cheerful octopus with colorful striped socks */}
          <g transform="translate(148, 86)">
            <g className="animate-gentle-float">
              <circle cx="52" cy="36" r="28" fill={accent} />
              <circle cx="42" cy="34" r="4" fill="#1d182b" />
              <circle cx="62" cy="34" r="4" fill="#1d182b" />
              <path d="M46 44 Q52 50 58 44" stroke="#1d182b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              {/* Tentacles with cozy socks */}
              <path d="M28 54 Q10 74 22 86" stroke={accent} strokeWidth="9" fill="none" strokeLinecap="round" />
              <path d="M40 58 Q34 80 42 88" stroke={accent} strokeWidth="9" fill="none" strokeLinecap="round" />
              <path d="M64 58 Q70 80 62 88" stroke={accent} strokeWidth="9" fill="none" strokeLinecap="round" />
              <path d="M76 54 Q94 74 82 86" stroke={accent} strokeWidth="9" fill="none" strokeLinecap="round" />
              {/* Socks on tips */}
              <circle cx="22" cy="86" r="6" fill={glow} />
              <circle cx="42" cy="88" r="6" fill="#9bc7d4" />
              <circle cx="62" cy="88" r="6" fill={glow} />
              <circle cx="82" cy="86" r="6" fill="#9bc7d4" />
            </g>
          </g>
        </g>
      );
  }
}

export const StoryIllustration: React.FC<StoryIllustrationProps> = ({
  story,
  pageIndex = 0,
  skyMood = 'twilight',
  accentProp = 'moon',
  variant = 'cover',
  className = '',
}) => {
  const gradId = `sky-${story.id}-${variant}-${pageIndex}`;
  const glowId = `glow-${story.id}-${variant}-${pageIndex}`;
  const shift = SKY_SHIFT[skyMood];
  const moonX = 318 - (pageIndex * 18) % 60;

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={story.palette.skyTop} />
            <stop offset="100%" stopColor={story.palette.skyBottom} />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={story.palette.glow} stopOpacity="0.4" />
            <stop offset="100%" stopColor={story.palette.glow} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="220" fill={`url(#${gradId})`} />

        {/* Subtle warm atmospheric dusk wash on early pages */}
        <rect
          width="400"
          height="220"
          fill={story.palette.glow}
          opacity={shift.topMix}
        />

        {/* Twinkling stars */}
        <g opacity={shift.starOpacity}>
          <circle cx="48" cy="36" r="1.4" fill="#fff7e6" className="animate-star-twinkle" />
          <circle cx="96" cy="64" r="1.1" fill="#fff7e6" />
          <circle cx="142" cy="28" r="1.6" fill="#fff7e6" className="animate-star-twinkle" />
          <circle cx="212" cy="48" r="1.2" fill="#fff7e6" />
          <circle cx="256" cy="26" r="1.5" fill="#fff7e6" className="animate-star-twinkle" />
          <circle cx="358" cy="76" r="1.3" fill="#fff7e6" />
          <circle cx="72" cy="96" r="1.1" fill="#fff7e6" />
          {accentProp === 'stars' && (
            <>
              <circle cx="182" cy="24" r="2" fill={story.palette.glow} />
              <circle cx="286" cy="68" r="1.8" fill={story.palette.glow} />
            </>
          )}
        </g>

        {/* Crescent / Glowing Moon */}
        <g>
          <circle cx={moonX} cy={shift.moonY} r="36" fill={`url(#${glowId})`} />
          <circle cx={moonX} cy={shift.moonY} r="15" fill={story.palette.glow} opacity="0.92" />
          {accentProp === 'moon' && (
            <circle
              cx={moonX + 6}
              cy={shift.moonY - 3}
              r="12"
              fill={story.palette.skyTop}
              opacity="0.72"
            />
          )}
        </g>

        {/* Soft distant horizon clouds */}
        {accentProp === 'cloud' && (
          <g opacity="0.22" fill="#f5ede0">
            <ellipse cx="90" cy="74" rx="44" ry="12" />
            <ellipse cx="290" cy="86" rx="52" ry="13" />
          </g>
        )}

        {/* Main bespoke motif illustration */}
        {renderMotifArt(story.motif, story.palette, pageIndex)}
      </svg>
    </div>
  );
};
