// SVG props for the Speed Camera story — ladder, mailbox, check, tablet,
// jackpot machine, lottery drum, signs, banknotes, flash. All flat 2D.
// Text in signs uses Arial (falls back to DejaVu on the GitHub runner).
import React from 'react';

const INK = '#1a1a1a';

export const Ladder: React.FC = () => (
  <svg viewBox="0 0 120 300" style={{width: '100%', height: 'auto', display: 'block'}}>
    <rect x={14} y={0} width={10} height={300} rx={5} fill="#8A5A2B" stroke={INK} strokeWidth={4} />
    <rect x={96} y={0} width={10} height={300} rx={5} fill="#8A5A2B" stroke={INK} strokeWidth={4} />
    {[30, 80, 130, 180, 230, 275].map((y) => (
      <rect key={y} x={14} y={y} width={92} height={10} rx={5} fill="#A9743F" stroke={INK} strokeWidth={3} />
    ))}
  </svg>
);

export const Mailbox: React.FC = () => (
  <svg viewBox="0 0 140 200" style={{width: '100%', height: 'auto', display: 'block'}}>
    <rect x={62} y={90} width={14} height={110} fill="#8A5A2B" stroke={INK} strokeWidth={4} />
    <rect x={18} y={30} width={104} height={64} rx={18} fill="#C8102E" stroke={INK} strokeWidth={5} />
    <path d="M18 62 L122 62" stroke={INK} strokeWidth={3} />
    <rect x={104} y={10} width={10} height={34} rx={4} fill="#D4A017" stroke={INK} strokeWidth={3} />
  </svg>
);

export const CheckProp: React.FC = () => (
  <svg viewBox="0 0 300 170" style={{width: '100%', height: 'auto', display: 'block'}}>
    <rect x={4} y={4} width={292} height={162} rx={10} fill="#ffffff" stroke={INK} strokeWidth={5} />
    <rect x={14} y={14} width={272} height={142} rx={6} fill="none" stroke="#1a7a3a" strokeWidth={2} />
    <text x={150} y={88} textAnchor="middle" fontSize={52} fontWeight={900} fill="#1a7a3a" fontFamily="Arial, sans-serif">
      $2,000
    </text>
    <text x={150} y={128} textAnchor="middle" fontSize={20} fontWeight={700} fill="#333333" fontFamily="Arial, sans-serif">
      GOOD DRIVER LOTTERY
    </text>
    <path d="M30 40 L70 40 M30 52 L60 52" stroke="#999999" strokeWidth={4} strokeLinecap="round" />
  </svg>
);

export const Tablet: React.FC = () => (
  <svg viewBox="0 0 220 160" style={{width: '100%', height: 'auto', display: 'block'}}>
    <rect x={4} y={4} width={212} height={152} rx={14} fill="#20294A" stroke={INK} strokeWidth={5} />
    <rect x={18} y={18} width={184} height={124} rx={8} fill="#0e1526" />
    {[
      ['#7CFC98', 60],
      ['#7CFC98', 40],
      ['#FFD75E', 80],
      ['#7CFC98', 50],
      ['#FF9D9D', 66],
    ].map(([c, w], i) => (
      <rect key={i} x={32} y={34 + i * 20} width={w as number} height={9} rx={4} fill={c as string} />
    ))}
    <text x={110} y={142} textAnchor="middle" fontSize={15} fontWeight={800} fill="#7CFC98" fontFamily="Arial, sans-serif">
      NEW RULE: FLASH GOOD DRIVERS
    </text>
  </svg>
);

export const JackpotMachine: React.FC = () => (
  <svg viewBox="0 0 300 380" style={{width: '100%', height: 'auto', display: 'block'}}>
    {/* glow */}
    <ellipse cx={150} cy={360} rx={140} ry={22} fill="#D4A017" opacity={0.35} />
    <rect x={40} y={20} width={220} height={330} rx={26} fill="#C8102E" stroke={INK} strokeWidth={6} />
    <rect x={40} y={20} width={220} height={56} rx={26} fill="#D4A017" stroke={INK} strokeWidth={5} />
    <text x={150} y={60} textAnchor="middle" fontSize={34} fontWeight={900} fill="#7a1500" fontFamily="Arial, sans-serif">
      JACKPOT
    </text>
    {/* reels */}
    <rect x={62} y={96} width={176} height={86} rx={12} fill="#ffffff" stroke={INK} strokeWidth={5} />
    {['7', '7', '7'].map((n, i) => (
      <text key={i} x={100 + i * 52} y={162} textAnchor="middle" fontSize={56} fontWeight={900} fill="#C8102E" fontFamily="Arial, sans-serif">
        {n}
      </text>
    ))}
    {/* coin slot + coins */}
    <rect x={110} y={210} width={80} height={26} rx={8} fill="#20294A" stroke={INK} strokeWidth={4} />
    <circle cx={110} cy={292} r={20} fill="#D4A017" stroke={INK} strokeWidth={4} />
    <circle cx={150} cy={300} r={20} fill="#D4A017" stroke={INK} strokeWidth={4} />
    <circle cx={190} cy={292} r={20} fill="#D4A017" stroke={INK} strokeWidth={4} />
    <text x={110} y={299} textAnchor="middle" fontSize={20} fontWeight={900} fill="#7a5b00" fontFamily="Arial, sans-serif">$</text>
    <text x={150} y={307} textAnchor="middle" fontSize={20} fontWeight={900} fill="#7a5b00" fontFamily="Arial, sans-serif">$</text>
    <text x={190} y={299} textAnchor="middle" fontSize={20} fontWeight={900} fill="#7a5b00" fontFamily="Arial, sans-serif">$</text>
    {/* lever */}
    <path d="M262 120 L292 60" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <circle cx={294} cy={56} r={14} fill="#D4A017" stroke={INK} strokeWidth={4} />
  </svg>
);

