# Strudel Studio browser build

This standalone Web Audio sequencer is served at [Strudel Studio on Vibes](https://timconrad.org/vibes/strudeo-studio/). The root GitHub Pages app stays separate.

Serve the contents of `web/dist/` together. From the repository root, run `python3 -m http.server 8169 --directory web/dist` and open http://localhost:8169/. No build step is required.

Copy the contents of this directory into `timconraddotorg/vibes/strudeo-studio/` when publishing a new build. Keep the fonts, icons and licenses together with the HTML and JavaScript.

## Arranging a song

Choose **Song templates** to preview a full or short structure in any of the 15 song types. Start with music or empty sections. Both replace the arrangement and can be undone. Save a copy first to keep the old song across restarts.

Select a segment and choose **Clone** for independent notes or **Link** for shared edits. **New segment** inserts an empty part or reuses any existing part after the selection. **Edit** changes repeat counts, moves or removes a position, or makes a link independent. **From start** plays the entire order. Switch Play to Segment to practice one part.

Run `node test-arrangement.cjs` from this directory to check the model, legacy saves and transport with simulated controls.

Changing **Song type** generates a fresh short or full arrangement with varying section lengths. It keeps the song name and number. Undo restores the previous arrangement. The pads stay below the transport as you scroll.

The section strip follows playback below the pads. Click the playing section to stop on the current bar or select a different section to stop on its first bar. **Vary section** changes one occurrence in the current genre and detaches it from linked repeats. Regular note edits still apply to all linked occurrences. Changing **Song type** rebuilds the entire arrangement.

## Browser verification

Playwright MCP checked the [live Vibes build](https://github.com/timconradinc/timconraddotorg/commit/bdbeb2e) in an isolated Chromium session. Selecting Pop generated an arrangement. Starting playback highlighted the Intro. Clicking the current section stopped playback and switched the display to Editing.

- [Empty studio at 1366 × 960](screenshots/desktop.png)
- [Pop arrangement during playback at 1366 × 960](screenshots/playing.png)
- [Stopped on the Intro at 390 × 844](screenshots/phone.png)

At phone width, the Pre-chorus label is clipped and only a few steps fit beside the track labels. The phone check used a resized desktop viewport. Audio output was not assessed.

## Sampled instruments and pads

The compact pads sit below playback. Choose **Expand** to show sample names and larger targets. **Sounds** lets you preview a sound and assign it to a track. Each song type has a default kit. Synthesized voices remain available and cover missing or loading samples. The sequencer comes before the arrangement, with the current section and bar pinned above the editor.

Serve the complete dist directory over HTTP, including [sample credits](dist/samples/credits.txt) and WAV files. Strudel export includes a sample map referencing the public GitHub files. Strudel needs network access to fetch them.

Playwright views from the updated build

- [Compact pads](screenshots/compact.png)
- [Expanded pads during playback](screenshots/expanded.png)
- [Sample picker](screenshots/sounds.png)
- [Phone layout](screenshots/performance.png)
