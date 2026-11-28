// FLAT 2D character, Timeless Moments / Ricks grammar:
// big round WHITE head, dot eyes, thick black outline, NO nose, NO ears,
// hair only as side-hair or caps, small moustache at most, thin black stick
// arms (no fingers) and legs, small dark oval shoes. Skin = the white head.
// Hero wears a mustard-orange jacket, RED scarf, dark blue trousers, grey
// flat cap. Eyes blink (short lines); shock = white circles with dots,
// anger = angled slits. A soft contact shadow grounds the feet — nothing
// may float (ladder pose excepted: the character is up on the ladder).
// NEVER a 3D character. Drawn as pure SVG — no three.js anywhere.
import React from 'react';

export type Emotion =
  | 'neutral'
  | 'shock'
  | 'worry'
  | 'happy'
  | 'grumpy'
  | 'confused'
  | 'thinking'
  | 'sleep';

export type Pose =
  | 'standing'
  | 'seated'
  | 'walking'
  | 'reaching'
  | 'pointing'
  | 'ladder'
  | 'armsOut'
  | 'holdingCheck'
  | 'onChin';

export type CharacterProps = {
  emotion?: Emotion;
  pose?: Pose;
  jacket?: string;
  trousers?: string;
  cap?: 'flat' | 'peaked' | 'none';
  capColor?: string;
  hair?: string;
  moustache?: string;
  scarf?: boolean; // hero's red scarf
  blink?: boolean; // eyes become short lines for a few frames
  flip?: boolean;
  walking?: boolean;
  walkPhase?: number; // 0..1, drives the gait
  skeleton?: boolean; // the X-ray gag (shot 10) — the ONLY skeleton
  redFace?: boolean; // payoff (shot 26) — face turns solid red
  redAmount?: number; // 0..1, how red the face is
};

const INK = '#1a1a1a';

function lerpColor(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const out = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return `rgb(${out[0]}, ${out[1]}, ${out[2]})`;
}

function Eyes({emotion, blink}: {emotion: Emotion; blink?: boolean}) {
  if (emotion === 'shock') {
    return (
      <>
        <circle cx={82} cy={62} r={13} fill="#ffffff" stroke={INK} strokeWidth={4} />
        <circle cx={118} cy={62} r={13} fill="#ffffff" stroke={INK} strokeWidth={4} />
        <circle cx={82} cy={62} r={5} fill={INK} />
        <circle cx={118} cy={62} r={5} fill={INK} />
      </>
    );
  }
  if (emotion === 'sleep') {
    return (
      <>
        <path d="M74 64 Q82 70 90 64" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <path d="M110 64 Q118 70 126 64" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </>
    );
  }
  if (emotion === 'grumpy') {
    // anger = angled slits, no dots
    return (
      <>
        <path d="M74 56 L90 66" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <path d="M126 56 L110 66" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </>
    );
  }
  if (blink) {
    // blink = short horizontal lines
    return (
      <>
        <path d="M74 62 L90 62" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <path d="M110 62 L126 62" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </>
    );
  }
  return (
    <>
      <circle cx={82} cy={62} r={6} fill={INK} />
      <circle cx={118} cy={62} r={6} fill={INK} />
    </>
  );
}

function Brows({emotion}: {emotion: Emotion}) {
  if (emotion === 'worry') {
    return (
      <>
        <path d="M72 46 L90 40" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <path d="M128 46 L110 40" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </>
    );
  }
  if (emotion === 'grumpy') {
    return (
      <>
        <path d="M72 40 L90 48" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <path d="M128 40 L110 48" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </>
    );
  }
  if (emotion === 'confused') {
    return (
      <>
        <path d="M72 46 L90 40" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <path d="M110 46 L128 46" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </>
    );
  }
  return (
    <>
      <path d="M72 46 L90 46" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M110 46 L128 46" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </>
  );
}

