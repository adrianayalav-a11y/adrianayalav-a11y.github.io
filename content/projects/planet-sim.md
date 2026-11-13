# Planet Sim

**Personal project, started November 2026 · Level 1 so far, a work in progress · JavaScript**

*What this shows: I designed a checkable model of Earth's interior — density, mass, gravity, and pressure — as a foundation for thinking about earth materials and structure.*

**[Open the interactive model →](../planet-sim/)**

## What it is

This is a personal teaching toy, not coursework: Level 1 so far, a work in progress that will grow as I convert my ERTH 2001 labs to Python. The idea is to build a simplified model of how a planet like Earth is put together, using real Earth values, one question at a time. Level 1 asks: what's inside?

It fills a 3D globe with the standard 1-D model of Earth's interior (PREM; Dziewonski & Anderson, 1981), slices it open, and checks the result against Earth's mass, surface gravity and moment of inertia. Below the globe, a four-shell editor — based on my ERTH 2001 lab — lets you compare a simple layered Earth with PREM and see how density sets gravity and hydrostatic pressure.

AI used: built with an AI coding agent. I set the framework, chose the physics and the checks, and review the model against sources.

## Why I built it

If I want to work along the earth-resource pipeline, I need a clear picture of Earth's structure and of the measurements that picture rests on. Level 1 stays on that foundation: how mass is arranged inside the planet, how we know, and what follows from density. It does not simulate mining, mineral processing or extraction.

## How Level 1 works

- **Grid:** an icosahedral geodesic mesh of 10,242 cells (12 of them pentagons). Cell areas sum to 4πR² (relative error about 2×10⁻¹⁴).
- **Interior:** density varies only with radius, using PREM. The model is a static snapshot: nothing moves.
- **Checks (computed live):** mass 5.9732×10²⁴ kg vs 5.9722×10²⁴ real (+0.016%); I/(MR²) 0.3308 vs 0.3307 (+0.03%); surface gravity 9.82 m/s²; mean density 5514.3 kg/m³ vs 5513. Central, core-mantle-boundary and inner-core-boundary pressures also line up with PREM (about 364, 136 and 329 GPa).
- **Four-shell lab model:** you choose shell densities and thicknesses at a fixed radius of 6,370 km; the inner core takes the leftover thickness so the radius does not drift. Presets follow my ERTH 2001 spreadsheet, including a historical "Dante" toy Earth that uses vacuum for one shell.

## How we know

No one has drilled deeper than about 12 km, so the interior is measured indirectly. Earthquake waves, Earth's mass (from gravity and orbits) and its moment of inertia (from the wobble of the spin axis) all have to fit at once. PREM is the standard model that does that. S waves do not travel through the liquid outer core; that, with P-wave refraction, helps mark the core-mantle boundary. The 410 and 660 km discontinuities are mineral phase changes, which is one reason pressure and temperature matter for earth materials.

## What I am not claiming

Level 1 is a 1-D, spherical, static model. Real Earth is flattened by spin, and density is not the same under every point on the surface. The four-shell editor is a lab-style average, not a replacement for PREM.

## Code

The model runs in the browser on this site at [planet-sim](../planet-sim/). Assumptions are listed next to the model and in `ASSUMPTIONS.md`.
