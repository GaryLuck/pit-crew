/**
 * race.js — the race itself: the animation loop, the pedals and the pause button.
 */

import { FUEL, PEDALS } from './config.js';
import { state, playerCar, saveGame } from './state.js';
import { playBeep } from './audio.js';
import { drawTrack, drawCar } from './track.js';
import { updateHUD, setOverlayVisible, setPauseButtonLabel } from './ui.js';

let ctx = null;

/** Advance one car by one frame, easing its speed back toward normal. */
function advanceCar(car) {
  car.progress += car.speed;

  if (car.speed > car.baseSpeed) {
    car.speed -= PEDALS.recovery;
  } else if (car.speed < car.baseSpeed) {
    car.speed += PEDALS.recovery;
  }

  if (car.progress >= 1) {
    car.progress = 0;
    if (car.isPlayer) {
      state.lap++;
      state.gas = Math.max(FUEL.minimum, state.gas - FUEL.usedPerLap);
      updateHUD();
      saveGame();
    }
  }
}

/** One tick of the game: redraw everything, then ask for the next frame. */
function gameLoop() {
  if (!state.isPitOpen && !state.isPaused) {
    drawTrack(ctx);
    state.cars.forEach(car => {
      advanceCar(car);
      drawCar(ctx, car);
    });
  }
  requestAnimationFrame(gameLoop);
}

/** Kick off the animation loop on the given canvas. */
export function startRace(canvas) {
  ctx = canvas.getContext('2d');
  requestAnimationFrame(gameLoop);
}

/** Freeze or unfreeze the race, saving progress on the way in. */
export function togglePause() {
  state.isPaused = !state.isPaused;

  if (state.isPaused) {
    saveGame();
    playBeep(300, 'triangle', 0.2);
  } else {
    playBeep(600, 'sine', 0.15);
  }

  setOverlayVisible('pause-overlay', state.isPaused);
  setPauseButtonLabel(state.isPaused);
}

/** Gas pedal: a temporary burst of speed that fades away on its own. */
export function speedUp() {
  if (state.isPitOpen || state.isPaused) return;
  playerCar().speed = playerCar().baseSpeed * PEDALS.gasMultiplier;
  playBeep(880, 'square', 0.1);
}

/** Brake pedal: slow down for a moment. */
export function slowDown() {
  if (state.isPitOpen || state.isPaused) return;
  playerCar().speed = playerCar().baseSpeed * PEDALS.brakeMultiplier;
  playBeep(220, 'triangle', 0.1);
}
