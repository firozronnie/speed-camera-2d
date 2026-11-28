// The 26 shots of the Speed Camera story, staged on the 2D painted world.
// Positions are % of the 1080x1920 viewport (x = left, y = top, centred on
// the element). size = display width in px. Frame ranges match the measured
// voice segments exactly. The camera never jump-cuts (see camera.ts) — the
// shot list marks STORY switches only.
//
// GROUNDING RULE: every car's wheels and every character's feet sit ON the
// road/floor line of the painted background at that shot's camera zoom.
// The contact shadow (in car.tsx / character.tsx) sells the contact, but
// the y values below were computed against each background's real road line
// (street-day road starts ~55% of the picture, dusk ~60%, night ~54%),
// so nothing floats in front of the houses. Shot 26 is the sofa payoff:
// three people seated head-to-toe, TV ON in the painted living room.
import bgStreetDay from '../../backgrounds/bg-street-day.jpg';
import bgHighway from '../../backgrounds/bg-highway-skyline.jpg';
import bgRoadSlow from '../../backgrounds/bg-road-slow.jpg';
import bgStreetNight from '../../backgrounds/bg-street-night.jpg';
import bgWorkshop from '../../backgrounds/bg-workshop.jpg';
import bgMailbox from '../../backgrounds/bg-mailbox-street.jpg';
import bgLivingRoom from '../../backgrounds/bg-living-room.jpg';
import bgDusk from '../../backgrounds/bg-street-dusk.jpg';
import type {Emotion, Pose} from './character';
import type {CarColor, CarVariant} from './car';

export type BgKey =
  | 'street-day'
  | 'highway'
  | 'road-slow'
  | 'street-night'
  | 'workshop'
  | 'mailbox'
  | 'living-room'
  | 'dusk';

export const BACKGROUNDS: Record<BgKey, string> = {
  'street-day': bgStreetDay,
  highway: bgHighway,
  'road-slow': bgRoadSlow,
  'street-night': bgStreetNight,
  workshop: bgWorkshop,
  mailbox: bgMailbox,
  'living-room': bgLivingRoom,
  dusk: bgDusk,
};

export type HudDef =
  | {text: string; color: 'red' | 'green'}
  | {segments: {from: number; to: number; text: string; color: 'red' | 'green'}[]};

export type ShotElement =
  | {
      kind: 'car';
      color: CarColor;
      variant: CarVariant;
      x: number;
      y: number;
      size: number;
      brake?: boolean;
      flip?: boolean;
      drive?: {fromX: number; toX: number};
      grow?: {from: number; to: number};
      spin?: boolean;
      driverEmotion?: Emotion;
      driverCap?: 'flat' | 'peaked' | 'none';
      driverJacket?: string;
      show?: {from: number; to: number};
    }
  | {
      kind: 'character';
      x: number;
      y: number;
      size: number;
      emotion: Emotion;
      pose: Pose;
      jacket: string;
      trousers?: string;
      cap?: 'flat' | 'peaked' | 'none';
      capColor?: string;
      hair?: string;
      moustache?: string;
      scarf?: boolean;
      flip?: boolean;
      walking?: boolean;
      drive?: {fromX: number; toX: number};
      skeleton?: boolean;
      redFace?: boolean;
      redFromFrame?: number;
      show?: {from: number; to: number};
    }
  | {
      kind: 'prop';
      prop:
        | 'ladder'
        | 'mailbox'
        | 'check'
        | 'tablet'
        | 'jackpot'
        | 'drum'
        | 'question'
        | 'fineSign'
        | 'overhead'
        | 'slowPaint'
        | 'cameraBox'
        | 'tvGlow';
      x: number;
      y: number;
      size: number;
      text?: string;
      text2?: string;
      flipAtFrame?: number;
      rotate?: number;
      show?: {from: number; to: number};
    }
  | {kind: 'notes'; mode: 'burst' | 'rain'};

export type Shot = {
  id: number;
  start: number;
  end: number;
  bg: BgKey;
  elements: ShotElement[];
  hud?: HudDef | null;
  dark?: boolean;
  flash?: {at: number; dur: number}[];
};

