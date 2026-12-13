# Strudel Studio browser build

This standalone Web Audio sequencer is served at [Strudel Studio on Vibes](https://timconrad.org/vibes/strudeo-studio/). The root GitHub Pages app stays separate.

Serve the contents of `web/dist/` together. From the repository root, run `python3 -m http.server 8169 --directory web/dist` and open http://localhost:8169/. No build step is required.

Copy the contents of this directory into `timconraddotorg/vibes/strudeo-studio/` when publishing a new build. Keep the fonts, icons and licenses together with the HTML and JavaScript.
