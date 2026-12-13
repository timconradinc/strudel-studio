# Strudel Studio browser build

This standalone Web Audio sequencer is served at [Strudel Studio on Vibes](https://timconrad.org/vibes/strudeo-studio/). The root GitHub Pages app stays separate.

Serve the contents of `web/dist/` together. From the repository root, run `python3 -m http.server 8169 --directory web/dist` and open http://localhost:8169/. No build step is required.

Copy the contents of this directory into `timconraddotorg/vibes/strudeo-studio/` when publishing a new build. Keep the fonts, icons and licenses together with the HTML and JavaScript.

## Arranging a song

Choose **New song**, enter a name, then select a genre or click **Random genre**. Preview the sections and duration for a full or short song. Choose **Create & play**, start with empty sections, or select **One blank bar**. Closing the preview leaves the current song intact. Save a copy first to keep the previous song across restarts.

**Randomize song** keeps the song name and number, generates a different genre and arrangement, and starts playback. Click the lock next to **Genre** to keep the style when randomizing. **Undo** restores the previous song. **Randomize bar** affects the selected bar.

Select a segment and choose **Clone** for independent notes or **Link** for shared edits. **New segment** inserts an empty part or reuses any existing part after the selection. **Edit** changes repeat counts, moves or removes a position, or makes a link independent. **From start** plays the entire order. Switch Play to Segment to practice one part.

Run `node test-arrangement.cjs` from this directory to check the model, legacy saves and transport with simulated controls.

Changing **Genre** generates a fresh short or full arrangement with varying section lengths. It keeps the song name and number. Undo restores the previous arrangement. The pads stay below the transport as you scroll.

The strip below the pads shows the active section, bar and progress. Click another section in the strip or arrangement to start playback at its first bar, even when stopped. Click the current section to stop and edit the current bar. **Vary section** changes one occurrence in the current genre and detaches it from linked repeats. Regular note edits still apply to all linked occurrences. Changing **Genre** rebuilds the entire arrangement.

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
