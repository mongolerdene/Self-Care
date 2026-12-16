# Squat 3D Prototype - SELF CARE

Run: open this file through any static server (e.g. npx serve). Internet required (Three.js loaded from CDN).

## Features
- Three.js (MIT) squat animation: stand -> deep squat -> stand, correct form cues (knees track over feet, stable arch, bounded depth)
- Primary loaded muscles (quadriceps, glutes) glow red; glow intensity follows squat depth
- Speed control (0.2x-2.0x), 360-degree orbit camera (OrbitControls, drag to rotate)
- Light healthy-blue background, clean modest figure, no anatomy exposure

## Limitations
- First prototype: procedural Three.js figure, not yet a real CC0 GLB human model (MakeHuman/Quaternius) - GLB integration is the next step (docs/LICENSES.md section 4).
- No phone motion tracking, coach voice, or music yet.