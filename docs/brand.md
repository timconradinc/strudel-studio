# Strudel Studio interface and brand

[Recreation guide](../README.md) · [Product brief](intent.md)

## Proposed workspace

Keep the transport visible while editing. On a wide screen, put the selected instrument beside the grid. On phones, open the instrument editor on demand and let players scroll through beat groups while row labels stay visible. Use the same underlying selection in both layouts.

```text
1 - Betty - Intro          Bar 1       Repeat 1 of 1
Play   Record   Click off   ♩ 120       Undo   Redo
             1 e & a   2 e & a   3 e & a   4 e & a
Kick         · · · ·   · · · ·   · · · ·   · · · ·
Snare        · · · ·   · · · ·   · · · ·   · · · ·
Hi-hat       · · · ·   · · · ·   · · · ·   · · · ·
Bass         · · · ·   · · · ·   · · · ·   · · · ·
Add instrument          Add empty bar   Duplicate bar
```

The sketch uses a sample name and tempo. Each dot is an empty step. Selecting Bass opens its pitch editor.

## Visual identity

### Fonts

From Google Fonts:

- **Headings and body**: Instrument Sans
- **Accent (a tagline or a quote)**: Instrument Serif
- **Code, numbers and identifiers**: JetBrains Mono

### Colors

The color scheme for this product:

- **Primary**: Sea Green `#06D6A0`, Midnight text
- **Secondary**: Marigold `#FFC145`, Midnight text
- **Tertiary**: Coral `#F78C6B`, Midnight text
- **Information**: Cerulean `#118AB2`, white text
- **Highlight or alert**: Raspberry `#EF476F`, white text
- **Ink on light backgrounds**: Midnight `#073B4C`
- **Ink on dark backgrounds**: Sea Mist `#CDD8DB`

Use Sea Green, Marigold and Coral when three things sit side by side, such as pipeline stages or chart series. Add Cerulean fourth and Raspberry fifth.

### Surfaces

- **Light mode**: page background `#F0F4F5`, white panels and cards
- **Dark mode**: page background `#04232E`, black panels and cards

Panels are rounded with no outline. Sea Green and Marigold are too bright for small text, so darken them for headings and body copy on light backgrounds and lighten them on dark ones.

### Avoid

Avoid borders on one edge of panels, or single-line borders at top of page.
Avoid over-use of gradient fills.

### Tone

Use short labels and plain, down-to-earth English. Avoid jargon, exclamation marks and inflated claims. Include the currency with any price.

## Sequencer

### Opening the studio

Reopen the last saved song directly. When there is no save, show Kick, Snare, Hi-hat and Bass in that order beside the 16-step grid. Leave all steps unlit until the user adds notes.

### Playback cues

Keep the “Click” control easy to reach on phones and larger screens. Show “Click off” by default. Keep the visual pulse active during playback in both states. Use a moving marker for the current step and a separate pulsing metronome icon for the beat. Group the starter loop’s 16 steps into four groups of four so each beat is easy to find. The two cues should remain distinct without color. For chained patterns, show the current segment label with a separate repeat count such as “2 of 3”.

### Drum input

Use matching instrument names on pads and grid rows. Show recorded hits the same way as hits entered by tapping a step.

Label the recording toggle “Snap to grid” and show it as on by default. When it is off, show where each recorded hit falls between steps.

Show “1 2 3 4” during the count-in. Highlight each beat in time with its audible click, even when “Click off” is shown. Then show “Recording” on the next downbeat.

When the last bar ends, switch “Recording” to “Playing” as the playhead returns to the first step.

Show the selected mode beside Record before the count-in. Pair “Overdub” with “Add hits” and “Replace” with “Record a new take”.

### Extending a pattern

Use “Add empty bar” and “Duplicate bar” for the two actions. Clearly mark the current bar so users can see which one they will copy.

### Bass editor

Offer “Scale grid” and “Piano roll” with “Scale grid” selected by default. Keep time running left to right and pitch increasing from bottom to top in both views.

Show the musical name first, followed by a short mood cue. For example, a funk preset might suggest “Minor pentatonic — Punchy”. Describe the feel in the context of the style.

### Undo and redo

Keep “Undo” and “Redo” together. Disable each control when there is no change available in that direction.

### Copy and paste

Use Command+C and Command+V on macOS, Ctrl+C and Ctrl+V on other desktops, and long-press menus on touchscreens. Show what will be pasted, such as “Paste track” or “Paste effect”. Offer Paste only at compatible destinations.

### Reusing a selection

Put “Copy”, “Copy to new song” and “Copy Strudel code” together in the selection menu. Show “Paste recent” at compatible destinations and identify entries by source song and part. Confirm code copies with “Strudel code copied”.

## Songs and arrangements

### Local saves

Show “Saving…” while writing changes and “Saved on this device” after success. If saving fails, show “Couldn’t save” and offer “Retry”. Group “Save a copy” and “Import save” with the song controls.

### Segment labels

Use the song number, first name and musical role in that order, separated by spaced hyphens. Keep the shared prefix visible as playback moves between segments.

- `1 - Betty - Intro`
- `1 - Betty - Verse`
- `1 - Betty - Chorus`

Place “Rename” and “Generate another name” beside the song name. Keep these actions separate from “Randomize song” so users can change the name without changing the music.

### Repeated segments

Mark linked occurrences with a link icon and a count such as “Linked · 3 uses”. Offer “Make independent” on the selected occurrence. Keep the song name and musical role unchanged.

### Arrangement views

Offer “Timeline” and “Playlist” in the arrangement controls. Show segments from left to right in Timeline and top to bottom in Playlist. Keep the selected segment visible when switching views. Show repeat counts and distinguish the playing segment from the selected one in both views.

