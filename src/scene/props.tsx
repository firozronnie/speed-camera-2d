// SVG props for the Speed Camera story — ONLY the text/symbol/effect elements
// where vector is correct: the tablet, the question mark, the signs, the
// SLOW! road paint, and the banknotes. Cars, characters, the camera pole,
// the jackpot machine, the lottery drum and the check are PAINTED PNGs now
// (see scene/painted.tsx) — their old SVG versions are deleted.
// Text in signs uses Arial (falls back to DejaVu on the GitHub runner).
import React from 'react';

const INK = '#1a1a1a';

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
