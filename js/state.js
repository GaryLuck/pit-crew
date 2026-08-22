/**
 * state.js — everything the game remembers, plus saving and loading.
 *
 * `state` is the single source of truth. Other modules read from it and
 * change it; nobody keeps their own private copy of the lap count or the
 * fuel level. That's what makes saving to localStorage a three-line job.
 */

import { SAVE_KEY, CAR_COLORS, FUEL, STARTING_CARS } from './config.js';

export const state = {
  lap: 1,
  gas: FUEL.full,
  tires: 'Fresh',
  colorIndex: 0,
  isPitOpen: false,
  isPaused: false,
  // Copy the starting line-up so we never modify the config itself.
  cars: STARTING_CARS.map(car => ({ ...car, speed: car.baseSpeed })),
};

/** Convenience accessor: the player is always the first car. */
export const playerCar = () => state.cars[0];

/** Write the current game to the browser's localStorage. */
export function saveGame() {
  const snapshot = {
    lap: state.lap,
    gas: state.gas,
    tires: state.tires,
    colorIndex: state.colorIndex,
    cars: state.cars.map(car => ({
      progress: car.progress,
      speed: car.speed,
      color: car.color,
    })),
  };

  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(snapshot));
  } catch (err) {
    // Private browsing modes can block storage. Losing a save is not worth
    // crashing the game over, so just note it and race on.
    console.warn('Unable to save to localStorage', err);
  }
}

/**
 * Restore a previously saved game, if there is one.
 * @returns {boolean} true if a save was found and loaded.
 */
export function loadGame() {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (!saved) return false;

    const data = JSON.parse(saved);
    state.lap = data.lap ?? 1;
    state.gas = data.gas ?? FUEL.full;
    state.tires = data.tires ?? 'Fresh';
    state.colorIndex = data.colorIndex ?? 0;

    if (Array.isArray(data.cars) && data.cars.length === state.cars.length) {
      data.cars.forEach((savedCar, i) => {
        state.cars[i].progress = savedCar.progress;
        state.cars[i].speed = savedCar.speed;
        state.cars[i].color = savedCar.color;
      });
    }
    return true;
  } catch (err) {
    console.warn('Unable to load from localStorage', err);
    return false;
  }
}

/** Move the player's paint job to the next colour in the list. */
export function nextCarColor() {
  state.colorIndex = (state.colorIndex + 1) % CAR_COLORS.length;
  playerCar().color = CAR_COLORS[state.colorIndex];
  return CAR_COLORS[state.colorIndex];
}
