# Speed Camera — 2D painted version (Laughing Last)

The Speed Camera story ("He Slowed Down — And the Camera Paid Him") rebuilt
with NO three.js and NO 3D geometry anywhere.

- **World:** 8 detailed hand-painted 2D backgrounds (`backgrounds/`, 1152x2048),
  one per location. The camera pans and zooms across the pictures (Ken Burns)
  on one continuous path — a new angle/distance every ~1.1 s, never static.
- **Characters:** flat 2D SVG — big round white heads, dot eyes, thick outlines
  (Timeless Moments / Ricks grammar). Cars are flat 2D SVG; rear lights are
  ALWAYS red.
- **Captions:** one word at a time, bottom centre, bold white + black outline,
  exactly on the spoken word (measured timings in `src/scene/captions.ts`).
- **Voice:** `public/speed-camera-voice-1.2x.mp3` (57.712 s), copied unchanged.
- **Composition:** `SpeedCameraFull`, 1732 frames, 1080x1920, 30 fps.

## Render (GitHub Actions)

Push to GitHub; the workflow renders `SpeedCameraFull` and commits the mp4
back to `out/`. Never render on the phone.

## Checks

- `npx tsc --noEmit` — must pass with zero errors.
- `npm ci` must succeed from a clean install.
