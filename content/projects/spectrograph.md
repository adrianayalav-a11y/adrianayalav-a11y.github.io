# Optical Spectrograph Build

**ASTR 3560, Dec 2026 · Team project**

*What this shows: before we built anything, I ran preliminary optical feasibility calculations (the grating equation and the spectral-resolution equation) to check that our two-grating design could cover the full spectrum and still separate close lines. Then I led the optical alignment of the real instrument.*

**[Try the interactive model ↓](#interactive-model)**

## <span class="anchor" id="what-it-is"></span>What it is

A spectrograph spreads light out by wavelength so you can see which colors a source gives off. For our ASTR 3560 team project, our team built one from scratch. The main goal was to identify an unknown gas in a lab discharge lamp; we identified it as mercury. A stretch goal was a spectrum of the Sun that separates the two sodium D lines, which are only about 6 Å apart.

The design is built around **two gratings**, each meeting a different requirement:

- **150 lines/mm, coverage mode:** spreads the light less, so the whole 4200–7500 Å range fits on the 4.8 mm detector. Its coarser resolution is still fine for the hydrogen and helium lines, which are far apart.
- **600 lines/mm, resolution mode:** spreads the light out about four times more, giving the fine resolution needed to separate the sodium D lines. The trade-off is that only part of the spectrum fits on the detector at once.

We chose a design with no motors and no moving parts. Instead of rotating a grating, we swapped the two gratings by hand in a 3D-printed mount.

## <span class="anchor" id="requirements"></span>The requirements

The main job was to identify the unknown gas; the stretch goal was the solar spectrum with the sodium D lines separated.

1. **Coverage:** 420–750 nm (4200–7500 Å) as the goal; 440–700 nm as the hard requirement.
2. **Resolution:** good enough to separate all the key lines, including the sodium D pair (about 6 Å apart; we used 5.97 Å).
3. **Size:** the optics must fit on the 2 ft × 2 ft optical bench.
4. **Data:** be able to average 10 spectra and estimate uncertainties from how much the measurements vary.
5. **Signal:** a signal-to-noise ratio of 10 in the Hα line.

The target lines were hydrogen Hα, Hβ and Hγ (6563, 4861 and 4340 Å) and helium at 4471, 5876, 6678 and 7065 Å.

## <span class="anchor" id="my-role"></span>My role

This was a group project. My parts were:

- the preliminary calculations: optical feasibility calculations for both gratings (diffraction angles, where each line lands on the detector, and the spectral resolution), worked out by hand and used by the group to set the design,
- leading the optical alignment,
- helping with the spectral imaging.

The preliminary calculations were checked with Zemax optical design software, which confirmed their accuracy.

## <span class="anchor" id="setup"></span>The setup, in the order light travels

1. **Slit:** a narrow opening, **0.05 mm** wide (*w*), that lets in a thin slice of light.
2. **Collimator lens** (*f*<sub>coll</sub> = **150 mm**): sits one focal length from the slit, so the light leaves it in parallel rays.
3. **Reflection grating:** sends each wavelength off at its own angle. We used two: **150 lines/mm** (*d* = **66,666.67 Å**) and **600 lines/mm** (*d* = **16,666.67 Å**). In the final design the light arrives at *α* = **45°** for the 150 grating and *α* = **55°** for the 600 grating, and we used order *m* = **−1**.
4. **Camera lens** (*f*<sub>cam</sub> = **60 mm**): focuses the parallel rays leaving the grating onto the detector, so each angle becomes a position.
5. **CCD detector:** **4.8 mm** wide, with **0.0035 mm** pixels (**1,371 pixels** across). The lenses shrink the slit by 60/150, so each line lands as a **0.020 mm** wide image of the slit.

<figure class="setupFig">
<img src="../assets/img/spectrograph/setup.jpg" alt="Top view of our spectrograph on the optical table, labeled: slit, collimator lens, diffraction grating, camera lens and detector" width="760" height="1013">
<figcaption>Our final setup on the optical table (top view).</figcaption>
</figure>

<svg class="lightPath" viewBox="0 90 760 360" role="img" aria-label="Top-view light path: slit, collimator, reflection grating with its normal, the m = 0 mirror reflection and the m = minus 1 spectrum going to the camera lens and detector">
<defs><marker id="arrowHead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1A1A1A"/></marker></defs>
<circle cx="30" cy="330" r="12" fill="#FDE68A" stroke="#1A1A1A"/><text x="30" y="365" text-anchor="middle" font-size="13">source</text>
<line x1="44" y1="330" x2="72" y2="330" stroke="#1A1A1A" stroke-width="1.5" marker-end="url(#arrowHead)"/>
<line x1="78" y1="282" x2="78" y2="324" stroke="#1A1A1A" stroke-width="5"/><line x1="78" y1="336" x2="78" y2="378" stroke="#1A1A1A" stroke-width="5"/>
<text x="78" y="398" text-anchor="middle" font-size="13">slit (w)</text>
<g stroke="#C2410C" stroke-width="1.3"><line x1="80" y1="330" x2="222" y2="300"/><line x1="80" y1="330" x2="222" y2="330"/><line x1="80" y1="330" x2="222" y2="360"/></g>
<line x1="110" y1="402" x2="222" y2="402" stroke="#6B6B6B" stroke-dasharray="3 3"/><text x="166" y="418" text-anchor="middle" font-size="12" fill="#6B6B6B">f<tspan baseline-shift="sub" font-size="9">coll</tspan> = 150 mm</text>
<ellipse cx="228" cy="330" rx="8" ry="52" fill="#DBEAFE" stroke="#1A1A1A"/><text x="228" y="268" text-anchor="middle" font-size="13">collimator</text>
<line x1="236" y1="318" x2="482.0" y2="318" stroke="#C2410C" stroke-width="1.3"/>
<line x1="236" y1="330" x2="470.0" y2="330" stroke="#C2410C" stroke-width="1.3" id="svgIncident"/>
<line x1="236" y1="342" x2="458.0" y2="342" stroke="#C2410C" stroke-width="1.3"/>
<line id="svgGrating" x1="503.9" y1="296.1" x2="436.1" y2="363.9" stroke="#1A1A1A" stroke-width="6"/>
<text x="490" y="382" font-size="13">reflection grating (d)</text>
<text x="490" y="398" font-size="12" fill="#6B6B6B">150 or 600 lines/mm</text>
<line id="svgNormal" x1="470.0" y1="330.0" x2="385.1" y2="245.1" stroke="#6B6B6B" stroke-dasharray="5 4" stroke-width="1.3"/>
<text x="377" y="237" text-anchor="end" font-size="13" fill="#4B4B4B">grating normal</text>
<line id="svgM0" x1="470.0" y1="330.0" x2="470.0" y2="205.0" stroke="#9CA3AF" stroke-dasharray="2 4" stroke-width="1.6"/>
<text x="480" y="215" font-size="12" fill="#6B6B6B">m = 0: mirror reflection, at +α</text>
<line x1="470.0" y1="330.0" x2="458.8" y2="180.3" stroke="#4F46E5" stroke-width="1.7"/>
<line x1="458.8" y1="180.3" x2="468.1" y2="110.7" stroke="#4F46E5" stroke-width="1.5"/>
<line id="svgM1" x1="470.0" y1="330.0" x2="452.3" y2="181.0" stroke="#16A34A" stroke-width="1.7"/>
<line x1="452.3" y1="181.0" x2="444.3" y2="113.5" stroke="#16A34A" stroke-width="1.5"/>
<line x1="470.0" y1="330.0" x2="448.1" y2="181.5" stroke="#DC2626" stroke-width="1.7"/>
<line x1="448.1" y1="181.5" x2="420.5" y2="116.4" stroke="#DC2626" stroke-width="1.5"/>
<ellipse cx="452.3" cy="181.0" rx="56" ry="8" transform="rotate(-6.77 452.3 181.0)" fill="#DBEAFE" stroke="#1A1A1A"/>
<text x="386" y="183" text-anchor="end" font-size="13">camera lens</text>
<text x="386" y="199" text-anchor="end" font-size="12" fill="#6B6B6B">f<tspan baseline-shift="sub" font-size="9">cam</tspan> = 60 mm</text>
<line x1="488.0" y1="108.3" x2="400.6" y2="118.7" stroke="#1A1A1A" stroke-width="8"/>
<text x="500" y="110" font-size="13">CCD detector</text>
<text x="500" y="126" font-size="12" fill="#6B6B6B">4.8 mm wide</text>
<path d="M429.0,289.0 A58,58 0 0 0 412.0,330.0" fill="none" stroke="#1A1A1A" stroke-width="1.2"/>
<text x="402" y="307" text-anchor="middle" font-size="15" font-style="italic">α</text>
<path d="M407.8,267.8 A88,88 0 0 1 459.6,242.6" fill="none" stroke="#16A34A" stroke-width="1.2"/>
<text x="425" y="243" text-anchor="middle" font-size="15" font-style="italic">β</text>
<text x="380" y="442" text-anchor="middle" font-size="12" fill="#6B6B6B">Top view, not to scale. Angles drawn for the 150 lines/mm grating: α = 45°, β ≈ 38.2° for m = −1; color spread exaggerated.</text>
</svg>

The sketch shows the sign convention used on this page. *α* and *β* are measured from the grating normal on opposite sides. A plain mirror reflection (order *m* = 0) leaves at *β* = *α*. Order *m* = −1, the one we used, bends the light back toward the normal, so it leaves between the normal and the mirror reflection.

## <span class="anchor" id="two-gratings"></span>Two gratings, two requirements

One grating can't easily do both jobs. More lines per mm spreads the spectrum more, which improves resolution, but it also makes the spectrum longer, so less of it fits on the detector. Our answer was to use both gratings and swap them.

These numbers come from my preliminary calculations at the final settings: 150 lines/mm at *α* = 45° and 600 lines/mm at *α* = 55°, order *m* = −1, a 0.05 mm slit, *f*<sub>coll</sub> = 150 mm and *f*<sub>cam</sub> = 60 mm. **[Change any of them in the interactive model ↓](#sp-summary)**

| | 150 lines/mm (coverage) | 600 lines/mm (resolution) |
|---|---|---|
| Incidence angle α | 45° | 55° |
| β at 5890 Å (detector center) | +38.225° | +27.759° |
| β at 5896 Å | +38.219° | +27.736° |
| 4200–7500 Å span on the detector | **3.786 mm** | **13.555 mm** |
| Fits the 4.8 mm detector? | yes | no, only about 5307–6486 Å fits |
| Spectral resolution Δλ | **17.459 Å** | **4.917 Å** |
| Sodium D lines (5.97 Å apart) | not separated (Δλ > 5.97 Å) | separated (Δλ < 5.97 Å) |
| Sodium D lines on the detector | 0.0069 mm apart | **0.0244 mm** apart |
| Å per pixel | 3.055 | 0.861 |

- **150 lines/mm meets the coverage requirement.** The full 4200–7500 Å goal range takes 3.786 mm, inside the 4.8 mm detector. Its Δλ of about 17.46 Å is well below the 60 Å gap between the closest hydrogen and helium goal lines, so it can still tell those lines apart.
- **600 lines/mm meets the sodium D resolution requirement.** Its Δλ of 4.917 Å is smaller than the 5.97 Å gap between the sodium lines.
- So each grating covers the requirement the other one misses. The 600 grating's margin is small (4.917 Å against 5.97 Å), and we kept the slit adjustable so it could be narrowed if needed.

<p id="sodium-explained"><strong>Why the sodium lines separate.</strong> Every line on the detector is really a picture of the slit. The lenses shrink the <strong>0.05 mm</strong> slit by 60/150 = 0.4, so each line lands as a strip <strong>0.020 mm</strong> wide. With the 600 grating, the two sodium D lines (5890 Å and 5896 Å) land <strong>0.0244 mm</strong> apart. That is wider than the 0.020 mm strips, so the two images sit side by side instead of blurring into one. <a class="jump" href="#sp-summary">See it in the model ↓</a></p>

<p id="coverage-explained"><strong>Why the 600 grating can't see everything at once.</strong> The 600 grating spreads 4200–7500 Å across <strong>13.55 mm</strong> at the focal plane. The detector is only <strong>4.8 mm</strong> wide (2.4 mm on each side of the 5890 Å center), so it only catches <strong>5307–6486 Å</strong>; the rest of the spectrum falls off the edges. <a class="jump" href="#sp-summary">See it in the model ↓</a></p>

We checked these preliminary calculations with Zemax optical design software, which traces rays through the full layout. The angles and layout from Zemax matched the calculations by hand. Zemax is the more accurate model, because it follows the real geometry of the parts rather than the simplified equations.

## <span class="anchor" id="no-motors"></span>Swapping gratings without motors: the best part is no part

The course design review asked for grating rotation or detector travel, and for motor checks. We chose a different route: no motors and no moving parts, because fewer moving parts meant a simpler design. The mount was designed in SolidWorks and 3D printed. It has a post and two grating holders, one for each grating, and the roughly 10° angle difference between the two gratings is built into the holders. To change modes, we slide one grating holder out and the other in, and nothing else has to move.

<figure class="setupFig">
<img src="../assets/img/spectrograph/grating_mount.jpg" alt="Green 3D-printed grating holder on a black post, mounted on the optical table" width="900">
<figcaption>One of the 3D-printed grating holders on its post.</figcaption>
</figure>

## <span class="anchor" id="equations"></span>The two fundamental equations

<h3 id="eq-grating">1. The grating equation: which angle each wavelength leaves at</h3>

<div class="equation"><span class="eqLine">sin β = sin α + <span class="frac"><span>m λ</span><span>d</span></span></span><span class="eqLine">with m = −1: β = arcsin<span class="paren">(</span>sin α − <span class="frac"><span>λ</span><span>d</span></span><span class="paren">)</span></span><span class="eqNote">left: the grating equation · right: solved for β in the order we used</span></div>

Waves bouncing off neighboring grooves add up in phase only at certain angles. In plain words: the angle the light comes in at (*α*) and the angle it leaves at (*β*) are tied together by the wavelength (*λ*), the groove spacing (*d*) and the order (*m*). Solving for *β* gives the second form above.

How each symbol maps to the setup:

- ***α*, the incidence angle (45° or 55°):** set by how the collimated beam meets the grating, so by how the grating holder is angled.
- ***d*, the groove spacing:** set by the grating. It is 10⁷/*N* Å, where *N* is lines per mm: 66,666.67 Å for 150 lines/mm.
- ***m*, the order:** *m* = 0 is a plain mirror reflection (*β* = *α*). We used *m* = −1, which bends the light back toward the normal.
- ***λ*, the wavelength:** each emission line has its own, so each one gets its own *β*. In order −1, a longer wavelength leaves closer to the normal (smaller *β*).
- ***β*, the diffraction angle:** where that wavelength heads after the grating, measured from the grating normal on the opposite side from *α*.

For the 150 grating at *α* = 45°, the 5890 Å reference line leaves at *β* = 38.225°, and the goal lines run from 40.099° (4200 Å) to 36.485° (7500 Å). **[Try it: groove spacing and β in the model ↓](#sp-summary)**

<h3 id="eq-position">From angle to position on the detector</h3>

<div class="equation">x = f<sub>cam</sub> · tan(β<sub>ref</sub> − β)</div>

The camera lens turns an angle difference into a distance on the detector. *β*<sub>ref</sub> is *β* for the 5890 Å reference line, which sits at the center of the detector (*x* = 0). Writing it as *β*<sub>ref</sub> − *β* puts blue lines on the left and red lines on the right. A longer *f*<sub>cam</sub> spreads the same angles farther apart. With the 150 grating, 4200 Å lands at −1.962 mm and 7500 Å at +1.824 mm, so the whole range takes 3.786 mm and fits on the 4.8 mm detector. **[Try it: positions in the model ↓](#sp-summary)**

<h3 id="eq-resolution">2. The spectral resolution: how close two lines can be and still be told apart</h3>

<div class="equation">Δλ = <span class="frac"><span>w · d · cos β</span><span>f<sub>coll</sub></span></span></div>

Every line the spectrograph records is really an image of the slit. If two wavelengths are so close that their slit images overlap, you see one line instead of two. Δλ is the smallest wavelength gap that still shows up as two separate lines.

How each symbol maps to the setup:

- ***w*, the slit width (0.05 mm):** a narrower slit makes a narrower image, so Δλ gets smaller and the resolution gets better. The trade-off is that less light gets in.
- ***f*<sub>coll</sub>, the collimator focal length (150 mm):** the slit image on the detector is shrunk by *f*<sub>cam</sub>/*f*<sub>coll</sub>. A longer collimator makes a smaller slit image.
- ***d* and *β*, from the grating:** these set how far apart in angle neighboring wavelengths come out (the dispersion). More lines per mm (smaller *d*) spreads the spectrum more, so the same slit image covers fewer Å.

Step by step, the chain is: angular dispersion *A* = |*m*|/(*d* cos β) → mm per Å on the detector = *f*<sub>cam</sub> · *A* → slit image width *w*′ = *w* · *f*<sub>cam</sub>/*f*<sub>coll</sub> → Δλ = *w*′ × (Å per mm). *f*<sub>cam</sub> cancels, which is why it drops out of the compact equation.

Using *β* at 5896 Å: Δλ = 17.459 Å for the 150 grating and 4.917 Å for the 600 grating. **[Try it: Δλ and the sodium D pair in the model ↓](#sp-summary)**

## <span class="anchor" id="interactive-model"></span>Interactive model

*AI used: this interactive browser model was built with an AI coding agent from my optical design equations.*

The model starts from the final design settings for each grating. Drag a slider or type an exact value to change the grating, the incidence angle, the focal lengths or the slit, and watch the diffraction angle, where each line lands on the detector, and the spectral resolution change.

<div class="demo spectroDemo" id="spectroDemo">
<div class="spToggle" role="group" aria-label="Choose a grating">
<button id="spMode150" type="button" aria-pressed="true">150 lines/mm · coverage mode</button>
<button id="spMode600" type="button" aria-pressed="false">600 lines/mm · resolution mode</button>
</div>
<p class="note" id="spModeNote">Coverage mode: 150 lines/mm, α = 45°.</p>
<p class="spBadge">Order fixed at <strong>m = −1</strong> · sin β = sin α − λ/d</p>
<div class="spControls">
<label class="spCtl"><span>Wavelength λ (Å)</span><span class="spPair"><input id="spLambda" type="range" min="4200" max="7500" step="1" value="5896" aria-label="Wavelength slider"><input id="spLambdaNum" type="number" min="4200" max="7500" step="any" value="5896" aria-label="Wavelength in Angstroms"></span></label>
<label class="spCtl"><span>Grating (lines/mm)</span><span class="spPair"><input id="spGrating" type="range" min="100" max="1200" step="10" value="150" aria-label="Grating slider"><input id="spGratingNum" type="number" min="100" max="1200" step="any" value="150" aria-label="Grating in lines per mm"></span></label>
<label class="spCtl"><span>Incidence angle α (°)</span><span class="spPair"><input id="spAlpha" type="range" min="0" max="80" step="0.5" value="45" aria-label="Incidence angle slider"><input id="spAlphaNum" type="number" min="0" max="80" step="any" value="45" aria-label="Incidence angle in degrees"></span></label>
<label class="spCtl"><span>Camera focal length f<sub>cam</sub> (mm)</span><span class="spPair"><input id="spFcam" type="range" min="20" max="200" step="1" value="60" aria-label="Camera focal length slider"><input id="spFcamNum" type="number" min="20" max="200" step="any" value="60" aria-label="Camera focal length in mm"></span></label>
<label class="spCtl"><span>Collimator focal length f<sub>coll</sub> (mm)</span><span class="spPair"><input id="spFcoll" type="range" min="50" max="400" step="1" value="150" aria-label="Collimator focal length slider"><input id="spFcollNum" type="number" min="50" max="400" step="any" value="150" aria-label="Collimator focal length in mm"></span></label>
<label class="spCtl"><span>Slit width w (mm)</span><span class="spPair"><input id="spSlit" type="range" min="0.01" max="0.2" step="0.005" value="0.05" aria-label="Slit width slider"><input id="spSlitNum" type="number" min="0.01" max="0.2" step="any" value="0.05" aria-label="Slit width in mm"></span></label>
</div>
<p class="warn" id="spWarn"></p>
<div class="tableWrap" id="sp-summary"><table class="spSummary">
<thead><tr><th>Quantity</th><th>Value</th><th>Explained in</th></tr></thead>
<tbody>
<tr><td>Groove spacing d</td><td><b id="spD">—</b></td><td><a class="jump" href="#eq-grating">grating equation ↑</a></td></tr>
<tr><td>Reference angle β<sub>ref</sub> (5890 Å, detector center)</td><td><b id="spBetaRef">—</b></td><td><a class="jump" href="#eq-position">angle to position ↑</a></td></tr>
<tr><td>β at chosen λ</td><td><b id="spBeta">—</b></td><td><a class="jump" href="#eq-grating">grating equation ↑</a></td></tr>
<tr><td>Position of chosen λ from 5890 Å</td><td><b id="spX">—</b></td><td><a class="jump" href="#eq-position">angle to position ↑</a></td></tr>
<tr><td>β at 5896 Å (used for Δλ)</td><td><b id="spBetaDesign">—</b></td><td><a class="jump" href="#eq-resolution">resolution ↑</a></td></tr>
<tr><td>Dispersion on the detector</td><td><b id="spDisp">—</b></td><td><a class="jump" href="#eq-resolution">resolution ↑</a></td></tr>
<tr><td>Slit image width w′</td><td><b id="spWprime">—</b></td><td><a class="jump" href="#sodium-explained">sodium lines ↑</a></td></tr>
<tr><td>Spectral resolution Δλ</td><td><b id="spDlambda">—</b></td><td><a class="jump" href="#eq-resolution">resolution ↑</a></td></tr>
<tr><td>Sodium D lines (5890 and 5896 Å) apart on the detector</td><td><b id="spNaSep">—</b></td><td><a class="jump" href="#sodium-explained">sodium lines ↑</a></td></tr>
<tr><td>4200–7500 Å span</td><td><b id="spSpan">—</b></td><td><a class="jump" href="#coverage-explained">coverage ↑</a></td></tr>
<tr><td>Wavelengths on the 4.8 mm detector</td><td><b id="spWindow">—</b></td><td><a class="jump" href="#coverage-explained">coverage ↑</a></td></tr>
</tbody>
</table></div>
<canvas id="spTradeoff" class="spCanvas spTradeoff" aria-label="Tradeoff: the 4200 to 7500 Angstrom band on the detector, and the sodium D pair"></canvas>
<p class="note">The tradeoff. Top: the 4200–7500 Å band compared with the 4.8 mm detector (rust box); parts of the band that miss the detector are faded. Bottom: a zoom on the sodium D pair, with each line drawn as a slit image (orange) and their sum in black.</p>
<canvas id="spDetector" class="spCanvas" aria-label="Detector strip showing where each goal line lands"></canvas>
<p class="note">Detector view. The black strip is the 4.8 mm detector, centered on the 5890 Å reference line. Colored ticks are the goal wavelengths (Å). The dashed rust line is the wavelength you chose.</p>
<canvas id="spChart" class="spCanvas spChart" aria-label="Position on the detector versus wavelength"></canvas>
<p class="note">Position on the detector versus wavelength. Dots are the goal wavelengths and the dashed lines are the detector edges. The curve is smooth and close to a straight line; it bends slightly (more with the 600 grating or at steep angles) because the grating equation works through a sine and the camera lens through a tangent, so the spacing between neighboring wavelengths changes gradually across the detector.</p>
<details class="spDetails">
<summary>Show wavelength positions on the detector</summary>
<div class="tableWrap"><table class="spTable">
<thead><tr><th>Wavelength (Å)</th><th>β (°)</th><th>Position from 5890 Å (mm)</th><th>Distance from 4200 Å (mm)</th></tr></thead>
<tbody id="spTableBody"></tbody>
</table></div>
</details>
</div>
<script src="../assets/js/spectrographDemo.js"></script>

## <span class="anchor" id="alignment"></span>Optical alignment and calibration

I led the optical alignment. We worked backwards along the light path: **detector → camera lens → grating → collimator → slit**.

- **One plane:** we kept every part at the same optical height, about **150 mm**, and lined the parts up along the holes in the optical table, so the alignment only had to be solved along one axis.
- **Detector and camera lens:** we fixed the detector to the table first, then used a distant light source to set the camera lens **60 mm** from the detector, using the camera's live view to center the light.
- **Grating:** we lined it up with the table holes at the same 150 mm height and checked that our 3D-printed holder held it level. After that it could only rotate on its axis.
- **Collimator and slit:** we set the collimator **150 mm** from the slit. We left the slit width adjustable so we could tune the resolution later.
- **Order check:** we used a white-light source and a white card after the grating to see the light split into its orders, and confirmed we were on order **m = −1**.
- **Wavelength calibration:** we recorded hydrogen and helium lamps and fit their known line wavelengths to pixel positions, which turned pixels into wavelengths for every spectrum after that.

## <span class="anchor" id="results"></span>Measured results

- **Helium lines landed close to the predictions.** Measured from the left edge of the detector with the 150 grating, the four helium goal lines landed 0.08–0.18 mm from the positions predicted by my calculations:

| Helium line | Measured | Predicted | Difference |
|---|---|---|---|
| 4471 Å | 0.521 mm | 0.372 mm | +0.149 mm |
| 5876 Å | 2.338 mm | 2.258 mm | +0.080 mm |
| 6678 Å | 3.201 mm | 3.306 mm | −0.105 mm |
| 7065 Å | 3.628 mm | 3.805 mm | −0.177 mm |

- **The mystery gas was mercury.** The spacings between the mystery lamp's lines matched mercury's lines better than any other gas we compared.
- **The sodium D doublet was resolved.** With the 600 grating, the sodium lamp's two D lines came out just slightly separated, as expected for a resolution of about **4.9 Å** against a 5.97 Å gap. At the Sommers–Bausch Observatory, the sodium D lines in the solar spectrum were visually resolved as two local minima.
- We did not end up measuring the signal-to-noise ratio in Hα.

## <span class="anchor" id="conclusion"></span>Conclusion and takeaway

The optical modeling was the straightforward part: two equations predict where every line lands and whether two close lines can be separated, and Zemax confirmed them. The real instrument was harder. Alignment and calibration bring in many physical variables, like lens spacing, grating tilt and a hand-set slit, that don't always line up cleanly. In our build we never got the detector centered exactly on the 5890 Å line the calculations assume, and that showed up directly in the line-position offsets and the calibration residuals. My takeaway: the model tells you what the instrument can do, and careful alignment decides how much of that you actually get.

## <span class="anchor" id="limits"></span>Limitations

- The coverage check assumes the detector is centered on the 5890 Å reference line, as our calculations are. In the real build it was not exactly centered.
- Measured helium line positions differed from the predictions by up to about 0.18 mm.
- The wavelength-calibration residuals were high, up to about 190 Å in the hydrogen fit. Our best explanation was that the Gaussian fit for Hγ did not find the line's true peak.
