/**
 * viewport.js — makes the race screen fit the part of the screen you can
 * actually see.
 *
 * Phone browsers cover part of the page with their own toolbars, and the CSS
 * units that are supposed to describe "the visible height" don't agree:
 *
 *   100vh   ignores the toolbars entirely — the bottom of the page hides
 *           behind them.
 *   100dvh  is the modern fix and works in Safari, but Chrome on iPhone draws
 *           extra toolbars of its own that the web engine doesn't know about,
 *           so it can still come out too tall.
 *
 * Asking the browser how tall the visible area really is works everywhere, so
 * that's what we do: measure it, hand the number to CSS as --app-height, and
 * measure again whenever the window changes.
 */

/** Store the visible height where CSS can read it. */
function applyHeight() {
  // visualViewport is the most accurate answer where it exists; innerHeight
  // is the long-standing fallback.
  const visible = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
  document.documentElement.style.setProperty('--app-height', Math.round(visible) + 'px');
}

/**
 * Start measuring. The `js-height` class is what switches the stylesheet over
 * to the measured value, so if this script never runs the CSS units are still
 * used and the page is merely imperfect rather than broken.
 */
export function initViewportHeight() {
  applyHeight();
  document.body.classList.add('js-height');

  window.addEventListener('resize', applyHeight);

  // After a rotation the new dimensions aren't available immediately, so take
  // a second look once the browser has settled.
  window.addEventListener('orientationchange', () => {
    applyHeight();
    setTimeout(applyHeight, 200);
  });

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', applyHeight);
  }
}
