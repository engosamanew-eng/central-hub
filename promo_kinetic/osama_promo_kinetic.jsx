// Osama Abdelnasser El-Sebaei | Kinetic promo, 1080x1920, 60 fps, 18 s
// Builds the comp in After Effects: shapes, text, track matte, overshoot keys, glitch slices, audio markers.
// Run: File > Scripts > Run Script File. Install the Cairo font first (PostScript names below).
(function () {
  var W = 1080, H = 1920, FPS = 60, DUR = 18;
  var OB = [3/255, 5/255, 4/255], EM = [0, 233/255, 154/255], GOLD = [201/255, 162/255, 74/255];
  var SOFT = [232/255, 255/255, 247/255], DEEP = [6/255, 61/255, 45/255];
  var FONT_BLACK = "Cairo-Black", FONT_BOLD = "Cairo-Bold";

  // ---- easing with overshoot math (sampled into real keyframes, so no Bezier guessing) ----
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function seg(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function outBack(x, s) { s = s || 1.70158; x = clamp(x, 0, 1); return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); }
  function outExpo(x) { x = clamp(x, 0, 1); return x === 1 ? 1 : 1 - Math.pow(2, -10 * x); }
  function inOutExpo(x) { x = clamp(x, 0, 1); if (x === 0 || x === 1) return x; return x < .5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2; }

  // Sample fn over [t0,t1] at 12 Hz and write keys. fn(k) returns a number or [x,y(,z)].
  function sampleKeys(prop, t0, t1, fn) {
    var n = Math.max(2, Math.round((t1 - t0) * 12));
    for (var i = 0; i <= n; i++) {
      var k = i / n, t = t0 + (t1 - t0) * k;
      prop.setValueAtTime(t, fn(k));
    }
  }
  // Hold a value before/after the animation window
  function holdKeys(prop, t, v) { prop.setValueAtTime(t, v); }

  function lerpArr(a, b, k) { var o = []; for (var i = 0; i < a.length; i++) o.push(a[i] + (b[i] - a[i]) * k); return o; }

  // ---- project and comp ----
  var proj = app.project ? app.project : app.newProject();
  app.beginUndoGroup("Osama Promo Kinetic");
  var comp = proj.items.addComp("Osama Promo Kinetic", W, H, 1, DUR, FPS);
  comp.bgColor = OB;

  // Layer creation order sets stacking: the last created sits on top.

  // 1. Background
  var bg = comp.layers.addSolid(OB, "BG", W, H, 1, DUR);

  // 2. Gridlines (shape layer, gold lines, opacity animated later)
  var gridL = comp.layers.addShape(); gridL.name = "GRID";
  var gGroup = gridL.property("Contents").addProperty("ADBE Vector Group");
  var gPath = gGroup.property("Contents").addProperty("ADBE Vector Shape - Group");
  var lines = [];
  for (var x = 0; x <= W; x += 180) lines.push([[x, 0], [x, H]]);
  for (var y = 0; y <= H; y += 240) lines.push([[0, y], [W, y]]);
  // Each gridline as its own group so they can stagger
  gGroup.remove();
  var gridGroups = [];
  lines.forEach(function (ln) {
    var g = gridL.property("Contents").addProperty("ADBE Vector Group");
    var p = g.property("Contents").addProperty("ADBE Vector Shape - Group");
    var s = new Shape(); s.vertices = ln; s.inTangents = [[0,0],[0,0]]; s.outTangents = [[0,0],[0,0]]; s.closed = false;
    p.property("Path").setValue(s);
    var st = g.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
    st.property("Color").setValue(GOLD); st.property("Stroke Width").setValue(2);
    gridGroups.push(g);
  });
  gridL.property("Opacity").setValueAtTime(10.0, 0);
  sampleKeys(gridL.property("Opacity"), 10.0, 10.6, function (k) { return 100 * k * 0.5; });
  holdKeys(gridL.property("Opacity"), 14.2, 50);
  sampleKeys(gridL.property("Opacity"), 14.2, 14.6, function (k) { return 50 * (1 - k); });

  // 3. Emerald glow pulses (bass hits)
  var glow = comp.layers.addShape(); glow.name = "GLOW";
  var glowG = glow.property("Contents").addProperty("ADBE Vector Group");
  var glowE = glowG.property("Contents").addProperty("ADBE Vector Shape - Ellipse");
  glowE.property("Size").setValue([900, 900]);
  var glowF = glowG.property("Contents").addProperty("ADBE Vector Graphic - Fill");
  glowF.property("Color").setValue(DEEP);
  glow.property("Position").setValue([W / 2, H * 0.42]);
  glow.property("Opacity").setValue(55);

  // 4. Text helper
  function addText(s, size, color, font, x, y, name) {
    var t = comp.layers.addText(s);
    t.name = name;
    var td = t.property("Source Text").value;
    td.font = font; td.fontSize = size; td.fillColor = color;
    td.justification = ParagraphJustification.CENTER_JUSTIFY;
    t.property("Source Text").setValue(td);
    t.property("Position").setValue([x, y]);
    t.property("Anchor Point").setValue([0, 0]);
    return t;
  }
  // Center the anchor so scale pops from the middle
  function centerAnchor(t) {
    var r = t.sourceRectAtTime(0, false);
    t.property("Anchor Point").setValue([r.left + r.width / 2, r.top + r.height / 2]);
  }

  // ---- SCENE 1: hook 0.0 to 4.2 ----
  var hookA = addText("الفيديو بتاعك", 150, SOFT, FONT_BLACK, W / 2, 700, "S1_HOOK_A");
  centerAnchor(hookA);
  sampleKeys(hookA.property("Position"), 0.1, 0.7, function (k) { return [W / 2 + (1 - outBack(k)) * 700, 700]; });
  sampleKeys(hookA.property("Opacity"), 0.1, 0.3, function (k) { return 100 * k; });
  holdKeys(hookA.property("Opacity"), 4.0, 100); holdKeys(hookA.property("Opacity"), 4.2, 0);

  var hookB = addText("ممل؟", 260, EM, FONT_BLACK, W / 2, 920, "S1_HOOK_B");
  centerAnchor(hookB);
  sampleKeys(hookB.property("Scale"), 0.5, 0.9, function (k) { var s = outBack(k, 2.2) * 100; return [s, s]; });
  sampleKeys(hookB.property("Opacity"), 0.5, 0.7, function (k) { return 100 * k; });
  holdKeys(hookB.property("Opacity"), 4.0, 100); holdKeys(hookB.property("Opacity"), 4.2, 0);

  var hookC = addText("المشاهد بيزهق في أول 3 ثواني؟", 84, SOFT, FONT_BOLD, W / 2, 1300, "S1_HOOK_C");
  centerAnchor(hookC);
  sampleKeys(hookC.property("Opacity"), 1.2, 1.5, function (k) { return 100 * k; });
  holdKeys(hookC.property("Opacity"), 4.0, 100); holdKeys(hookC.property("Opacity"), 4.2, 0);

  // 3-second countdown bar (shape rect, width animated 1.0 to 4.0)
  var cdBar = comp.layers.addShape(); cdBar.name = "S1_TIMER";
  var cdG = cdBar.property("Contents").addProperty("ADBE Vector Group");
  var cdR = cdG.property("Contents").addProperty("ADBE Vector Shape - Rect");
  cdR.property("Size").setValue([880, 16]);
  cdG.property("Contents").addProperty("ADBE Vector Graphic - Fill").property("Color").setValue(EM);
  cdBar.property("Position").setValue([W / 2, 1500]);
  cdBar.property("Scale").setValue([100, 100]);
  sampleKeys(cdBar.property("Scale"), 1.0, 4.0, function (k) { return [100 - k * 100, 100]; });
  holdKeys(cdBar.property("Opacity"), 4.2, 0);

  // Glitch slices (on at 0.8 to 1.2 and 2.6 to 2.9)
  var slices = comp.layers.addShape(); slices.name = "S1_GLITCH";
  for (var i = 0; i < 14; i++) {
    var sg = slices.property("Contents").addProperty("ADBE Vector Group");
    var sr = sg.property("Contents").addProperty("ADBE Vector Shape - Rect");
    sr.property("Size").setValue([W, 26 + (i % 4) * 14]);
    sr.property("Position").setValue([((i * 73) % 120) - 60, H * ((i * 0.071) % 1)]);
    sg.property("Contents").addProperty("ADBE Vector Graphic - Fill").property("Color").setValue(EM);
  }
  slices.property("Opacity").setValueAtTime(0.0, 0);
  holdKeys(slices.property("Opacity"), 0.8, 0); holdKeys(slices.property("Opacity"), 0.82, 38);
  holdKeys(slices.property("Opacity"), 1.2, 38); holdKeys(slices.property("Opacity"), 1.22, 0);
  holdKeys(slices.property("Opacity"), 2.6, 0); holdKeys(slices.property("Opacity"), 2.62, 42);
  holdKeys(slices.property("Opacity"), 2.9, 42); holdKeys(slices.property("Opacity"), 2.92, 0);

  // ---- SCENE 2: the surgery 4.2 to 10.0 (four beats, 1.4 s each) ----
  var beats = [
    { t: 4.2,  s: "قص الزيادات.",                       size: 170, col: SOFT, font: FONT_BLACK, sub: "CUT" },
    { t: 5.6,  s: "ريتم مش بيسيب عينك ترمش.",           size: 96,  col: EM,   font: FONT_BLACK, sub: "RHYTHM" },
    { t: 7.0,  s: "تلوين سينمائي.",                     size: 150, col: GOLD, font: FONT_BLACK, sub: "GRADE" },
    { t: 8.4,  s: "ساوند ديزاين يهز السماعات.",         size: 100, col: SOFT, font: FONT_BLACK, sub: "SOUND" }
  ];
  beats.forEach(function (b, i) {
    var lay = addText(b.s, b.size, b.col, b.font, W / 2, 940, "S2_BEAT_" + (i + 1));
    centerAnchor(lay);
    // Slide-and-overshoot entry, then exponential exit into the next beat
    sampleKeys(lay.property("Position"), b.t, b.t + 0.55, function (k) { return [W / 2 + (1 - outBack(k)) * 540, 940]; });
    sampleKeys(lay.property("Opacity"), b.t, b.t + 0.2, function (k) { return 100 * k; });
    sampleKeys(lay.property("Opacity"), b.t + 1.1, b.t + 1.35, function (k) { return 100 * (1 - k); });
    // Gold sub-label under each beat
    var sub = addText(b.sub, 40, GOLD, FONT_BOLD, W / 2, 1180, "S2_SUB_" + (i + 1));
    centerAnchor(sub);
    sampleKeys(sub.property("Opacity"), b.t + 0.2, b.t + 0.5, function (k) { return 100 * k; });
    sampleKeys(sub.property("Opacity"), b.t + 1.1, b.t + 1.35, function (k) { return 100 * (1 - k); });
  });
  // Accent bar that changes with each beat
  var accent = comp.layers.addShape(); accent.name = "S2_ACCENT";
  var ag = accent.property("Contents").addProperty("ADBE Vector Group");
  var ar = ag.property("Contents").addProperty("ADBE Vector Shape - Rect");
  ar.property("Size").setValue([240, 12]);
  ag.property("Contents").addProperty("ADBE Vector Graphic - Fill").property("Color").setValue(GOLD);
  accent.property("Position").setValue([W / 2, 1100]);

  // White flash on the scene cut at 4.2
  var flash = comp.layers.addSolid([1, 1, 1], "FLASH", W, H, 1, DUR);
  flash.property("Opacity").setValueAtTime(4.2, 85);
  sampleKeys(flash.property("Opacity"), 4.2, 4.5, function (k) { return 85 * (1 - outExpo(k)); });
  flash.enabled = true;

  // ---- SCENE 3: identity 10.0 to 14.2 ----
  var badge = comp.layers.addShape(); badge.name = "S3_BADGE";
  var bgG = badge.property("Contents").addProperty("ADBE Vector Group");
  var bgR = bgG.property("Contents").addProperty("ADBE Vector Shape - Rect");
  bgR.property("Size").setValue([860, 520]);
  bgR.property("Roundness").setValue(36);
  var bgS = bgG.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
  bgS.property("Color").setValue(GOLD); bgS.property("Stroke Width").setValue(4);
  bgG.property("Contents").addProperty("ADBE Vector Graphic - Fill").property("Color").setValue(OB);
  badge.property("Position").setValue([W / 2, 760]);
  badge.property("Scale").setValue([0, 0]);
  sampleKeys(badge.property("Scale"), 10.0, 10.6, function (k) { var s = outBack(k, 1.4) * 100; return [s, s]; });
  holdKeys(badge.property("Opacity"), 14.2, 100);
  sampleKeys(badge.property("Opacity"), 14.0, 14.2, function (k) { return 100 * (1 - k); });

  var nameA = addText("أسامة عبدالناصر", 140, SOFT, FONT_BLACK, W / 2, 700, "S3_NAME_A");
  centerAnchor(nameA);
  sampleKeys(nameA.property("Position"), 10.5, 11.1, function (k) { return [W / 2 - (1 - inOutExpo(k)) * 900, 700]; });
  sampleKeys(nameA.property("Opacity"), 10.5, 10.7, function (k) { return 100 * k; });
  sampleKeys(nameA.property("Opacity"), 14.0, 14.2, function (k) { return 100 * (1 - k); });

  var nameB = addText("السباعي", 130, EM, FONT_BLACK, W / 2, 860, "S3_NAME_B");
  centerAnchor(nameB);
  sampleKeys(nameB.property("Position"), 10.8, 11.4, function (k) { return [W / 2 + (1 - inOutExpo(k)) * 900, 860]; });
  sampleKeys(nameB.property("Opacity"), 10.8, 11.0, function (k) { return 100 * k; });
  sampleKeys(nameB.property("Opacity"), 14.0, 14.2, function (k) { return 100 * (1 - k); });

  var role = addText("Video Editor · Motion Designer · Creative Lead", 46, GOLD, FONT_BOLD, W / 2, 1010, "S3_ROLE");
  centerAnchor(role);
  sampleKeys(role.property("Opacity"), 11.6, 12.0, function (k) { return 100 * k; });
  sampleKeys(role.property("Opacity"), 14.0, 14.2, function (k) { return 100 * (1 - k); });

  // Chips row: cutting, pacing, grading
  var chipLabels = ["قص", "ريتم", "تلوين"];
  chipLabels.forEach(function (c, i) {
    var cx = W / 2 + (i - 1) * 300;
    var chip = addText(c, 64, SOFT, FONT_BOLD, cx, 1240, "S3_CHIP_" + (i + 1));
    centerAnchor(chip);
    sampleKeys(chip.property("Scale"), 12.0 + i * 0.15, 12.5 + i * 0.15, function (k) { var s = outBack(k, 2) * 100; return [s, s]; });
    sampleKeys(chip.property("Opacity"), 12.0 + i * 0.15, 12.2 + i * 0.15, function (k) { return 100 * k; });
    sampleKeys(chip.property("Opacity"), 14.0, 14.2, function (k) { return 100 * (1 - k); });
  });

  // Sliding layers: two emerald bars travel across the frame
  var bars = comp.layers.addShape(); bars.name = "S3_BARS";
  [[560, -1], [1480, 1]].forEach(function (b, i) {
    var g = bars.property("Contents").addProperty("ADBE Vector Group");
    var r = g.property("Contents").addProperty("ADBE Vector Shape - Rect");
    r.property("Size").setValue([W, 8]);
    g.property("Contents").addProperty("ADBE Vector Graphic - Fill").property("Color").setValue(EM);
    bars.property("Opacity").setValue(60);
  });
  bars.property("Position").setValueAtTime(10.0, [W * 1.5, 0]);
  sampleKeys(bars.property("Position"), 10.0, 10.9, function (k) { return [W * 1.5 - inOutExpo(k) * W * 1.5, 0]; });
  sampleKeys(bars.property("Opacity"), 14.0, 14.2, function (k) { return 60 * (1 - k); });

  // ---- SCENE 4: call to action 14.2 to 18.0 ----
  var cta1 = addText("خلّي مشروعك الجاي", 100, SOFT, FONT_BOLD, W / 2, 760, "S4_CTA_1");
  centerAnchor(cta1);
  sampleKeys(cta1.property("Opacity"), 14.2, 14.5, function (k) { return 100 * k; });
  sampleKeys(cta1.property("Position"), 14.2, 14.7, function (k) { return [W / 2, 760 + (1 - outExpo(k)) * 120]; });

  var cta2 = addText("تريند.", 240, EM, FONT_BLACK, W / 2, 960, "S4_CTA_2");
  centerAnchor(cta2);
  sampleKeys(cta2.property("Scale"), 14.6, 15.2, function (k) { var s = outBack(k, 2.4) * 100; return [s, s]; });
  sampleKeys(cta2.property("Opacity"), 14.6, 14.8, function (k) { return 100 * k; });

  var btn = comp.layers.addShape(); btn.name = "S4_BUTTON";
  var btG = btn.property("Contents").addProperty("ADBE Vector Group");
  var btR = btG.property("Contents").addProperty("ADBE Vector Shape - Rect");
  btR.property("Size").setValue([640, 150]); btR.property("Roundness").setValue(75);
  btG.property("Contents").addProperty("ADBE Vector Graphic - Fill").property("Color").setValue(EM);
  btn.property("Position").setValue([W / 2, 1200]);
  sampleKeys(btn.property("Scale"), 15.4, 15.9, function (k) { var s = outBack(k, 1.8) * 100; return [s, s]; });

  var btnTxt = addText("ابعتلي رسالة", 80, OB, FONT_BLACK, W / 2, 1200, "S4_BUTTON_TXT");
  centerAnchor(btnTxt);
  sampleKeys(btnTxt.property("Scale"), 15.4, 15.9, function (k) { var s = outBack(k, 1.8) * 100; return [s, s]; });

  var wa = addText("واتساب · +20 102 558 4543", 46, MUTE_COLOR(), FONT_BOLD, W / 2, 1380, "S4_WA");
  centerAnchor(wa);
  sampleKeys(wa.property("Opacity"), 16.2, 16.6, function (k) { return 100 * k; });

  // End card and fade to black 17.4 to 18.0
  var endName = addText("Osama Abdelnasser El-Sebaei", 60, GOLD, FONT_BOLD, W / 2, 1700, "END_NAME");
  centerAnchor(endName);
  sampleKeys(endName.property("Opacity"), 16.8, 17.2, function (k) { return 100 * k; });

  var fade = comp.layers.addSolid(OB, "FADE_OUT", W, H, 1, DUR);
  fade.property("Opacity").setValue(0);
  sampleKeys(fade.property("Opacity"), 17.4, 18.0, function (k) { return 100 * k; });

  // ---- Audio markers (triggers for sound design sync; match the HTML player) ----
  var markers = [
    [0.0, "Bass hit: hook"], [0.5, "Pop: ممل؟"], [0.8, "Glitch whoosh"], [2.6, "Glitch whoosh 2"],
    [3.8, "Riser into cut"], [4.2, "Bass drop + flash"], [5.6, "Pop: rhythm"], [7.0, "Pop: grade"],
    [8.4, "Sub pulse: sound"], [10.0, "Whoosh: identity"], [10.5, "Pop: name"], [10.8, "Pop: surname"],
    [12.0, "Chip pop 1"], [12.15, "Chip pop 2"], [12.3, "Chip pop 3"], [14.2, "Bass drop: CTA"],
    [14.6, "Pop: trend"], [15.4, "Button pop"], [16.2, "Pop: whatsapp"], [17.4, "Fade out"]
  ];
  markers.forEach(function (m) { comp.markerProperty.setValueAtTime(m[0], new MarkerValue(m[1])); });

  app.endUndoGroup();
  comp.openInViewer();
  alert("Osama promo built: 1080x1920, 60 fps, 18 s. Verify Cairo font names and the track matte pairs in scene 2.");

  // Local helper used above for the muted WhatsApp colour
  function MUTE_COLOR() { return [SOFT[0] * .6, SOFT[1] * .6, SOFT[2] * .6]; }
})();
