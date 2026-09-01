# The S Engine

The S Engine — a lightweight TypeScript web game engine with 3D, AR, and VR foundations.

Quick start
-----------

Install dependencies:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Run tests:

```bash
npm test
```

Build production bundle:

```bash
npm run build
```

Play VR Demo
------------

- Open the app in a browser via `npm run dev` and click `VR Split` or select the `VR` mode in the overlay.
- The Play VR Demo flow hides side panels and boots a playable arena (WASD / gamepad to move, button A to collect, B to reset).

Stability & Windows dependencies
--------------------------------

Minimum recommended setup on Windows:

- Node.js LTS (16+ or 18+ preferred)
- A modern browser (Edge or Chrome) with WebXR enabled for headset testing
- Optional: Visual Studio (Community) with "Desktop development with C++" only if you plan to build native engine components or use C++-based templates

Repository layout
-----------------

- `index.html` - Web UI shell and runtime loader
- `core/` - Engine runtime, scene, game object models
- `rendering/` - Three.js renderer and AR/VR helpers
- `templates/` - Gameplay and scene templates (playable demo)

If you want, I can produce a short cleanup script to move unused template folders into an `archive/` folder and produce a minimized `templates/` set for distribution.

Contact
-------
Use this repo in your live server or package, and open issues for any regressions.


Releases (automated)
--------------------

A Git tag matching `v*` will trigger the CI release workflow which:

- builds the web app
- runs `electron-builder` on Windows/macOS/Linux runners
- uploads installers as workflow artifacts
- creates a GitHub Release and attaches artifacts
- optionally syncs artifacts to S3 if `S3_BUCKET` and AWS secrets are configured

To publish a release locally (alternative):

1. Create production build:

```powershell
npm run build
```

2. Create release zips (already included script):

```powershell
node scripts/release-multi.js
```

3. Create a Git tag and push it to trigger CI:

```bash
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

Notes:
- For CI signing, add code-signing credentials to repository secrets (`CSC_LINK`, `CSC_KEY_PASSWORD`, or platform-specific secrets).
- If building locally on Windows, run the build in an elevated/admin terminal or enable Developer Mode to allow symbolic link extraction.


