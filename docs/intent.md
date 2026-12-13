# Strudel Studio product brief

Build a Godot music studio for browsers and phones. A beginner can tap out a beat, arrange it into a song and see the equivalent Strudel code. Keep sound design, programming and generation tools available as the player explores.

[Recreation guide](../README.md) · [Interface](brand.md) · [Technical design](../TECH_STACK.md)

## Starting a project

### Who it serves

Beginners can make music immediately. As they explore, reveal more tools for musicians composing pieces and for people learning to program music.

### First session

Automatically reopen the last song when a local save exists. With no saved song, open an empty 16-step grid with Kick, Snare, Hi-hat and Bass tracks ready to play. The grid spans one bar of 4/4, one step per sixteenth note. Keep the drum and bass starter pattern available as an optional example. Start with the audible click off. Keep the click track toggle within reach at all times, including while recording. Clearly show the current playback position and give the metronome its own visual pulse during playback, even when the click is off.

### Local saves

- Automatically save edits on the current device so users can resume their work.
- Offer “Save a copy” to keep a local project file and “Import save” to reopen a saved project. Keep project saves separate from Strudel code exports.

## Playing and editing

### Making music

Add an instrument from the built-in library, import an audio sample or record a sample with the microphone. Let players preview a sample before adding it to a track.

- Tap grid steps to add or remove drum hits, or record in real time on expandable drum pads. Edit the recorded hits directly on the same grid.
- By default, snap recorded drum hits to the nearest step. Let players turn snapping off to keep their original timing.
- Press Record to hear four count-in clicks, even when the click track is off. Recording starts on the next downbeat. The click continues only if the click track is on.
- Record one full pass through the current pattern, including all its bars. At the end, stop recording and immediately play the result from the beginning.
- When recording again, choose Overdub to add hits to the existing take or Replace to record a new take in its place.
- Undo and redo multiple changes, including grid edits and recordings in either mode.
- Copy and paste notes, drum hits, bars, segments, instruments, effects, automation curves and complete tracks. Undo or redo a paste as one action.

### Bassline

- Start with a grid that shows only notes in the selected scale. Let users switch to a full piano roll to access every pitch. Both views edit the same bassline.
- Use the selected musical style to suggest a starting scale. Show each scale’s musical name alongside a short mood description suited to that style.
- When the style changes, automatically adapt the existing bassline to the new scale, then play a preview. Let the user keep the adaptation or restore the original.

### Sample editing

- Trim imported or recorded audio and adjust volume and playback speed.
- Reverse audio, shift pitch, add fades and set loop points.
- Slice a sample into regions and assign each slice to its own playable drum pad.
- Detect individual hits automatically, divide the sample into equal sections or place cuts by hand. Let players adjust any cut before assigning slices to pads.

### Mixing and effects

- Mix tracks with volume faders, pan, mute, solo and level meters. Group related tracks to adjust them together and use the master channel to control the full mix.
- Group tracks automatically by instrument type. Let users rename and reorder groups or move tracks between them. Preserve those choices when adding instruments.
- Adjust volume and pan for each instrument. Add reverb, delay, EQ, filters, distortion and compression.
- Start from a preset or build a custom effect chain. Add, reorder or bypass individual effects.
- Save an instrument’s sound, knob settings and effect chain as a local preset for reuse across songs. Automation curves stay with the song.
- Give each instrument a simple synth-style panel with a few knobs and sliders tailored to its sound. Keep detailed effect settings tucked away.
- Record control movements during playback or draw automation curves on the timeline. Edit either on the same curve, such as smoothing a filter sweep recorded during a chorus.

### Reusing parts across songs

- Keep a local clipboard history across songs and app restarts. Paste a saved part into an existing song or choose “Copy to new song” to start a project from the selection without changing the original.
- Offer “Copy Strudel code” directly on a selected part. Copy just that part as playable text for pasting into strudel.cc or a text editor. Keep copying a musical part inside the studio separate from copying code.

## Building a song

### Patterns and arrangements

- Extend a pattern by adding an empty bar or duplicating the current bar. Editing the copy leaves the original unchanged.
- Give each song a number and a random first name drawn from names popular between 1900 and 1950. Use the same number and name for every segment, followed by its musical role, such as `1 - Betty - Intro` and `1 - Betty - Verse`.
- Let users type a custom song name or generate another first name from the same period. Update every segment label while keeping the song number and musical roles unchanged.
- Chain segments such as Intro, Verse, Chorus, Bridge and Outro and set repeat counts for each.
- Switch between a horizontal timeline and a vertical playlist. Drag segments to reorder them and edit repeat counts in either view. Both show the same arrangement and current playback position.
- Choose a playback loop mode. Off stops at the end of the song. Current segment repeats one segment. Selected segments repeats the selection in song order. Entire song restarts from the beginning. Each pass respects segment repeat counts.
- Link repeated uses of the same segment by default. Editing one updates all linked occurrences. Choose Make independent to give one occurrence its own editable copy.

