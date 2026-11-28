// Painted PNG elements — cars, characters and props as watercolor paintings,
// NOT flat SVG stickers. Each PNG was AI-painted in the same watercolor style
// as the backgrounds and keyed to transparency (magenta screen removed).
// They sit IN the painting: bottom-anchored on the ground/road line of the
// background at that shot's zoom, with a soft contact shadow underneath.
// NO three.js, NO SVG cars/characters anywhere in this file.
import React from 'react';

import carSideRedNeutral from '../../elements/car-side-red-neutral.png';
import carSideBlueNeutral from '../../elements/car-side-blue-neutral.png';
import carSideSilverNeutral from '../../elements/car-side-silver-neutral.png';
import carSideGreenNeutral from '../../elements/car-side-green-neutral.png';
import carSideWhiteNeutral from '../../elements/car-side-white-neutral.png';
import carSideGoldNeutral from '../../elements/car-side-gold-neutral.png';
import carSideRedShock from '../../elements/car-side-red-shock.png';
import carSideRedGrumpy from '../../elements/car-side-red-grumpy.png';
import carSideRedHappy from '../../elements/car-side-red-happy.png';
import carSideGreenHappy from '../../elements/car-side-green-happy.png';
import carSideBlueHappy from '../../elements/car-side-blue-happy.png';
import carSideGoldHappy from '../../elements/car-side-gold-happy.png';
import carSideSilverConfused from '../../elements/car-side-silver-confused.png';
import carRearRed from '../../elements/car-rear-red.png';
import carRearSilver from '../../elements/car-rear-silver.png';
import carFrontRedNeutral from '../../elements/car-front-red-neutral.png';

import charHeroWalking from '../../elements/char-hero-walking.png';
import charHeroThinking from '../../elements/char-hero-thinking.png';
import charHeroReaching from '../../elements/char-hero-reaching.png';
import charHeroShock from '../../elements/char-hero-shock.png';
import charHeroHappy from '../../elements/char-hero-happy.png';
import charLadderGreen from '../../elements/char-ladder-green.png';
import charBossPointing from '../../elements/char-boss-pointing.png';
import charSeatedBlue from '../../elements/char-seated-blue.png';
import charSeatedRed from '../../elements/char-seated-red.png';
import charSeatedGreen from '../../elements/char-seated-green.png';
import charSeatedRedGrumpy from '../../elements/char-seated-red-grumpy.png';
import charSkeleton from '../../elements/char-skeleton.png';

import propCameraPole from '../../elements/prop-camera-pole.png';
import propJackpot from '../../elements/prop-jackpot.png';
import propDrum from '../../elements/prop-drum.png';
import propCheckBlank from '../../elements/prop-check-blank.png';
import propLadder from '../../elements/prop-ladder.png';

export type CarAsset =
  | 'side-red-neutral'
  | 'side-blue-neutral'
  | 'side-silver-neutral'
  | 'side-green-neutral'
  | 'side-white-neutral'
  | 'side-gold-neutral'
  | 'side-red-shock'
  | 'side-red-grumpy'
  | 'side-red-happy'
  | 'side-green-happy'
  | 'side-blue-happy'
  | 'side-gold-happy'
  | 'side-silver-confused'
  | 'rear-red'
  | 'rear-silver'
  | 'front-red-neutral';

export const CAR_IMAGES: Record<CarAsset, string> = {
  'side-red-neutral': carSideRedNeutral,
  'side-blue-neutral': carSideBlueNeutral,
  'side-silver-neutral': carSideSilverNeutral,
  'side-green-neutral': carSideGreenNeutral,
  'side-white-neutral': carSideWhiteNeutral,
  'side-gold-neutral': carSideGoldNeutral,
  'side-red-shock': carSideRedShock,
  'side-red-grumpy': carSideRedGrumpy,
  'side-red-happy': carSideRedHappy,
  'side-green-happy': carSideGreenHappy,
  'side-blue-happy': carSideBlueHappy,
  'side-gold-happy': carSideGoldHappy,
  'side-silver-confused': carSideSilverConfused,
  'rear-red': carRearRed,
  'rear-silver': carRearSilver,
  'front-red-neutral': carFrontRedNeutral,
};