export const LotteryDrum: React.FC = () => (
  <svg viewBox="0 0 320 300" style={{width: '100%', height: 'auto', display: 'block'}}>
    {/* stand */}
    <path d="M60 240 L160 150 L260 240" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    {/* drum */}
    <circle cx={160} cy={140} r={105} fill="#F2E8D5" stroke={INK} strokeWidth={6} />
    <circle cx={160} cy={140} r={88} fill="none" stroke={INK} strokeWidth={3} />
    {/* cash inside */}
    {[
      [120, 100, -18],
      [170, 90, 12],
      [205, 130, 30],
      [120, 170, 8],
      [180, 180, -24],
      [150, 140, 0],
    ].map(([x, y, r], i) => (
      <g key={i} transform={`rotate(${r} ${x} ${y})`}>
        <rect x={(x as number) - 26} y={(y as number) - 13} width={52} height={26} rx={4} fill="#2E9E44" stroke={INK} strokeWidth={3} />
        <circle cx={x as number} cy={y as number} r={7} fill="#D4A017" stroke={INK} strokeWidth={2} />
      </g>
    ))}
    {/* crank */}
    <circle cx={265} cy={140} r={12} fill="#D4A017" stroke={INK} strokeWidth={4} />
    <path d="M265 140 L296 110" stroke={INK} strokeWidth={7} strokeLinecap="round" />
  </svg>
);

export const QuestionMark: React.FC = () => (
  <svg viewBox="0 0 120 160" style={{width: '100%', height: 'auto', display: 'block'}}>
    <text x={60} y={118} textAnchor="middle" fontSize={140} fontWeight={900} fill="#FFD75E" stroke={INK} strokeWidth={3} fontFamily="Arial, sans-serif">
      ?
    </text>
  </svg>
);

export const FineSign: React.FC<{text: string}> = ({text}) => (
  <svg viewBox="0 0 240 150" style={{width: '100%', height: 'auto', display: 'block'}}>
    <rect x={6} y={6} width={228} height={138} rx={14} fill="#ffffff" stroke={INK} strokeWidth={6} />
    <rect x={16} y={16} width={208} height={118} rx={8} fill="none" stroke="#C8102E" strokeWidth={4} />
    <text x={120} y={68} textAnchor="middle" fontSize={26} fontWeight={800} fill="#333333" fontFamily="Arial, sans-serif">
      SPEED FINE
    </text>
    <text x={120} y={122} textAnchor="middle" fontSize={52} fontWeight={900} fill="#C8102E" fontFamily="Arial, sans-serif">
      {text}
    </text>
  </svg>
);

export const OverheadSign: React.FC<{text: string}> = ({text}) => (
  <svg viewBox="0 0 340 120" style={{width: '100%', height: 'auto', display: 'block'}}>
    <rect x={4} y={4} width={332} height={112} rx={12} fill="#1E7A34" stroke={INK} strokeWidth={5} />
    <text x={170} y={76} textAnchor="middle" fontSize={40} fontWeight={900} fill="#ffffff" fontFamily="Arial, sans-serif">
      {text}
    </text>
  </svg>
);

export const SlowPaint: React.FC = () => (
  <svg viewBox="0 0 700 220" style={{width: '100%', height: 'auto', display: 'block'}}>
    <text
      x={350}
      y={150}
      textAnchor="middle"
      fontSize={150}
      fontWeight={900}
      fill="#FFFFFF"
      stroke="#D4A017"
      strokeWidth={4}
      fontFamily="Arial, sans-serif"
      letterSpacing={8}
    >
      SLOW!
    </text>
  </svg>
);

