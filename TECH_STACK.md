# Strudel Studio technical design

[Recreation guide](README.md) · [Product requirements](docs/intent.md) · [Acceptance checks](docs/acceptance.md)

Godot is the chosen engine. Target desktop browsers and phones. The exact engine version, phone delivery method and third-party libraries remain open. The architecture below is proposed and has not been tested on devices.

## Shared project model

| Record | Data and ownership |
| --- | --- |
| Song | Stable ID, display number and name, tempo, meter, genre, scale, tracks, segments, arrangement and generation settings |
| Track | Instrument, mixer group, effects and parameter IDs |
| Segment | Musical role, bar count, events by track and automation curves |
| Occurrence | Reference to a segment, position in the arrangement and repeat count |
| Event | Track ID, onset, duration, pitch or pad, velocity and any off-grid offset |
| Asset | Stable reference to a built-in sound or locally stored sample |

Use one editable song model. A segment contains the pattern being edited. Its occurrences determine when that pattern plays. Keep the current selection, play position and temporary previews separate from saved music.

An edit updates the model once. Refresh the grid, arrangement and code preview from that version and schedule an autosave. Playback reads a consistent snapshot. Previewing a variation or validating an import leaves the committed model and history intact.

## Timing reference

For the initial 4/4 grid, each step lasts 15 divided by BPM seconds. At 120 BPM, a step spans 125 ms and a bar spans two seconds. Use musical positions for stored events and convert to elapsed time for playback. Derive visual position from the audio clock so display refreshes never advance the beat.

## Transport and editing

### Startup

Restore the last active local project on launch. With no save, initialize one 16-step bar in 4/4 with Kick, Snare, Hi-hat and Bass tracks. Assign playable sounds and leave all event lists empty. If a save exists but cannot be read, preserve it and report the error.

### Proposed playback design

Use one musical clock for drums, bass, recording, the click track and visual feedback. Track sequencer steps separately from metronome beats so the playhead can advance several times per click. For the 16-step starter loop in 4/4, pulse on steps 1, 5, 9 and 13, then wrap from step 16 to step 1. Start with click audio disabled. The toggle should affect only the sound, leaving the visual pulse and playback position unchanged.

### Pattern editing

Keep bars within a pattern separate from the chain of patterns. An empty bar has no notes or drum hits. Duplicate the current bar’s events into an independent copy so later edits affect only the selected bar.

### Drum input

Use one set of drum events for grid edits, pad recordings and playback. Editing a recorded hit updates the event that plays on the next pass.

With snapping on by default, place each recorded hit on the nearest step, including across the loop boundary. With snapping off, retain the timing offset from the grid and use it during playback.

Use the musical clock to count four beats at the current tempo after Record is pressed. Sound one click per count-in beat regardless of the playback click setting. On the following downbeat, start capture and use the existing click setting. Avoid doubling clicks when the click track is on.

Capture one complete pattern, including every bar. At the loop boundary, stop accepting recorded hits before processing the first step of playback. Keep the clock running so the result plays immediately without another count-in.

Use the same four-beat count-in and single pass for both modes. Overdub combines new hits with existing hits. Replace uses the new take in place of the previous one.

### Bass editor

Store bass notes by pitch and timing, independently of the visible rows. Filter rows by the selected scale in the default view and show every semitone in the piano roll. Switching views must preserve all notes, including pitches outside the scale.

### Proposed scale suggestions

Give each style a suggested scale and short mood cues for its scale choices. Keep the musical scale separate from its description so different styles can describe the same scale differently. Use the suggested scale to initialize the grid for a new pattern.

### Proposed edit history

Keep grid edits and completed recording passes in one chronological history. Treat each pass as one action. Undo restores the pattern before the pass, including any hits removed by Replace. Redo restores the recorded result. A new edit after Undo clears the redo history.

## Project storage and arrangement

### Proposed song naming

Assign a song number and randomly select a first name from a curated 1900–1950 name list when creating a song. Store both on the song. Build each segment label from those values and its musical role. Keep identifiers separate from display labels so repeated verses and duplicate first names are safe. Preserve the name when randomizing music.

Both custom renaming and name generation update only the shared song name. When generating another name, exclude the current name from the draw. Refresh all segment labels without changing the song number, segment roles or music.

### Proposed local storage

Use a versioned project format for device autosaves and manually saved copies. Include song identity, genre, tempo, instruments, note events, timing offsets, locks, segment links, order and repeat counts. Restore the last successful save if a write fails.

Validate the file before import. Open a valid import as a separate local project without overwriting the current song. If validation fails, leave the current project untouched. Check save, reopen and import on web and phone using a song with linked repeats and an independent variation.

### Linked segments

Repeated occurrences reference the same segment by default. Link by segment ID, never by role or label. To make one occurrence independent, copy the segment and redirect only that occurrence. For a counted repeat, split the run around the selected occurrence while preserving playback order. Duplicating a bar still creates an independent bar.

For single-segment randomization, automatically make the selected occurrence independent before applying changes. Undo restores both the music and the original link in one step.

