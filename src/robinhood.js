/**
 * Robinhood Portfolio Value to Browser Title
 * Updates document.title with current portfolio value from Robinhood
 * Uses robust selectors with fallbacks and cleanup
 */
(function () {
  'use strict';

  const STATE_KEY = '__rhTitle';
  const INTERVAL_MS = 1000;

  // Multiple selector strategies for resilience
  const SELECTORS = [
    // Primary: current React structure
    '#react_root > main > div:nth-child(2) > div > div > div > div > div > div > div > main > div.css-8atqhb > section > div.web-app-emotion-cache-7x1vu6 > div:nth-child(1) > div > div.web-app-emotion-cache-1fvis2l > h2 > span > span',
    // Fallback: aria-label on portfolio value element
    '[aria-label*="portfolio value"]',
    '[aria-label*="Portfolio Value"]',
    '[data-testid="portfolio-value"]',
    // Generic fallback: any element with currency-looking aria-label
    'span[aria-label^="$"], span[aria-label^="€"], span[aria-label^="£"]'
  ];

  function findPortfolioElement() {
    for (const selector of SELECTORS) {
      const el = document.querySelector(selector);
      if (el?.getAttribute('aria-label')) {
        return el.getAttribute('aria-label');
      }
    }
    return null;
  }

  function updateTitle() {
    const value = findPortfolioElement();
    if (value) {
      document.title = value;
    }
  }

  // Toggle logic
  if (window[STATE_KEY]) {
    clearInterval(window[STATE_KEY]);
    window[STATE_KEY] = null;
    console.log('[Robinhood] Portfolio title tracker stopped');
    return;
  }

  window[STATE_KEY] = setInterval(() => {
    if (document.hidden) return; // Don't run in background tabs
    updateTitle();
  }, INTERVAL_MS);

  // Initial run
  updateTitle();
  console.log('[Robinhood] Portfolio title tracker started');
})();
