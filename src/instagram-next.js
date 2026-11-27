/**
 * Instagram Auto-Next Post/Reel
 * Clicks "Next" button every 10s for hands-free browsing
 * Works on feed, explore, reels, profile grids
 */
(function () {
  'use strict';

  const STATE_KEY = '__igNext';
  const INTERVAL_MS = 10000;

  // Multiple selector strategies for different IG views
  const SELECTORS = [
    // Reels / Feed next button
    'button[aria-label="Next"]',
    'button[aria-label="Next post"]',
    'button[aria-label="Next reel"]',
    // SVG icon fallback (common in newer UI)
    'svg[aria-label="Next"]',
    'svg[aria-label="Next post"]',
    // Generic: any clickable with next-like aria-label
    '[role="button"][aria-label*="Next" i]'
  ];

  function findNextButton() {
    for (const selector of SELECTORS) {
      const btn = document.querySelector(selector);
      if (btn) return btn;
    }
    return null;
  }

  function clickNext() {
    if (document.hidden) return;
    const btn = findNextButton();
    if (btn) {
      btn.click();
      console.log('[Instagram] Clicked next');
    }
  }

  // Toggle logic
  if (window[STATE_KEY]) {
    clearInterval(window[STATE_KEY]);
    window[STATE_KEY] = null;
    console.log('[Instagram] Auto-next stopped');
    return;
  }

  window[STATE_KEY] = setInterval(clickNext, INTERVAL_MS);
  clickNext(); // Initial click
  console.log('[Instagram] Auto-next started (10s interval)');
})();
