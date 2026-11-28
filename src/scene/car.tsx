// Flat 2D car, Timeless Moments style — red #C8102E with cream + gold trim.
// Drawn as pure SVG — NO three.js, NO 3D geometry.
// Rear lights are ALWAYS RED (#EF2B2B), never white. Brake lights glow when
// braking. Wheels spin via the wheelSpin angle (radians).
// Every car carries a soft contact shadow under its wheels — nothing floats.
import React from 'react';
import type {Emotion} from './character';

export type CarVariant = 'side' | 'rear' | 'front';
export type CarColor = '#C8102E' | '#1565C0' | '#C8CDD2' | '#2E9E44' | '#F2F2F2' | '#D4A017';

export type CarProps = {
  color: CarColor;
  variant?: CarVariant;
  brake?: boolean;
  wheelSpin?: number;
  flip?: boolean;
  driverEmotion?: Emotion;
  driverCap?: 'flat' | 'peaked' | 'none';
  driverJacket?: string;
};

const INK = '#1a1a1a';
const REAR_RED = '#EF2B2B';
const GLASS = '#BFE3F2';
const CREAM = '#F2E8D5';
const GOLD = '#D4A017';

function Wheel({cx, cy, spin}: {cx: number; cy: number; spin: number}) {
  const deg = (spin * 180) / Math.PI;
  return (
    <g>
      <circle cx={cx} cy={cy} r={24} fill={INK} />
      <circle cx={cx} cy={cy} r={13} fill="#8a8f96" stroke={GOLD} strokeWidth={2.5} />
      <g transform={`rotate(${deg} ${cx} ${cy})`}>
        <path d={`M${cx} ${cy - 11} L${cx} ${cy + 11}`} stroke="#d7dade" strokeWidth={3} />
        <path d={`M${cx - 11} ${cy} L${cx + 11} ${cy}`} stroke="#d7dade" strokeWidth={3} />
      </g>
    </g>
  );
}

