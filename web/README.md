# Strudel Studio browser build

This standalone Web Audio sequencer is served at [Strudel Studio on Vibes](https://timconrad.org/vibes/strudel-studio/). The root GitHub Pages app stays separate.

Serve the contents of `web/dist/` together. From the repository root, run `python3 -m http.server 8169 --directory web/dist` and open http://localhost:8169/. No build step is required. When updating scripts or CSS, refresh their `?v=` keys in index.html with the first 12 hex characters of each file’s SHA-256 digest. The arrangement checks verify the keys.

Copy the contents of `web/dist/` into `timconraddotorg/vibes/strudel-studio/` when publishing a new build. Keep the fonts, icons and licenses together with the HTML and JavaScript.

## Arranging a song

Choose **New song**, enter a name, then select a genre or click **Random genre**. Preview the sections and duration for a full or short song. Choose **Create & play**, start with empty sections, or select **One blank bar**. Closing the preview leaves the current song intact. Save a copy first to keep the previous song across restarts.

**Samples** is on by default. Switch it off to generate synthesized instruments and pads for the next song, genre change, randomization or preset. The browser remembers this preference. It leaves the current song and imported projects alone. Use **Sounds** to change individual instruments.

During playback, bass and melody notes sustain through gaps and fade into the next note. The tempo, instrument and Release or Decay knob shape the tail. Drums keep shorter attacks. New kits have up to half a second to load before playback falls back to synthesis.

**Randomize song** keeps the song name and number, generates a different genre and arrangement, and starts playback. Click the lock next to **Genre** to keep the style when randomizing. **Undo** restores the previous song. **Randomize bar** affects the selected bar.

Switch between **Studio**, **Arrangement** and **Code** without interrupting playback. The artwork keeps the same dimensions. The strip beneath it shows the current section, bar, repeat and playback progress in every view.

In **Arrangement**, each row shows the section’s bar range, length and repeats. Tap its play button to start there or **Edit** to change its role, repeats or position. **Edit notes** opens the sequencer in Studio. Choose **Clone** for independent notes or **Link** for shared edits. **New segment** inserts an empty part or reuses any existing part after the selection. **Unlink** makes a shared section independent. **Remove** deletes just that position. **From start** plays the entire order. Switch Play to Loop section to practice one part.

Run `node --test test-*.cjs` from this directory to check the model, legacy saves and transport with simulated controls.

Changing **Genre** generates a fresh short or full arrangement with varying section lengths. It keeps the song name and number. Undo restores the previous arrangement. The play bar and arrangement stay visible while scrolling in portrait mode.

Click another section in the strip to start playback at its first bar, even when stopped. Click the current section to stop and edit the current bar. **Vary section** changes one occurrence in the current genre and detaches it from linked repeats. Regular note edits still apply to all linked occurrences. Changing **Genre** rebuilds the entire arrangement.

## Save recovery

If Studio cannot read a local song, it keeps the original data and opens a blank song. Open **Song files** and choose **Download recovery copy** to retrieve the original data. If the browser cannot store a backup, Studio turns off autosave for the session. Use **Save a copy** to download new work before leaving.

## Playing and recording

Recording lasts one pass through the selected section. Hits just before the end snap to the last step. Pausing during the count-in cancels the take and preserves the existing notes, even in Replace mode. Press Record again to start a new take.

Tap **From start** in Arrangement to play the whole song, or use the timeline below the artwork in any view to jump to a section.

Pads start collapsed in Studio. Press ▼ to show 16 pads on large screens and 12 on smaller ones. **+4 pads** reveals the fourth row. Press ▲ to hide the pad grid. Live view always shows the grid. Keyboard rows are 1234, QWER, ASDF and ZXCV. Tap Record and wait four beats before playing. Recording a new pad adds a sequencer lane across the song.

The **Keyboard** below Pads works in Studio and Live. Choose a sound and starting octave from the menu, then tap the white or black keys. The menu lists melodic and bass pads, including your custom assignments. Use ▲ to collapse the keys independently of the pads.

Tap **Record** and wait four beats to capture a melody. Playing outside a take previews the sound. Recording uses the selected pad’s lane and adds it if needed. Each lane stores one pitch per step, so the last note played on the same step wins. Use separate pads for overlapping parts. Recorded pitches are included in saved songs and Strudel exports.

In **Pads → Sounds**, select any of the 16 pads, then choose an instrument family. **Preview** plays a sound and **Use** assigns it without changing the recorded rhythm or pitches. **Use kit** borrows another genre’s sounds while keeping personal assignments. **Reset to genre defaults** clears those assignments and the borrowed kit for this genre. Undo and Redo include layout changes.

The browser remembers layouts separately for each genre. New songs and randomizations reuse them. Turning Samples off uses synthesized voices for new songs. Saved song files include their own assignments, so importing a song leaves the browser’s preferences alone. Undo restores the prior kit.

Serve the entire dist directory, including the WAV files and [sample credits](dist/samples/credits.txt). Strudel code exports reference the public sample library on GitHub. Synth voices cover missing or loading samples.

## Strudel code

Code view, Copy and Download share one score. Each distinct section has a named stack, such as `s_verse`. Linked positions reuse the stack in `arrange()`, where the first number is the duration in bars, including repeats. Clones get independent names. Empty sections use `silence`.

Drums use the shortest grid that preserves every hit. The `studio` bank points to the selected recordings. Melodies use scale degrees in C minor or major when all pitches fit, otherwise a chromatic scale preserves the notes. An underscore sustains a note, angle brackets alternate bars and `!3` repeats a bar three times. Gain follows the track level. Release and room approximate the studio sound in Strudel.

## Browser checks

Playwright touch emulation in Chromium and WebKit covered 13 portrait and landscape sizes from 320×568 through 932×430. At 320×568, 390×844 and 844×390 the checks exercised song creation, transport, arrangement edits, linked sections, pads, the sequencer, presets, Code, download, import and Live view. Chromium also covered multi-touch recording, horizontal swipes, knob drags and clipboard copy. These checks do not measure hardware latency, speaker quality or physical phone browser behavior.

Playwright MCP checked layouts at 320, 390 and 1366 pixels wide. A Chromium touch simulation at 360 pixels recorded three simultaneous hits, then reloaded the song and checked its tracks. Chromium decoded all 63 WAV files. Hardware latency and speaker output were not measured.

## Live view and artwork

Tap **Live** at the top to hide the editor and expand the performance surface. **Studio** returns to editing without interrupting playback. Click a different section to jump there, or click the current one to stop and edit. Pads light up with audible steps. On wide screens the level display reads the Web Audio mix.

The banner follows the genre or the selected classical preset. The 30 genre illustrations and ten preset illustrations live in `dist/scenes/`. Their versioned paths are in `dist/studio.js` and palettes are in `dist/coast.css`. The banner and preview use image elements so color extensions can override backgrounds without freezing the artwork. Keep them with the player when publishing. Playwright checked 15 genre looks and 16 viewport widths from 320 to 1440 pixels.

## Classical presets and new songs

**Preset** beside **New song** opens ten short classical arrangements. Tap a title to start playback. Each piece adapts a public-domain theme to a 16-step grid with a melody, harmony, accompaniment and bass. The four sections are Theme, Movement, Variation and Finale. Use the timeline to jump between them, or stop on a section to edit. Undo restores the previous song.

**New song** includes full and short templates, a one-bar starter beat and a blank bar. **Explore genres** creates a full song immediately using the entered name. **Try a beat in the current song** affects only the selected bar. Include `dist/classical.js` when publishing.

## Code during playback

Code shows the generated Strudel source for the full song, follows the active bar and lights up the current sixteenth-note step on each audible track. Brighter colors indicate hits. Muted tracks are omitted, and solo settings are respected.

Use the folder icon in the upper-right corner of the artwork in Studio or Arrangement to rename a song, save a copy or import a project. Swipe the sequencer sideways to reach all 16 steps. Track labels, mute and solo stay on the left. On desktop, use the song menu beside the title. In Code, the download icon in the same corner opens Export to copy the source or download a .strudel file. The inline view is read-only. Edit the music in Studio. The night palette is always on.

Each generated song keeps its groove, bass pattern, melodic contour and lead sound across its sections. Randomizing with the genre locked switches between two banners for that style. The artwork choice persists in saved songs.
