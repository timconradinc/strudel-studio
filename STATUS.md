# Strudel Studio status

**Design only.** This workspace contains the specification. There is no runnable Godot project yet. The checkboxes below track implementation, not design approval.

[Recreation guide](README.md) · [Acceptance checks](docs/acceptance.md)

## First playable milestone

Verify that a fresh grid plays no notes. Add a kick and a bass note, play two loops, check for four visual pulses per bar, edit a drum hit and toggle the click without interrupting the loop. Verify that the current step and metronome beat are easy to distinguish on a phone.

## Agreed scope by workflow

### First session and transport

- [ ] Serve beginners, musicians and people learning music programming. Introduce advanced controls gradually.
- [ ] Resume the last saved song automatically. With no save, show an empty 16-step grid with Kick, Snare, Hi-hat and Bass tracks.
- [ ] Use a 16-step loop spanning one bar of 4/4 for the starter pattern.
- [ ] Keep the click track available and off by default. The visual metronome stays active during playback. Give the metronome and sequencer separate visual cues.
- [ ] Extend a pattern with an empty bar or an editable copy of the current bar.
- [ ] Tap steps or record drum pads in real time, then edit either kind of hit on the same grid.
- [ ] Always play four count-in clicks before live drum recording. Continue clicking during recording only if the click track is on.
- [ ] Stop recording after one pass through the pattern and immediately play back the result.
- [ ] Offer Overdub and Replace when recording again.
- [ ] Snap recorded drum hits to the nearest step by default. Turning off snapping preserves performance timing.
- [ ] Support multiple levels of undo and redo for grid edits and recordings.

### Pitch and sound

- [ ] Open bass editing in a scale grid and offer a full piano roll for the same bassline.
- [ ] Pair scale names with mood cues and tailor scale suggestions to the selected style.
- [ ] Automatically adapt the bassline on a style change, then preview it.
- [ ] Add instruments from the built-in library, imported audio files or microphone recordings.
- [ ] Edit samples with trim, volume, playback speed, reverse, pitch shifting, fades and looping. Slice audio into individually playable pads.
- [ ] Support automatic hit detection, equal sections and manual slicing, with adjustable cuts in every mode.
- [ ] Give each instrument volume, pan, reverb, delay, EQ, filters, distortion, compression, customizable effect chains and automation.
- [ ] Include a mixer with volume faders, pan, mute, solo, level meters, track groups and a master channel.
- [ ] Group tracks by instrument type automatically. Allow custom names, group order and track assignments.
- [ ] Show a small set of synth-style controls tailored to each instrument. Record knob and slider movements during playback or draw curves, then edit either visually.
- [ ] Save sounds, knob settings and effect chains in reusable local presets. Keep automation with the song.

### Arrangement and reuse

- [ ] Label segments by song number, random first name from 1900–1950 and musical role, as in `1 - Betty - Intro` and `1 - Betty - Verse`.
- [ ] Allow custom song names and a separate action to generate another vintage first name.
- [ ] Link repeated segments by default. Let users make one occurrence independent for variations.
- [ ] Offer a horizontal timeline and vertical playlist for arranging the same song. Support reordering and repeat counts in both.
- [ ] Offer four playback loop modes in both views — Off, Current segment, Selected segments and Entire song.
- [ ] Copy and paste notes, hits, bars, segments, instruments, effects, automation and full tracks using desktop shortcuts or touch menus.
- [ ] Keep clipboard history across songs and restarts. Copy a selection into a new song or copy its Strudel code for pasting elsewhere.

### Generation

- [ ] Use one genre per song. Segment rolls preserve it. Whole-song rolls can change it unless locked.
- [ ] Cover electronic, acoustic, traditional, experimental and global song types, including reggae, rock and country. See the proposed 15 song types in [product intent](docs/intent.md#song-types).
- [ ] Offer multiple arrangement templates per song type and generate genre-specific structures. Let players edit either result.
- [ ] Use music fundamentals, templates and random choices for generation. No AI.
- [ ] Save the random seed with each generated song and let players enter, copy and reuse seeds.
- [ ] Offer individual locks so players can preserve elements across rolls.
- [ ] Offer a variation slider from subtle edits to full regeneration for segments and whole songs. Honor locks at every setting.
- [ ] Audition several variations against the original, keep favorites and copy versions for independent editing. Support undo and redo for Copy and Apply.
- [ ] Start with genre defaults for complexity and let players adjust rhythm, melody and harmony independently.
- [ ] Support automatic song length and target durations of 30 seconds, 3 minutes, 6 minutes or a custom time.

### Strudel and interchange

- [ ] Start with a live, read-only Strudel code preview, clipboard copy and export.
- [ ] Import supported Strudel code from any source through a separate paste and preview flow. Reject the whole import if any part is invalid or unsupported. Explain errors by line and allow correction.
- [ ] Import into a new song, insert into the current song or replace the selected segment. Support one-step undo and redo for each.
- [ ] Export the full mix as WAV or MP3 and individual tracks as separate, time-aligned audio files.
- [ ] Support MIDI file import and export, live keyboards and drum controllers, and physical knob mapping.

### Learning and discovery

- [ ] Offer optional tooltips and interactive lessons on beats, basslines, arrangement and how visual edits change Strudel code.
- [ ] Include public-domain classical pieces, an original composition for every supported genre and short technique studies. Offer playback, editable remixes and optional guides for all examples.
- [ ] Browse Explore by category, genre, technique and difficulty. Include search, favorites and recently played examples.

### Local saves

- [ ] Autosave locally, allow manual saves and import saved projects.

## Proposed defaults

- Save a copy writes a project file. Import save opens a separate project.
- Show four variations per batch alongside the original.
- Let users collapse the mixer to focus on the sequencer.
- Start slicing with Detect hits.
- Start with all randomization locks off.
- Automatically unlink the selected occurrence when randomizing it so other repeats stay unchanged.
- Preselect Overdub to preserve existing hits.
- Undo or redo a complete recording pass in one action.

## Proposed later milestone

Add MIDI file exchange and live controller support after the core sequencer and automation controls.

## Longer-term goal

Support direct Strudel edits that update the visual sequencer.

## Open technical decisions

- Select and test a Godot version and delivery method for phones.
- Define the exact supported Strudel syntax and how to report nonportable sounds.
- Verify microphone, MIDI, audio encoding and storage on each target.
- Confirm the final genre list and choose the example recordings or arrangements.
