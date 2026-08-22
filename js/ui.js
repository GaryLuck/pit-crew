/**
 * ui.js — the parts of the screen that are HTML rather than canvas.
 *
 * The scoreboard along the top, the overlays that slide in front of the
 * race, and the little emoji that pop out when you tap a pit tool.
 */

import { FUEL } from './config.js';
import { state } from './state.js';

/**
 * Look up an element once and keep it, so we aren't calling
 * getElementById on every single frame.
 */
const el = (() => {
  const cache = new Map();
  return (id) => {
    if (!cache.has(id)) cache.set(id, document.getElementById(id));
    return cache.get(id);
  };
})();

/** Refresh the lap / gas / tires readout in the top banner. */
export function updateHUD() {
  el('lap-counter').textContent = state.lap;
  el('gas-display').textContent = state.gas + '%' + (state.gas <= FUEL.lowWarningAt ? ' (Low!)' : '');
  el('tire-display').textContent = state.tires;
}

/** Show or hide a full-screen overlay such as the pause box or the garage. */
export function setOverlayVisible(id, visible) {
  el(id).style.display = visible ? 'flex' : 'none';
}

/**
 * Swap the pause button between its "pause" and "resume" wording.
 * The icon and the words are separate elements because narrow screens hide
 * the words and keep only the icon.
 */
export function setPauseButtonLabel(paused) {
  el('pause-icon').textContent = paused ? '▶️' : '⏸️';
  el('pause-text').textContent = paused ? ' Resume' : ' Pause & Save';
}

/** Float a random celebratory emoji up from the element that was tapped. */
export function createPopEffect(element) {
  const fx = document.createElement('div');
  fx.className = 'bubble-fx';
  fx.textContent = ['⭐', '🎉', '💨', '🔧', '💥'][Math.floor(Math.random() * 5)];

  const rect = element.getBoundingClientRect();
  fx.style.left = (rect.left + rect.width / 2 - 15) + 'px';
  fx.style.top = (rect.top + 10) + 'px';

  document.body.appendChild(fx);
  setTimeout(() => fx.remove(), 800);
}
