/**
 * pit.js — the pit stop garage: opening it, working on the car, leaving it.
 *
 * While the garage is open the race is frozen (see `state.isPitOpen`, which
 * the game loop checks), so the player has all the time in the world.
 */

import { FUEL } from './config.js';
import { state, playerCar, saveGame, nextCarColor } from './state.js';
import { playBeep, playHonk } from './audio.js';
import { updateHUD, setOverlayVisible, createPopEffect } from './ui.js';

/** Roll into the pits and pause the race. */
export function openPitStop() {
  if (state.isPaused) return;

  state.isPitOpen = true;
  playHonk();
  setOverlayVisible('pit-overlay', true);
  document.getElementById('car-preview').style.background = playerCar().color;
}

/** Head back out onto the track, resetting the tool buttons for next time. */
export function leavePitStop() {
  playBeep(600, 'sine', 0.1);
  setTimeout(() => playBeep(800, 'sine', 0.2), 120);

  state.isPitOpen = false;
  setOverlayVisible('pit-overlay', false);
  document.querySelectorAll('.pit-tool-btn').forEach(btn => btn.classList.remove('done'));
  saveGame();
}

/** What each of the four garage tools actually does. */
const pitJobs = {
  fuel() {
    state.gas = FUEL.full;
    updateHUD();
    playBeep(523, 'triangle', 0.25);
  },

  tire() {
    state.tires = 'Super Fast!';
    updateHUD();
    playBeep(330, 'square', 0.15);

    const tires = document.querySelectorAll('.car-tire-preview');
    tires.forEach(t => (t.style.background = '#FF9800'));
    setTimeout(() => tires.forEach(t => (t.style.background = '#212121')), 400);
  },

  wash() {
    playBeep(659, 'sine', 0.2);
    const glass = document.getElementById('car-windshield');
    glass.textContent = '✨😎✨';
    setTimeout(() => (glass.textContent = '👀'), 1200);
  },

  color() {
    playBeep(440, 'triangle', 0.15);
    const newColor = nextCarColor();
    document.getElementById('car-preview').style.background = newColor;
  },
};

/**
 * Run one pit stop job.
 * @param {'fuel'|'tire'|'wash'|'color'} type
 * @param {HTMLElement} btn The button that was tapped.
 */
export function pitAction(type, btn) {
  const job = pitJobs[type];
  if (!job) return;

  btn.classList.add('done');
  createPopEffect(btn);
  job();
  saveGame();
}
