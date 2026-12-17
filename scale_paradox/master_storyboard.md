# The Scale Paradox / Structural Containment System
Master Technical Storyboard and Art Direction Document
Author: Osama Abdelnasser
Runtime: 40.000 seconds | Frame rate: 60 fps | Total frames: 2400 (frames 0 to 2399)
Format: 16:9 master (3840 x 2160), with 1:1 and 9:16 reframes derived from the master

## 1. Executive Art Direction

### 1.1 Concept
A single emerald nucleus is held inside a lattice of structural filament. The viewer is shown that
the lattice does not shrink to contain the nucleus; the nucleus is the thing that grows, and the
container is what scales the perception. The gold filament is the only persistent element across
all shots: it never resets, it only changes tension. Every cut is caused by a physical event in
the previous shot (a tension release, a snap, a sag, a lock), never by an arbitrary dissolve.

### 1.2 Color Bible
| Role            | Name            | Hex       | Usage                                              |
|-----------------|-----------------|-----------|----------------------------------------------------|
| Ground          | Obsidian Black  | #030504   | Background, all void space, vignette base          |
| Primary Accent  | Emerald Green   | #00E99A   | Nucleus glow, active filament highlights           |
| Secondary       | Deep Emerald    | #063D2D   | Lattice body, volumetric haze, shadow tint         |
| Structure       | Warm Gold       | #C9A24A   | Persistent gold filament (never changes hue)       |
| Text / Highlight| Soft White      | #E8FFF7   | Title, credits, specular highlights               |

Rules: no pure #FFFFFF, no pure #000000. Gold is reserved for filament and the final reveal rule line.
Emerald glow never exceeds 35 percent opacity over Obsidian Black in lattice shots.

### 1.3 Light and Material
- Key: single soft area light, 45 degrees high, Emerald tint at 15 percent saturation.
- Rim: thin cool Soft White edge light on lattice members, 1 to 2 px at 4K.
- Filament: emissive gold, 0.6 to 1.0 intensity, with a 6 frame bloom at cut points.
- Haze: Deep Emerald particulate, 3 to 5 percent density, drifting upward at 0.4 units per second.

### 1.4 Typography
- Title: geometric sans, uppercase, tracking 180, Soft White.
- Subtitle: same family, lowercase, tracking 60, Warm Gold at 80 percent.
- Credit line: "Osama Abdelnasser", Soft White at 70 percent opacity.

## 2. Shot-by-Shot Breakdown

Timestamps are in seconds and frames at 60 fps. Focal lengths are for a full-frame equivalent sensor.

### SHOT 01 | 0.000 to 6.000 s (frames 0 to 359) | Ignition
- Camera framing: extreme macro, nucleus centered, 0 percent headroom.
- Focal length: 100 mm macro equivalent, f/2.8 look.
- Lens motion: slow push-in, 100 percent to 104 percent scale over shot, ease-in only.
- Subject action: a single emerald point brightens from 0 to full intensity between frames 60 and 240.
- Persistent gold filament state: one filament segment, 0.2 units long, emerging from nucleus at frame 120, tension 0.0.
- Transition trigger: at frame 300 the nucleus emits a pulse that causes the filament to pull taut, which releases the cut to Shot 02.
- Audio and SFX:
  - 0.000 s: room tone at -60 dBFS, sub drone 41.2 Hz (E1), fades in to -32 dBFS by 2.0 s.
  - 2.000 s: soft tick at 2000 Hz, 8 ms, -24 dBFS.
  - 5.000 s: rising sine sweep 220 Hz to 880 Hz over 0.6 s, -20 dBFS.
  - 5.000 s: shot cut hit, low thud 60 Hz, 120 ms, -14 dBFS.

### SHOT 02 | 6.000 to 14.000 s (frames 360 to 839) | Expansion
- Camera framing: medium close-up, nucleus at lower third.
- Focal length: 50 mm.
- Lens motion: dolly pull-back, scale 100 percent to 40 percent, ease-in-out (Bezier 0.42, 0, 0.58, 1).
- Subject action: filament grows outward from nucleus, branching into 6 members by frame 600, 12 by frame 780.
- Persistent gold filament state: 12 members, tension 0.35, gold at full emissive intensity.
- Transition trigger: frame 840 a member locks to a lattice node, which stops growth and triggers the next cut.
- Audio and SFX:
  - 6.000 s: sub drone steps up to 61.7 Hz (B1), 1.0 s glide.
  - 6.500 to 8.000 s: granular shimmer, filtered noise 4 kHz to 9 kHz, -30 dBFS, panned left to right.
  - 9.000 s, 10.500 s, 12.000 s: metallic ticks at 1800 Hz, 2400 Hz, 3000 Hz, 10 ms each.
  - 14.000 s: lock click, 1200 Hz square, 30 ms, -18 dBFS.

### SHOT 03 | 14.000 to 22.000 s (frames 840 to 1319) | The Scale Paradox
- Camera framing: wide, lattice occupies full frame, nucleus is 2 percent of frame height.
- Focal length: 24 mm.
- Lens motion: slow orbit, 35 degrees around the Y axis over the shot, linear ease for constant apparent speed.
- Subject action: a single lattice cell is duplicated in a repeating grid. Each cell is identical in
  proportion to the nucleus, which makes the grid appear to expand as the camera pulls back.
- Persistent gold filament state: filament runs through all cells as one continuous path, tension 0.5.
- Transition trigger: frame 1320, the orbit reaches its end angle and the outer filament snaps at the
  top edge of frame, releasing tension and causing the cut to Shot 04.