### Playback loops

Use the same Loop menu in Timeline and Playlist. Offer “Off”, “Current segment”, “Selected segments” and “Entire song”. Mark the loop range separately from the moving playhead. Disable “Selected segments” when nothing is selected.

### Arrangement templates

Offer “Choose template” and “Generate structure” beside the arrangement. Preview section names and repeat counts in order. Keep “Generate structure” distinct from “Randomize song” so players can change the arrangement while keeping the song type.

## Sound and performance

### Adding instruments

Offer “Library”, “Import sample” and “Record sample” under “Add instrument”. Use “Record sample” for microphone audio and “Record pads” for a live drum performance. Let users listen to a recording before choosing “Use sample” or “Try again”.

### Sample editor

Show Trim, Volume and Speed alongside the waveform. Put Reverse, Pitch, Fade in, Fade out and Loop under “More tools”. Offer “Slice to pads” with a preview so players can hear each slice before assigning it.

In “Slice to pads”, offer “Detect hits”, “Equal sections” and “Manual”. Show the cuts on the waveform. Let players drag a cut to adjust it and tap a slice to hear it.

### Synth controls and automation

Keep Volume and Pan in the same place. Tailor the remaining touch-friendly knobs and sliders to the instrument. For example, show Tune, Punch and Decay for a kick drum, or Cutoff, Resonance and Drive for a bass synth. Show each control’s name and value. Use “Record moves” to capture a performance. Let players select a control to see its curve, draw changes or adjust recorded points. Keep the curve editor closed until requested.

### Mixing and effects

Keep Volume, Pan and Presets easy to reach on each instrument. Expand “Effects” to see the chain in processing order and adjust or bypass each effect. Mark automated controls and show their changes against the beat grid.

### Custom presets

Offer “Save preset” in the instrument panel. Show “Includes sound, knob settings and effects. Automation stays with this song.” Let players name the preset and find it under “My presets” alongside the built-in choices.

### Mixer

Let users collapse the mixer to make room for the sequencer. Show a volume fader, pan, mute, solo and a level meter for each track. Label groups by name and keep the Master fader and output meter easy to find.

Start with groups such as Drums, Bass and Synths as instruments are added. Let users rename groups, reorder them and move tracks between groups.

## Generation controls

### Song types

Label the song-wide genre selector “Song type”. Use the same names in Explore and show the resulting song type after randomization. Keep section names such as Intro and Verse separate from the song type.

### Style changes and randomization

After a style change, play the adapted bassline and offer “Keep” and “Restore original”.

Label the actions “Randomize segment” and “Randomize song”. Highlight the selected segment and show which elements are locked before a roll. Show one genre selector and its lock in the song controls. Show the current genre by name, such as Reggae, Rock or Country. Segment controls inherit the song genre.

### Song length

Offer Auto, Short (30 seconds), Standard (3 minutes), Extended (6 minutes) and Custom. Explain Auto as “Use arrangement length”. Let players enter minutes and seconds for Custom. Show the resulting duration beside the target.

### Musical complexity

Show three sliders under “Complexity” — Rhythm, Melody and Harmony. Label the ends “Simple” and “Complex”. Offer “Reset to song type” to restore the genre defaults.

### Random seeds

Show the current seed alongside the randomization controls. Offer “Copy seed” and “Reuse seed”. Let players type or paste a number. Explain that matching the original result requires the same settings and starting material.

### Variation

Label the slider “Variation” with endpoints “Subtle” and “Regenerate”. Show the selected scope and locks beside it. Moving the slider sets how much the next roll can change. Generate previews with “Randomize segment” or “Randomize song”. Commit a preview with “Apply”.

### Comparing variations

Keep “Original” available alongside the variations. Clearly mark which version is playing. Offer “Play”, “Favorite”, “Copy” and “Apply” for each variation. Keep Undo and Redo within reach. Copy creates an editable version without replacing the original.

## Exchange and learning

### Strudel code

Offer a “Code” view that users can open while composing. Use JetBrains Mono and label the initial preview “Read only”. Keep “Copy code” and “Export” available beside the preview.

Open “Paste Strudel code” in a separate input. If any line is invalid or unsupported, disable Import, highlight the offending lines and explain how to correct them. Keep the input editable. Show a preview only after the entire input passes validation. Offer “New song”, “Insert into current song” and “Replace selected segment”. Show the insertion point or the segment being replaced before confirmation. Disable replacement when no segment is selected. Offer “Import” and “Cancel”.

### Audio export

Offer “Full mix” and “Individual tracks” under “Export audio”. For the full mix, offer WAV and MP3. Keep “Export code” separate. Name track files with the track number and instrument name so repeated instruments are easy to distinguish.

### MIDI

Keep “Import MIDI” and “Export MIDI” separate from audio and project files. Show the active controller by name. For “MIDI Learn”, have the player select an on-screen control and turn a physical knob. Show the assignment and offer “Remove mapping”.

### Learning mode

Offer “Learn” without opening lessons automatically. Make control tips available by touch and keyboard as well as hover. Show one task at a time and keep “Exit lesson” visible. In code lessons, highlight the edited step and the matching code together.

### Example library

Use one “Explore” button to open the library. Keep search, “Favorites” and “Recently played” easy to reach. Offer filters for genre, technique and difficulty. Organize examples under “Classical”, “Genres” and “Techniques”. Label each study by the technique it demonstrates. Offer “Play”, “Remix” and “Show guide” for every example. Follow the active section during playback. Pair a repeat count such as “Opening theme · 2 of 3” with a listening prompt such as “Can you hear where the melody starts again?”
