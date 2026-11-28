// Speed Camera — 2D painted version. NO three.js, NO 3D geometry anywhere.
// The world is a painted picture; the camera pans and zooms across it
// (Ken Burns). Flat 2D SVG characters stand on top. Word-by-word captions
// from the measured voice timings. Voice is mixed in unchanged from frame 0.
import React from 'react';
import {Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import {getCaptionWord} from './scene/captions';
import {sampleCamera} from './scene/camera';
import {
  BACKGROUNDS,
  SHOTS,
  flashOpacity,
  getShot,
  resolveHud,
  type Shot,
  type ShotElement,
} from './scene/shots';
import {FlatCharacter} from './scene/character';
import {Car2D} from './scene/car';
import {
  Banknotes,
  CameraBox,
  CheckProp,
  FineSign,
  JackpotMachine,
  Ladder,
  LotteryDrum,
  Mailbox,
  OverheadSign,
  QuestionMark,
  SlowPaint,
  Tablet,
  TvGlow,
} from './scene/props';

const OUTLINE =
  '3px 0 0 #000, -3px 0 0 #000, 0 3px 0 #000, 0 -3px 0 #000, 3px 3px 0 #000, -3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000';

function clamp01(t: number): number {
  return Math.min(1, Math.max(0, t));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function renderElement(el: ShotElement, frame: number, shot: Shot): React.ReactNode {
  if (el.kind === 'notes') {
    return <Banknotes key="notes" mode={el.mode} frame={frame} shotStart={shot.start} />;
  }
  if (el.show && (frame < el.show.from || frame > el.show.to)) {
    return null;
  }
  const span = Math.max(1, shot.end - shot.start);
  const t = clamp01((frame - shot.start) / span);
  const drive = el.kind === 'prop' ? undefined : el.drive;
  const x = drive ? lerp(drive.fromX, drive.toX, t) : el.x;
  const grow = el.kind === 'car' ? el.grow : undefined;
  const size = grow ? lerp(grow.from, grow.to, t) : el.size;
  const rotate = el.kind === 'prop' && el.rotate ? ` rotate(${el.rotate}deg)` : '';

  const wrap: React.CSSProperties = {
    position: 'absolute',
    left: `${x}%`,
    top: `${el.y}%`,
    width: size,
    transform: `translate(-50%, -50%)${rotate}`,
  };

  if (el.kind === 'car') {
    return (
      <div key={`${el.color}-${el.variant}`} style={wrap}>
        <Car2D
          color={el.color}
          variant={el.variant}
          brake={el.brake}
          wheelSpin={el.spin ? frame * 0.35 : 0}
          flip={el.flip}
          driverEmotion={el.driverEmotion}
          driverCap={el.driverCap}
          driverJacket={el.driverJacket}
        />
      </div>
    );
  }

  if (el.kind === 'character') {
    const redAmount =
      el.redFace && el.redFromFrame !== undefined
        ? clamp01((frame - el.redFromFrame) / 20)
        : 0;
    return (
      <div key={`${el.x}-${el.y}-${el.pose}`} style={wrap}>
        <FlatCharacter
          emotion={el.emotion}
          pose={el.pose}
          jacket={el.jacket}
          trousers={el.trousers}
          cap={el.cap}
          capColor={el.capColor}
          hair={el.hair}
          moustache={el.moustache}
          scarf={el.scarf}
          blink={(frame % 100) < 5}
          flip={el.flip}
          walking={el.walking}
          walkPhase={((frame - shot.start) * 0.09) % 1}
          skeleton={el.skeleton}
          redFace={el.redFace}
          redAmount={redAmount}
        />
      </div>
    );
  }

  // prop
  const text = el.flipAtFrame !== undefined && frame >= el.flipAtFrame ? el.text2 ?? el.text : el.text;
  let inner: React.ReactNode = null;
  switch (el.prop) {
    case 'ladder':
      inner = <Ladder />;
      break;
    case 'mailbox':
      inner = <Mailbox />;
      break;
    case 'check':
      inner = <CheckProp />;
      break;
    case 'tablet':
      inner = <Tablet />;
      break;
    case 'jackpot':
      inner = <JackpotMachine />;
      break;
    case 'drum':
      inner = <LotteryDrum />;
      break;
    case 'question':
      inner = <QuestionMark />;
      break;
    case 'fineSign':
      inner = <FineSign text={text ?? ''} />;
      break;
    case 'overhead':
      inner = <OverheadSign text={text ?? ''} />;
      break;
    case 'slowPaint':
      inner = <SlowPaint />;
      break;
    case 'cameraBox':
      inner = <CameraBox display={text ?? ''} />;
      break;
    case 'tvGlow':
      inner = <TvGlow />;
      break;
  }
  return (
    <div key={el.prop} style={wrap}>
      {inner}
    </div>
  );
}

export const SpeedCameraFull: React.FC = () => {
  const frame = useCurrentFrame();
  const shot = getShot(frame);
  const cam = sampleCamera(frame);
  const hud = resolveHud(shot, frame);
  const flash = flashOpacity(shot, frame);
  const word = getCaptionWord(frame);

  const prevShot = shot.id > 1 ? SHOTS[shot.id - 2] : null;
  const bgChanged = prevShot !== null && prevShot.bg !== shot.bg;
  const fadeIn = bgChanged ? clamp01((frame - shot.start) / 6) : 1;

  const bgStyle = (opacity: number): React.CSSProperties => ({
    position: 'absolute',
    left: 0,
    top: 0,
    width: 1152,
    height: 2048,
    transform: `translate(${cam.tx}px, ${cam.ty}px) scale(${0.9375 * cam.z})`,
    transformOrigin: '0 0',
    opacity,
  });

  return (
    <div style={{flex: 1, backgroundColor: '#0e1526', position: 'relative', overflow: 'hidden'}}>
      <Audio src={staticFile('speed-camera-voice-1.2x.mp3')} />

      {/* painted world — crossfades on location change, camera pans/zooms */}
      {bgChanged && prevShot !== null && (
        <Img src={BACKGROUNDS[prevShot.bg]} style={bgStyle(1)} />
      )}
      <Img src={BACKGROUNDS[shot.bg]} style={bgStyle(fadeIn)} />

      {/* dark-navy mode for the "You see" mechanism (shots 20-21) */}
      {shot.dark && (
        <div style={{position: 'absolute', inset: 0, background: 'rgba(16, 24, 54, 0.55)'}} />
      )}

      {/* staged elements: flat 2D characters, cars, props */}
      {shot.elements.map((el, i) => (
        <React.Fragment key={i}>{renderElement(el, frame, shot)}</React.Fragment>
      ))}

      {/* HUD scoreboard */}
      {hud && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 180,
            textAlign: 'center',
            fontSize: hud.text.length > 12 ? 72 : 96,
            fontWeight: 900,
            fontFamily: 'Arial, sans-serif',
            color: hud.color === 'red' ? '#EF2B2B' : '#22C55E',
            textShadow: OUTLINE,
          }}
        >
          {hud.text}
        </div>
      )}

      {/* word-by-word caption, bottom centre, exactly on the spoken word */}
      {word !== '' && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 1420,
            textAlign: 'center',
            fontSize: 64,
            fontWeight: 800,
            fontFamily: 'Arial, sans-serif',
            color: '#ffffff',
            textShadow: OUTLINE,
          }}
        >
          {word}
        </div>
      )}

      {/* camera flash */}
      {flash > 0 && (
        <div style={{position: 'absolute', inset: 0, background: '#ffffff', opacity: flash}} />
      )}
    </div>
  );
};
