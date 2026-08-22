/**
 * track.js — drawing the oval track and the cars onto the canvas.
 *
 * Nothing in here knows about buttons, sounds or saved games: give it a
 * canvas drawing context and it paints a picture. Keeping the drawing code
 * free of game rules makes both halves much easier to change later.
 */

import { TRACK } from './config.js';

/**
 * Work out where a car sits on the oval.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} progress     0 = start line, 1 = a full lap later.
 * @param {number} laneOffset   Pixels outward from the centre racing line.
 * @returns {{x: number, y: number, angle: number}} Position and heading.
 */
export function getTrackPos(ctx, progress, laneOffset = 0) {
  const rx = TRACK.racingLineRadiusX + laneOffset;
  const ry = TRACK.racingLineRadiusY + laneOffset;
  const cx = ctx.canvas.width / 2;
  const cy = ctx.canvas.height / 2;
  const angle = progress * Math.PI * 2;

  return {
    x: cx + Math.cos(angle) * rx,
    y: cy + Math.sin(angle) * ry,
    angle: angle + Math.PI / 2,   // point the car along the track, not at it
  };
}

/** Paint the asphalt, the grass infield, the dashed centre line and the start line. */
export function drawTrack(ctx) {
  const { width, height } = ctx.canvas;
  const cx = width / 2;
  const cy = height / 2;

  ctx.clearRect(0, 0, width, height);

  // Asphalt.
  ctx.beginPath();
  ctx.ellipse(cx, cy, TRACK.asphaltRadiusX, TRACK.asphaltRadiusY, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#424242';
  ctx.fill();

  // Grass in the middle.
  ctx.beginPath();
  ctx.ellipse(cx, cy, TRACK.infieldRadiusX, TRACK.infieldRadiusY, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#66BB6A';
  ctx.fill();

  // Dashed white racing line.
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#FFFFFF';
  ctx.setLineDash([20, 20]);
  ctx.beginPath();
  ctx.ellipse(cx, cy, TRACK.racingLineRadiusX, TRACK.racingLineRadiusY, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Chequered start/finish line at the top of the oval.
  const lineTop = cy - TRACK.asphaltRadiusY;
  ctx.fillStyle = '#FFF';
  ctx.fillRect(cx - 6, lineTop, 12, 100);
  ctx.fillStyle = '#000';
  for (let y = lineTop; y < lineTop + 100; y += 20) {
    ctx.fillRect(cx - 6, y, 6, 10);
    ctx.fillRect(cx, y + 10, 6, 10);
  }
}

/** Draw one little car at its current spot on the track. */
export function drawCar(ctx, car) {
  const pos = getTrackPos(ctx, car.progress, car.lane);

  ctx.save();
  ctx.translate(pos.x, pos.y);
  ctx.rotate(pos.angle);

  // Soft shadow underneath.
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillRect(-16, -10, 36, 24);

  // Four tires.
  ctx.fillStyle = '#111';
  ctx.fillRect(-14, -14, 10, 5);
  ctx.fillRect(8, -14, 10, 5);
  ctx.fillRect(-14, 9, 10, 5);
  ctx.fillRect(8, 9, 10, 5);

  // Body.
  ctx.fillStyle = car.color;
  ctx.beginPath();
  ctx.roundRect(-16, -11, 36, 22, 6);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#222';
  ctx.stroke();

  // Windshield.
  ctx.fillStyle = '#E0F7FA';
  ctx.fillRect(-2, -7, 10, 14);

  // A star for the player, a race car for the rivals.
  ctx.fillStyle = '#FFF';
  ctx.font = 'bold 10px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(car.isPlayer ? '⭐' : '🏎️', 12, 4);

  ctx.restore();
}