- Audio and SFX:
  - 14.000 s: low pulse at 55 Hz, 0.25 s interval, -26 dBFS.
  - 16.000 to 20.000 s: swept chord, Emerald voice pad (E2, B2, E3), slow LFO 0.1 Hz.
  - 21.000 s: snap SFX, white noise burst 30 ms with 2 kHz resonant peak, -12 dBFS.
  - 21.000 s to 22.000 s: silence with room tone only.

### SHOT 04 | 22.000 to 30.000 s (frames 1320 to 1799) | Containment
- Camera framing: medium wide, nucleus centered, lattice closing in from all sides.
- Focal length: 35 mm.
- Lens motion: dolly in, scale 60 percent to 100 percent, ease-out (Bezier 0, 0, 0.2, 1).
- Subject action: lattice members slide inward and lock around the nucleus, one by one, at 0.25 s intervals.
- Persistent gold filament state: forms a closed loop around the nucleus, tension 0.9, bloom at lock points.
- Transition trigger: frame 1800, the last member locks, producing a sealed loop that causes the
  void to darken and the cut to Shot 05.
- Audio and SFX:
  - 22.000 s: pad swells to full level, -18 dBFS.
  - 23.000 to 29.000 s: 6 lock clicks at 0.25 s intervals, alternating 1200 Hz and 1600 Hz, 25 ms each.
  - 29.500 s: sub drop from 61.7 Hz to 41.2 Hz over 0.5 s.
  - 30.000 s: sealed resonance, 82.4 Hz with 2 second decay, -16 dBFS.

### SHOT 05 | 30.000 to 36.000 s (frames 1800 to 2159) | Inversion
- Camera framing: close-up on nucleus, lattice visible as soft out-of-focus structure.
- Focal length: 85 mm, shallow depth of field, f/1.8 look.
- Lens motion: static, then 2 percent push-in with ease-in-out.
- Subject action: nucleus expands to fill the sealed loop while the loop thins. The nucleus is now the
  primary object; the lattice reads as the container, inverted from Shot 01.
- Persistent gold filament state: loop thins from 0.9 to 0.4 tension, gold becomes a rim light on the nucleus.
- Transition trigger: frame 2160, the nucleus reaches full extent and the loop releases, the gold
  filament holds as a single contour line that becomes the title rule for Shot 06.
- Audio and SFX:
  - 30.000 s: Emerald voice pad resolves to E major triad, -16 dBFS.
  - 31.000 to 35.000 s: harmonic bloom, partials at 1x, 2x, 3x of 82.4 Hz with rising amplitude.
  - 35.000 s: release whoosh, pink noise 300 ms, high-pass 800 Hz.

### SHOT 06 | 36.000 to 40.000 s (frames 2160 to 2399) | Final Reveal
- Camera framing: centered, 16:9, title locked in optical center.
- Focal length: 50 mm.
- Lens motion: slow pull-back 102 percent to 100 percent, ease-out.
- Subject action: the gold contour line draws left to right under the title over 1.2 s. The title
  "THE SCALE PARADOX" fades in at frame 2220 (Soft White, 100 percent). The subtitle
  "Structural Containment System" fades in at frame 2280. The credit "Osama Abdelnasser" fades in at frame 2340.
- Persistent gold filament state: contour line settles at 0.4 tension, holds to end.
- Transition trigger: none. The sequence ends on a held frame at frame 2399.
- Audio and SFX:
  - 36.000 s: sub drone resolves to 41.2 Hz, -28 dBFS.
  - 36.000 to 37.200 s: gold line draw SFX, filtered saw sweep 400 Hz to 2400 Hz.
  - 37.000 s: title hit, soft low chime at E4 with 3 second decay, -18 dBFS.
  - 38.000 s, 39.000 s: subtitle and credit tones at -22 dBFS.
  - 39.600 to 40.000 s: fade to room tone, -60 dBFS.

## 3. 60 fps Pacing Guide

- Master timebase: 60 fps. All keyframes must land on whole frames.
- Shot length table: 6.0 s, 8.0 s, 8.0 s, 8.0 s, 6.0 s, 4.0 s (total 40.0 s).
- Motion speed limits: no element moves more than 4 percent of frame width per frame during any
  push or pull. This prevents strobing and keeps motion smooth at 60 fps.
- Easing policy: default ease is Bezier (0.42, 0, 0.58, 1). Entrances use Bezier (0, 0, 0.2, 1).
  Exits use Bezier (0.4, 0, 1, 1). Linear is allowed only for orbits.
- Cut policy: cuts occur on a frame where the gold filament is at peak bloom (within 2 frames).
- Motion blur: shutter angle 180 degrees (0.5 of frame interval) for all camera moves.
- Frame-accurate check: each shot boundary is listed above in frame numbers. Verify in the player
  by scrubbing to each boundary.
- Playback target: 60 fps on desktop browsers. The web player targets 16.67 ms per frame.

## 4. Deliverable Map

| File                          | Purpose                                               |
|-------------------------------|-------------------------------------------------------|
| master_storyboard.md          | This document (source of truth)                       |
| scale_paradox_player.html     | Browser preview with canvas animation and Web Audio   |
| scale_paradox_ae.jsx          | After Effects ExtendScript, shape layers and 3D nulls |

## 5. Approval Record
Concept approved by Osama Abdelnasser. Production order: "'(/' 'D*FAJ0" (begin execution).
