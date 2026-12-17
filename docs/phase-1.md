# Cinematic Nexus — Phase 1

## Review

This branch contains the original arrival court, entrance, radial grand hall, grand stair and balcony, and seven gallery thresholds. The written Phase 1 brief guided the design because no new concept image was available in the turn. Portfolio content remains available through Quick View. The seven physical thresholds lead to galleries reserved for later implementation. The grand stair and balcony are architectural scenery in this checkpoint.

The exterior and hall are modeled in Blender at meter scale. React adds moving sakura petals, the illuminated sliding doors, the hologram, keyboard and touch controls, and the animated doorway routes. Zustand connects the spatial panels and the accessible destination controls. The browser uses simplified Rapier colliders around the atrium, the plinth, and the staircase.

## Rebuild the assets

Run from the repository root in PowerShell:

```powershell
& 'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe' -b -t 6 --python-exit-code 1 --python blender/scripts/build_nexus.py -- --render
```

Omit `-- --render` when only updating the editable scene and GLB. The script retains editable objects in the blend file and batches exported meshes by material before applying Meshopt compression. The renders use Cycles and are stored in `blender/renders/`. Runtime animation is authored separately in GSAP and Three.js. No image plate from a reference is used in the 3D scene.

## Verify and record locally

```powershell
npm ci
npm run build
node node_modules/playwright/cli.js install ffmpeg
$env:NEXUS_RECORD = '1'
npm test
```

The suite tests seven destinations with desktop hover/click and mobile tap, reduced-motion arrival, Quick View, and fallback with WebGL disabled. When recording is enabled it writes browser captures and the WebM to `blender/renders/` and measures local scene readiness, entry completion and requestAnimationFrame intervals in `docs/browser-*.json`. Results come from Chrome with SwiftShader in Playwright, so timing describes the test host and browser configuration.

The portfolio content and the previous phase’s licensed assets remain in the repository. The Nexus architectural meshes, palette, lighting layout and browser effects are original to this phase. The review branch may have a Vercel preview. Promotion requires approval.
