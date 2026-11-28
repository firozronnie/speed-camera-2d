// Shot table — one row per shot, driven by the measured voice timings.
// NO three.js. Cars and characters are PAINTED PNGs (see scene/painted.tsx),
// NOT SVG stickers. Every element is positioned in % of the 1152x2048
// BACKGROUND PICTURE (the elements live inside the same transformed layer as
// the background, so the camera moves them together with the world — a car
// can never drift off its road line when the camera pans/zooms).
//
// GROUNDING: `y` is the GROUND LINE — the bottom of the element (wheels /
// feet / pole base / drum stand) sits exactly on it. y is % of picture
// height. Road-line values were measured from each background painting:
//   street-day   near 85 / mid 72 / far 60   (vanishing point ~50%,55%)
//   street-wide  near 85 / mid 70 / far 55
//   street-pole  road bottom, near 88
//   street-low   near 88 / mid 75 / far 62
//   highway      winding curve, centre ~65
//   workshop     floor 80
//   mailbox-street  stone path 80
//   mailbox-close   stone path 85
//   street-night near 85 / mid 72
//   night-lamps  road bottom, near 85
//   street-dusk  near 85 / mid 72
//   dusk-close   near 88 / mid 75
//   living-room  floor 88 / sofa seat 76
//   living-sofa  floor 90 / sofa seat 78
import type {CarAsset, CharAsset} from './painted';
import bgStreetDay from '../../backgrounds/bg-street-day.jpg';
import bgHighwaySkyline from '../../backgrounds/bg-highway-skyline.jpg';
import bgRoadSlow from '../../backgrounds/bg-road-slow.jpg';
import bgStreetNight from '../../backgrounds/bg-street-night.jpg';
import bgWorkshop from '../../backgrounds/bg-workshop.jpg';
import bgMailboxStreet from '../../backgrounds/bg-mailbox-street.jpg';
import bgLivingRoom from '../../backgrounds/bg-living-room.jpg';
import bgStreetDusk from '../../backgrounds/bg-street-dusk.jpg';
import bgStreetWide from '../../backgrounds/bg-street-wide.jpg';
import bgStreetPole from '../../backgrounds/bg-street-pole.jpg';
import bgStreetLow from '../../backgrounds/bg-street-low.jpg';
import bgMailboxClose from '../../backgrounds/bg-mailbox-close.jpg';
import bgNightLamps from '../../backgrounds/bg-night-lamps.jpg';
import bgDuskClose from '../../backgrounds/bg-dusk-close.jpg';
import bgLivingSofa from '../../backgrounds/bg-living-sofa.jpg';

export type BgKey =
  | 'street-day'
  | 'highway'
  | 'road-slow'
  | 'street-night'
  | 'workshop'
  | 'mailbox-street'
  | 'living-room'
  | 'street-dusk'
  | 'street-wide'
  | 'street-pole'
  | 'street-low'
  | 'mailbox-close'
  | 'night-lamps'
  | 'dusk-close'
  | 'living-sofa';

export const BACKGROUNDS: Record<BgKey, string> = {
  'street-day': bgStreetDay,
  highway: bgHighwaySkyline,
  'road-slow': bgRoadSlow,
  'street-night': bgStreetNight,
  workshop: bgWorkshop,
  'mailbox-street': bgMailboxStreet,
  'living-room': bgLivingRoom,
  'street-dusk': bgStreetDusk,
  'street-wide': bgStreetWide,
  'street-pole': bgStreetPole,
  'street-low': bgStreetLow,
  'mailbox-close': bgMailboxClose,
  'night-lamps': bgNightLamps,
  'dusk-close': bgDuskClose,
  'living-sofa': bgLivingSofa,
};

export type HudDef =
  | {text: string; color: 'red' | 'green'}
  | {segments: {from: number; to: number; text: string; color: 'red' | 'green'}[]};

