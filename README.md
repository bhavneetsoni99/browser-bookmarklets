# Browser Bookmarklets

> Tiny, dependency-free browser utilities you install by dragging to your bookmarks bar. No extensions, no permissions, no build step.

## What's Inside

| Bookmarklet | Description | Interval |
|-------------|-------------|----------|
| **Robinhood Portfolio Title** | Shows your portfolio value in the browser tab title | 1s |
| **Facebook Auto-Next Photo** | Auto-clicks "Next photo" in theater mode | 15s |
| **Instagram Auto-Next** | Auto-advances feed/reels/posts | 10s |
| **Instagram Save Unblocker** | Removes the overlay blocking right-click → Save on images | One-shot |

## Installation

1. Open `dist/` folder
2. Open any `.bookmarklet.txt` file
3. Copy the entire `javascript:...` line
4. Create a new bookmark → paste as URL
5. Click the bookmark on the target site to toggle

## Usage

- **Toggle on/off**: Click the bookmark again to stop
- **Console logs**: Open DevTools (F12) to see status messages
- **Background tabs**: All interval-based bookmarklets pause when tab is hidden

## Building from Source

```bash
npm install  # (optional, no deps actually needed)
npm run build
```

Outputs to `dist/`:
- `*.min.js` — minified source
- `*.bookmarklet.txt` — ready-to-paste bookmarklet URL
- `manifest.json` — metadata

## Selector Resilience

Each bookmarklet uses **multiple fallback selectors** so they survive UI changes:
- Primary: current known structure
- Fallbacks: aria-labels, data-testids, generic patterns
- No brittle nth-child chains where avoidable

## License

MIT — see [LICENSE](LICENSE). Use at your own risk.

## Disclaimer

**These are personal productivity tools.** They:
- Only read/click UI elements *you* can already see
- Don't access private APIs, tokens, or data you don't have access to
- Don't store or transmit any data
- Respect `document.hidden` to avoid background CPU usage

**Not affiliated with Robinhood, Meta, Instagram, or Facebook.** Use responsibly. Don't be the person who gets their account flagged for automation abuse.

## Contributing

PRs welcome for:
- Selector updates when sites change
- New bookmarklets for other sites
- Better fallback strategies

---

*Built because I got tired of rewriting these in the console every week.*
