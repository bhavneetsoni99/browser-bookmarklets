/**
 * Instagram Save Blocker Remover
 * Removes the overlay that prevents right-click/save on images
 * Uses CSS injection to hide the blocking layer
 */
(function () {
  'use strict';

  // Selectors for the save-blocking overlay elements
  // These target the transparent div that sits on top of images
  const BLOCKER_SELECTORS = [
    '._aagu > *:not(._aagv)',  // Original selector
    '._aagu [style*="pointer-events: none"]',
    '[data-testid="media-container"] > div:first-child:not([data-testid])',
    'article div[style*="position: absolute"][style*="inset: 0"]',
    // Generic: absolute-positioned divs covering images
    'article > div > div > div[style*="position: absolute"][style*="z-index"]'
  ];

  function removeBlockers() {
    let removed = 0;
    for (const selector of BLOCKER_SELECTORS) {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        if (el.style.display !== 'none') {
          el.style.display = 'none';
          removed++;
        }
      });
    }
    return removed;
  }

  // Also inject CSS for any future elements
  const styleId = 'ig-save-unblock-style';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      ._aagu > *:not(._aagv) { display: none !important; }
      [data-testid="media-container"] > div:first-child:not([data-testid]) { display: none !important; }
      article div[style*="position: absolute"][style*="inset: 0"][style*="z-index"] { display: none !important; }
    `;
    document.head.appendChild(style);
  }

  const count = removeBlockers();
  console.log(`[Instagram] Save blocker removed: ${count} elements hidden`);
  alert(`Save blocker disabled! ${count} overlay elements hidden.\nRight-click images to save.`);
})();
