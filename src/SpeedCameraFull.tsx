// Speed Camera — 2D painted version, REBUILT. NO three.js, NO 3D geometry,
// NO SVG cars/characters anywhere.
// The world is a painted picture; cars and characters are PAINTED PNGs in the
// same watercolor style, composited INTO the picture — NOT stickers on top.
// The key fix: elements live INSIDE the same transformed layer as the
// background, positioned in % of the 1152x2048 picture, bottom-anchored on
// that picture's ground/road line with a soft contact shadow. The camera
// pans/zooms the whole layer together, so a car can never drift off its
// road line when the camera moves. Word-by-word captions from the measured
// voice timings. Voice is mixed in unchanged from frame 0.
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
import {ContactShadow, PaintedCar, PaintedCharacter, PaintedProp} from './scene/painted';
import {Banknotes, FineSign, OverheadSign, QuestionMark, SlowPaint, Tablet} from './scene/props';

const OUTLINE =
  '3px 0 0 #000, -3px 0 0 #000, 0 3px 0 #000, 0 -3px 0 #000, 3px 3px 0 #000, -3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000';

function clamp01(t: number): number {
  return Math.min(1, Math.max(0, t));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** One world element — rendered INSIDE the transformed background layer, so
 *  it moves with the painting. `y` is the ground line (bottom-anchored) unless
 *  the element says anchor: 'center'. Notes are NOT world elements: they are
 *  screen-space and rendered separately in SpeedCameraFull. */
function renderWorldElement(el: ShotElement, frame: number, shot: Shot): React.ReactNode {
  if (el.kind === 'notes') {
    return null;
  }
  if (el.show && (frame < el.show.from || frame > el.show.to)) {
    return null;
  }
  const span = Math.max(1, shot.end - shot.start);
  const t = clamp01((frame - shot.start) / span);
  const drive = el.kind === 'prop' ? undefined : el.drive;
  const x = drive ? lerp(drive.fromX, drive.toX, t) : el.x;
  const y =
    el.kind === 'car' && el.drive && el.drive.fromY !== undefined && el.drive.toY !== undefined
      ? lerp(el.drive.fromY, el.drive.toY, t)
      : el.y;
  const grow = el.kind === 'car' ? el.grow : undefined;
  const size = grow ? lerp(grow.from, grow.to, t) : el.size;
  const rotate = el.kind === 'prop' && el.rotate ? ` rotate(${el.rotate}deg)` : '';
  const anchor =
    el.kind === 'prop' ? el.anchor ?? 'center' : el.kind === 'character' ? el.anchor ?? 'bottom' : 'bottom';
  const bob =
    el.kind === 'character' && el.bob
      ? Math.sin(((frame - shot.start) * 0.09) * Math.PI * 2) * 4
      : 0;
  const bobTransform = bob !== 0 ? ` translateY(${bob}px)` : '';

  const wrap: React.CSSProperties = {
    position: 'absolute',
    left: `${x}%`,
    top: `${y}%`,
    width: size,
    transform: `translate(-50%, ${anchor === 'bottom' ? '-100%' : '-50%'})${rotate}${bobTransform}`,
  };

  if (el.kind === 'car') {
    return (
      <div key={`${el.asset}-${el.x}`} style={wrap}>
        <ContactShadow />
        <PaintedCar asset={el.asset} flip={el.flip} brake={el.brake} />
      </div>
    );
  }

  if (el.kind === 'character') {
    const redAmount =
      el.asset2 && el.crossfadeFromFrame !== undefined
        ? clamp01((frame - el.crossfadeFromFrame) / 20)
        : 0;
    return (
      <div key={`${el.asset}-${el.x}-${el.y}`} style={wrap}>
        {anchor === 'bottom' && <ContactShadow widthPct={70} />}
        <PaintedCharacter asset={el.asset} flip={el.flip} />
        {el.asset2 && (
          <PaintedCharacter
            asset={el.asset2}
            flip={el.flip}
            style={{position: 'absolute', left: 0, top: 0, opacity: redAmount}}
          />
        )}
      </div>
    );
  }

  // prop
  const text = el.flipAtFrame !== undefined && frame >= el.flipAtFrame ? el.text2 ?? el.text : el.text;
  let inner: React.ReactNode = null;
  switch (el.prop) {
    case 'cameraBox':
      // Painted camera + pole. The display text sits on the small dark panel
      // painted just under the camera box (top ~10% of the pole image).
      inner = (
        <PaintedProp asset="camera-pole">
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '14.5%',
              transform: 'translateX(-50%)',
              fontSize: 20,
              fontWeight: 900,
              fontFamily: 'Arial, sans-serif',
              color: '#7CFC98',
              textShadow: '1px 0 0 #000, -1px 0 0 #000, 0 1px 0 #000, 0 -1px 0 #000',
              whiteSpace: 'nowrap',
            }}
          >
            {text ?? ''}
          </div>
        </PaintedProp>
      );
      break;
    case 'check':
      // Blank painted check; the amount and the lottery name are overlaid.
      inner = (
        <PaintedProp asset="check-blank">
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '30%',
              textAlign: 'center',
              fontSize: 52,
              fontWeight: 900,
              fontFamily: 'Arial, sans-serif',
              color: '#2E7D32',
            }}
          >
            {el.text ?? ''}
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '62%',
              textAlign: 'center',
              fontSize: 20,
              fontWeight: 800,
              fontFamily: 'Arial, sans-serif',
              color: '#333333',
              letterSpacing: 2,
            }}
          >
            {el.text2 ?? ''}
          </div>
        </PaintedProp>
      );
      break;
    case 'jackpot':
      inner = <PaintedProp asset="jackpot" />;
      break;
    case 'drum':
      inner = <PaintedProp asset="drum" />;
      break;
    case 'tablet':
      inner = <Tablet />;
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
  }
  const shadow = anchor === 'bottom' && (el.prop === 'cameraBox' || el.prop === 'drum');
  return (
    <div key={el.prop} style={wrap}>
      {shadow && <ContactShadow widthPct={el.prop === 'cameraBox' ? 50 : 82} />}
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

  const worldElements = shot.elements.filter((el) => el.kind !== 'notes');
  const notesElements = shot.elements.filter((el) => el.kind === 'notes');

  return (
    <div style={{flex: 1, backgroundColor: '#0e1526', position: 'relative', overflow: 'hidden'}}>
      <Audio src={staticFile('speed-camera-voice-1.2x.mp3')} />

      {/* painted world — crossfades on location change, camera pans/zooms.
          Elements live INSIDE this layer, so they move with the painting. */}
      {bgChanged && prevShot !== null && (
        <Img src={BACKGROUNDS[prevShot.bg]} style={bgStyle(1)} />
      )}
      <div style={bgStyle(fadeIn)}>
        <Img
          src={BACKGROUNDS[shot.bg]}
          style={{position: 'absolute', left: 0, top: 0, width: 1152, height: 2048}}
        />
        {worldElements.map((el, i) => (
          <React.Fragment key={i}>{renderWorldElement(el, frame, shot)}</React.Fragment>
        ))}
      </div>

      {/* dark-navy mode for the "You see" mechanism (shots 20-21) */}
      {shot.dark && (
        <div style={{position: 'absolute', inset: 0, background: 'rgba(16, 24, 54, 0.55)'}} />
      )}

      {/* banknotes: screen-space, not part of the world */}
      {notesElements.map((el, i) => (
        <React.Fragment key={`notes-${i}`}>
          {el.kind === 'notes' && <Banknotes mode={el.mode} frame={frame} shotStart={shot.start} />}
        </React.Fragment>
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

      {/* word-by-word caption, bottom centre, exactly on the spoken word.
          Sofa shots (25-26) move it up to 1080 so it never crosses the trio. */}
      {word !== '' && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: shot.captionY ?? 1420,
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
