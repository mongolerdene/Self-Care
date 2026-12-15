# SELF CARE — 3D Asset & Tool Licenses

Checked and compiled: 2026-12-15, by SELF CARE CTO Agent. Verified against official sources listed per item.

## 1. Verified — approved for use

| Item | License | Version | Commercial use | Distribution limits | Source |
|---|---|---|---|---|---|
| Blender (desktop tool) | GPL-3.0 | 4.x | Yes — license covers the tool only; exported GLB/FBX files are our own content, unrestricted | None on exported files | blender.org/about/license |
| Three.js | MIT | r1xx | Yes | Keep MIT copyright notice in app source | github.com/mrdoob/three.js |
| Draco (GLB compression + DRACOLoader decoder) | Apache-2.0 | 1.5.x | Yes | Keep NOTICE if included | github.com/google/draco |
| MakeHuman (base meshes, targets, textures, bundled clothes/poses) | Split: app code AGPL-3.0-or-later (we do NOT distribute the app itself); bundled assets CC0 1.0 Universal | 1.2+ / 2020 license change | Yes — exported models (FBX/OBJ/DAE/MHX2) are user data under CC0, usable in closed-source commercial products | Only BUNDLED assets are CC0; third-party or community-contributed assets must be individually checked before use. Do not distribute the MakeHuman application itself | static.makehumancommunity.org FAQ (can_i_sell_models_created_with_makehuman), github.com/makehumancommunity/makehuman LICENSE.md + LICENSE.ASSETS.md |
| Mixamo (animations; characters where needed) | Adobe royalty-free terms (with Adobe ID) | Additional Terms eff. 2021-06-23 | Yes — royalty-free for commercial projects, no credit required | NOT allowed: redistributing raw character/animation files as an asset pack or template; using output to train/improve AI/ML systems. Save rigged characters locally (server keeps only last-used) | helpx.adobe.com creative-cloud/faq/mixamo-faq.html |
| Kenney — Animated Characters series (incl. Animated Characters 3: human male/female skins, rigged, idle/jump/run anims) | CC0 1.0 Universal | 1.0 | Yes | None — no attribution required (credit appreciated) | kenney.nl, kenney-assets.itch.io/animated-characters-3 |
| Quaternius — Ultimate Animated Character Pack; Animated Man Pack | CC0 | current site terms | Yes | None — no attribution required | quaternius.com/packs |

## 2. Excluded — do not use

| Item | Reason |
|---|---|
| Ready Player Me | Removed from the current plan by Founder decision (2026-12-15) |
| Any asset with unclear, missing or ambiguous license | NOT approved. Requires individual review and Founder sign-off before use |

## 3. Distribution rules for the SELF CARE PWA

1. Do not redistribute raw Mixamo character/animation files as downloadable assets; ship only final composed exercise GLBs embedded in the app.
2. CC0 assets (MakeHuman exports, Kenney, Quaternius) may be shipped inside the app freely, no attribution required.
3. Keep the MIT notice of Three.js and Apache-2.0 notice of Draco in the app source repository.
4. This file must be updated whenever a new asset source is added.

## 4. Final technology recommendation — male/female Squat prototype

- Base meshes: MakeHuman CC0 exports (realistic male & female, proportions adjusted in Blender). Stylized alternative: Quaternius/Kenney CC0 low-poly packs.
- Animation: Mixamo squat animations, retargeted in Blender to the model rig; one GLB per exercise (male and female variants).
- Rendering in PWA: Three.js (MIT) GLTFLoader + DRACOLoader (Apache-2.0); DRACO-compressed GLB, lazy-loaded, cached by the Service Worker for offline use.
- Muscle highlight: vertex-color overlay driven by a static exercise-to-muscle map (Squat -> quadriceps, glutes, hamstrings); green/yellow/red gradient. Visual guide only, not a medical assessment.

## 5. Next development steps

1. Download 2 MakeHuman base models + Mixamo squat animation; assemble in Blender.
2. Export DRACO GLB; verify size target < 2 MB per model+animation set.
3. Founder sign-off on realistic (MakeHuman) vs stylized (Quaternius) direction.


Note: this summary was compiled by the CTO Agent from the sources cited on 2026-12-15; license texts are authoritative over this summary.