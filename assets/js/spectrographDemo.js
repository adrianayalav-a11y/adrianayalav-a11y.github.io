/* spectrographDemo.js
   Interactive version of my preliminary optical calculations for the
   ASTR 3560 spectrograph (team project, Fall 2026).

   The physics part has no browser code, so node can test it
   (see /workspace/spectrograph_check/check.mjs). The browser part below
   reads the sliders and number boxes and draws the pictures.

   Units: wavelengths and the groove spacing d are in Angstroms
   (1 Angstrom = 0.1 nm). Focal lengths, slit width and positions on the
   detector are in mm. Angles are in degrees.

   Sign convention (reflection grating):
     sin(beta) = sin(alpha) + m * lambda / d
   alpha and beta are measured from the grating normal on opposite sides,
   so m = 0 is a plain mirror reflection (beta = alpha). We used order
   m = -1, which bends each wavelength back toward the normal: longer
   wavelengths leave closer to the normal (smaller beta).
*/
(function (root) {
  "use strict";

  const RAD = Math.PI / 180;
  const ORDER = -1;   // the diffraction order we used; fixed on the page

  // Groove spacing d in Angstroms, from the grating's lines per mm.
  // 1 mm = 10^7 Angstroms, so 150 lines/mm means each groove is 10^7/150 = 66,666.67 Angstroms.
  function grooveSpacing(linesPerMm) {
    return 1e7 / linesPerMm;
  }

  // EQUATION 1, the grating equation, solved for the outgoing angle beta:
  //   beta = arcsin( sin(alpha) + m*lambda/d )
  // Each wavelength leaves at its own beta, which is how the grating
  // splits light into a spectrum.
  function betaDeg(lambda, p) {
    const m = (p.order === undefined) ? ORDER : p.order;
    const d = grooveSpacing(p.linesPerMm);
    const s = Math.sin(p.alpha * RAD) + (m * lambda) / d;
    if (s < -1 || s > 1) return NaN;          // this order does not exist for this wavelength
    return Math.asin(s) / RAD;
  }

  // Where the line lands on the detector, measured from the 5890 A reference line:
  //   x = fcam * tan(beta_ref - beta)
  // The camera lens turns an angle difference into a distance. In order m = -1
  // a shorter wavelength leaves at a larger beta, so (beta_ref - beta) puts blue
  // lines on the left (negative x) and red lines on the right.
  function positionMm(lambda, p) {
    const b = betaDeg(lambda, p);
    const bRef = betaDeg(p.refLambda, p);
    return p.fcam * Math.tan((bRef - b) * RAD);
  }

  // EQUATION 2, the spectral resolution (smallest wavelength gap the
  // instrument can separate), in compact form:
  //   dLambda = w * d * cos(beta) / fcoll
  // beta here is beta at the design wavelength, 5896 A (the second sodium D line).
  function resolutionDirect(p) {
    const d = grooveSpacing(p.linesPerMm);
    const b = betaDeg(p.designLambda, p);
    return (p.slit * d * Math.cos(b * RAD)) / p.fcoll;
  }

  // The same resolution, step by step.
  function resolutionSteps(p) {
    const m = (p.order === undefined) ? ORDER : p.order;
    const d = grooveSpacing(p.linesPerMm);
    const b = betaDeg(p.designLambda, p);
    const A = Math.abs(m) / (d * Math.cos(b * RAD));   // angular dispersion d(beta)/d(lambda), radians per Angstrom
    const dlPerDlambda = p.fcam * A;                    // mm on the detector per Angstrom
    const dlambdaPerDl = 1 / dlPerDlambda;              // Angstroms per mm on the detector
    const wPrime = p.r * p.slit * (p.fcam / p.fcoll);   // width of the slit's image on the detector, mm
    const dLambda = wPrime * dlambdaPerDl;              // slit-image width converted to Angstroms
    const angstromPerPixel = dlambdaPerDl * p.pixelSize;
    return { beta: b, A, dlPerDlambda, dlambdaPerDl, wPrime, dLambda, angstromPerPixel };
  }

  // Angle and detector position for each goal wavelength.
  function lineTable(p) {
    const rows = p.lines.map(function (lambda) {
      return { lambda: lambda, beta: betaDeg(lambda, p), x: positionMm(lambda, p) };
    });
    // Distance from the 4200 Angstrom line (the blue end) to each line.
    const x0 = rows[0].x;
    rows.forEach(function (r) { r.fromBlueEnd = r.x - x0; });
    const left = Math.abs(x0);                         // from 4200 A to the reference
    const right = Math.abs(rows[rows.length - 1].x);   // from the reference to 7500 A
    return { rows: rows, left: left, right: right, total: left + right };
  }

  // Span of a wavelength range on the detector, in mm, measured from the 5890 A reference.
  function bandSpan(p, lambdaLow, lambdaHigh) {
    const xLow = positionMm(lambdaLow, p);
    const xHigh = positionMm(lambdaHigh, p);
    return { xLow: xLow, xHigh: xHigh, span: Math.abs(xHigh - xLow) };
  }

  // Does a wavelength range land fully on the detector, if the detector is centered
  // on the 5890 A reference line (as our calculations assume)?
  function bandFits(p, lambdaLow, lambdaHigh) {
    const b = bandSpan(p, lambdaLow, lambdaHigh);
    const half = p.detectorWidth / 2;
    return Math.abs(b.xLow) <= half && Math.abs(b.xHigh) <= half;
  }

  // The wavelengths that land on the two edges of the detector (centered on 5890 A).
  // Found by walking outward from 5890 A in 0.1 A steps.
  function detectorRange(p) {
    const half = p.detectorWidth / 2;
    let low = p.refLambda, high = p.refLambda;
    while (low > 2000 && isFinite(positionMm(low - 0.1, p)) && Math.abs(positionMm(low - 0.1, p)) <= half) low -= 0.1;
    while (high < 12000 && isFinite(positionMm(high + 0.1, p)) && Math.abs(positionMm(high + 0.1, p)) <= half) high += 0.1;
    return { low: low, high: high };
  }

  // Distance on the detector between the two sodium D lines (5890 and 5896 A), in mm.
  function sodiumSeparationMm(p) {
    return Math.abs(positionMm(5896, p) - positionMm(5890, p));
  }

  const api = { ORDER, grooveSpacing, betaDeg, positionMm, resolutionDirect, resolutionSteps, lineTable,
                bandSpan, bandFits, detectorRange, sodiumSeparationMm };
  if (typeof module !== "undefined" && module.exports) module.exports = api;  // node (tests)
  root.Spectrograph = api;

  // ----------------------------------------------------------------------
  // Browser part: only runs on the page.
  // ----------------------------------------------------------------------
  if (typeof document === "undefined") return;
  const demo = document.getElementById("spectroDemo");
  if (!demo) return;

  // The goal wavelengths from our calculations, in Angstroms.
  const LINES = [4200, 4340, 4400, 4471, 4861, 5876, 5890, 5896, 6563, 6678, 7000, 7065, 7500];
  // Names for the lines, used only as labels.
  const NAMES = { 4340: "Hγ", 4861: "Hβ", 6563: "Hα", 5890: "Na D", 5896: "Na D",
                  4471: "He", 5876: "He", 6678: "He", 7065: "He" };

  // Settings shared by both gratings: order m = -1, fcam 60 mm, fcoll 150 mm,
  // slit 0.05 mm, detector 4.8 mm wide, 0.0035 mm pixels, reference line 5890 A.
  const SHARED = { order: ORDER, fcam: 60, fcoll: 150, slit: 0.05, r: 1, refLambda: 5890,
                   designLambda: 5896, detectorWidth: 4.8, pixelSize: 0.0035, lines: LINES };
  // Final design, coverage mode: 150 lines/mm at alpha = 45 degrees.
  // (Zemax table in the PDR deck: alpha 45, beta 38.2. Final deck: beta -38.2, dLambda 17.45 A.)
  const GRATING_150 = Object.assign({}, SHARED, { linesPerMm: 150, alpha: 45 });
  // Final design, resolution mode: 600 lines/mm at alpha = 55 degrees.
  // (Zemax table in the PDR deck: alpha 55, beta 27.7. Final deck: beta -27.7, dLambda 4.91 A.)
  const GRATING_600 = Object.assign({}, SHARED, { linesPerMm: 600, alpha: 55 });

  const $ = (id) => document.getElementById(id);
  const controls = {
    linesPerMm: $("spGrating"), alpha: $("spAlpha"), fcam: $("spFcam"),
    fcoll: $("spFcoll"), slit: $("spSlit"), lambda: $("spLambda")
  };
  // A number box beside every slider (same name + "Num"), so values can be typed exactly.
  const numbers = {
    linesPerMm: $("spGratingNum"), alpha: $("spAlphaNum"), fcam: $("spFcamNum"),
    fcoll: $("spFcollNum"), slit: $("spSlitNum"), lambda: $("spLambdaNum")
  };

  function readParams() {
    const p = Object.assign({}, GRATING_150);
    // The number boxes hold the exact values (a slider can only stop on its step marks).
    p.linesPerMm = Number(numbers.linesPerMm.value);
    p.alpha = Number(numbers.alpha.value);
    p.fcam = Number(numbers.fcam.value);
    p.fcoll = Number(numbers.fcoll.value);
    p.slit = Number(numbers.slit.value);
    p.order = ORDER;
    return p;
  }

  // Rough visible color for a wavelength in Angstroms (for drawing only).
  function wavelengthColor(a) {
    const w = a / 10; // nm
    let r = 0, g = 0, b = 0;
    if (w < 440) { r = -(w - 440) / 60; b = 1; }
    else if (w < 490) { g = (w - 440) / 50; b = 1; }
    else if (w < 510) { g = 1; b = -(w - 510) / 20; }
    else if (w < 580) { r = (w - 510) / 70; g = 1; }
    else if (w < 645) { r = 1; g = -(w - 645) / 65; }
    else { r = 1; }
    let f = 1;
    if (w < 420) f = 0.3 + 0.7 * (w - 380) / 40;
    if (w > 700) f = 0.3 + 0.7 * (780 - w) / 80;
    const c = (v) => Math.round(255 * Math.pow(Math.max(0, v) * f, 0.8));
    return "rgb(" + c(r) + "," + c(g) + "," + c(b) + ")";
  }

  const fmt = (v, n) => (isFinite(v) ? v.toFixed(n) : "—");

  // ---- Drawing helpers -------------------------------------------------
  function setupCanvas(canvas) {
    // Draw at the screen's pixel density so lines stay sharp.
    const ratio = window.devicePixelRatio || 1;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.font = "12px -apple-system, Segoe UI, Roboto, Arial, sans-serif";
    return { ctx, w, h };
  }

  // Picture 1: the detector strip, with each goal line drawn where it lands.
  function drawDetector(p, table, lambda) {
    const { ctx, w, h } = setupCanvas($("spDetector"));
    const pad = 36, top = 40, stripH = 54;
    const half = Math.max(p.detectorWidth / 2, table.left, table.right) * 1.08;
    const xOf = (mm) => pad + ((mm + half) / (2 * half)) * (w - 2 * pad);

    // the detector itself, 4.8 mm wide, centered on the reference line
    const detL = xOf(-p.detectorWidth / 2), detR = xOf(p.detectorWidth / 2);
    ctx.fillStyle = "#111";
    ctx.fillRect(detL, top, detR - detL, stripH);

    // color band of the continuous spectrum across the goal range
    for (let a = 4200; a <= 7500; a += 10) {
      const x1 = xOf(positionMm(a, p)), x2 = xOf(positionMm(a + 10, p));
      if (!isFinite(x1) || !isFinite(x2)) continue;
      ctx.fillStyle = wavelengthColor(a);
      ctx.globalAlpha = 0.35;
      ctx.fillRect(Math.min(x1, x2), top, Math.abs(x2 - x1) + 0.5, stripH);
    }
    ctx.globalAlpha = 1;

    // goal lines: a colored tick for each, with its wavelength written below, turned
    // upright so close lines (like 5890 and 5896) do not overlap
    let lastLabelX = null;
    table.rows.forEach(function (r) {
      if (!isFinite(r.x)) return;
      const x = xOf(r.x);
      ctx.strokeStyle = wavelengthColor(r.lambda);
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, top + stripH); ctx.stroke();
      // skip a label that would sit on top of the previous label (about 14 px wide when upright)
      if (lastLabelX !== null && Math.abs(x - lastLabelX) < 14) return;
      lastLabelX = x;
      ctx.save();
      ctx.translate(x, top + stripH + 6);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#1A1A1A";
      ctx.fillText(String(r.lambda), 0, 4);
      ctx.restore();
    });

    // the chosen wavelength
    const xl = positionMm(lambda, p);
    if (isFinite(xl)) {
      const x = xOf(xl);
      ctx.strokeStyle = "#C2410C"; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(x, top - 22); ctx.lineTo(x, top + stripH + 4); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#C2410C";
      ctx.fillText(Math.round(lambda) + " Å", x, top - 26);
    }

    // detector edges and axis
    ctx.strokeStyle = "#6B6B6B"; ctx.lineWidth = 1;
    ctx.strokeRect(detL, top, detR - detL, stripH);
    const axisY = h - 16;
    ctx.beginPath(); ctx.moveTo(pad, axisY); ctx.lineTo(w - pad, axisY); ctx.stroke();
    ctx.fillStyle = "#4B4B4B";
    const step = half > 6 ? 2 : 1;
    for (let mm = -Math.floor(half / step) * step; mm <= half; mm += step) {
      const x = xOf(mm);
      ctx.beginPath(); ctx.moveTo(x, axisY); ctx.lineTo(x, axisY + 4); ctx.stroke();
      ctx.fillText(mm + "", x, axisY + 15);
    }
    ctx.textAlign = "left";
    ctx.fillText("mm from " + p.refLambda + " Å", pad, axisY - 5);
    ctx.textAlign = "center";
    ctx.fillStyle = "#4B4B4B";
    ctx.fillText("detector " + p.detectorWidth + " mm", (detL + detR) / 2, top - 6 > 12 ? top - 6 : top - 6);
  }

  // Picture 2: position on the detector vs wavelength, with the goal lines as dots.
  function drawChart(p, table, lambda) {
    const { ctx, w, h } = setupCanvas($("spChart"));
    const L = 52, R = 14, T = 14, B = 40;
    const xs = table.rows.map((r) => r.x).filter(isFinite);
    let yMin = Math.min.apply(null, xs.concat([-p.detectorWidth / 2]));
    let yMax = Math.max.apply(null, xs.concat([p.detectorWidth / 2]));
    const yr = (yMax - yMin) || 1; yMin -= yr * 0.1; yMax += yr * 0.1;
    const X = (a) => L + ((a - 4100) / (7600 - 4100)) * (w - L - R);
    const Y = (mm) => T + ((yMax - mm) / (yMax - yMin)) * (h - T - B);

    // axes and grid
    ctx.strokeStyle = "#E5E5E0"; ctx.fillStyle = "#4B4B4B"; ctx.lineWidth = 1;
    ctx.textAlign = "right";
    const yStep = niceStep((yMax - yMin) / 5);
    for (let mm = Math.ceil(yMin / yStep) * yStep; mm <= yMax; mm += yStep) {
      const y = Y(mm);
      ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(w - R, y); ctx.stroke();
      ctx.fillText(Number(mm.toFixed(2)) + "", L - 6, y + 4);
    }
    ctx.textAlign = "center";
    for (let a = 4500; a <= 7500; a += 500) {
      ctx.fillText(a + "", X(a), h - B + 16);
    }
    ctx.fillText("wavelength (Å)", (L + w - R) / 2, h - 6);
    ctx.save(); ctx.translate(12, (T + h - B) / 2); ctx.rotate(-Math.PI / 2);
    ctx.fillText("position (mm)", 0, 0); ctx.restore();

    // detector edges (dashed)
    ctx.setLineDash([5, 4]); ctx.strokeStyle = "#6B6B6B";
    [-p.detectorWidth / 2, p.detectorWidth / 2].forEach(function (mm) {
      ctx.beginPath(); ctx.moveTo(L, Y(mm)); ctx.lineTo(w - R, Y(mm)); ctx.stroke();
    });
    ctx.setLineDash([]);

    // the curve from the equations
    ctx.strokeStyle = "#1A1A1A"; ctx.lineWidth = 2; ctx.beginPath();
    let started = false;
    for (let a = 4200; a <= 7500; a += 10) {
      const x = positionMm(a, p);
      if (!isFinite(x)) { started = false; continue; }
      if (!started) { ctx.moveTo(X(a), Y(x)); started = true; } else ctx.lineTo(X(a), Y(x));
    }
    ctx.stroke();

    // goal lines
    table.rows.forEach(function (r) {
      if (!isFinite(r.x)) return;
      ctx.fillStyle = wavelengthColor(r.lambda);
      ctx.strokeStyle = "#1A1A1A"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(X(r.lambda), Y(r.x), 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
    });

    // chosen wavelength
    const xl = positionMm(lambda, p);
    if (isFinite(xl)) {
      ctx.fillStyle = "#C2410C";
      ctx.beginPath(); ctx.arc(X(lambda), Y(xl), 6, 0, 2 * Math.PI); ctx.fill();
    }
  }

  function niceStep(raw) {
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const f = raw / p;
    return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p;
  }


  // Draw text, shrinking the font if it would run past maxWidth (phones).
  function fitText(ctx, text, x, y, maxWidth) {
    let size = 12;
    ctx.font = size + "px -apple-system, Segoe UI, Roboto, Arial, sans-serif";
    while (ctx.measureText(text).width > maxWidth && size > 8) {
      size -= 0.5;
      ctx.font = size + "px -apple-system, Segoe UI, Roboto, Arial, sans-serif";
    }
    ctx.fillText(text, x, y);
    ctx.font = "12px -apple-system, Segoe UI, Roboto, Arial, sans-serif";
  }

  // Picture 3: the tradeoff between the two gratings.
  // Top panel: where the 4200-7500 A band lands compared with the 4.8 mm detector.
  // Bottom panel: a zoom on the sodium D pair (5890 and 5896 A). Each line is drawn
  // as a slit image of width w' (a rectangle), and the black curve is their sum.
  function drawTradeoff(p) {
    const canvas = $("spTradeoff");
    if (!canvas) return;
    const { ctx, w, h } = setupCanvas(canvas);
    const pad = 40;
    const half = p.detectorWidth / 2;

    // ---- top: coverage ----
    const topY = 30, stripH = 26;
    const band = bandSpan(p, 4200, 7500);
    const reach = Math.max(half, Math.abs(band.xLow), Math.abs(band.xHigh)) * 1.08;
    const X = (mm) => pad + ((mm + reach) / (2 * reach)) * (w - 2 * pad);
    ctx.fillStyle = "#1A1A1A"; ctx.textAlign = "left";
    ctx.fillText("Coverage: 4200\u20137500 \u00c5 on the detector", pad, 16);
    ctx.fillStyle = "#111";
    ctx.fillRect(X(-half), topY, X(half) - X(-half), stripH);
    for (let a = 4200; a < 7500; a += 5) {
      const x1 = X(positionMm(a, p)), x2 = X(positionMm(a + 5, p));
      if (!isFinite(x1) || !isFinite(x2)) continue;
      const inside = Math.abs(positionMm(a, p)) <= half;
      ctx.globalAlpha = inside ? 0.95 : 0.35;       // faded where the band misses the detector
      ctx.fillStyle = wavelengthColor(a);
      ctx.fillRect(Math.min(x1, x2), topY + 3, Math.abs(x2 - x1) + 0.6, stripH - 6);
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#C2410C"; ctx.lineWidth = 1.5;
    ctx.strokeRect(X(-half), topY - 3, X(half) - X(-half), stripH + 6);
    ctx.fillStyle = "#4B4B4B"; ctx.textAlign = "center";
    ctx.fillText("4200", X(band.xLow), topY + stripH + 16);
    ctx.fillText("7500", X(band.xHigh), topY + stripH + 16);
    const fits = bandFits(p, 4200, 7500);
    ctx.textAlign = "left"; ctx.fillStyle = fits ? "#166534" : "#9A3412";
    const coverText = "rust box = 4.8 mm detector \u00b7 band span " + band.span.toFixed(2) + " mm \u00b7 " +
                      (fits ? "fits" : "does not fit");
    fitText(ctx, coverText, pad, topY + stripH + 34, w - 2 * pad);

    // ---- bottom: sodium D pair ----
    const baseY = h - 46, plotH = 80;
    const y0 = baseY - plotH - 26;
    ctx.fillStyle = "#1A1A1A";
    ctx.fillText("Resolution: the sodium D pair (5890 and 5896 \u00c5)", pad, y0);
    const wp = resolutionSteps(p).wPrime;                 // slit-image width on the detector, mm
    const sep = sodiumSeparationMm(p);                    // distance between the two lines, mm
    const mid = (positionMm(5890, p) + positionMm(5896, p)) / 2;
    const view = Math.max(0.08, sep * 2 + wp * 2);         // mm across the zoom panel
    const Z = (mm) => pad + ((mm - mid + view / 2) / view) * (w - 2 * pad);
    // slit image of one line: 1 inside the slit image, 0 outside (simple model)
    const slitImage = (x, center) => (Math.abs(x - center) <= wp / 2 ? 1 : 0);
    const c1 = positionMm(5890, p), c2 = positionMm(5896, p);
    function curve(fn, color, width) {
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
      for (let i = 0; i <= 600; i++) {
        const mm = mid - view / 2 + (view * i) / 600;
        const y = baseY - fn(mm) * plotH * 0.45;
        if (i === 0) ctx.moveTo(Z(mm), y); else ctx.lineTo(Z(mm), y);
      }
      ctx.stroke();
    }
    curve((mm) => slitImage(mm, c1), "#D97706", 1.5);
    curve((mm) => slitImage(mm, c2), "#D97706", 1.5);
    curve((mm) => slitImage(mm, c1) + slitImage(mm, c2), "#1A1A1A", 2.5);
    ctx.strokeStyle = "#6B6B6B"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(pad, baseY); ctx.lineTo(w - pad, baseY); ctx.stroke();
    ctx.fillStyle = "#4B4B4B"; ctx.textAlign = "center";
    if (Math.abs(Z(c2) - Z(c1)) < 34) {
      // labels would overlap: put one on each side of its line
      ctx.textAlign = "right"; ctx.fillText("5890", Z(c1) - 3, baseY + 15);
      ctx.textAlign = "left"; ctx.fillText("5896", Z(c2) + 3, baseY + 15);
    } else {
      ctx.fillText("5890", Z(c1), baseY + 15);
      ctx.fillText("5896", Z(c2), baseY + 15);
    }
    const dLambda = resolutionDirect(p);
    const resolved = sep >= wp;     // slit images no longer overlap once they are w' apart
    ctx.textAlign = "left"; ctx.fillStyle = resolved ? "#166534" : "#9A3412";
    const naText = "lines " + sep.toFixed(4) + " mm apart \u00b7 slit image " + wp.toFixed(3) +
                   " mm wide \u00b7 \u0394\u03bb " + dLambda.toFixed(2) + " \u00c5 \u00b7 " + (resolved ? "separated" : "blended");
    fitText(ctx, naText, pad, baseY + 34, w - 2 * pad);
  }

  // ---- Table ------------------------------------------------------------
  function fillTable(table) {
    const body = $("spTableBody");
    body.innerHTML = "";
    table.rows.forEach(function (r) {
      const tr = document.createElement("tr");
      const name = NAMES[r.lambda] ? " " + NAMES[r.lambda] : "";
      [r.lambda + name, fmt(r.beta, 3), fmt(r.x, 4), fmt(r.fromBlueEnd, 4)].forEach(function (v) {
        const td = document.createElement("td"); td.textContent = v; tr.appendChild(td);
      });
      body.appendChild(tr);
    });
  }

  // ---- Update everything ------------------------------------------------
  function update() {
    const p = readParams();
    const lambda = Number(numbers.lambda.value);

    const table = lineTable(p);
    const res = resolutionSteps(p);
    const direct = resolutionDirect(p);
    const range = detectorRange(p);

    // Summary table (each row links back up to the text that explains it).
    $("spD").textContent = fmt(grooveSpacing(p.linesPerMm), 2) + " \u00c5";
    $("spBetaRef").textContent = fmt(betaDeg(p.refLambda, p), 3) + "\u00b0";
    $("spBetaDesign").textContent = fmt(res.beta, 3) + "\u00b0";
    $("spBeta").textContent = fmt(betaDeg(lambda, p), 3) + "\u00b0";
    $("spX").textContent = fmt(positionMm(lambda, p), 4) + " mm";
    $("spDisp").textContent = fmt(res.dlambdaPerDl, 1) + " \u00c5/mm (" + fmt(res.angstromPerPixel, 3) + " \u00c5/pixel)";
    $("spWprime").textContent = fmt(res.wPrime, 3) + " mm";
    $("spDlambda").textContent = fmt(direct, 3) + " \u00c5";
    $("spNaSep").textContent = fmt(sodiumSeparationMm(p), 4) + " mm" +
      (sodiumSeparationMm(p) >= res.wPrime ? " (wider than the slit image: separated)" : " (narrower than the slit image: blended)");
    const span = table.total;
    const fits = bandFits(p, 4200, 7500);
    $("spSpan").textContent = fmt(span, 3) + " mm" + (fits ? " (fits the " : " (wider than the ") + p.detectorWidth + " mm detector)";
    $("spWindow").textContent = fits ? "all of 4200\u20137500 \u00c5" :
      Math.round(range.low) + "\u2013" + Math.round(range.high) + " \u00c5";
    $("spWarn").textContent = isFinite(betaDeg(lambda, p)) ? "" :
      "Order m = \u22121 does not exist for that wavelength with these settings.";

    drawDetector(p, table, lambda);
    drawChart(p, table, lambda);
    drawTradeoff(p);
    fillTable(table);
  }

  // Keep each slider and its number box showing the same value.
  // Slider moved -> copy into the box. Box typed -> clamp to the slider's range,
  // then move the slider (the box keeps the exact typed value).
  function linkPair(name) {
    const slider = controls[name], box = numbers[name];
    slider.addEventListener("input", function () {
      box.value = slider.value;
      update(); refreshToggle();
    });
    box.addEventListener("input", function () {
      const v = Number(box.value);
      if (box.value === "" || !isFinite(v)) return;          // wait until the box holds a number
      const lo = Number(slider.min), hi = Number(slider.max);
      if (v < lo || v > hi) return;                            // out of range: leave everything as is
      slider.value = v;
      update(); refreshToggle();
    });
    box.addEventListener("change", function () {             // on leaving the box, snap bad input back into range
      let v = Number(box.value);
      const lo = Number(slider.min), hi = Number(slider.max);
      if (!isFinite(v) || box.value === "") v = Number(slider.value);
      v = Math.min(hi, Math.max(lo, v));
      box.value = v; slider.value = v;
      update(); refreshToggle();
    });
  }

  function setValue(name, v) { controls[name].value = v; numbers[name].value = v; }

  // Switch to one grating's final settings and mark its toggle button as pressed.
  function chooseGrating(preset, buttonOn, buttonOff) {
    setValue("linesPerMm", preset.linesPerMm);
    setValue("alpha", preset.alpha);
    setValue("fcam", preset.fcam);
    setValue("fcoll", preset.fcoll);
    setValue("slit", preset.slit);
    buttonOn.setAttribute("aria-pressed", "true");
    buttonOff.setAttribute("aria-pressed", "false");
    update();
    refreshToggle();
  }

  // If the values no longer match either grating's final settings, neither button is "on".
  function refreshToggle() {
    const p = readParams();
    const same = (g) => p.linesPerMm === g.linesPerMm && p.alpha === g.alpha && p.fcam === g.fcam &&
                        p.fcoll === g.fcoll && Math.abs(p.slit - g.slit) < 1e-9;
    const is150 = same(GRATING_150), is600 = same(GRATING_600);
    $("spMode150").setAttribute("aria-pressed", String(is150));
    $("spMode600").setAttribute("aria-pressed", String(is600));
    $("spModeNote").textContent = is150 ? "Coverage mode: 150 lines/mm, \u03b1 = 45\u00b0." :
      is600 ? "Resolution mode: 600 lines/mm, \u03b1 = 55\u00b0." :
      "Custom settings (moved away from both gratings' final settings).";
  }

  Object.keys(controls).forEach(linkPair);
  $("spMode150").addEventListener("click", () => chooseGrating(GRATING_150, $("spMode150"), $("spMode600")));
  $("spMode600").addEventListener("click", () => chooseGrating(GRATING_600, $("spMode600"), $("spMode150")));
  window.addEventListener("resize", update);
  chooseGrating(GRATING_150, $("spMode150"), $("spMode600"));
})(typeof window !== "undefined" ? window : globalThis);