export type ShotElement =
  | {
      kind: 'car';
      asset: CarAsset;
      x: number;
      y: number; // ground line: bottom of the wheels, % of picture height
      size: number;
      brake?: boolean;
      flip?: boolean;
      drive?: {fromX: number; toX: number; fromY?: number; toY?: number};
      grow?: {from: number; to: number};
      show?: {from: number; to: number};
    }
  | {
      kind: 'character';
      asset: CharAsset;
      x: number;
      y: number; // ground line: bottom of the feet, % of picture height
      size: number;
      flip?: boolean;
      drive?: {fromX: number; toX: number};
      bob?: boolean; // walking bob
      show?: {from: number; to: number};
      anchor?: 'bottom' | 'center';
      asset2?: CharAsset; // crossfade target (e.g. face turning red)
      crossfadeFromFrame?: number;
    }
  | {
      kind: 'prop';
      prop:
        | 'cameraBox'
        | 'check'
        | 'jackpot'
        | 'drum'
        | 'fineSign'
        | 'overhead'
        | 'slowPaint'
        | 'tablet'
        | 'question';
      x: number;
      y: number;
      size: number;
      text?: string;
      text2?: string;
      flipAtFrame?: number;
      rotate?: number;
      anchor?: 'bottom' | 'center';
      show?: {from: number; to: number};
    }
  | {kind: 'notes'; mode: 'burst' | 'rain'};

export type Shot = {
  id: number;
  start: number;
  end: number;
  bg: BgKey;
  dark?: boolean;
  flash?: {at: number; dur: number}[];
  hud?: HudDef | null;
  elements: ShotElement[];
  captionY?: number; // caption top in px (default 1420); sofa shots use 1080
};