export const SHOTS: Shot[] = [
  // 1. HOOK — camera pole, cars passing both ways
  {
    id: 1,
    start: 0,
    end: 102,
    bg: 'street-day',
    elements: [
      {kind: 'car', color: '#1565C0', variant: 'side', x: 50, y: 70, size: 520, spin: true, drive: {fromX: -20, toX: 115}},
      {kind: 'car', color: '#C8CDD2', variant: 'side', x: 50, y: 76, size: 460, spin: true, flip: true, drive: {fromX: 120, toX: -15}},
    ],
  },
  // 2. Red car head-on, HUD 62 MPH RED
  {
    id: 2,
    start: 103,
    end: 149,
    bg: 'street-day',
    elements: [
      {kind: 'car', color: '#C8102E', variant: 'front', x: 50, y: 66, size: 500, grow: {from: 380, to: 620}, driverEmotion: 'neutral'},
    ],
    hud: {text: '62 MPH', color: 'red'},
  },
  // 3. Braking side profile, HUD flips to 18 MPH GREEN, shock face
  {
    id: 3,
    start: 150,
    end: 184,
    bg: 'street-day',
    elements: [
      {kind: 'car', color: '#C8102E', variant: 'side', x: 50, y: 70, size: 560, brake: true, driverEmotion: 'shock'},
    ],
    hud: {text: '18 MPH', color: 'green'},
  },
  // 4. Rear view speeding away, HUD back to 62 RED
  {
    id: 4,
    start: 185,
    end: 228,
    bg: 'street-day',
    elements: [
      {kind: 'car', color: '#C8102E', variant: 'rear', x: 50, y: 76, size: 500, grow: {from: 620, to: 380}},
    ],
    hud: {text: '62 MPH', color: 'red'},
  },
  // 5. Wide aerial — SIX cars all braking at the pole
  {
    id: 5,
    start: 229,
    end: 332,
    bg: 'street-day',
    elements: [
      {kind: 'car', color: '#C8102E', variant: 'side', x: 16, y: 62, size: 380, brake: true},
      {kind: 'car', color: '#1565C0', variant: 'side', x: 34, y: 66, size: 360, brake: true},
      {kind: 'car', color: '#C8CDD2', variant: 'side', x: 52, y: 70, size: 340, brake: true},
      {kind: 'car', color: '#2E9E44', variant: 'side', x: 70, y: 62, size: 360, brake: true, flip: true},
      {kind: 'car', color: '#F2F2F2', variant: 'side', x: 86, y: 66, size: 340, brake: true, flip: true},
      {kind: 'car', color: '#D4A017', variant: 'side', x: 68, y: 72, size: 330, brake: true},
    ],
  },
  // 6. Highway to skyline, HUD 101 MPH RED, grumpy driver
  {
    id: 6,
    start: 333,
    end: 401,
    bg: 'highway',
    elements: [
      {kind: 'car', color: '#C8102E', variant: 'side', x: 50, y: 60, size: 540, spin: true, drive: {fromX: -15, toX: 105}, driverEmotion: 'grumpy'},
    ],
    hud: {text: '101 MPH', color: 'red'},
  },
  // 7. Fine sign $150 FLIPS to $300, man pointing
  {
    id: 7,
    start: 402,
    end: 440,
    bg: 'street-day',
    elements: [
      {kind: 'prop', prop: 'fineSign', x: 50, y: 38, size: 360, text: '$150', text2: '$300', flipAtFrame: 421},
      {kind: 'character', x: 50, y: 74, size: 220, emotion: 'thinking', pose: 'pointing', jacket: '#2F6B3C', cap: 'peaked', capColor: '#2F6B3C', moustache: '#8a8f96'},
    ],
  },
  // 8. Top-down, giant SLOW! painted on the road
  {
    id: 8,
    start: 441,
    end: 503,
    bg: 'road-slow',
    elements: [{kind: 'prop', prop: 'slowPaint', x: 50, y: 52, size: 780, rotate: -6}],
  },
  // 9. Camera box close-up, display "27 UNDER LIMIT" — pole reaches the ground
  {
    id: 9,
    start: 504,
    end: 550,
    bg: 'street-day',
    elements: [{kind: 'prop', prop: 'cameraBox', x: 72, y: 60, size: 400, text: '27 UNDER LIMIT'}],
  },
  // 10. X-RAY GAG — skeleton driver, bright flash at the start (the ONLY skeleton)
  {
    id: 10,
    start: 551,
    end: 611,
    bg: 'street-day',
    elements: [
      {kind: 'car', color: '#C8102E', variant: 'side', x: 50, y: 70, size: 560},
      {kind: 'character', x: 50, y: 66, size: 300, emotion: 'shock', pose: 'seated', jacket: '#C8102E', skeleton: true},
    ],
    flash: [{at: 551, dur: 10}],
  },
  // 11. The mocker — rich guy, banknotes BURST, HUD 112 MPH RED, then rear view away
  {
    id: 11,
    start: 612,
    end: 727,
    bg: 'street-day',
    elements: [
      {kind: 'car', color: '#C8102E', variant: 'side', x: 50, y: 70, size: 600, spin: true, driverEmotion: 'happy', show: {from: 612, to: 670}},
      {kind: 'car', color: '#C8102E', variant: 'rear', x: 50, y: 70, size: 500, grow: {from: 560, to: 360}, show: {from: 671, to: 727}},
      {kind: 'notes', mode: 'burst'},
    ],
    hud: {text: '112 MPH', color: 'red'},
  },
  // 12. The pivot hero — one man in a GREEN jacket ON a ladder at the pole
  {
    id: 12,
    start: 728,
    end: 760,
    bg: 'street-day',
    elements: [
      {kind: 'prop', prop: 'ladder', x: 68, y: 74, size: 150},
      {kind: 'character', x: 68, y: 58, size: 230, emotion: 'neutral', pose: 'ladder', jacket: '#2E9E44', cap: 'flat', capColor: '#6E7078', moustache: '#8a5a2b'},
    ],
  },
  // 13. Inventor close-up with the tablet showing the new rule
  {
    id: 13,
    start: 761,
    end: 804,
    bg: 'workshop',
    elements: [
      {kind: 'character', x: 40, y: 62, size: 340, emotion: 'thinking', pose: 'onChin', jacket: '#E8912D', cap: 'flat', capColor: '#6E7078', hair: '#D9822B', moustache: '#8a5a2b', scarf: true},
      {kind: 'prop', prop: 'tablet', x: 74, y: 58, size: 300},
    ],
  },
  // 14. The camera flashes GOOD drivers — green, blue, gold in turn, each FLASHED!
  {
    id: 14,
    start: 805,
    end: 901,
    bg: 'street-day',
    elements: [
      {kind: 'car', color: '#2E9E44', variant: 'side', x: 50, y: 66, size: 520, driverEmotion: 'happy', driverCap: 'flat', show: {from: 805, to: 833}},
      {kind: 'car', color: '#1565C0', variant: 'side', x: 50, y: 66, size: 520, driverEmotion: 'happy', show: {from: 834, to: 862}},
      {kind: 'car', color: '#D4A017', variant: 'side', x: 50, y: 66, size: 520, driverEmotion: 'happy', show: {from: 863, to: 901}},
    ],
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
  },
  // 15. The question — confused driver, big yellow "?", HUD 57 UNDER LIMIT GREEN
  {
    id: 15,
    start: 902,
    end: 988,
    bg: 'street-day',
    elements: [
      {kind: 'car', color: '#C8CDD2', variant: 'side', x: 50, y: 72, size: 540, driverEmotion: 'confused', driverCap: 'flat'},
      {kind: 'prop', prop: 'question', x: 50, y: 28, size: 150},
    ],
    hud: {text: '57 MPH UNDER LIMIT', color: 'green'},
  },
  // 16. A week later — the driver WALKS to his mailbox (real walk gait)
  {
    id: 16,
    start: 989,
    end: 1079,
    bg: 'mailbox',
    elements: [
      {kind: 'prop', prop: 'mailbox', x: 80, y: 66, size: 180},
      {kind: 'car', color: '#C8CDD2', variant: 'rear', x: 22, y: 72, size: 300},
      {kind: 'character', x: 40, y: 68, size: 230, emotion: 'neutral', pose: 'walking', walking: true, jacket: '#E8912D', cap: 'flat', capColor: '#6E7078', scarf: true, drive: {fromX: 14, toX: 62}},
    ],
  },
  // 17. At the mailbox, worried face, arm REACHING to open it
  {
    id: 17,
    start: 1080,
    end: 1114,
    bg: 'mailbox',
    elements: [
      {kind: 'prop', prop: 'mailbox', x: 82, y: 75, size: 200},
      {kind: 'character', x: 66, y: 73, size: 260, emotion: 'worry', pose: 'reaching', jacket: '#E8912D', cap: 'flat', capColor: '#6E7078', scarf: true},
    ],
  },
  // 18. Payoff reveal — SHOCK face, holding up the readable $2,000 check
  {
    id: 18,
    start: 1115,
    end: 1186,
    bg: 'mailbox',
    elements: [
      {kind: 'prop', prop: 'check', x: 50, y: 44, size: 400},
      {kind: 'character', x: 50, y: 75, size: 280, emotion: 'shock', pose: 'armsOut', jacket: '#E8912D', cap: 'flat', capColor: '#6E7078', scarf: true},
    ],
  },
  // 19. Money RAINING from the sky, driver arms OUT, happy
  {
    id: 19,
    start: 1187,
    end: 1234,
    bg: 'mailbox',
    elements: [
      {kind: 'character', x: 50, y: 64, size: 280, emotion: 'happy', pose: 'armsOut', jacket: '#E8912D', cap: 'flat', capColor: '#6E7078', scarf: true},
      {kind: 'notes', mode: 'rain'},
    ],
  },
  // 20. "You see" VISUAL-MODE SWITCH — dark navy, camera box becomes a JACKPOT machine
  {
    id: 20,
    start: 1235,
    end: 1302,
    bg: 'street-night',
    dark: true,
    elements: [{kind: 'prop', prop: 'jackpot', x: 50, y: 58, size: 400}],
  },
  // 21. The mechanism SHOWN — a lottery drum FULL of cash, dark navy
  {
    id: 21,
    start: 1303,
    end: 1391,
    bg: 'street-night',
    dark: true,
    elements: [{kind: 'prop', prop: 'drum', x: 50, y: 69, size: 440}],
  },
  // 22. The result — calm slow traffic at dusk, green overhead signs
  {
    id: 22,
    start: 1392,
    end: 1475,
    bg: 'dusk',
    elements: [
      {kind: 'prop', prop: 'overhead', x: 50, y: 20, size: 440, text: 'KEEP IT SLOW'},
      {kind: 'car', color: '#F2F2F2', variant: 'side', x: 28, y: 67, size: 380},
      {kind: 'car', color: '#2E9E44', variant: 'side', x: 50, y: 71, size: 360},
      {kind: 'car', color: '#C8CDD2', variant: 'side', x: 75, y: 67, size: 380, flip: true},
    ],
  },
  // 23. Slow orderly traffic, a white car enters from the right
  {
    id: 23,
    start: 1476,
    end: 1513,
    bg: 'dusk',
    elements: [
      {kind: 'car', color: '#2E9E44', variant: 'side', x: 34, y: 72, size: 360},
      {kind: 'car', color: '#F2F2F2', variant: 'side', x: 80, y: 74, size: 380, spin: true, drive: {fromX: 112, toX: 55}},
    ],
  },
  // 24. The mocker defeated — SAME red car, SAME driver, HUD now GREEN 58 MPH, grumpy
  {
    id: 24,
    start: 1514,
    end: 1576,
    bg: 'dusk',
    elements: [
      {kind: 'car', color: '#C8102E', variant: 'side', x: 50, y: 70, size: 560, driverEmotion: 'grumpy'},
    ],
    hud: {text: '58 MPH', color: 'green'},
  },
  // 25. The stranger's new TV — a family of three on a sofa watching football
  // (TV is ON in the painted living-room background — no tvGlow overlay)
  {
    id: 25,
    start: 1577,
    end: 1641,
    bg: 'living-room',
    elements: [
      {kind: 'character', x: 32, y: 74, size: 240, emotion: 'happy', pose: 'seated', jacket: '#1565C0'},
      {kind: 'character', x: 50, y: 76, size: 230, emotion: 'happy', pose: 'seated', jacket: '#C8102E'},
      {kind: 'character', x: 68, y: 74, size: 240, emotion: 'happy', pose: 'seated', jacket: '#2E9E44'},
    ],
  },
  // 26. Payoff lands on the mocker — THREE on the sofa, the middle one's face
  // turns SOLID RED, then STOPS DEAD. TV ON in the painted background.
  {
    id: 26,
    start: 1642,
    end: 1731,
    bg: 'living-room',
    elements: [
      {kind: 'character', x: 32, y: 74, size: 240, emotion: 'happy', pose: 'seated', jacket: '#1565C0'},
      {kind: 'character', x: 50, y: 76, size: 230, emotion: 'grumpy', pose: 'seated', jacket: '#C8102E', moustache: '#1a1a1a', redFace: true, redFromFrame: 1691},
      {kind: 'character', x: 68, y: 74, size: 240, emotion: 'happy', pose: 'seated', jacket: '#2E9E44'},
    ],
  },
];

export function getShot(frame: number): Shot {
  for (let i = 0; i < SHOTS.length; i++) {
    if (frame >= SHOTS[i].start && frame <= SHOTS[i].end) {
      return SHOTS[i];
    }
  }
  return SHOTS[SHOTS.length - 1];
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
  for (let f of shot.flash) {
    if (frame >= f.at && frame <= f.at + f.dur) {
      opacity = Math.max(opacity, 1 - (frame - f.at) / f.dur);
    }
  }
  return opacity;
}
