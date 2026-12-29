# ATK HUB — 1:1 Full-Fidelity Standalone Clone

This repository is a **1:1 full-fidelity, offline-capable clone of [ATK HUB](https://hub.atk.pro/)** (v3.2.21), designed for configuring ATK and VXE gaming peripherals (magnetic switch keyboards, high-polling rate gaming mice, wireless dongles).

---

## Features

- **Exact 1:1 Visuals & Motion**:
  - Interactive 3D perspective card tilt on hover with dynamic glare & shadow calculations.
  - Complete SVG icon pack (DPI, polling rate, wireless, battery gauge, rapid trigger graphs, lighting swirl/rain/neon/wave effects, media keys, macro recorders).
  - High-definition WebP renders for all ATK mice and keyboards (F1 Ultimate 2.0, RS6, RS7, Hex80, A9, V2 Pro, Lev, etc.).
  - Official custom typography included locally (*HarmonyOS Sans SC Medium*, *OPPO Sans 4.0*, *D-DIN Bold*).
  - Full Dark Mode & Light Mode support with custom accent color sliders.
  - Multilingual support: 8 languages (*English, 简体中文, 한국어, Russian, 日本語, Deutsch, Français, 繁體中文*).

- **Interactive Demo Mode**:
  - **ATK F1 Ultimate 2.0 Gaming Mouse**:
    - Multi-stage DPI configuration with customizable colors & sensitivity sliders.
    - Polling rate selection up to 8000Hz (125Hz, 250Hz, 500Hz, 1000Hz, 2000Hz, 4000Hz, 8000Hz).
    - Sensor performance tuning: Lift-off Distance (LOD 1mm / 2mm), Motion Sync, Debounce time, Angle Snapping, Ripple Control.
    - Full button remapping (Left, Right, Middle, Forward, Back, DPI Cycle) and Macro editor.
  - **ATK RS6 Magnetic Switch Keyboard**:
    - Dynamic Keystroke (DKS) 4-stage action mapping.
    - Ultra-low latency Rapid Trigger (RT) tuning from 0.1mm to 4.0mm actuation and reset points.
    - Mod-Tap (MT), Toggle Key (TGL), and deadzone customization.
    - Per-key matrix configuration and calibration test screen.
  - **ATK x QK Hex80 Mechanical Keyboard**:
    - Anode Gold edition layout with custom lighting layers.

- **Hardware Driver & WebHID Engine**:
  - Direct WebHID (`navigator.hid`) & WebUSB connectivity for real ATK hardware.
  - WebAssembly ISP driver (`sn_isp_lib_bg-Du2oiy-D.wasm`) for high-speed device packet parsing and firmware verification.
  - Pairing tool for 2.4GHz wireless dongles.

- **Zero External Dependencies / True Offline**:
  - Over 300 assets (models, icons, fonts, keymaps, wasm) are mirrored locally.
  - Third-party tracking scripts (Baidu Analytics) and debugging overlays (PageSpy) have been cleanly removed for privacy, instant loading, and 100% offline usage.

---

## Quick Start

### Option 1: Double-click (Windows)
Double-click `start.bat`. It will launch the local server and automatically open the application in your browser.

### Option 2: Command Line
```bash
# Start server
node server.js
```
Then visit `http://localhost:3000` in Google Chrome, Microsoft Edge, or any Chromium-based browser (required for WebHID hardware access).

---

## Directory Structure

```
atk-hub/
├── demo/                   # Demo device states (rs6.json, hex80.json)
├── device/                 # Theme backgrounds, banners, and preset assets
├── icons/                  # High-resolution application favicon (icon.ico)
├── keymaps/                # 14 keyboard matrix JSON definitions
├── static/                 # 285+ mirrored assets (fonts, WebPs, SVGs, WASM, CSS, JS)
│   ├── index-DCqGa4MS.js   # Vue 3 / Element Plus application bundle
│   ├── index-BNq2KNLz.css  # Core application styling & animations
│   └── sn_isp_lib...wasm   # WebAssembly ISP driver
├── index.html              # Clean application entry point
├── package.json            # Project configuration
├── README.md               # Documentation
├── server.js               # Zero-dependency local HTTP server with WebHID headers
└── start.bat               # Windows one-click launcher
```