export const SHOTS: Shot[] = [
  // 1 — HOOK. Street corner, two cars pass at speed, opposite directions.
  {
    id: 1,
    start: 0,
    end: 102,
    bg: 'street-day',
    elements: [
      {kind: 'car', asset: 'side-blue-neutral', x: 50, y: 78, size: 430, drive: {fromX: -20, toX: 115}},
      {kind: 'car', asset: 'side-silver-neutral', x: 50, y: 84, size: 490, flip: true, drive: {fromX: 120, toX: -15}},
    ],
  },
  // 2 — FRONT approach, straight at the camera, right at the corner.
  {
    id: 2,
    start: 103,
    end: 149,
    bg: 'street-low',
    hud: {text: '62 MPH', color: 'red'},
    elements: [
      {kind: 'car', asset: 'front-red-neutral', x: 50, y: 84, size: 620, grow: {from: 380, to: 620}},
    ],
  },
  // 3 — SLAMS THE BRAKES. HUD flips to 18 MPH GREEN. Red car, shock driver.
  {
    id: 3,
    start: 150,
    end: 184,
    bg: 'street-low',
    captionY: 1560,
    hud: {text: '18 MPH', color: 'green'},
    elements: [
      {kind: 'car', asset: 'side-red-shock', x: 50, y: 80, size: 560, brake: true},
    ],
  },
  // 4 — REAR view, he accelerates away from the corner. HUD back to 62 RED.
  {
    id: 4,
    start: 185,
    end: 228,
    bg: 'street-low',
    hud: {text: '62 MPH', color: 'red'},
    elements: [
      {kind: 'car', asset: 'rear-red', x: 50, y: 82, size: 380, grow: {from: 620, to: 380}},
    ],
  },
  // 5 — EVERY driver slams the brakes. Wide high view of the corner.
  {
    id: 5,
    start: 229,
    end: 332,
    bg: 'street-wide',
    elements: [
      {kind: 'car', asset: 'side-red-neutral', x: 16, y: 66, size: 320, brake: true},
      {kind: 'car', asset: 'side-blue-neutral', x: 34, y: 70, size: 340, brake: true},
      {kind: 'car', asset: 'side-silver-neutral', x: 52, y: 74, size: 360, brake: true},
      {kind: 'car', asset: 'side-green-neutral', x: 70, y: 66, size: 320, brake: true, flip: true},
      {kind: 'car', asset: 'side-white-neutral', x: 86, y: 70, size: 340, brake: true, flip: true},
      {kind: 'car', asset: 'side-gold-neutral', x: 68, y: 78, size: 380, brake: true},
    ],
  },
  // 6 — THE HIGHWAY. One red car screams down the sunset highway. HUD 101 RED.
  {
    id: 6,
    start: 333,
    end: 401,
    bg: 'highway',
    captionY: 1560,
    hud: {text: '101 MPH', color: 'red'},
    elements: [
      {
        kind: 'car',
        asset: 'side-red-grumpy',
        x: 50,
        y: 68,
        size: 520,
        drive: {fromX: -15, toX: 105, fromY: 64, toY: 72},
      },
    ],
  },
  // 7 — THE FINE. Boss at the corner, pointing at the fine sign ($150 flips to $300).
  {
    id: 7,
    start: 402,
    end: 440,
    bg: 'street-day',
    elements: [
      {kind: 'prop', prop: 'fineSign', x: 50, y: 38, size: 360, text: '$150', text2: '$300', flipAtFrame: 421},
      {kind: 'character', asset: 'boss-pointing', x: 50, y: 84, size: 230},
    ],
  },
  // 8 — THE LAW says SLOW! Top-down asphalt.
  {
    id: 8,
    start: 441,
    end: 503,
    bg: 'road-slow',
    elements: [{kind: 'prop', prop: 'slowPaint', x: 50, y: 52, size: 780, rotate: -6}],
  },
  // 9 — THE INVENTOR'S CORNER: the camera pole itself, pole reaching the
  // ground, display fully inside its panel.
  {
    id: 9,
    start: 504,
    end: 550,
    bg: 'street-low',
    elements: [
      {kind: 'prop', prop: 'cameraBox', x: 72, y: 90, size: 230, anchor: 'bottom', text: '27 UNDER LIMIT'},
    ],
  },
  // 10 — X-RAY GAG. The skeleton is the driver (flash + skeleton overlay).
  {
    id: 10,
    start: 551,
    end: 611,
    bg: 'street-low',
    captionY: 1560,
    flash: [{at: 551, dur: 10}],
    elements: [
      {kind: 'car', asset: 'side-red-neutral', x: 50, y: 80, size: 560},
      {kind: 'character', asset: 'skeleton', x: 50, y: 72, size: 170, anchor: 'center'},
    ],
  },
  // 11 — HAPPY drivers, HUD 112 RED, rear view pulls away, banknote burst.
  {
    id: 11,
    start: 612,
    end: 727,
    bg: 'street-low',
    captionY: 1560,
    hud: {text: '112 MPH', color: 'red'},
    elements: [
      {kind: 'car', asset: 'side-red-happy', x: 50, y: 80, size: 600, show: {from: 612, to: 670}},
      {kind: 'car', asset: 'rear-red', x: 50, y: 82, size: 360, grow: {from: 560, to: 360}, show: {from: 671, to: 727}},
      {kind: 'notes', mode: 'burst'},
    ],
  },
  // 12 — THE LADDER. Inventor climbs the pole (painted pole in the bg,
  // character carries his own ladder in the painting).
  {
    id: 12,
    start: 728,
    end: 760,
    bg: 'street-pole',
    elements: [
      {kind: 'character', asset: 'ladder-green', x: 66, y: 78, size: 240},
    ],
  },
  // 13 — THE WORKSHOP. Inventor at his bench, thinking, tablet beside him.
  {
    id: 13,
    start: 761,
    end: 804,
    bg: 'workshop',
    elements: [
      {kind: 'character', asset: 'hero-thinking', x: 38, y: 80, size: 280},
      {kind: 'prop', prop: 'tablet', x: 76, y: 58, size: 300},
    ],
  },
  // 14 — THE SCOREBOARD. Three happy drivers in turn, each FLASHED! (58/55/59).
  {
    id: 14,
    start: 805,
    end: 901,
    bg: 'street-low',
    captionY: 1560,
    hud: {
      segments: [
        {from: 805, to: 833, text: '58 MPH FLASHED!', color: 'green'},
        {from: 834, to: 862, text: '55 MPH FLASHED!', color: 'green'},
        {from: 863, to: 901, text: '59 MPH FLASHED!', color: 'green'},
      ],
    },
    flash: [
      {at: 805, dur: 6},
      {at: 834, dur: 6},
      {at: 863, dur: 6},
    ],
    elements: [
      {kind: 'car', asset: 'side-green-happy', x: 50, y: 80, size: 520, show: {from: 805, to: 833}},
      {kind: 'car', asset: 'side-blue-happy', x: 50, y: 80, size: 520, show: {from: 834, to: 862}},
      {kind: 'car', asset: 'side-gold-happy', x: 50, y: 80, size: 520, show: {from: 863, to: 901}},
    ],
  },
  // 15 — THE SILVER DRIVER: confused face, big question mark. HUD 57 UNDER LIMIT.
  {
    id: 15,
    start: 902,
    end: 988,
    bg: 'street-low',
    captionY: 1560,
    hud: {text: '57 MPH UNDER LIMIT', color: 'green'},
    elements: [
      {kind: 'car', asset: 'side-silver-confused', x: 50, y: 80, size: 540},
      {kind: 'prop', prop: 'question', x: 50, y: 42, size: 150},
    ],
  },
  // 16 — THE MAILBOX CORNER: hero walks home along the stone path toward
  // the red mailbox painted at bottom-left; silver car parked by the cottage.
  {
    id: 16,
    start: 989,
    end: 1079,
    bg: 'mailbox-street',
    elements: [
      {kind: 'car', asset: 'rear-silver', x: 82, y: 84, size: 280},
      {kind: 'character', asset: 'hero-walking', x: 50, y: 84, size: 270, drive: {fromX: 62, toX: 20}, bob: true},
    ],
  },
  // 17 — AT THE MAILBOX (close view): worried, arm reaching for the
  // red mailbox painted on the cottage door.
  {
    id: 17,
    start: 1080,
    end: 1114,
    bg: 'mailbox-close',
    elements: [
      {kind: 'character', asset: 'hero-reaching', x: 56, y: 84, size: 270, flip: true},
    ],
  },
  // 18 — THE CHECK: $2,000, GOOD DRIVER LOTTERY. Hero in shock.
  {
    id: 18,
    start: 1115,
    end: 1186,
    bg: 'mailbox-close',
    elements: [
      {kind: 'prop', prop: 'check', x: 50, y: 42, size: 420, text: '$2,000', text2: 'GOOD DRIVER LOTTERY'},
      {kind: 'character', asset: 'hero-shock', x: 50, y: 84, size: 270},
    ],
  },
  // 19 — MONEY RAIN. Hero arms out, happy, banknotes falling.
  {
    id: 19,
    start: 1187,
    end: 1234,
    bg: 'mailbox-street',
    captionY: 1690,
    elements: [
      {kind: 'character', asset: 'hero-happy', x: 50, y: 84, size: 280},
      {kind: 'notes', mode: 'rain'},
    ],
  },
  // 20 — THE JACKPOT. Dark mode switch; slot machine, three red 7s.
  {
    id: 20,
    start: 1235,
    end: 1302,
    bg: 'street-night',
    dark: true,
    elements: [
      {kind: 'prop', prop: 'jackpot', x: 50, y: 58, size: 400},
    ],
  },
  // 21 — THE LOTTERY DRUM, night street, glowing lamps, wet road.
  {
    id: 21,
    start: 1303,
    end: 1391,
    bg: 'night-lamps',
    dark: true,
    elements: [
      {kind: 'prop', prop: 'drum', x: 50, y: 82, size: 440, anchor: 'bottom'},
    ],
  },
  // 22 — EVERYBODY WINS. Three cars, dusk street, overhead sign KEEP IT SLOW.
  {
    id: 22,
    start: 1392,
    end: 1475,
    bg: 'street-dusk',
    captionY: 1620,
    elements: [
      {kind: 'prop', prop: 'overhead', x: 50, y: 20, size: 440, text: 'KEEP IT SLOW'},
      {kind: 'car', asset: 'side-white-neutral', x: 28, y: 72, size: 380},
      {kind: 'car', asset: 'side-green-neutral', x: 50, y: 76, size: 360},
      {kind: 'car', asset: 'side-silver-neutral', x: 75, y: 72, size: 380, flip: true},
    ],
  },
  // 23 — DUSK, close view. Green car holds, then the white car drives in from the right.
  {
    id: 23,
    start: 1476,
    end: 1513,
    bg: 'dusk-close',
    captionY: 1560,
    elements: [
      {kind: 'car', asset: 'side-green-neutral', x: 34, y: 78, size: 360},
      {kind: 'car', asset: 'side-white-neutral', x: 50, y: 80, size: 380, drive: {fromX: 112, toX: 55}},
    ],
  },
  // 24 — THE LAW. Grumpy red driver, green 58 UNDER LIMIT.
  {
    id: 24,
    start: 1514,
    end: 1576,
    bg: 'dusk-close',
    captionY: 1560,
    hud: {text: '58 MPH', color: 'green'},
    elements: [
      {kind: 'car', asset: 'side-red-grumpy', x: 50, y: 80, size: 560},
    ],
  },
  // 25 — THE PAYOFF, living room. Trio on the sofa, TV ON with football.
  // Caption moved up (1080) so it never crosses the trio's chests.
  {
    id: 25,
    start: 1577,
    end: 1641,
    bg: 'living-room',
    captionY: 900,
    elements: [
      {kind: 'character', asset: 'seated-blue', x: 32, y: 80, size: 240},
      {kind: 'character', asset: 'seated-red', x: 50, y: 82, size: 230},
      {kind: 'character', asset: 'seated-green', x: 68, y: 80, size: 240},
    ],
  },
  // 26 — THE FACE TURNS RED. Same sofa, close view; the middle man's face
  // crossfades from happy to solid red, gritted teeth.
  {
    id: 26,
    start: 1642,
    end: 1731,
    bg: 'living-sofa',
    captionY: 900,
    elements: [
      {kind: 'character', asset: 'seated-blue', x: 30, y: 80, size: 250},
      {
        kind: 'character',
        asset: 'seated-red',
        asset2: 'seated-red-grumpy',
        crossfadeFromFrame: 1691,
        x: 50,
        y: 82,
        size: 240,
      },
      {kind: 'character', asset: 'seated-green', x: 70, y: 80, size: 250},
    ],
  },
];

export function getShot(frame: number): Shot {
  return SHOTS.find((s) => frame >= s.start && frame <= s.end) ?? SHOTS[0];
}

export function resolveHud(shot: Shot, frame: number): {text: string; color: 'red' | 'green'} | null {
  if (!shot.hud) return null;
  if ('segments' in shot.hud) {
    for (const seg of shot.hud.segments) {
      if (frame >= seg.from && frame <= seg.to) {
        return {text: seg.text, color: seg.color};
      }
    }
    return null;
  }
  return shot.hud;
}

export function flashOpacity(shot: Shot, frame: number): number {
  if (!shot.flash) return 0;
  let opacity = 0;
  for (const f of shot.flash) {
    if (frame >= f.at && frame <= f.at + f.dur) {
      opacity = Math.max(opacity, 1 - (frame - f.at) / f.dur);
    }
  }
  return opacity;
}