### Song types

Song type is the song-wide genre. Include electronic, acoustic, traditional, experimental and global styles. Use the same names in the song selector, randomizer and Explore.

Proposed starting set of 15

1. Reggae
2. Rock
3. Country
4. Pop
5. Hip-hop
6. Funk
7. Jazz
8. Blues
9. Classical
10. House
11. Drum and bass
12. Ambient
13. Afrobeat
14. Bossa nova
15. Experimental

Give each song type a recognizable rhythmic feel, instrument choices and a suggested scale. For example, a reggae roll might feature offbeat chords, while a country roll might pair alternating bass notes with acoustic guitar.

### Arrangement templates

Offer multiple arrangement templates for each song type. Choose a template or generate a structure suited to the current genre. In either case, let players add, remove and reorder sections and change repeat counts.

For example, a house track could build from Intro to Build, Drop, Breakdown, Drop and Outro. A shorter version could move from Intro to Build, Drop and Outro.

### Randomization

Use music fundamentals, editable patterns, genre templates and ordinary randomness for all generation. Strudel Studio uses no AI.

Save the seed automatically with each generated song. Let players enter, copy and reuse seeds. Reusing a seed with the same starting material, settings and generator version reproduces the same musical result.

Use a variation slider for segment and whole-song rolls. At the low end, make small changes such as moving a hi-hat hit while preserving the groove. At the high end, regenerate all unlocked material within the selected scope.

Generate several variations of a song or segment and audition each against the original before applying it. Mark favorites, copy a variation for independent editing, or apply it to the current song. Support undo and redo for applying and copying variations.

Start with complexity settings suited to the song type. Let players adjust rhythm, melody and harmony independently. For example, keep the bass rhythm simple while adding more movement to the melody or more variety to the chords.

- Let the arrangement determine song length automatically or choose a target duration. Offer Short (30 seconds), Standard (3 minutes), Extended (6 minutes) and Custom.
- Aim for the target using complete bars and show the resulting duration.

- Use one genre for the entire song. Randomize a selected segment within that genre, leaving the rest of the song untouched.
- Randomize the whole song, including genre, tempo, instruments, drum patterns, basslines and scale. When genre is unlocked, draw one genre for the whole arrangement from roughly 15 genres, including reggae, rock and country. The current genre does not limit the next draw.
- The proposed default leaves everything unlocked. Let players lock individual elements before rolling again, such as keeping the bassline while changing the drums.

## Sharing and learning

### Strudel code

- Show a live, read-only preview of generated Strudel code as users compose. Let them copy or export it for playback on [Strudel](https://strudel.cc/).
- Paste supported Strudel code from any source, including strudel.cc. Validate the entire input before preview. If any part is invalid or unsupported, reject the whole import, explain the problem by line and keep the pasted text available for correction. Preview only fully supported input. Cancellation or rejection leaves the song unchanged.
- Import into a new song, insert into the current arrangement or replace the selected segment. Undo or redo the entire import in one step.
- Later, let users edit supported Strudel code and see those changes reflected in the visual sequencer.

### Audio export

- Export the finished mix as WAV or MP3.
- Export individual tracks as separate audio files for use in other music software. Keep the same start point for every track so they line up when imported together.

### MIDI

- Import MIDI files for editing and export the song’s notes and rhythms as a MIDI file.
- Play and record instruments with an external MIDI keyboard or drum controller.
- Map physical knobs to instrument controls and record their movements as automation.

### Learning mode

- Offer short explanations for individual controls and optional hands-on lessons for beats, basslines and arranging songs. Let players start or leave a lesson without interrupting their own work.
- Connect visual edits to Strudel code. For example, add a kick on step 9, hear it on beat 3 and highlight the change in the generated code.

### Example library

- Include playable, fully editable examples based on public-domain classical compositions. Let players remix a copy while keeping the original available.
- Include an original composition for every supported genre and short studies that isolate one technique, such as syncopation, chord progressions or polyrhythms. Offer playback, remixing and optional guidance across the entire library.
- Open Explore to browse by category, genre, technique or difficulty. Search the library, mark favorites and return to recently played examples.
- Offer optional guidance during playback on repetition, arrangement, melody and harmony. In one example, play the opening theme three times, the interlude once and the finale three times. Show the active section and repeat count as the music plays.
