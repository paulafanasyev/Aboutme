# Alas game iframe

This folder is the source project for the standalone `/alas/` iframe used by `#alasGame`.

## Build

From the repository root:

```bash
npm ci --prefix alas-src
npm audit fix --prefix alas-src
npm run build --prefix alas-src
```

Vite writes the static application to `/alas`. The main Aboutme page and its other sections are not rebuilt or replaced.

## Scene

- `SakhaThreeScene.tsx` — scene, camera, keyboard and touch controls.
- `sakhaWorldFactory.ts` — daytime meadow, water, forest, serge and interactive landmarks.
- `sakhaPlayer.ts` — articulated Nurgun Bootur character.
- `public/models/Urasa.glb` and `Horse.glb` — local Sakha dwelling and animated horse assets.

The character design follows the documented museum and Olonkho references: steel lamellar armor, chest mirror-amulet, moustache and beard, raised feather crest, and a short sword.