### Arrangement views

Render the horizontal timeline and vertical playlist from one ordered set of segment occurrences. Both views use the same reorder and repeat-count operations. Switching views preserves the selected occurrence, links, undo history and playback position.

### Playback loops

Keep loop mode shared across arrangement views. Follow repeat counts inside the active range before wrapping. With looping off, stop after the final repeat of the last segment. For selected segments, play selected occurrences in arrangement order. Looping applies to playback only. Recording still ends after one pattern pass, then playback resumes from the start of the recorded pattern.

### Proposed copy and paste behavior

Use a shared in-app clipboard for notes, drum hits, bars, segments, instruments, effects, automation and tracks. Preserve relative timing when pasting multiple events. Give copied tracks independent instruments and effects, remapping automation to the copied controls. Reuse source audio without sharing editable sample settings. Treat each paste as one undoable action. Test that editing a pasted track leaves the original unchanged.

### Persistent clipboard and selected code

Save a small history of self-contained selections locally, including required instruments, effects and sample references. Keep referenced audio available across restarts. For “Copy to new song”, create an independent project, preserve relative timing, start the selection at the first beat and assign a new song identity. Verify that the original remains unchanged.

Generate selected Strudel code with the same exporter as the live preview. Include required musical settings and definitions, omit unrelated tracks and write plain text to the system clipboard. Flag unavailable local samples. Keep the internal musical clipboard intact. Use the separate import flow for pasted code.

## Sound engine

### Proposed instrument sources

Reference built-in instruments by stable ID. Copy imported and recorded audio into local project storage and include it in saved project copies so an import can restore the sounds. Test the round trip on a second device.

Request microphone access only when the user chooses to record a sample. Stop capture when recording ends or is cancelled. If access is denied, keep the library and file import available.

Before Strudel export, identify local samples that need an external audio source and explain which tracks need attention. Never upload recordings automatically.

### Proposed sample editor

Preserve the source audio. Store trim points, volume, speed, direction, pitch shift, fades and loop boundaries as editable settings. Reference each slice by source ID and start and end positions. Assign each slice to a separate pad. Save and restore slice boundaries, settings and pad assignments with the project. Test that undoing a slicing operation restores the previous pad layout.

### Proposed slicing behavior

Detect hits by finding the start of distinct sounds within the trimmed audio. For equal sections, divide the trimmed duration by the chosen slice count. Manual mode starts with no interior cuts. All three modes use the same editable cut list. Keep cuts ordered and prevent empty slices. Preview slices before assigning them to pads.

### Proposed instrument controls

Let each instrument define an ordered list of primary controls with labels, ranges, units and parameter IDs. Use those IDs for both the panel and automation curves so changing the panel layout preserves recorded movements. Keep additional parameters in the expanded editor.

### Proposed mixing and effects design

Store an ordered chain per instrument with stable IDs for each effect. Bind automation to the instrument, effect ID and parameter so reordering the chain keeps automation attached to the right control. Store timing in musical beats. Include chain order, bypass states, settings and automation in project saves and undo history. Test reordering two effects and reopening the project with an automated filter sweep.

### Proposed automation workflow

Use one beat-based curve per parameter for both live gestures and drawn edits. While “Record moves” is active, capture knob and slider values against the playback clock. Otherwise, adjusting a knob should not write automation. Show recorded changes in the same editor used to draw curves. Treat one recorded gesture as a single undoable edit.

### Proposed preset storage

Keep a local preset library separate from individual songs. Store the instrument sound, knob values and ordered effect chain, including effect settings and bypass states. Exclude automation curves. Applying a preset must preserve the song’s automation data. Apply a copy so later changes to a preset leave existing songs intact. Check that a preset saved in one song can be used in another after restarting the app.

### Proposed mixer routing

Route grouped tracks through their group before the master channel. Send ungrouped tracks directly to the master. Use the same volume and pan settings in the mixer and instrument panel. Assign new tracks by instrument type. Use stable group IDs so renaming Drums to Rhythm keeps new drum tracks in that group. Save group names, order, membership and mix settings with the song. Never regroup existing tracks when adding an instrument. Verify that lowering a drum group preserves the balance between its tracks and leaves an ungrouped bass unchanged.

## Music generation

### Proposed song type catalog

Use one catalog for selection, whole-song randomization and Explore. Associate each genre ID with its display name, rhythmic patterns, instrument choices, scale suggestions and original example. Verify that every entry can be selected, generated and found in Explore. A segment roll reads the current song type without changing it.

### Proposed arrangement templates

Associate each song type with multiple ordered section templates and rules for generating variations. Convert templates and generated structures into the same editable segment sequence used by Timeline and Playlist. Repeated uses of a segment start linked. Keep structure generation within the selected genre. Verify each song type offers multiple templates and that generated arrangements support reordering, repeat edits and undo.

### Style changes and randomization

On a style change, preserve the original bassline, adapt pitches to the new scale and preview the result. Keep timing intact. Treat an accepted change as one undoable edit.

