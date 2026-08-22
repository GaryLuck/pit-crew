/**
 * config.js — every "magic number" in the game, gathered in one place.
 *
 * When you want to tune how the game feels (faster cars, thirstier engine,
 * more paint colours), this is the only file you need to touch.
 */

/** Key used to store the saved game in the browser's localStorage. */
export const SAVE_KEY = 'pitstop_game_save';

/** Paint colours the player cycles through in the pit garage. */
export const CAR_COLORS = ['#E53935', '#1E88E5', '#FDD835', '#8E24AA', '#43A047', '#FB8C00'];

/** Fuel rules. */
export const FUEL = {
  full: 100,
  usedPerLap: 15,
  minimum: 10,      // the car never fully runs dry — this is a kids' game
  lowWarningAt: 25,
};

/** How the gas and brake pedals affect the player's speed. */
export const PEDALS = {
  gasMultiplier: 2,      // gas pedal doubles current speed
  brakeMultiplier: 0.5,  // brake pedal halves it
  recovery: 0.00001,     // per frame drift back toward the car's base speed
};

/** Shape of the oval track, in canvas pixels. */
export const TRACK = {
  asphaltRadiusX: 390,
  asphaltRadiusY: 230,
  infieldRadiusX: 290,
  infieldRadiusY: 130,
  racingLineRadiusX: 340,
  racingLineRadiusY: 180,
};

/** The three cars in the race. `lane` nudges a car in or out from the centre line. */
export const STARTING_CARS = [
  { name: 'Player', progress: 0,    baseSpeed: 0.0035, color: CAR_COLORS[0], lane: 0,   isPlayer: true },
  { name: 'Bluey',  progress: 0.35, baseSpeed: 0.0031, color: '#00ACC1',     lane: -28, isPlayer: false },
  { name: 'Speedy', progress: 0.7,  baseSpeed: 0.0033, color: '#FB8C00',     lane: 28,  isPlayer: false },
];
