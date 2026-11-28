// 2D Ken Burns camera: ONE continuous pan/zoom path across all 1732 frames.
// The world is a painted picture (1152x2048). The camera never sits still and
// never jump-cuts: keyframes every ~33 frames (about 1.1 s), each differing in
// scale and/or pan direction. Between keyframes we smoothstep-ease.
//
// Coordinates: z = zoom (1.0 = picture exactly covers the 1080x1920 viewport,
// up to 1.5 = close-up). cx, cy in [-1, 1] = pan direction. The transform is
// computed so the picture can never show an edge AND the full pan range is
// reachable: the visible window's top-left corner is
//   Tx = (cx+1)/2 * (1152 - 1080/s),  Ty = (cy+1)/2 * (2048 - 1920/s)
// where s = 0.9375*z. So cy = -1 shows the picture's top (sky), cy = +1
// shows the picture's bottom (the road the cars drive on), cy = 0 is centred.
// Ground shots use cy near +1 so the road line sits in the lower third;
// the old half-range formula could never reach the bottom of the picture,
// which is why ground elements were pushed out of frame at high zoom.

export type CameraKeyframe = [frame: number, z: number, cx: number, cy: number];

export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // Shot 1 (0-102) hook — aerial push-in down the street, road in the lower third
  [0, 1.15, 0.4, 0.5],
  [102, 1.1, 0, 0.56],
  // Shot 2 (103-149) head-on red car — push toward it
  [125, 1.35, 0, 1.0],
  [149, 1.4, 0, 1.0],
  // Shot 3 (150-184) braking side profile — pan with the car
  [167, 1.25, -0.5, 0.76],
  [184, 1.25, 0.5, 0.76],
  // Shot 4 (185-228) rear view speeding away — pull back
  [206, 1.35, 0, 0.87],
  [228, 1.15, 0, 0.87],
  // Shot 5 (229-332) wide aerial, six cars — high and wide, slow sweep
  [260, 1.1, -0.6, -0.76],
  [300, 1.1, 0, -0.76],
  [332, 1.1, 0.6, -0.76],
  // Shot 6 (333-401) highway to skyline — push in along the curve
  [360, 1.25, 0.2, -0.44],
  [401, 1.3, 0.2, -0.44],
  // Shot 7 (402-440) fine sign — close-up, boss big in frame
  [421, 1.35, 0.3, 1.0],
  [440, 1.35, -0.3, 1.0],
  // Shot 8 (441-503) SLOW! painted on road — top-down drift, text centred
  [470, 1.15, 0, 0.3],
  [503, 1.15, 0.3, 0.3],
  // Shot 9 (504-550) camera pole close-up — pole on the right, base on the road
  [527, 1.2, 0.6, 1.0],
  [550, 1.2, 0.4, 1.0],
  // Shot 10 (551-611) X-ray gag
  [580, 1.25, 0, 0.76],
  [611, 1.3, 0.35, 0.76],
  // Shot 11 (612-727) rich guy sports car — pan with it
  [650, 1.25, -0.6, 0.76],
  [690, 1.3, 0.6, 0.76],
  [727, 1.25, 0.3, 0.76],
  // Shot 12 (728-760) man on ladder at the pole
  [744, 1.1, 0.6, 0.56],
  [760, 1.1, 0.5, 0.56],
  // Shot 13 (761-804) inventor close-up in the workshop
  [782, 1.25, 0, 0.76],
  [804, 1.25, 0.15, 0.76],
  // Shot 14 (805-901) good drivers flashed — sweep across
  [830, 1.25, -0.4, 0.76],
  [860, 1.25, 0, 0.76],
  [901, 1.25, 0.4, 0.76],
  // Shot 15 (902-988) the question
  [940, 1.25, 0.2, 0.76],
  [988, 1.25, -0.2, 0.76],
  // Shot 16 (989-1079) walk to the mailbox — follow him
  [1020, 1.15, -0.5, 1.0],
  [1050, 1.15, 0, 1.0],
  [1079, 1.15, 0.3, 1.0],
  // Shot 17 (1080-1114) at the mailbox — close
  [1097, 1.2, 0.4, 1.0],
  [1114, 1.2, 0.3, 1.0],
  // Shot 18 (1115-1186) check reveal — closest
  [1150, 1.3, 0, 1.0],
  [1186, 1.3, -0.15, 1.0],
  // Shot 19 (1187-1234) money rain — pull up
  [1210, 1.15, 0, 1.0],
  [1234, 1.15, 0.2, 1.0],
  // Shot 20 (1235-1302) jackpot machine — dark navy, machine centred
  [1268, 1.3, 0, 0.5],
  [1302, 1.3, 0.2, 0.5],
  // Shot 21 (1303-1391) lottery drum
  [1345, 1.25, -0.2, 0.96],
  [1391, 1.25, 0.2, 0.96],
  // Shot 22 (1392-1475) calm slow traffic at dusk — wide sweep
  [1420, 1.15, -0.5, -0.05],
  [1475, 1.15, 0.5, -0.05],
  // Shot 23 (1476-1513) white car enters from the right
  [1495, 1.25, 0.2, 0.66],
  [1513, 1.25, -0.2, 0.66],
  // Shot 24 (1514-1576) mocker defeated — red car sits ON the dusk road
  [1545, 1.25, 0.3, 0.76],
  [1576, 1.25, 0.15, 0.76],
  // Shot 25 (1577-1641) family on the sofa, TV ON above them
  [1600, 1.25, 0, 0.86],
  [1641, 1.25, 0.15, 0.86],
  // Shot 26 (1642-1731) red face payoff — same sofa framing as shot 25
  [1680, 1.25, 0, 0.86],
  [1731, 1.25, -0.1, 0.86],
];

export type CameraState = {z: number; tx: number; ty: number};

function smoothstep(t: number): number {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

function toState(z: number, cx: number, cy: number): CameraState {
  const s = 0.9375 * z;
  const maxTx = 1152 - 1080 / s;
  const maxTy = 2048 - 1920 / s;
  return {
    z,
    tx: -((cx + 1) / 2) * maxTx * s,
    ty: -((cy + 1) / 2) * maxTy * s,
  };
}

export function sampleCamera(frame: number): CameraState {
  const keys = CAMERA_KEYFRAMES;
  if (frame <= keys[0][0]) {
    const [, z, cx, cy] = keys[0];
    return toState(z, cx, cy);
  }
  for (let i = 0; i < keys.length - 1; i++) {
    const [f0, z0, cx0, cy0] = keys[i];
    const [f1, z1, cx1, cy1] = keys[i + 1];
    if (frame >= f0 && frame <= f1) {
      const t = smoothstep((frame - f0) / (f1 - f0));
      const z = z0 + (z1 - z0) * t;
      const cx = cx0 + (cx1 - cx0) * t;
      const cy = cy0 + (cy1 - cy0) * t;
      return toState(z, cx, cy);
    }
  }
  const [, z, cx, cy] = keys[keys.length - 1];
  return toState(z, cx, cy);
}
