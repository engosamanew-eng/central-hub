// The Scale Paradox / Structural Containment System - After Effects ExtendScript
// Author: Osama Abdelnasser. Builds a 40 s, 60 fps, 3840x2160 comp with shape layers, 3D camera nulls, Bezier easing and exact palette.
// Run via File > Scripts > Run Script File. Requires an open project (or creates one).
(function () {
  app.beginUndoGroup("Scale Paradox Build");

  var FPS = 60, DUR = 40, W = 3840, H = 2160;
  var BLACK = [3/255, 5/255, 4/255];
  var EMERALD = [0, 233/255, 154/255];
  var DEEP = [6/255, 61/255, 45/255];
  var GOLD = [201/255, 162/255, 74/255];
  var WHITE = [232/255, 255/255, 247/255];

  function f2t(f) { return f / FPS; }
  function bez(prop, frame, val, inH, outH) {
    // Bezier easing: influence/speed in/out per keyframe (Bezier 0.42,0,0.58,1 approximation)
    var kIdx = prop.addKey(f2t(frame));
    prop.setValueAtKey(kIdx, val);
    var ease = new KeyframeEase(0.33, 33);
    prop.setTemporalEaseAtKey(kIdx, [ease], [ease]);
    return kIdx;
  }
  function easeInOut(prop, frames) {
    for (var i = 1; i <= prop.numKeys; i++) {
      var e = new KeyframeEase(0.33, 33);
      prop.setTemporalEaseAtKey(i, [e], [e]);
    }
  }
  function hexEq(c) { return [c[0], c[1], c[2]]; }

  var proj = app.project ? app.project : app.newProject();
  var comp = proj.items.addComp("Scale Paradox", W, H, 1, DUR, FPS);
  comp.bgColor = BLACK;
  comp.displayStartTime = 0;

  // Camera with null parent for 3D push/pull
  var camNull = comp.layers.addNull(DUR);
  camNull.name = "CAM_NULL";
  camNull.threeDLayer = true;
  camNull.position.setValue([W/2, H/2, 0]);
  var cam = comp.layers.addCamera("CAM_MAIN", [W/2, H/2]);
  cam.parent = camNull;
  cam.property("Point of Interest").setValue([W/2, H/2, 0]);
  cam.property("Zoom").setValue(2400);

  // Nucleus (emerald ellipse)
  var nuc = comp.layers.addShape();
  nuc.name = "NUCLEUS";
  nuc.threeDLayer = true;
  var nucG = nuc.property("Contents").addProperty("ADBE Vector Group");
  var nucE = nucG.property("Contents").addProperty("ADBE Vector Shape - Ellipse");
  nucE.property("Size").setValue([240, 240]);
  var nucF = nucG.property("Contents").addProperty("ADBE Vector Graphic - Fill");
  nucF.property("Color").setValue(EMERALD);
  nuc.property("Position").setValue([W/2, H/2, 0]);
  nuc.property("Scale").setValue([100, 100, 100]);
  nuc.property("Scale").setValueAtTime(f2t(0), [60, 60, 100]);
  nuc.property("Scale").setValueAtTime(f2t(360), [100, 100, 100]);
  easeInOut(nuc.property("Scale"));

  // Gold filament (single persistent shape layer, trim path tension)
  var fil = comp.layers.addShape();
  fil.name = "GOLD_FILAMENT";
  fil.threeDLayer = true;
  var filG = fil.property("Contents").addProperty("ADBE Vector Group");
  var filPath = filG.property("Contents").addProperty("ADBE Vector Shape - Group");
  var s = new Shape();
  s.vertices = [[W/2, H/2], [W/2 + 600, H/2 - 400], [W/2 - 600, H/2 + 400]];
  s.closed = false;
  filPath.property("Path").setValue(s);
  var stroke = filG.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
  stroke.property("Color").setValue(GOLD);
  stroke.property("Stroke Width").setValue(6);
  var trim = filG.property("Contents").addProperty("ADBE Vector Filter - Trim");
  trim.property("End").setValueAtTime(f2t(120), 0);
  trim.property("End").setValueAtTime(f2t(300), 30);
  trim.property("End").setValueAtTime(f2t(840), 35);
  trim.property("End").setValueAtTime(f2t(1320), 50);
  trim.property("End").setValueAtTime(f2t(1800), 90);
  trim.property("End").setValueAtTime(f2t(2160), 40);
  easeInOut(trim.property("End"));

  // Lattice (grid of rectangles) for shots 02 to 05
  var lat = comp.layers.addShape();
  lat.name = "LATTICE";
  lat.threeDLayer = true;
  var latG = lat.property("Contents").addProperty("ADBE Vector Group");
  var latR = latG.property("Contents").addProperty("ADBE Vector Shape - Rect");
  latR.property("Size").setValue([360, 360]);
  var latS = latG.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
  latS.property("Color").setValue(DEEP);
  latS.property("Stroke Width").setValue(3);
  lat.property("Opacity").setValueAtTime(f2t(840), 0);
  lat.property("Opacity").setValueAtTime(f2t(1320), 100);
  easeInOut(lat.property("Opacity"));

  // Haze / black ground
  var bg = comp.layers.addSolid(BLACK, "GROUND", W, H, 1, DUR);
  bg.moveToEnd();

  // Shot-based camera pulls (Z push via CAM_NULL)
  var zp = camNull.property("Position");
  zp.setValueAtTime(f2t(360), [W/2, H/2, 0]);
  zp.setValueAtTime(f2t(840), [W/2, H/2, -1200]);
  zp.setValueAtTime(f2t(1320), [W/2, H/2, -2600]);
  zp.setValueAtTime(f2t(1800), [W/2, H/2, -1400]);
  zp.setValueAtTime(f2t(2160), [W/2, H/2, -400]);
  easeInOut(zp);

  // Title text layers (Soft White / Warm Gold)
  function addText(txt, size, color, startF, endF, y) {
    var t = comp.layers.addText(txt);
    t.name = "TXT_" + txt.substring(0, 12);
    var sd = t.property("Source Text").value;
    sd.fontSize = size; sd.fillColor = color; sd.justification = ParagraphJustification.CENTER_JUSTIFY;
    t.property("Source Text").setValue(sd);
    t.property("Position").setValue([W/2, y, 0]);
    t.threeDLayer = true;
    t.startTime = f2t(startF);
    t.property("Opacity").setValueAtTime(f2t(startF), 0);
    t.property("Opacity").setValueAtTime(f2t(startF + 40), 100);
    easeInOut(t.property("Opacity"));
    return t;
  }
  addText("THE SCALE PARADOX", 180, WHITE, 2220, DUR, H/2 - 40);
  addText("Structural Containment System", 64, GOLD, 2280, DUR, H/2 + 110);
  addText("Osama Abdelnasser", 48, WHITE, 2340, DUR, H/2 + 260);

  // Audio cue markers (comp markers at SFX times)
  var cues = [[0,"Drone 41.2Hz"],[2,"Tick 2000Hz"],[5,"Sweep 220-880 + thud"],[6,"Drone 61.7Hz"],[14,"Lock click 1200Hz"],[16,"Emerald pad"],[21,"Snap burst"],[23,"Lock clicks x6"],[29.5,"Sub drop"],[30,"Sealed resonance 82.4Hz"],[35,"Release whoosh"],[37,"Title chime E4"]];
  for (var i = 0; i < cues.length; i++) {
    var mk = new MarkerValue(cues[i][1]);
    comp.markerProperty.setValueAtTime(cues[i][0], mk);
  }

  comp.openInViewer();
  app.endUndoGroup();
  alert("Scale Paradox comp built: 3840x2160, 60 fps, 40 s. Review CAM_NULL and filament Trim keyframes.");
})();
