# CapCut Adaptation: "Creation" (Late-Night Edit)
Author: Osama Abdelnasser
Reference analysis: Media ID 75210c83-3da1-5f16-b45b-dd6ccd793ced (about 43 s, 9:16 narrative, Arabic text overlays)
Adaptation: same shot structure and narrative beats, with CapCut as the featured editing software and a calmer, muted palette.

Note on the reference: the analysis of the source video identifies the on-screen software as Adobe Premiere Pro, not After Effects. This adaptation replaces that software with CapCut as requested.

## 1. Narrative Summary
A creator works alone at 3:00 AM editing a 30-second landscape video. Each export is labeled "final", and each version is rejected. A phone scroll at the end shows a viewer asking how it was made. The payoff is the finished sunrise piece, revealed as the clock fades into dawn.

## 2. Calm Color Specification

| Role | Name | Hex | Use |
|---|---|---|---|
| Night base | Charcoal Moss | #1C211C | Room walls, desk shadow |
| Deep ground | Obsidian Green | #0E120F | Screen background, letterbox |
| Muted accent | Sage Mist | #7D8F7A | Clock, UI highlights |
| Soft warm | Dusty Gold | #B39A6A | Text overlays, sunrise seed |
| Quiet white | Bone | #E9E4D8 | Text, screen content |
| Dawn (payoff only) | Faded Apricot | #D9A980 | Final sunrise tint |
| Muted violet (payoff only) | Dusk Plum | #6E5F7E | Sky gradient in final shot |

Rules: no saturation above roughly 35 percent in HSL except the payoff sunrise. No pure white or pure black.

Lighting:
- Desk lamp, warm 2700K, low intensity, from the left.
- Monitor as the main light source, 6500K, dimmed to 40 percent.
- Clock and wall in cool 4500K shadow.

Grading in CapCut:
- Adjust: contrast -10, saturation -18, highlights -8, shadows +6, temperature -4 for the night shots.
- Apply the filter "Calm Night" if available; otherwise build it from the adjust values above.
- Payoff shot: temperature +12, saturation +8, tint toward Faded Apricot.
- Export LUT (optional): save the grade as a .cube LUT from a reference still and apply at 60 percent strength.

## 3. CapCut Interface Setup
Verify menu names against the installed CapCut version; labels vary by release.

Project settings:
- Canvas: 9:16, 1080 x 1920.
- Frame rate: 30 fps (matches the reference pacing) or 60 fps for the scrub shots.
- Resolution: 1080p.

Timeline layout (top to bottom):
1. Video track 1: main footage and screen recordings.
2. Overlay track: Polaroid card, text overlays.
3. Text track: Arabic captions with sans-serif type.
4. Audio track A: room tone and clock tick.
5. Audio track B: keystrokes, mouse clicks, chime, music bed.

Keyframes:
- Scale and position keyframes for the slow push-ins on the desk and clock.
- Opacity keyframes for fades between the clock and the sunrise.
- Use ease-in-out curves for camera moves. Keep motion under about 4 percent of frame width per frame.

Transitions:
- Swipe up (screen recording beats), dissolve (clock to sunrise), and a short blur-zoom on the phone swipe.
- Keep transitions 8 to 12 frames unless a beat requires more.

Export:
- Format MP4, H.264, 1080 x 1920, 30 fps or 60 fps, bitrate about 16 Mbps, AAC audio at 48 kHz.

## 4. Shot-by-Shot Storyboard