function Mouth({emotion}: {emotion: Emotion}) {
  switch (emotion) {
    case 'shock':
      return <ellipse cx={100} cy={96} rx={11} ry={14} fill={INK} />;
    case 'worry':
      return <path d="M88 104 Q100 94 112 104" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />;
    case 'happy':
      return <path d="M86 92 Q100 108 114 92" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    case 'grumpy':
      // gritted teeth: white bar with vertical tooth lines
      return (
        <g>
          <rect x={86} y={94} width={28} height={10} rx={3} fill="#ffffff" stroke={INK} strokeWidth={3} />
          <path d="M95 94 L95 104" stroke={INK} strokeWidth={2} />
          <path d="M105 94 L105 104" stroke={INK} strokeWidth={2} />
        </g>
      );
    default:
      return <path d="M90 98 L110 98" stroke={INK} strokeWidth={4} strokeLinecap="round" />;
  }
}

function Skeleton() {
  return (
    <g stroke="#ffffff" strokeWidth={7} strokeLinecap="round" fill="none">
      {/* skull */}
      <circle cx={100} cy={66} r={48} fill="#ffffff" stroke={INK} strokeWidth={6} />
      <circle cx={82} cy={60} r={10} fill={INK} stroke="none" />
      <circle cx={118} cy={60} r={10} fill={INK} stroke="none" />
      <path d="M94 88 L106 88" stroke={INK} strokeWidth={4} />
      {/* spine + ribs */}
      <path d="M100 114 L100 210" />
      <path d="M78 140 L122 140" />
      <path d="M76 162 L124 162" />
      <path d="M78 184 L122 184" />
      {/* arms */}
      <path d="M78 140 L52 190" />
      <path d="M122 140 L148 190" />
      {/* legs */}
      <path d="M100 210 L82 280" />
      <path d="M100 210 L118 280" />
      <path d="M82 280 L74 306" />
      <path d="M118 280 L126 306" />
    </g>
  );
}

