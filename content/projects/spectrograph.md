# Spectrograph: Optical Design Calculations

**ASTR 3560, Dec 2026 · Team project**

*What this shows: I turned the grating equation and the spectral-resolution equation into an Excel model that predicts where each spectral line lands on the detector and whether the instrument can separate close lines, then led the optical alignment of the real instrument.*

**[Try the interactive model →](#interactive-model)**

## What it is

A spectrograph spreads light out by wavelength so you can see which colors a source gives off. For our ASTR 3560 team project, the class built a spectrograph from scratch. The main goal was to identify an unknown gas in a lab discharge lamp; the team's final presentation concluded it was mercury. A stretch goal was a calibrated spectrum of the Sun that separates the two sodium D lines, which are only about 6 Å apart.

The design is built around **two gratings**, each meeting a different requirement:

- **150 lines/mm, coverage mode:** spreads the light less, so the whole 4200–7500 Å range fits on the 4.8 mm detector. Its coarser resolution was still fine for the hydrogen and helium lines, which are far apart.
- **600 lines/mm, resolution mode:** spreads the light out about four times more, giving the fine resolution needed to separate the sodium D lines. The trade-off is that only part of the spectrum fits on the detector at once.

We chose a design with no motors and no moving parts. Instead of rotating a grating, we swapped the two gratings by hand in a 3D-printed mount.

## My role

This was a team project. According to the team's final workload table, my parts were:

- the preliminary calculations,
- the Excel sheet with built-in calculations, which the group used,
- leading the optical alignment,
- helping with the spectral imaging.

Teammates did the Zemax modeling, the SolidWorks designs and 3D-printed parts, the data analysis code, and the wavelength calibration, and shared in the preliminary calculations, alignment and imaging. The Excel calculations and the handwritten math behind them are my own work. AI used: interactive web demo built with an AI coding agent.

## The setup, in the order light travels

1. **Slit:** a narrow opening (width *w* = 0.05 mm in the Excel) that lets in a thin slice of light.
2. **Collimator lens** (*f*<sub>coll</sub> = 150 mm): sits one focal length from the slit, so the light leaves it in parallel rays.
3. **Diffraction grating:** sends each wavelength out at its own angle. The team used two: 150 lines/mm (*d* = 10⁷/150 = 66,666.67 Å) and 600 lines/mm (*d* = 10⁷/600 = 16,666.67 Å). In the final design the light arrives at *α* = 45° for the 150 grating and *α* = 55° for the 600 grating.
4. **Camera lens** (*f*<sub>cam</sub> = 60 mm): focuses the parallel rays leaving the grating onto the detector, so each angle becomes a position.
5. **CCD detector:** 4.8 mm wide, with 0.0035 mm pixels, which records where each line lands.

<figure class="setupFig">
<img src="../assets/img/spectrograph/setup.jpg" alt="The team's spectrograph on an optical table: slit, collimator lens, green grating holder, camera lens and detector in a line" width="900">
<figcaption>The team's final setup on the optical table. The final presentation labels the parts slit, collimator lens, diffraction grating, camera lens and detector.</figcaption>
</figure>

<svg class="lightPath" viewBox="0 0 760 340" role="img" aria-label="Light path diagram: slit, collimator, grating, camera lens, detector">
  <defs><marker id="arrowHead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1A1A1A"/></marker></defs>
  <circle cx="28" cy="175" r="12" fill="#FDE68A" stroke="#1A1A1A"/>
  <text x="28" y="210" text-anchor="middle" font-size="13">source</text>
  <line x1="70" y1="115" x2="70" y2="165" stroke="#1A1A1A" stroke-width="5"/>
  <line x1="70" y1="185" x2="70" y2="235" stroke="#1A1A1A" stroke-width="5"/>
  <text x="70" y="262" text-anchor="middle" font-size="13">slit (w)</text>
  <line x1="40" y1="175" x2="66" y2="175" stroke="#1A1A1A" stroke-width="1.5" marker-end="url(#arrowHead)"/>
  <g stroke="#C2410C" stroke-width="1.3">
    <line x1="72" y1="175" x2="190" y2="117"/><line x1="72" y1="175" x2="190" y2="175"/><line x1="72" y1="175" x2="190" y2="233"/>
  </g>
  <line x1="72" y1="240" x2="190" y2="240" stroke="#6B6B6B" stroke-dasharray="3 3"/>
  <text x="131" y="256" text-anchor="middle" font-size="12" fill="#6B6B6B">f<tspan baseline-shift="sub" font-size="9">coll</tspan></text>
  <ellipse cx="195" cy="175" rx="8" ry="66" fill="#DBEAFE" stroke="#1A1A1A"/>
  <text x="195" y="92" text-anchor="middle" font-size="13">collimator</text>
  <text x="195" y="300" text-anchor="middle" font-size="12" fill="#6B6B6B">f<tspan baseline-shift="sub" font-size="9">coll</tspan> = 150 mm</text>
  <g stroke="#C2410C" stroke-width="1.3">
    <line x1="203" y1="117" x2="345" y2="117"/><line x1="203" y1="175" x2="345" y2="175"/><line x1="203" y1="233" x2="345" y2="233"/>
  </g>
  <line x1="330" y1="245" x2="372" y2="97" stroke="#1A1A1A" stroke-width="5"/>
  <text x="350" y="278" text-anchor="middle" font-size="13">grating (d)</text>
  <text x="350" y="294" text-anchor="middle" font-size="12" fill="#6B6B6B">150 or 600 lines/mm</text>
  <!-- grating normal, drawn up and to the right so it does not cross the labels -->
  <line x1="351" y1="175" x2="420" y2="108" stroke="#6B6B6B" stroke-dasharray="4 3"/>
  <text x="426" y="104" font-size="13">normal</text>
  <text x="322" y="150" text-anchor="middle" font-size="15" font-style="italic">α</text>
  <text x="372" y="160" font-size="15" font-style="italic">β</text>
  <g stroke-width="1.6">
    <line x1="352" y1="173" x2="520" y2="117" stroke="#4F46E5"/>
    <line x1="352" y1="175" x2="520" y2="175" stroke="#16A34A"/>
    <line x1="352" y1="177" x2="520" y2="233" stroke="#DC2626"/>
  </g>
  <ellipse cx="525" cy="175" rx="8" ry="70" fill="#DBEAFE" stroke="#1A1A1A"/>
  <text x="525" y="88" text-anchor="middle" font-size="13">camera lens</text>
  <text x="525" y="300" text-anchor="middle" font-size="12" fill="#6B6B6B">f<tspan baseline-shift="sub" font-size="9">cam</tspan> = 60 mm</text>
  <g stroke-width="1.4">
    <line x1="533" y1="117" x2="640" y2="143" stroke="#4F46E5"/><line x1="533" y1="130" x2="640" y2="143" stroke="#4F46E5"/>
    <line x1="533" y1="175" x2="640" y2="175" stroke="#16A34A"/>
    <line x1="533" y1="233" x2="640" y2="207" stroke="#DC2626"/><line x1="533" y1="220" x2="640" y2="207" stroke="#DC2626"/>
  </g>
  <line x1="525" y1="255" x2="640" y2="255" stroke="#6B6B6B" stroke-dasharray="3 3"/>
  <text x="582" y="271" text-anchor="middle" font-size="12" fill="#6B6B6B">f<tspan baseline-shift="sub" font-size="9">cam</tspan></text>
  <rect x="640" y="115" width="10" height="120" fill="#1A1A1A"/>
  <line x1="652" y1="143" x2="660" y2="143" stroke="#4F46E5" stroke-width="3"/>
  <line x1="652" y1="175" x2="660" y2="175" stroke="#16A34A" stroke-width="3"/>
  <line x1="652" y1="207" x2="660" y2="207" stroke="#DC2626" stroke-width="3"/>
  <text x="672" y="180" font-size="13">CCD</text>
  <text x="660" y="300" text-anchor="middle" font-size="12" fill="#6B6B6B">4.8 mm wide</text>
  <text x="380" y="328" text-anchor="middle" font-size="12" fill="#6B6B6B">Sketch of the light path, not to scale. Colors stand for different wavelengths.</text>
</svg>

## The requirements

Paraphrased from the course requirements. The main job was to identify the unknown gas; the stretch goal was the solar spectrum with the sodium D lines separated.

1. **Coverage:** 420–750 nm (4200–7500 Å) as the goal; 440–700 nm as the hard requirement.
2. **Resolution:** good enough to separate all the key lines, including the sodium D pair (about 6 Å apart; the team used 5.97 Å).
3. **Size:** the optics must fit on the 2 ft × 2 ft optical bench.
4. **Data:** be able to average 10 spectra and estimate uncertainties from how much the measurements vary.
5. **Signal:** a signal-to-noise ratio of 10 in the Hα line.

The target lines were hydrogen Hα, Hβ and Hγ (6563, 4861 and 4340 Å) and helium at 4471, 5876, 6678 and 7065 Å. The optical design work on this page is about requirements 1 and 2.

## Two gratings, two requirements

One grating can't easily do both jobs. More lines per mm spreads the spectrum more, which improves resolution, but it also makes the spectrum longer, so less of it fits on the detector. The team's answer was to use both gratings and swap them.

Numbers below come from the same model as my Excel, using the final settings from the design reviews: 150 lines/mm at *α* = 45°, and 600 lines/mm at *α* = 55°, both in order *m* = 1, with a 0.05 mm slit, *f*<sub>coll</sub> = 150 mm and *f*<sub>cam</sub> = 60 mm.

| | 150 lines/mm (coverage) | 600 lines/mm (resolution) |
|---|---|---|
| Incidence angle α | 45° | 55° |
| β at 5896 Å | −38.219° | −27.736° |
| 4200–7500 Å span on the detector | 3.786 mm | 13.555 mm |
| Fits the 4.8 mm detector? | yes | no, only about 5307–6486 Å fits |
| Spectral resolution Δλ | 17.46 Å | 4.92 Å |
| Sodium D lines 5.97 Å apart | not separated (Δλ > 5.97 Å) | separated (Δλ < 5.97 Å) |
| Sodium D lines on the detector | 0.0069 mm apart | 0.0244 mm apart |
| Å per pixel | 3.055 | 0.861 |

- **150 lines/mm meets the coverage requirement.** The full 4200–7500 Å goal range takes 3.786 mm, inside the 4.8 mm detector, with the detector centered on 5890 Å. Its Δλ of 17.46 Å is well below the 60 Å gap between the closest hydrogen and helium goal lines, so it can still tell those lines apart.
- **600 lines/mm meets the sodium D resolution requirement.** Its Δλ of 4.92 Å is smaller than the 5.97 Å gap between the sodium lines. On the detector the two lines land 0.0244 mm apart, a little more than the 0.020 mm slit image, so their slit images don't overlap. It does **not** meet the coverage requirement: 4200–7500 Å would need 13.55 mm, and only about 5307–6486 Å lands on the detector.
- So each grating covers the requirement the other one misses. The 600 grating's margin is small (4.92 Å against 5.97 Å), and the team noted the slit width could be narrowed if needed.

The saved Excel file in the project folder has the 150 lines/mm grating at *α* = 55°, which gives Δλ = 15.17 Å and a 4.361 mm span. The design reviews and the Zemax results use *α* = 45° for the final 150 grating, so the table above uses those final settings.

## Swapping gratings without motors

The course design review asked for grating rotation or detector travel, and for motor checks. The team chose a different route: no motors and no moving parts, because fewer moving parts meant a simpler design. A teammate designed the mount in SolidWorks and 3D printed it. It has a post and two grating holders, one for each grating, and the roughly 10° angle difference between the two gratings is built into the holders. To change modes, we slide one grating holder out and the other in, and nothing else has to move.

<figure class="setupFig">
<img src="../assets/img/spectrograph/grating_mount.jpg" alt="Green 3D-printed grating holder on a black post, mounted on the optical table" width="900">
<figcaption>One of the 3D-printed grating holders on its post.</figcaption>
</figure>

## Checking with Zemax

A teammate built a Zemax model of the spectrograph. Zemax traced rays through the optics and confirmed the angles and layout from my Excel calculations. Zemax is the more accurate model, because it follows the real geometry of the parts rather than the simplified equations.

## The two fundamental equations

### 1. The grating equation: which angle each wavelength leaves at

<div class="equation"><span class="eqLine">sin β = <span class="frac"><span>m λ</span><span>d</span></span> − sin α</span><span class="eqLine">β = arcsin<span class="paren">(</span><span class="frac"><span>m λ</span><span>d</span></span> − sin α<span class="paren">)</span></span><span class="eqNote">left: the grating equation · right: the same equation solved for β, as the Excel does</span></div>

The grating equation says that waves bouncing off neighboring grooves add up in phase only at certain angles. In plain words: the angle the light comes in at (*α*) and the angle it leaves at (*β*) are tied together by the wavelength (*λ*), the groove spacing (*d*) and the order (*m*). The Excel rearranges it to solve for *β*, which is the second form above.

How each symbol maps to the setup:

- ***α*, the incidence angle (55°):** set by how the collimated beam meets the grating, so by how the grating holder is angled.
- ***d*, the groove spacing:** set by the grating. The Excel computes it as 10⁷/*N*, where *N* is lines per mm: 66,666.67 Å for 150 lines/mm.
- ***m*, the order:** the Excel uses *m* = 1. The team's slides call the same order *m* = −1, a sign convention for which side of the normal the light leaves on.
- ***λ*, the wavelength:** each emission line has its own, so each one gets its own *β*.
- ***β*, the diffraction angle:** where that wavelength heads after the grating, measured from the grating normal. It comes out negative in the Excel, meaning the light leaves on the other side of the normal from the incoming beam.

With the Excel's values, the design wavelength 5896 Å leaves at *β* = −46.946°, and the goal lines run from −49.126° (4200 Å) to −44.963° (7500 Å).

**From angle to position on the CCD.** The camera lens turns that angle difference into a distance on the detector:

<div class="equation">x = f<sub>cam</sub> · tan(β − β<sub>ref</sub>)</div>

Here *β*<sub>ref</sub> is *β* for the 5890 Å reference line, which the Excel puts at the center (*x* = 0). A longer *f*<sub>cam</sub> spreads the same angles farther apart on the detector. With *f*<sub>cam</sub> = 60 mm, the Excel puts 4200 Å at −2.2761 mm and 7500 Å at +2.0853 mm, so the whole range takes 4.3614 mm, which fits on the 4.8 mm detector.

### 2. The spectral resolution: how close two lines can be and still be told apart

<div class="equation">Δλ = <span class="frac"><span>w · d · cos β</span><span>f<sub>coll</sub></span></span></div>

Every line the spectrograph records is really an image of the slit. If two wavelengths are so close that their slit images overlap, you see one line instead of two. Δλ is the smallest wavelength gap that still shows up as two separate lines.

How each symbol maps to the setup:

- ***w*, the slit width (0.05 mm):** a narrower slit makes a narrower image, so Δλ gets smaller and the resolution gets better. The trade-off is that less light gets in.
- ***f*<sub>coll</sub>, the collimator focal length (150 mm):** the slit image on the detector is shrunk by *f*<sub>cam</sub>/*f*<sub>coll</sub>. A longer collimator makes a smaller slit image.
- ***d* and *β*, from the grating:** these set how far apart in angle neighboring wavelengths come out (the dispersion). More lines per mm (smaller *d*) spreads the spectrum more, so the same slit image covers fewer Å.

The Excel also reaches the same Δλ in steps, which shows the chain: angular dispersion *A* = |*m*|/(*d* cos β) → mm per Å on the detector = *f*<sub>cam</sub> · *A* → slit image width *w*′ = *w* · *f*<sub>cam</sub>/*f*<sub>coll</sub> → Δλ = *w*′ × (Å per mm). Notice *f*<sub>cam</sub> cancels, which is why it drops out of the compact equation.

With the Excel's values (*β* = −46.946° at 5896 Å): Δλ = 15.17 Å, and the detector sees 2.655 Å per pixel.

## Interactive model

The model below uses the same formulas as my Excel sheet, starting from the final design settings for each grating. Move the sliders to change the grating, the incidence angle, the focal lengths or the slit, and watch the diffraction angle, where each line lands on the detector, and the spectral resolution change. AI used: interactive web demo built with an AI coding agent.

<div class="demo spectroDemo" id="spectroDemo">
<div class="spToggle" role="group" aria-label="Choose a grating">
<button id="spMode150" type="button" aria-pressed="true">150 lines/mm · coverage mode</button>
<button id="spMode600" type="button" aria-pressed="false">600 lines/mm · resolution mode</button>
</div>
<p class="note" id="spModeNote">Coverage mode: 150 lines/mm, α = 45°.</p>
<div class="spControls">
<label>Wavelength <output id="spLambdaOut">5896</output> Å<br><input id="spLambda" type="range" min="4200" max="7500" step="1" value="5896"></label>
<label>Grating <output id="spGratingOut">150</output> lines/mm<br><input id="spGrating" type="range" min="100" max="1200" step="10" value="150"></label>
<label>Incidence angle α <output id="spAlphaOut">45.0</output>°<br><input id="spAlpha" type="range" min="0" max="80" step="0.5" value="45"></label>
<label>Camera focal length f<sub>cam</sub> <output id="spFcamOut">60</output> mm<br><input id="spFcam" type="range" min="20" max="200" step="1" value="60"></label>
<label>Collimator focal length f<sub>coll</sub> <output id="spFcollOut">150</output> mm<br><input id="spFcoll" type="range" min="50" max="400" step="1" value="150"></label>
<label>Slit width w <output id="spSlitOut">0.050</output> mm<br><input id="spSlit" type="range" min="0.01" max="0.2" step="0.005" value="0.05"></label>
<label>Order m <select id="spOrder"><option value="1" selected>1</option><option value="-1">−1</option></select></label>
</div>
<p class="readout">Groove spacing d: <b id="spD">—</b> Å · β at chosen λ: <b id="spBeta">—</b>° · position from 5890 Å: <b id="spX">—</b> mm</p>
<p class="readout">β at 5896 Å: <b id="spBetaDesign">—</b>° · Å per mm on detector: <b id="spDisp">—</b> · slit image w′: <b id="spWprime">—</b> mm<br>Spectral resolution Δλ: <b id="spDlambda">—</b> Å · Å per pixel: <b id="spPerPixel">—</b> · 4200–7500 Å span: <b id="spSpan">—</b></p>
<p class="warn" id="spWarn"></p>
<canvas id="spTradeoff" class="spCanvas spTradeoff" aria-label="Tradeoff: the 4200 to 7500 Angstrom band on the detector, and the sodium D pair"></canvas>
<p class="note">The tradeoff. Top: the 4200–7500 Å band compared with the 4.8 mm detector (rust box); parts of the band that miss the detector are faded. Bottom: a zoom on the sodium D pair, with each line drawn as a slit image (orange) and their sum in black.</p>
<canvas id="spDetector" class="spCanvas" aria-label="Detector strip showing where each goal line lands"></canvas>
<p class="note">Detector view. The black strip is the 4.8 mm detector, centered on the 5890 Å reference line. Colored ticks are the Excel's goal wavelengths (Å). The dashed rust line is the wavelength you chose.</p>
<canvas id="spChart" class="spCanvas spChart" aria-label="Position on the detector versus wavelength"></canvas>
<p class="note">Position on the detector versus wavelength. Dots are the Excel's goal wavelengths, the black curve comes from the two equations, and the dashed lines are the detector edges.</p>
<div class="tableWrap"><table class="spTable">
<thead><tr><th>Wavelength (Å)</th><th>β (°)</th><th>Position from 5890 Å (mm)</th><th>Distance from 4200 Å (mm)</th></tr></thead>
<tbody id="spTableBody"></tbody>
</table></div>
<p class="note">Same columns as the Excel's "angle with respect to normal" and "length from beta" columns. The check script compares these values with the Excel's saved results.</p>
</div>
<script src="../assets/js/spectrographDemo.js"></script>

## Checking the model against the Excel

The web model uses the Excel's formulas. Checked against the saved Excel values and the numbers in the design reviews, it matches:

| Setup | Quantity | Source value | Web model |
|---|---|---|---|
| Excel file, 150 lines/mm, α = 55° | β at 5896 Å | −46.946° | −46.946° |
| | 4200–7500 Å span | 4.3614 mm | 4.3614 mm |
| | Δλ | 15.171 Å | 15.171 Å |
| | Å per pixel | 2.655 | 2.655 |
| Excel copy, 600 lines/mm, m = −1, α = 30° | β at 5896 Å | −58.623° | −58.623° |
| | Δλ | 2.893 Å | 2.893 Å |
| Final design, 150 lines/mm, α = 45° | β at 5896 Å | −38.2° | −38.219° |
| | Δλ | 17.45 Å | 17.46 Å |
| Final design, 600 lines/mm, α = 55° | β at 5896 Å | −27.7° | −27.736° |
| | Δλ | 4.91 Å | 4.92 Å |

The team's final presentation compared measured helium line positions with positions predicted from the Excel, for example 4471 Å at 0.521 mm from the left edge of the detector against 0.372 mm predicted.

## Limits

- The model is the Excel's analytic model. It assumes ideal lenses and a flat detector, and it does not model aberrations, alignment error or how bright each line is. The Zemax model is the more accurate one.
- The sodium D picture draws each line as a flat-topped slit image, a simple way to show when the two images overlap.
- The coverage check assumes the detector is centered on the 5890 Å reference line, as the Excel's positions are.
- Measured line positions differed from predictions by up to about 0.18 mm in the team's final presentation.
