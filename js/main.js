/**
 * main.js — the starting point for the race screen.
 *
 * game.html loads only this file; everything else arrives through imports.
 * Its whole job is to put the pieces together in the right order:
 * load the save, draw the scoreboard, wire up the buttons, start racing.
 */

import { loadGame } from './state.js';
import { updateHUD } from './ui.js';
import { initControls } from './controls.js';
import { startRace } from './race.js';

loadGame();
updateHUD();
initControls();
startRace(document.getElementById('trackCanvas'));
