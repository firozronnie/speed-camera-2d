// 2D Ken Burns camera: ONE continuous pan/zoom path across all 1732 frames.
// The world is a painted picture (1152x2048). The camera never sits still and
// never jump-cuts: keyframes every ~33 frames (about 1.1 s), each differing in
// scale and/or pan direction. Between keyframes we smoothstep-ease.
//
// Coordinates: z = zoom (1.0 = picture exactly covers the 1080x1920 viewport,
// up to 1.5 = close-up). cx, cy in [-1, 1] = pan direction. The transform is
// computed so the picture can never show an edge: tx = -cx * 540 * (z - 1),
// ty = -cy * 960 * (z - 1).

export type CameraKeyframe = [frame: number, z: number, cx: number, cy: number];

export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // Shot 1 (0-102) hook — aerial push-in down the street
  [0, 1.35, 0.3, -0.4],
  [51, 1.25, 0.1, -0.2],
  [102, 1.15, 0, 0],
  // Shot 2 (103-149) head-on red car — push toward it
  [125, 1.3, 0, 0.3],
  [149, 1.45, 0, 0.3],
  // Shot 3 (150-184) braking side profile — pan with the car
  [167, 1.3, -0.5, 0.1],
  [184, 1.3, 0.5, 0.1],
  // Shot 4 (185-228) rear view speeding away — pull back
  [206, 1.4, 0, -0.3],
  [228, 1.1, 0, -0.3],
  // Shot 5 (229-332) wide aerial, six cars — high and wide, slow pan
  [260, 1.05, -0.6, -0.6],
  [300, 1.05, 0, -0.6],
  [332, 1.05, 0.6, -0.6],
  // Shot 6 (333-401) highway to skyline — push in
  [360, 1.2, 0.2, 0.1],
  [401, 1.35, 0.2, 0.1],
  // Shot 7 (402-440) fine sign — close-up
  [421, 1.45, 0.3, 0],
  [440, 1.45, -0.3, 0],
  // Shot 8 (441-503) SLOW! painted on road — top-down drift
  [470, 1.1, 0, 0.5],
  [503, 1.15, 0.3, 0.5],
  // Shot 9 (504-550) camera box close-up — pole is on the right of the picture.
  // z 1.2 (not 1.5): at 1.5 the zoom only showed sky + the distant road, so
  // the pole's base landed on the far vanishing point and read as floating.
  // At 1.2 the near road fills the bottom third and the pole stands on it.
  [527, 1.2, 0.6, -0.2],
  [550, 1.2, 0.4, -0.2],
  // Shot 10 (551-611) X-ray gag
  [580, 1.3, 0, 0],
  [611, 1.38, 0.35, 0.15],
  // Shot 11 (612-727) rich guy sports car — pan with it
  [650, 1.25, -0.6, 0.1],
  [690, 1.4, 0.6, 0.1],
  [727, 1.35, 0.3, 0.1],
  // Shot 12 (728-760) man on ladder at the pole
  [744, 1.4, 0.6, -0.4],
  [760, 1.4, 0.5, -0.3],
  // Shot 13 (761-804) inventor close-up
  [782, 1.5, 0, 0.2],
  [804, 1.45, 0.15, 0.25],
  // Shot 14 (805-901) good drivers flashed — sweep across
  [830, 1.2, -0.4, 0],
  [860, 1.2, 0, 0],
  [901, 1.2, 0.4, 0],
  // Shot 15 (902-988) the question
  [940, 1.35, 0.2, 0],
  [988, 1.35, -0.2, 0],
  // Shot 16 (989-1079) walk to the mailbox — follow him
  [1020, 1.15, -0.5, 0.1],
  [1050, 1.25, 0, 0.1],
  [1079, 1.3, 0.3, 0.1],
  // Shot 17 (1080-1114) at the mailbox — close
  [1097, 1.45, 0.4, 0],
  [1114, 1.4, 0.3, 0.1],
  // Shot 18 (1115-1186) check reveal — closest
  [1150, 1.5, 0, 0],
  [1186, 1.45, -0.15, 0.1],
  // Shot 19 (1187-1234) money rain — pull up
  [1210, 1.2, 0, -0.3],
  [1234, 1.25, 0.2, -0.2],
  // Shot 20 (1235-1302) jackpot machine — dark navy
  [1268, 1.3, 0, 0],
  [1302, 1.35, 0.2, 0.05],
  // Shot 21 (1303-1391) lottery drum
  [1345, 1.4, -0.2, 0],
  [1391, 1.4, 0.2, 0],
  // Shot 22 (1392-1475) calm slow traffic at dusk — wide sweep
  [1420, 1.1, -0.5, 0],
  [1475, 1.1, 0.5, 0],
  // Shot 23 (1476-1513) white car enters from the right
  [1495, 1.2, 0.2, 0.1],
  [1513, 1.15, -0.2, 0],
  // Shot 24 (1514-1576) mocker defeated — pulled back (was 1.3-1.35) so the
  // red car sits ON the dusk road instead of floating in front of the houses
  [1545, 1.15, 0.3, 0],
  [1576, 1.2, 0.15, 0.05],
  // Shot 25 (1577-1641) family on the sofa
  [1600, 1.15, 0, 0.2],
  [1641, 1.2, 0.15, 0.25],
  // Shot 26 (1642-1731) red face payoff — medium sofa shot (was a 1.5x
  // close-up on ONE giant character). Same framing as shot 25 so the sofa
  // trio stays put and the TV stays visible.
  [1680, 1.2, 0, 0.15],
  [1731, 1.18, -0.1, 0.2],
];

export type CameraState = {z: number; tx: number; ty: number};

function smoothstep(t: number): number {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

export function sampleCamera(frame: number): CameraState {
  const keys = CAMERA_KEYFRAMES;
  if (frame <= keys[0][0]) {
    const [, z, cx, cy] = keys[0];
    return {z, tx: -cx * 540 * (z - 1), ty: -cy * 960 * (z - 1)};
  }
  for (let i = 0; i < keys.length - 1; i++) {
    const [f0, z0, cx0, cy0] = keys[i];
    const [f1, z1, cx1, cy1] = keys[i + 1];
    if (frame >= f0 && frame <= f1) {
      const t = smoothstep((frame - f0) / (f1 - f0));
      const z = z0 + (z1 - z0) * t;
      const cx = cx0 + (cx1 - cx0) * t;
      const cy = cy0 + (cy1 - cy0) * t;
      return {z, tx: -cx * 540 * (z - 1), ty: -cy * 960 * (z - 1)};
    }
  }
  const [, z, cx, cy] = keys[keys.length - 1];
  return {z, tx: -cx * 540 * (z - 1), ty: -cy * 960 * (z - 1)};
}