export const Car2D: React.FC<CarProps> = ({
  color,
  variant = 'side',
  brake = false,
  wheelSpin = 0,
  flip = false,
  driverEmotion = 'neutral',
  driverCap = 'none',
  driverJacket = '#E8912D',
}) => {
  const flipStyle = flip ? {transform: 'scaleX(-1)'} : undefined;

  if (variant === 'rear') {
    return (
      <svg viewBox="0 0 220 198" style={{width: '100%', height: 'auto', display: 'block', ...(flipStyle ?? {})}}>
        {/* contact shadow under the wheels */}
        <ellipse cx={110} cy={190} rx={95} ry={7} fill="#000000" opacity={0.28} />
        {/* body */}
        <rect x={20} y={50} width={180} height={100} rx={22} fill={color} stroke={INK} strokeWidth={5} />
        <rect x={38} y={18} width={144} height={52} rx={16} fill={color} stroke={INK} strokeWidth={5} />
        {/* rear window */}
        <rect x={52} y={28} width={116} height={34} rx={10} fill={GLASS} stroke={INK} strokeWidth={4} />
        {/* cream trim stripe */}
        <rect x={24} y={90} width={172} height={8} rx={4} fill={CREAM} stroke={INK} strokeWidth={2} />
        {/* bumper */}
        <rect x={16} y={138} width={188} height={18} rx={9} fill="#3a3f45" stroke={INK} strokeWidth={4} />
        {/* tail lights — ALWAYS RED */}
        <rect x={30} y={66} width={34} height={18} rx={7} fill={REAR_RED} stroke={INK} strokeWidth={4} />
        <rect x={156} y={66} width={34} height={18} rx={7} fill={REAR_RED} stroke={INK} strokeWidth={4} />
        {brake && (
          <>
            <circle cx={47} cy={75} r={26} fill={REAR_RED} opacity={0.45} />
            <circle cx={173} cy={75} r={26} fill={REAR_RED} opacity={0.45} />
          </>
        )}
        {/* license plate */}
        <rect x={88} y={100} width={44} height={20} rx={4} fill="#ffffff" stroke={INK} strokeWidth={3} />
        {/* wheels */}
        <rect x={28} y={152} width={30} height={26} rx={6} fill={INK} />
        <rect x={162} y={152} width={30} height={26} rx={6} fill={INK} />
      </svg>
    );
  }

  if (variant === 'front') {
    return (
      <svg viewBox="0 0 220 198" style={{width: '100%', height: 'auto', display: 'block', ...(flipStyle ?? {})}}>
        {/* contact shadow under the wheels */}
        <ellipse cx={110} cy={190} rx={95} ry={7} fill="#000000" opacity={0.28} />
        {/* body */}
        <rect x={20} y={50} width={180} height={100} rx={22} fill={color} stroke={INK} strokeWidth={5} />
        <rect x={38} y={18} width={144} height={52} rx={16} fill={color} stroke={INK} strokeWidth={5} />
        {/* windscreen with the driver INSIDE, head below the roofline */}
        <rect x={52} y={28} width={116} height={34} rx={10} fill={GLASS} stroke={INK} strokeWidth={4} />
        <circle cx={110} cy={52} r={13} fill="#ffffff" stroke={INK} strokeWidth={3} />
        <circle cx={105} cy={50} r={2.5} fill={INK} />
        <circle cx={115} cy={50} r={2.5} fill={INK} />
        {driverCap === 'flat' && (
          <path d="M98 44 Q110 32 122 44 Q110 38 98 44 Z" fill="#6E7078" stroke={INK} strokeWidth={2.5} />
        )}
        {driverEmotion === 'grumpy' && (
          <path d="M104 58 L116 58" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
        )}
        {/* grille */}
        <rect x={80} y={86} width={60} height={16} rx={6} fill="#3a3f45" stroke={INK} strokeWidth={3} />
        {/* cream trim stripe */}
        <rect x={24} y={104} width={172} height={8} rx={4} fill={CREAM} stroke={INK} strokeWidth={2} />
        {/* headlights + glow */}
        <circle cx={44} cy={76} r={20} fill="#FFF7C0" opacity={0.35} />
        <circle cx={176} cy={76} r={20} fill="#FFF7C0" opacity={0.35} />
        <circle cx={44} cy={76} r={13} fill="#FFF7C0" stroke={INK} strokeWidth={4} />
        <circle cx={176} cy={76} r={13} fill="#FFF7C0" stroke={INK} strokeWidth={4} />
        {/* bumper */}
        <rect x={16} y={138} width={188} height={18} rx={9} fill="#3a3f45" stroke={INK} strokeWidth={4} />
        {/* wheels */}
        <rect x={28} y={152} width={30} height={26} rx={6} fill={INK} />
        <rect x={162} y={152} width={30} height={26} rx={6} fill={INK} />
        {/* driver jacket hint at the bottom of the windscreen */}
        <rect x={96} y={60} width={28} height={8} rx={4} fill={driverJacket} />
      </svg>
    );
  }

  // side view
  return (
    <svg viewBox="0 0 320 150" style={{width: '100%', height: 'auto', display: 'block', ...(flipStyle ?? {})}}>
      {/* contact shadow under the wheels */}
      <ellipse cx={160} cy={140} rx={145} ry={8} fill="#000000" opacity={0.28} />
      {/* body */}
      <path
        d="M22 108 L22 78 Q22 66 40 64 L78 60 Q96 34 130 32 L196 32 Q232 34 248 60 L292 66 Q306 68 306 82 L306 104 Q306 112 296 112 L26 112 Q22 112 22 108 Z"
        fill={color}
        stroke={INK}
        strokeWidth={5}
      />
      {/* windows */}
      <path d="M104 58 Q118 40 142 38 L142 58 Z" fill={GLASS} stroke={INK} strokeWidth={4} />
      <path d="M150 38 L192 38 Q214 40 226 58 L150 58 Z" fill={GLASS} stroke={INK} strokeWidth={4} />
      {/* driver head inside the front window, below the roofline */}
      <circle cx={168} cy={50} r={11} fill="#ffffff" stroke={INK} strokeWidth={3} />
      <circle cx={164} cy={48} r={2.2} fill={INK} />
      <circle cx={172} cy={48} r={2.2} fill={INK} />
      {driverCap === 'flat' && (
        <path d="M158 44 Q168 34 178 44 Q168 39 158 44 Z" fill="#6E7078" stroke={INK} strokeWidth={2.5} />
      )}
      {driverEmotion === 'shock' && (
        <>
          <circle cx={164} cy={48} r={3.5} fill="#ffffff" stroke={INK} strokeWidth={1.5} />
          <circle cx={172} cy={48} r={3.5} fill="#ffffff" stroke={INK} strokeWidth={1.5} />
          <ellipse cx={168} cy={56} rx={3.5} ry={4.5} fill={INK} />
        </>
      )}
      {driverEmotion === 'grumpy' && (
        <path d="M162 56 L174 56" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
      )}
      {driverEmotion === 'happy' && (
        <path d="M162 54 Q168 60 174 54" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
      )}
      {/* door line + handle */}
      <path d="M148 62 L148 108" stroke={INK} strokeWidth={3} opacity={0.5} />
      <rect x={196} y={72} width={16} height={5} rx={2.5} fill={INK} opacity={0.6} />
      {/* headlight + glow */}
      <ellipse cx={298} cy={86} rx={18} ry={12} fill="#FFF7C0" opacity={0.35} />
      <ellipse cx={298} cy={86} rx={10} ry={7} fill="#FFF7C0" stroke={INK} strokeWidth={3} />
      {/* rear light — ALWAYS RED */}
      <rect x={20} y={78} width={12} height={16} rx={4} fill={REAR_RED} stroke={INK} strokeWidth={3} />
      {brake && <circle cx={26} cy={86} r={22} fill={REAR_RED} opacity={0.5} />}
      {/* cream + gold trim along the lower body */}
      <path d="M22 100 L306 100" stroke={CREAM} strokeWidth={5} />
      <path d="M22 106 L306 106" stroke={GOLD} strokeWidth={3} />
      {/* wheels */}
      <Wheel cx={88} cy={112} spin={wheelSpin} />
      <Wheel cx={238} cy={112} spin={wheelSpin} />
    </svg>
  );
};
