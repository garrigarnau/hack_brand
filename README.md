# Brand Snapshot — Chrome Extension

> Instant brand context at a glance. Fetch logos, colors, fonts, images & social links for any website — right from the browser toolbar.

![Chrome Extension](https://img.shields.io/badge/Manifest-V3-blue) ![License](https://img.shields.io/badge/License-MIT-green)

---

## Features

| Feature           | Description                                                             |
| ----------------- | ----------------------------------------------------------------------- |
| **Brand Info**    | Name, description, industry, location, founded year                     |
| **Logos**         | All available logos (icon, logo, symbol) in SVG/PNG — click to download |
| **Color Palette** | Brand colors with hex values — click to copy                            |
| **Fonts**         | Title & body fonts with weights and origin                              |
| **Images**        | Banners & hero images — click to download                               |
| **Social Links**  | Twitter, LinkedIn, Instagram, GitHub, etc.                              |

## Quick Start

### 1. Clone the repo

```bash
git clone https://github.com/your-user/hack_brand.git
cd hack_brand
```

### 2. Load the extension in Chrome

1. Open `chrome://extensions`
2. Enable **Developer mode** (toggle in the top-right)
3. Click **Load unpacked**
4. Select the `hack_brand` folder

### 3. Use it

1. Navigate to any website (e.g. `stripe.com`, `nike.com`, `spotify.com`)
2. Click the **Brand Snapshot** icon in the toolbar
3. The popup auto-fills the current domain and fetches brand data
4. Click any logo/image to **download**, click any color to **copy hex**

You can also type any domain manually in the search bar.

---

## Project Structure

```
hack_brand/
├── manifest.json      # Chrome extension manifest (V3)
├── popup.html         # Popup UI shell
├── popup.css          # Styles — dark, minimalistic
├── popup.js           # All fetch + render logic
├── background.js      # Service worker (minimal)
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## API

This extension uses the [BrandFetch Brand API](https://docs.brandfetch.com/reference/brand-api).

**Endpoint:** `GET https://api.brandfetch.io/v2/brands/domain/{domain}`

The API key is stored in `popup.js`. For production use, consider moving it to `chrome.storage.sync` with an options page.

---

## Chrome Extension Development Guide

> Tips and tricks to make Chrome extension development faster and less painful.

### Setting Up

1. **Always use Manifest V3** — V2 is deprecated and no longer accepted for new submissions.
2. **No build step needed** — Plain HTML/CSS/JS works perfectly. Add bundlers only when complexity justifies it.
3. **Use `chrome://extensions`** — Bookmark this page. You'll visit it constantly.

### Loading & Reloading

| Action               | How                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------- |
| Load your extension  | `chrome://extensions` → **Load unpacked** → select folder                                            |
| Reload after changes | Click the ↻ reload button on your extension card                                                     |
| Auto-reload          | Use [crx-hotreload](https://github.com/nicholasjackson/crx-hotreload) or build a simple file watcher |

**Pro tip:** After changing `manifest.json`, you **must** click reload. For JS/CSS-only changes to the popup, just close and reopen the popup.

### Debugging

| What                | How                                                                               |
| ------------------- | --------------------------------------------------------------------------------- |
| **Popup**           | Right-click the extension icon → **Inspect popup** (opens DevTools for the popup) |
| **Service worker**  | `chrome://extensions` → click **Inspect views: service worker**                   |
| **Content scripts** | Regular DevTools (F12) on the page → Console tab                                  |
| **Network calls**   | Use the Network tab in the popup's DevTools to debug API calls                    |

### Key Concepts (Manifest V3)

```
┌─────────────────────────────────────┐
│  Service Worker (background.js)     │  ← Runs in the background, no DOM
│  - Handles events, alarms, messages │
│  - Wakes up on events, then sleeps  │
├─────────────────────────────────────┤
│  Popup (popup.html/js/css)          │  ← Your toolbar UI
│  - Has its own DOM and DevTools     │
│  - Lives only while open            │
├─────────────────────────────────────┤
│  Content Scripts                    │  ← Injected into web pages
│  - Access page DOM                  │
│  - Sandboxed from page JS           │
├─────────────────────────────────────┤
│  Options Page                       │  ← Settings UI (optional)
└─────────────────────────────────────┘
```

### Common Gotchas

1. **Service workers are ephemeral** — They sleep when idle. Don't store state in global variables; use `chrome.storage` instead.
2. **No remote code** — You can't load JS from a CDN in Manifest V3. Bundle everything locally.
3. **Host permissions matter** — If your fetch calls fail with CORS errors, add the domain to `host_permissions` in `manifest.json`.
4. **Popup closes = state lost** — Anything in the popup's memory disappears when you close it. Persist with `chrome.storage` if needed.
5. **Content Security Policy** — Inline scripts (e.g. `onclick="..."`) don't work in extension pages. Always use `addEventListener`.

### Useful Chrome APIs

| API                | Purpose                        |
| ------------------ | ------------------------------ |
| `chrome.tabs`      | Query/manipulate browser tabs  |
| `chrome.storage`   | Persistent key-value storage   |
| `chrome.downloads` | Trigger file downloads         |
| `chrome.runtime`   | Extension lifecycle, messaging |
| `chrome.action`    | Control the toolbar icon/badge |
| `chrome.sidePanel` | Open a side panel (newer API)  |

### Recommended Tools

- **[CRXJS Vite Plugin](https://crxjs.dev/vite-plugin)** — HMR + Vite for extensions (best DX)
- **[Plasmo](https://www.plasmo.com/)** — React/Vue/Svelte framework for extensions
- **[web-ext](https://extensionworkshop.com/documentation/develop/getting-started-with-web-ext/)** — Mozilla's CLI tool, works for Chrome too
- **Chrome Extension Source Viewer** — Extension to peek inside other extensions for learning

### Publishing

1. Create a `.zip` of your extension folder (exclude `.git`, `node_modules`, etc.)
2. Go to the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
3. Pay one-time $5 developer fee
4. Upload the `.zip`, fill in the listing details, submit for review

---

## License

MIT — do whatever you want with it.
