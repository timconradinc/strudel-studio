# Recreating Strudel Studio

Strudel Studio is a design for a local music sequencer built in Godot for web and phone use. These documents capture the product decisions and provide a proposed build order. The workspace contains no application code or bundled audio.

## Reading guide

| File | What it answers |
| --- | --- |
| [Product brief](docs/intent.md) | What can a player do and what should happen? |
| [Interface and brand](docs/brand.md) | How should the grid, transport, editors and controls look and behave? |
| [Technical design](TECH_STACK.md) | How can the data model, clock, playback and file handling fit together? |
| [Status](STATUS.md) | Which choices are agreed, proposed or still open? |
| [Acceptance checks](docs/acceptance.md) | How can someone test a recreation against the intended behavior? |

Use the product brief for behavior and the status file for scope. The architecture, layout sketch and test fixtures are starting points. Examples such as Betty and 120 BPM illustrate a session.

## Proposed build order

1. **Make a beat.** Create the Godot project and connect the empty four-track grid to a shared clock. Test playback, step edits, the visual pulse and the independent audible click on desktop and phone.
2. **Keep a take.** Add recording, snap, bass editing, history and local saves. Check both an empty launch and a restart with saved work.
3. **Arrange a song.** Chain bars and linked segments. Connect both arrangement views, loops, naming and cross-song copy to the same song data.
4. **Connect Strudel.** Start with live read-only output and copy. Test playback of exported patterns on [strudel.cc](https://strudel.cc/). Add a separate, strict import flow for the supported subset. Live code editing remains a longer-term goal.
5. **Shape the sound.** Add sample recording and slicing, mixer groups, effect chains, presets and automation.
6. **Generate variations.** Use musical rules, genre templates, locks and reproducible seeds. Keep previews separate from edits. No AI is involved.
7. **Round out the studio.** Add Explore, lessons, audio exports, MIDI file exchange and controller mapping. Test each feature on the intended devices.

## Decisions to preserve

- An empty studio has four playable instruments and zero notes. The starter groove is optional.
- A song has one genre. A segment can vary without changing that genre or any other occurrence.
- Recording ends after one full pattern pass, even when playback loops.
- A manual genre change previews a bass adaptation. A full random roll can choose a new genre and scale independently when unlocked.
- Invalid or unsupported Strudel input rejects the entire import. Keep the text editable and the project intact.