export const FlatCharacter: React.FC<CharacterProps> = ({
  emotion = 'neutral',
  pose = 'standing',
  jacket = '#E8912D',
  trousers = '#25304F',
  cap = 'none',
  capColor = '#6E7078',
  hair,
  moustache,
  scarf = false,
  blink = false,
  flip = false,
  walking = false,
  walkPhase = 0,
  skeleton = false,
  redFace = false,
  redAmount = 0,
}) => {
  const headFill = redFace ? lerpColor('#ffffff', '#E53935', redAmount) : '#ffffff';
  const swing = walking ? Math.sin(walkPhase * Math.PI * 2) * 22 : 0;
  const headTilt = emotion === 'confused' ? 8 : 0;

  // Soft contact shadow under the feet — grounds the character on the
  // road/floor. Seated: under the dangling feet. Ladder: none (up a ladder).
  const shadow =
    pose === 'ladder'
      ? null
      : pose === 'seated'
        ? {cy: 276, rx: 56, ry: 7}
        : {cy: 314, rx: 72, ry: 8};

  // Arms: each arm is a line from shoulder; endpoints depend on pose.
  let armL: [number, number, number, number] = [76, 150, 58, 210];
  let armR: [number, number, number, number] = [124, 150, 142, 210];
  if (pose === 'walking') {
    armL = [76, 150, 58 - swing * 0.6, 205];
    armR = [124, 150, 142 + swing * 0.6, 205];
  } else if (pose === 'reaching') {
    armR = [124, 150, 168, 118];
  } else if (pose === 'pointing') {
    armR = [124, 150, 178, 140];
  } else if (pose === 'ladder') {
    armL = [76, 150, 62, 96];
    armR = [124, 150, 138, 96];
  } else if (pose === 'armsOut') {
    armL = [76, 150, 34, 132];
    armR = [124, 150, 166, 132];
  } else if (pose === 'holdingCheck') {
    armL = [76, 150, 92, 176];
    armR = [124, 150, 108, 176];
  } else if (pose === 'onChin') {
    armR = [124, 150, 112, 108];
  }

  // Legs: from hips; walking alternates, seated bends.
  let legL: [number, number, number, number] = [88, 232, 84, 300];
  let legR: [number, number, number, number] = [112, 232, 116, 300];
  if (pose === 'walking') {
    legL = [88, 232, 84 - swing, 296];
    legR = [112, 232, 116 + swing, 296];
  } else if (pose === 'seated') {
    legL = [88, 232, 96, 268];
    legR = [112, 232, 118, 268];
  } else if (pose === 'ladder') {
    legL = [88, 232, 76, 292];
    legR = [112, 232, 126, 288];
  }

  return (
    <svg
      viewBox="0 0 200 340"
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        transform: flip ? 'scaleX(-1)' : undefined,
        overflow: 'visible',
      }}
    >
      {/* contact shadow — under the feet, behind the body */}
      {shadow && (
        <ellipse cx={100} cy={shadow.cy} rx={shadow.rx} ry={shadow.ry} fill="#000000" opacity={0.28} />
      )}
      {skeleton ? (
        <Skeleton />
      ) : (
        <g>
          {/* legs */}
          <path
            d={`M${legL[0]} ${legL[1]} L${legL[2]} ${legL[3]}`}
            stroke={trousers}
            strokeWidth={13}
            strokeLinecap="round"
          />
          <path
            d={`M${legR[0]} ${legR[1]} L${legR[2]} ${legR[3]}`}
            stroke={trousers}
            strokeWidth={13}
            strokeLinecap="round"
          />
          {/* shoes */}
          <ellipse cx={legL[2] + 4} cy={legL[3] + 6} rx={13} ry={7} fill={INK} />
          <ellipse cx={legR[2] + 4} cy={legR[3] + 6} rx={13} ry={7} fill={INK} />
          {/* torso / jacket */}
          <rect x={70} y={132} width={60} height={104} rx={16} fill={jacket} stroke={INK} strokeWidth={5} />
          {/* jacket buttons */}
          <circle cx={100} cy={158} r={3.5} fill={INK} />
          <circle cx={100} cy={182} r={3.5} fill={INK} />
          <circle cx={100} cy={206} r={3.5} fill={INK} />
          {/* arms */}
          <path
            d={`M${armL[0]} ${armL[1]} L${armL[2]} ${armL[3]}`}
            stroke={jacket}
            strokeWidth={11}
            strokeLinecap="round"
          />
          <path
            d={`M${armR[0]} ${armR[1]} L${armR[2]} ${armR[3]}`}
            stroke={jacket}
            strokeWidth={11}
            strokeLinecap="round"
          />
          {/* head */}
          <g transform={`rotate(${headTilt} 100 70)`}>
            <circle cx={100} cy={70} r={52} fill={headFill} stroke={INK} strokeWidth={6} />
            {hair && (
              <>
                <path d="M50 62 Q48 30 72 26" fill="none" stroke={hair} strokeWidth={9} strokeLinecap="round" />
                <path d="M150 62 Q152 30 128 26" fill="none" stroke={hair} strokeWidth={9} strokeLinecap="round" />
              </>
            )}
            {cap === 'flat' && (
              <path d="M50 52 Q100 6 150 52 Q100 34 50 52 Z" fill={capColor} stroke={INK} strokeWidth={4} />
            )}
            {cap === 'peaked' && (
              <>
                <path d="M52 54 Q100 8 148 54 Q100 36 52 54 Z" fill={capColor} stroke={INK} strokeWidth={4} />
                <rect x={48} y={50} width={104} height={9} rx={4} fill="#D4A017" stroke={INK} strokeWidth={3} />
                <circle cx={100} cy={28} r={4} fill="#D4A017" stroke={INK} strokeWidth={2} />
              </>
            )}
            <Eyes emotion={emotion} blink={blink} />
            <Brows emotion={emotion} />
            {moustache && (
              <ellipse cx={100} cy={84} rx={13} ry={5} fill={moustache} />
            )}
            <Mouth emotion={emotion} />
          </g>
          {/* hero's red scarf — band at the neck + fluttering tail */}
          {scarf && (
            <g>
              <rect x={74} y={126} width={52} height={12} rx={6} fill="#C8102E" stroke={INK} strokeWidth={3} />
              <path d="M116 132 L140 148 L134 170 L110 148 Z" fill="#C8102E" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            </g>
          )}
          {/* check held in front (holdingCheck pose) */}
          {pose === 'holdingCheck' && (
            <g transform="rotate(-8 100 190)">
              <rect x={62} y={176} width={76} height={44} rx={4} fill="#ffffff" stroke={INK} strokeWidth={4} />
              <text x={100} y={205} textAnchor="middle" fontSize={22} fontWeight={900} fill="#1a7a3a" fontFamily="Arial, sans-serif">
                $2,000
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
};
