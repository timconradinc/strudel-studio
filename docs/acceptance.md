# Strudel Studio acceptance checks

[Recreation guide](../README.md) · [Status](../STATUS.md)

These are proposed checks for a future build. None have been run against an application. Repeat the core scenarios on a phone and a desktop browser.

## First playable loop

1. Start with empty local storage. Confirm a single 16-step bar, Kick, Snare, Hi-hat and Bass, no active notes and Click off.
2. Press Play. Expect silence, a moving step marker and a separate beat pulse on steps 1, 5, 9 and 13.
3. Set 120 BPM for this test. Put a kick on steps 1 and 9, a snare on 5 and 13 and a bass note on 1. Two full bars should take four seconds.
4. Toggle the click mid-loop. The beat pulse and playhead stay in time. Remove the second kick and verify the next pass reflects the edit.
5. After saving, restart. The edited loop returns. An unreadable save must remain available for recovery.

## Record and edit

- With Click off, record two bars. Hear four count-in clicks, then no more clicks. Capture starts on the next downbeat and ends after the second bar. Playback resumes immediately. Repeat with Click on and listen for doubled clicks.
- Play slightly late with snapping enabled and disabled. Verify the first take lands on the grid and the second preserves the delay.
- Overdub a hit, then replace the take. Undo twice and redo twice. Compare each result with the corresponding original pass.
- Enter an out-of-scale note in the piano roll. Return to the scale grid and back. The note survives. Preview a genre change and restore the original bassline.

## Arrange and reuse

- Arrange one-bar sections as Opening theme × 3, Interlude × 1 and Finale × 3. With looping off, hear seven bars and stop. Switch views mid-playback and verify the repeat counter stays in sync.
- Edit a linked section, make its last occurrence independent and edit that copy. Confirm only the intended occurrences change. Try each loop mode.
- Copy a track with a sample and automation. Restart, paste it into another song and change an effect. The original stays unchanged. Repeat with Copy to new song.
- Save a local project copy and import it on another device. Check samples, links, timing offsets and mixer settings.

## Generate and compare

- Lock the bassline and roll only one linked occurrence. Verify the other occurrences, song type and bassline are unchanged. Undo restores the link.
- Reuse the same seed, input, settings and generator version. Compare musical events. Changing the song name should have no effect.
- Audition several variations. Only Apply changes the current music. Copy creates an independent version. Undo and redo without generating new events.
- At 120 BPM in 4/4, a 30-second target fits 15 bars. When arrangement constraints prevent an exact fit, display the actual duration.

## Strudel exchange

| Input or action | Expected result |
| --- | --- |
| Copy a single part | Export only that part and required settings. Check timing in Strudel. |
| Paste valid supported text | Preview before committing. Exercise all three destinations and undo each import. |
| Paste a valid pattern plus one unsupported expression | Reject everything. Identify the line, keep the text editable and leave project, autosave and history unchanged. |
| Paste malformed input | Disable import. Correct the text and revalidate the whole input. |
| Cancel a valid preview | Keep the current song and selection unchanged. |

## Sound, learning and delivery

- Deny microphone access. The instrument library and file import remain usable. Slice a sample in all three modes and reopen the saved pad layout.
- Move a filter while recording automation. Edit the curve and reorder effects. The curve still controls the filter. Save a preset and check that its automation stays in the source song.
- Lower the drum group. Relative drum levels stay intact and bass remains unchanged.
- Export WAV, MP3 and individual tracks. Align the tracks from zero and verify a bass entry on bar two. Exclude the count-in and click.
- Round-trip a MIDI pattern and test a mapped knob. Disconnect the controller and confirm touch editing still works.
- Find an example by genre, favorite it, remix it and reopen the original. Leave a guided lesson and confirm the player’s song is intact.
