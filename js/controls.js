/**
 * controls.js — connecting the on-screen buttons to the game.
 *
 * The original single-file version used `onclick="..."` attributes directly
 * in the HTML. Wiring things up here instead keeps the markup clean and
 * means every function no longer has to be a global variable.
 */

import { playHonk } from './audio.js';
import { togglePause, speedUp, slowDown } from './race.js';
import { openPitStop, leavePitStop, pitAction } from './pit.js';

/** Small helper: run `handler` when the element with this id is clicked. */
function onClick(id, handler) {
  const element = document.getElementById(id);
  if (element) element.addEventListener('click', handler);
}

/** Stop phones from zooming when a player taps buttons quickly. */
function preventZoomGestures() {
  let lastTouchEnd = 0;

  document.addEventListener('touchend', (event) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) event.preventDefault();
    lastTouchEnd = now;
  }, { passive: false });

  // Safari-specific pinch-to-zoom events.
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('gesturechange', (e) => e.preventDefault());
}

/** Attach every button on the race screen. Call this once at startup. */
export function initControls() {
  preventZoomGestures();

  onClick('pause-btn', togglePause);
  onClick('resume-btn', togglePause);

  onClick('steering-wheel', playHonk);
  onClick('gas-pedal', speedUp);
  onClick('brake-pedal', slowDown);

  onClick('pit-call-btn', openPitStop);
  onClick('go-race-btn', leavePitStop);

  // Each garage tool button says which job it does via data-pit-action.
  document.querySelectorAll('.pit-tool-btn').forEach((btn) => {
    btn.addEventListener('click', () => pitAction(btn.dataset.pitAction, btn));
  });
}
