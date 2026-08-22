/**
 * audio.js — all the game's sound effects.
 *
 * There are no sound files to download: every beep is generated on the fly
 * with the Web Audio API. Browsers refuse to start audio until the user has
 * interacted with the page, so the audio context is created lazily on the
 * first beep (which always follows a tap or click).
 */

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;   // very old browser: play silently
    audioCtx = new AudioCtor();
  }
  return audioCtx;
}

/**
 * Play a single tone.
 * @param {number} freq     Pitch in hertz (higher number = higher note).
 * @param {string} type     Oscillator shape: 'sine', 'square', 'triangle', 'sawtooth'.
 * @param {number} duration Length of the note in seconds.
 */
export function playBeep(freq, type = 'sine', duration = 0.15) {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(0.15, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

/** The car horn: two cheerful notes in quick succession. */
export function playHonk() {
  playBeep(440, 'triangle', 0.2);
  setTimeout(() => playBeep(554, 'triangle', 0.25), 100);
}