Store genre once on the song. All segments inherit it. For a segment roll, use the current genre and limit writes to the selection. Keep shared song settings unchanged and isolate edits to repeated material so unselected passages still sound the same.

For a song roll, include genre, tempo, instruments, patterns and scale. If genre is unlocked, draw it once for the whole arrangement. Draw the unlocked scale independently. Use the genre to shape rhythms and instrumentation without overriding locks. Check locks before applying any generated changes, including pitch adaptation. Store each roll as one undoable edit.

### Rule-based generation and duration

Use local musical rules, templates and pseudorandom choices. No AI models or inference services are involved. Build variations from rhythm, scale, chord and section rules for the selected song type.

In Auto, calculate duration from the arranged bars, repeat counts, meter and tempo. For a target duration, choose section lengths and repeats that bring the result close to the target while respecting locks and whole bars. Show the actual duration when an exact fit is unavailable. For example, at 120 BPM in 4/4, a bar takes two seconds, so 15 bars take 30 seconds.

### Rule-based complexity controls

Store three defaults per genre and allow separate song overrides. Rhythm controls hit density and syncopation. Melody controls pitch movement and variation between phrases. Harmony controls chord variety and extensions. Respect existing locks. Test each control with the same random seed, checking that raising melody complexity leaves drum hits and chord choices unchanged.

### Reproducible generation

Use a deterministic random number generator for musical choices. Keep vintage name selection on a separate random stream. Save the seed, generator version, scope and input settings with the project, including locks and complexity overrides. Segment rolls also depend on the original pattern and locked content. Test that identical inputs reproduce the same musical events after reopening a save.

### Variation strength

Use strength to control how much existing material can change, independently of musical complexity. Filter out locked elements and unselected sections before choosing edits. At maximum strength, regenerate all eligible material. Preserve the song genre for segment rolls. Include strength in the saved generation settings. Test that a locked bassline survives both subtle and maximum variation and that Undo restores the previous arrangement.

### Variation comparison

Generate each candidate from the same starting snapshot. Audition one at a time without writing to the active arrangement or its undo history. Save favorites with their musical content and generation settings. Copy a song as a new local project or a segment as an independent pattern. Record Copy and Apply as separate undoable actions. Redo restores the exact content without generating it again.

## Interchange and practice

### Strudel integration

Generate the live preview from the current composition after edits, undo and redo. Use the same generated text for preview, clipboard and export. Verify the starter groove and a multi-segment arrangement with repeats on strudel.cc.

Defer live two-way editing. Define which Strudel expressions the sequencer can represent before accepting code edits. Preserve the current composition if an edit cannot be imported.

For one-time imports, parse pasted text from any source without executing it. Validate the entire input before conversion. Reject invalid, unsupported or partially supported input as a whole. Report line-specific errors and retain the text only in the editable input. Never skip expressions or import fragments. Only fully supported input can produce a preview. Leave the active project unchanged until confirmation. Commit a successful import as one undoable action. Test that mixed and invalid input cannot create a project, change the arrangement or add an undo entry in any destination. Test correction and cancellation.

Create a separate project for New song, preserve surrounding segments for Insert and replace only the selected occurrence for Replace. If the occurrence is linked, detach it within the same undoable action. Undo restores the previous project, selection and links. Redo reuses the confirmed result. Test all three destinations, including replacement of one linked chorus.

### Proposed audio export

Render the full arrangement once through its specified repeats, ignoring practice loops. Exclude the metronome and count-in. Encode the master mix as WAV or MP3. For separate tracks, default to WAV and preserve leading silence from the song start. Check encoder support on web and phone. Verify alignment by importing a drum track and a bass track that starts in the second bar into a new session.

### Proposed MIDI integration

Keep MIDI file handling independent of connected devices. Translate note timing, duration, pitch and velocity between MIDI files and sequencer events. Expand arrangement repeats on export. Test a round trip with a drum pattern and bassline.

Route live MIDI notes to the selected instrument or drum pads. Bind controller messages to stable parameter IDs and use the existing automation recording path. Verify device access separately on web and phone. Keep file operations and touch controls usable when a controller is unavailable or disconnected.

### Proposed lesson design

Run interactive lessons in a separate practice project using the regular sequencer and code preview. Keep practice edits out of the active song’s autosave and undo history. Map generated code ranges back to pattern events for highlighting. Check that leaving a lesson restores the original song unchanged.

### Proposed example library

Index examples by title, category, genre, technique and difficulty. Combine search with active filters. Store favorites and recent playback locally by example ID. When playback begins, move the example to the top of the recent list without duplicating it. Check that every supported genre has an original piece and each technique study identifies one listening goal. Keep each example as a reusable project template with optional guide notes linked to sections and musical beats. Use the arrangement clock to update the guide when playback repeats or jumps. Remix creates an editable local copy. Verify that the classical repeat example plays its sections 3, 1 and 3 times in order and that reopening the original after editing a copy restores the initial arrangement.

### Early feasibility checks

- Test timing and touch input on phones and desktop browsers.
- Check that exported Strudel code reproduces the starter groove and the order and repeats of chained parts on strudel.cc.