export type CharAsset =
  | 'hero-walking'
  | 'hero-thinking'
  | 'hero-reaching'
  | 'hero-shock'
  | 'hero-happy'
  | 'ladder-green'
  | 'boss-pointing'
  | 'seated-blue'
  | 'seated-red'
  | 'seated-green'
  | 'seated-red-grumpy'
  | 'skeleton';

export const CHAR_IMAGES: Record<CharAsset, string> = {
  'hero-walking': charHeroWalking,
  'hero-thinking': charHeroThinking,
  'hero-reaching': charHeroReaching,
  'hero-shock': charHeroShock,
  'hero-happy': charHeroHappy,
  'ladder-green': charLadderGreen,
  'boss-pointing': charBossPointing,
  'seated-blue': charSeatedBlue,
  'seated-red': charSeatedRed,
  'seated-green': charSeatedGreen,
  'seated-red-grumpy': charSeatedRedGrumpy,
  skeleton: charSkeleton,
};

export type PropAsset = 'camera-pole' | 'jackpot' | 'drum' | 'check-blank' | 'ladder';

export const PROP_IMAGES: Record<PropAsset, string> = {
  'camera-pole': propCameraPole,
  jackpot: propJackpot,
  drum: propDrum,
  'check-blank': propCheckBlank,
  ladder: propLadder,
};

const IMG_STYLE: React.CSSProperties = {
  width: '100%',
  height: 'auto',
  display: 'block',
};

/** A painted car. `brake` adds a soft red glow at the rear light (left edge
 *  of a right-facing car; the glow lives inside the flipped wrapper, so it
 *  tracks the flip). Rear lights are red IN the painting. */
export const PaintedCar: React.FC<{
  asset: CarAsset;
  flip?: boolean;
  brake?: boolean;
}> = ({asset, flip = false, brake = false}) => (
  <div style={{position: 'relative', transform: flip ? 'scaleX(-1)' : undefined}}>
    {brake && (
      <div
        style={{
          position: 'absolute',
          left: '-4%',
          top: '52%',
          width: '22%',
          height: '34%',
          background: 'radial-gradient(ellipse at center, rgba(239,43,43,0.75), rgba(239,43,43,0) 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
    )}
    <img src={CAR_IMAGES[asset]} alt="" style={IMG_STYLE} draggable={false} />
  </div>
);

/** A painted character. Expression and pose are baked into the painting. */
export const PaintedCharacter: React.FC<{
  asset: CharAsset;
  flip?: boolean;
  style?: React.CSSProperties;
}> = ({asset, flip = false, style}) => (
  <img
    src={CHAR_IMAGES[asset]}
    alt=""
    style={{...IMG_STYLE, transform: flip ? 'scaleX(-1)' : undefined, ...style}}
    draggable={false}
  />
);

/** A painted prop. Children (e.g. text overlays) are positioned over it. */
export const PaintedProp: React.FC<{
  asset: PropAsset;
  flip?: boolean;
  children?: React.ReactNode;
}> = ({asset, flip = false, children}) => (
  <div style={{position: 'relative', transform: flip ? 'scaleX(-1)' : undefined}}>
    <img src={PROP_IMAGES[asset]} alt="" style={IMG_STYLE} draggable={false} />
    {children}
  </div>
);

/** Soft contact shadow — a blurred dark ellipse that sits on the ground line
 *  directly under the wheels/feet. Rendered inside the element wrapper so it
 *  moves and scales with the element. */
export const ContactShadow: React.FC<{widthPct?: number}> = ({widthPct = 82}) => (
  <div
    style={{
      position: 'absolute',
      left: '50%',
      bottom: -4,
      transform: 'translateX(-50%)',
      width: `${widthPct}%`,
      height: 18,
      background:
        'radial-gradient(ellipse at center, rgba(0,0,0,0.38), rgba(0,0,0,0) 70%)',
      borderRadius: '50%',
      pointerEvents: 'none',
    }}
  />
);
