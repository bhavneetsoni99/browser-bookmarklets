/**
 * Facebook Auto-Next Photo
 * Clicks "Next photo" button every 15s for hands-free browsing
 * Respects visibility, handles multiple button instances
 */
(function () {
  'use strict';

  const STATE_KEY = '__fbNext';
  const INTERVAL_MS = 15000;

  // Multiple selector strategies
  const SELECTORS = [
    'button[aria-label="Next photo"]',
    'div[aria-label="Next photo"]',
    '[data-testid="photo-nav-next"]',
    'a[aria-label="Next photo"]'
  ];

  function findNextButton() {
    for (const selector of SELECTORS) {
      const buttons = document.querySelectorAll(selector);
      // Facebook often has 2: one in theater mode, one in feed
      // Prefer the second one (theater mode) if multiple exist
      if (buttons.length > 1) return buttons[1];
      if (buttons.length === 1) return buttons[0];
    }
    return null;
  }

  function clickNext() {
    if (document.hidden) return;
    const btn = findNextButton();
    if (btn) {
      btn.click();
      console.log('[Facebook] Clicked next photo');
    }
  }

  // Toggle logic
  if (window[STATE_KEY]) {
    clearInterval(window[STATE_KEY]);
    window[STATE_KEY] = null;
    console.log('[Facebook] Auto-next photo stopped');
    return;
  }

  window[STATE_KEY] = setInterval(clickNext, INTERVAL_MS);
  clickNext(); // Initial click
  console.log('[Facebook] Auto-next photo started (15s interval)');
})();
