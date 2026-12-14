# SuperNature — MMS102 Multimedia Portfolio Website

An interactive, multi-page multimedia portfolio website built with HTML, CSS, JavaScript, the Canvas 2D API, and Three.js / WebGL for the **MMS102 Final Project**.

## Team Members & GitHub Usernames

| Student Name | GitHub Username | Primary Responsibilities |
| :--- | :--- | :--- |
| Aqarys | `@aqarys` | 3 Images (`Forest Puffin Composite`, `Emboss Relief`, `Negative Inversion`), 3 Videos (`Alatau Aerial`, `ÁZIL ÁLEMI 2026`, `Heart Glasses`), 3 Audio (`Ars Radio Voice`, `Trap Beat 2`, `Lowkey Beat`), 3 3D Models (`MacBook Pro`, `Stylized House`, `Compact Car`), CSS layout |
| Doszhan | `@doszhan` | 3 Images (`Pine Forest Puzzle`, `Wave Distortion`, `Pixel Mosaic`), 3 Videos (`Мақтанғаным емес`, `SDU Night Quiz`, `Kitten Grid`), 3 Audio (`Original Beat`, `Trap Beat`, `Ambient Sound Design`), 3 3D Models (`Astronaut`, `Space Rocket`, `Skateboard`), 2D Animations |
| Nesibeli | `@nesibeli` | 3 Images (`Wet Paper`, `Watercolor Butterfly`, `Posterized Lake`), 3 Videos (`SDU Dance Reel`, `Polaroid Heart`, `Heart Gift Box`), 3 Audio (`Nesibeli Mixed Voice`, `Melody Lowkey`, `Melody Lowkey v2`), 3 3D Models (`Bedroom Bed`, `Coffee Mug`, `Desk Lamp`), Documentation |
| Dariya | `@dariya` | 3 Images (`Gaussian Blur`, `Radial Zoom`, `Solarized Mirror`), 3 Videos (`UFC Weigh-In`, `SDU Life Feature`, `SDU Walk Reel`), 3 Audio (`Dori Cleaned Voice`, `Voice with Effects`, `Trap Beat 3`), 3 3D Models (`Snowman`, `Mushroom`, `Festive Pine Tree`), Frontend JS |

*(Update placeholder names and `@username` handles in `js/data.js` and `README.md` to match your team's official GitHub accounts before final submission.)*

---

## Project Structure

```text
portfolio-aqarys/
├── index.html                  # Home page: studio overview, featured showreel, 4 media directions
├── image.html                  # Image Editing gallery + full-window Canvas 2D lightbox
├── video.html                  # Video Editing showcase + custom playback & fullscreen controls
├── audio.html                  # Audio Editing tracks + live Canvas 2D frequency visualizer
├── 3d.html                     # 3D Graphics interactive orbit/zoom viewer (GLB + procedural models)
├── animation.html              # Animation showcase: Canvas 2D particle constellation + 2D animations
├── team.html                   # Team roster, contribution report table, and contact section
├── css/
│   └── style.css               # Unified design system, responsive breakpoints, reduced-motion support
├── js/
│   ├── data.js                 # Central portfolio works & contributor metadata
│   ├── main.js                 # Shared header/footer, mobile drawer, reduced-motion toggle, scroll reveals
│   ├── image.js                # Gallery rendering + Canvas 2D filter & split-compare lightbox
│   ├── video.js                # Custom HTML5 video player, seekbar, mute, and fullscreen API
│   ├── audio.js                # HTML5 Audio + Web Audio AnalyserNode + Canvas 2D bar visualizer
│   ├── viewer3d.js             # Three.js OrbitControls/GLTFLoader + offline WebGL GLB fallback
│   ├── animation.js            # Interactive Canvas 2D particle constellation + 2D animation cards
│   └── team.js                 # Team cards & contribution report table rendering
├── assets/
│   ├── media/
│   │   ├── images/             # Web-optimized JPEG exports of works/*.png
│   │   ├── videos/             # Web-optimized MP4 exports + poster frames from works/*.mp4
│   │   └── audio/              # Extracted and mastered MP3 tracks
│   └── models/
│       └── low-poly-tree.glb   # Binary glTF 2.0 export of works/Untitled.blend
└── works/                      # Original source deliverables (PNG, MP4, BLEND)
```

---

## How to Run Locally

Because `3d.html` loads `assets/models/low-poly-tree.glb` via `fetch` / `GLTFLoader` and ES modules use browser security policies, run the project over a local HTTP server rather than opening `file://` directly:

```bash
# Using Python 3 (built into macOS and Linux)
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in any modern desktop or mobile browser.

---

## Implemented Animations & Technologies

1. **CSS Interface Transitions & Micro-interactions (`css/style.css`)**
   - Card hover elevation (`transform: translateY(...)` with `cubic-bezier(0.22, 1, 0.36, 1)`), button feedback, subtle keyframe pulse bars on the Home showreel card, and spinning orbit ring on the 3D preview card.
   - Smooth mobile navigation drawer slide-in and accessible focus outlines.
   - Full support for `prefers-reduced-motion` as well as a manual **Reduce Motion (`✦`)** toggle button in the top navigation bar.
2. **Intersection Observer Scroll Reveals (`js/main.js`)**
   - Cards and section blocks fade and rise smoothly into view as they enter the viewport without blocking controls or navigation.
3. **Canvas 2D API Features**
   - **Image Inspector Lightbox (`js/image.js`)**: Renders full-aspect-ratio photography onto an HTML5 `<canvas>` with interactive `Original`, `Split Compare (50/50)`, `Crisp Contrast`, and `Cool Shadows` grading modes.
   - **Live Audio Frequency Visualizer (`js/audio.js`)**: Uses Web Audio `AnalyserNode` + Canvas 2D rounded vertical bars responding dynamically to playback.
   - **Interactive Particle Constellation (`js/animation.js`)**: Renders 34 drifting nodes connected by proximity lines with pointer repulsion running continuously on page load.
4. **3D Graphics Viewer (`js/viewer3d.js`)**
   - Uses **Three.js (`r170`)** with `OrbitControls` and `GLTFLoader` to display `assets/models/low-poly-tree.glb` (converted from `works/Untitled.blend`), with a built-in native WebGL fallback renderer for offline environments.

---

## Dependencies & Source Credits

- **Three.js (`0.170.0`)** (`OrbitControls`, `GLTFLoader`) — loaded via `https://esm.sh/three@0.170.0` (with automatic native WebGL fallback in `js/viewer3d.js`).
- **Plus Jakarta Sans** — Google Fonts (`https://fonts.google.com/specimen/Plus+Jakarta+Sans`).
- **Original Media Works (`works/`)**:
  - `AkarysSecondTask.png` & `Puzzle.png` — original edited images by Aqarys (`assets/media/images/`).
  - `IMG_5259.mp4`, `assignment4.mp4`, `wolf copy_6.mp4` — original video and 2D animation files (`assets/media/videos/`).
  - `Untitled.blend` — original Blender 3D tree scene (`assets/models/low-poly-tree.glb`).
- **Git LFS Note**: Large original source files inside `works/` or `assets/media/videos/ufc-weighin-edit.mp4` can be tracked with Git LFS (`git lfs pull` after cloning).