| # | Time | Visual | Camera / Motion | Physical vs Screen UI | Text overlay | Audio |
|---|---|---|---|---|---|---|
| 1 | 0:00 to 0:02 | Analog clock at 3:00 on dark wall | Static, slow push-in 2 percent | Physical: clock on wall | "الساعة ٣ الفجر. كله نايم" | Clock tick, room tone |
| 2 | 0:02 to 0:04 | Polaroid drops onto desk, close-up of laptop with CapCut open | Handheld drift, rack focus to screen | Physical: Polaroid. Screen: CapCut timeline | "وأنا مستني ١%" | Soft drop, keystroke |
| 3 | 0:05 to 0:07 | CapCut export panel, progress bar near 98 percent | Slow zoom on screen | Screen: export progress | none | Mouse click, digital whirr |
| 4 | 0:08 to 0:10 | Swipe up reveals landscape video playing | Swipe transition, 10 frames | Screen: landscape clip | none | Swipe whoosh |
| 5 | 0:10 to 0:21 | Finder-style file list: "أول نسخة" (struck through), "تاني نسخة" (marked rejected), "فاينال", "فاينال ٢", "فاينال والله العظيم آخر مرة" | Slow vertical scroll, one stamp per version | Screen: file list. Physical: pen mark on printout optional | Stamps on each row | Click per row, keystroke |
| 6 | 0:22 to 0:25 | Dark desk, text card over the monitor glow | Static, hold | Physical: lamp, mug | "وفي نص ده كله، تسأل نفسك: هو في حد هياخد باله أصلاً؟" | Low drone, lamp hum |
| 7 | 0:26 to 0:32 | Phone on desk beside coffee cup, reels-style UI | Camera pan across landscape clip | Physical: phone, cup. Screen: reels | none | Ambient room, soft music bed in |
| 8 | 0:33 to 0:35 | Finger swipes back on phone | Macro close-up on finger | Physical: finger. Screen: video replay | "ده اتعمل إزاي؟" bubble | Pop notification chime |
| 9 | 0:36 to 0:43 | Finished sunrise landscape; clock fades into sunrise; CapCut export completes | Slow pull-back, dissolve from clock to sunrise | Screen: final render. Physical: clock | Closing title, Osama Abdelnasser | Music swell, sunrise pad, click |

Beat notes:
- Hook: first 2 seconds, clock alone with the time text.
- Pace: cuts every 2 to 4 seconds through the middle, then one long hold for the reflective beat (shot 6).
- Kinetic transitions: swipe (shot 4), blur-zoom (shot 7), dissolve (shot 9).
- Payoff: shot 9, the color shift from night to sunrise is the reward.

## 5. Sound Design and Foley Guide

| Cue | Time | Source | Level | Notes |
|---|---|---|---|---|
| Clock tick | 0:00 to 0:02 | Recorded or synth, 1 Hz | -24 dBFS | Continues under shot 1 only |
| Room tone | 0:00 to 0:43 | Quiet room recording | -40 dBFS | Continuous bed |
| Polaroid drop | 0:02 | Paper flick, soft thud | -18 dBFS | Single hit |
| Keystrokes | 0:02, 0:05, 0:10 to 0:21 | Mechanical keyboard, 8 to 12 per beat | -16 dBFS | Vary pitch by 5 percent to avoid repetition |
| Mouse click | 0:05, 0:10 to 0:21 | Single click, 15 ms | -14 dBFS | One per row in the file list |
| Export progress | 0:05 to 0:07 | Soft digital whirr | -22 dBFS | Ramp up to 98 percent |
| Swipe whoosh | 0:08 to 0:10 | Filtered noise sweep, 300 ms | -18 dBFS | Sync to swipe |
| Lamp hum | 0:22 to 0:25 | Low 60 Hz hum | -34 dBFS | Subtle |
| Phone ambience | 0:26 to 0:32 | Soft room, distant traffic | -30 dBFS | Optional |
| Notification pop | 0:33 | Short chime, 2 kHz | -16 dBFS | Single hit |
| Music bed | 0:26 to 0:43 | Minimal piano or pad, 70 BPM | -20 dBFS | Swell into payoff |
| Sunrise pad | 0:36 to 0:43 | Warm pad, slow attack | -18 dBFS | Resolve to a major chord |

Mix: dialogue-free. Keep room tone under the music at all times. Duck the music 3 dB under the chime and keystrokes.

## 6. Production Checklist
1. Build the 9:16 project in CapCut at 1080 x 1920.
2. Record or source the desk footage: clock, laptop, phone, mug, lamp.
3. Screen-record CapCut and the file list for shots 2 to 5.
4. Lay out the 5 audio tracks and place the cues from the table.
5. Apply the Calm Night grade and the payoff grade on shot 9.
6. Export 1080 x 1920 MP4 and check the timestamps against the storyboard.