export const CameraBox: React.FC<{display: string}> = ({display}) => (
  // Tall pole-to-ground design (viewBox 320x900): the box is small and the
  // pole runs all the way to the bottom edge, so it always reaches the
  // ground. Display text is sized to fit fully inside the display panel.
  <svg viewBox="0 0 320 900" style={{width: '100%', height: 'auto', display: 'block'}}>
    {/* pole — reaches the bottom of the frame */}
    <rect x={148} y={120} width={24} height={780} fill="#6E7078" stroke={INK} strokeWidth={4} />
    {/* box — smaller than before */}
    <rect x={70} y={30} width={180} height={100} rx={16} fill="#3a3f45" stroke={INK} strokeWidth={5} />
    <circle cx={160} cy={80} r={30} fill="#20294A" stroke={INK} strokeWidth={4} />
    <circle cx={160} cy={80} r={14} fill="#7FC4E8" stroke={INK} strokeWidth={3} />
    <circle cx={152} cy={72} r={4} fill="#ffffff" />
    {/* display — text fits inside (16px, ~134px wide in a 164px panel) */}
    <rect x={78} y={140} width={164} height={44} rx={8} fill="#0e1526" stroke={INK} strokeWidth={4} />
    <text x={160} y={170} textAnchor="middle" fontSize={16} fontWeight={800} fill="#7CFC98" fontFamily="Arial, sans-serif">
      {display}
    </text>
  </svg>
);

export const TvGlow: React.FC = () => (
  <svg viewBox="0 0 300 170" style={{width: '100%', height: 'auto', display: 'block'}}>
    <rect x={4} y={4} width={292} height={162} rx={8} fill="#7CFC00" opacity={0.9} />
    {/* football pitch */}
    <rect x={14} y={14} width={272} height={142} rx={4} fill="#2E9E44" />
    <path d="M150 14 L150 156" stroke="#ffffff" strokeWidth={4} />
    <circle cx={150} cy={85} r={26} fill="none" stroke="#ffffff" strokeWidth={4} />
    <rect x={14} y={55} width={34} height={60} fill="none" stroke="#ffffff" strokeWidth={4} />
    <rect x={252} y={55} width={34} height={60} fill="none" stroke="#ffffff" strokeWidth={4} />
    <circle cx={110} cy={70} r={7} fill="#ffffff" />
    <circle cx={190} cy={100} r={7} fill="#C8102E" />
    <circle cx={150} cy={120} r={6} fill="#ffffff" stroke={INK} strokeWidth={2} />
  </svg>
);

// Deterministic pseudo-random from an index (stable across frames).
function prand(i: number, salt: number): number {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

// Banknotes: 'burst' explodes out from a point, 'rain' falls from the top.
export const Banknotes: React.FC<{
  mode: 'burst' | 'rain';
  frame: number;
  shotStart: number;
  count?: number;
}> = ({mode, frame, shotStart, count = 26}) => {
  const t = frame - shotStart;
  const notes = [];
  for (let i = 0; i < count; i++) {
    const r1 = prand(i, 1);
    const r2 = prand(i, 2);
    const r3 = prand(i, 3);
    let x: number;
    let y: number;
    let rot: number;
    if (mode === 'burst') {
      const dist = Math.min(1, t / 22) * (180 + r1 * 260);
      const ang = r2 * Math.PI * 2;
      // Clamped to the frame — no note may park in a corner or off-screen.
      x = Math.min(94, Math.max(6, 50 + Math.cos(ang) * dist * 0.45));
      y = Math.min(94, Math.max(6, 42 + Math.sin(ang) * dist * 0.28 - Math.min(1, t / 22) * 60 * r3));
      rot = (r3 - 0.5) * 160 + t * 2;
    } else {
      const speed = 2.2 + r1 * 2.4;
      const startY = -12 - r2 * 30;
      y = (startY + t * speed) % 94;
      x = Math.min(94, Math.max(6, 4 + r2 * 92 + Math.sin((t + i * 9) * 0.06) * 3));
      rot = Math.sin((t + i * 7) * 0.05) * 40;
    }
    notes.push(
      <g key={i} transform={`translate(${x * 10.8} ${y * 19.2}) rotate(${rot})`}>
        <rect x={-32} y={-15} width={64} height={30} rx={5} fill="#2E9E44" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={0} r={9} fill="#D4A017" stroke={INK} strokeWidth={2} />
        <text x={0} y={5} textAnchor="middle" fontSize={13} fontWeight={900} fill="#7a5b00" fontFamily="Arial, sans-serif">
          $
        </text>
      </g>,
    );
  }
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{position: 'absolute', left: 0, top: 0}}>
      {notes}
    </svg>
  );
};
