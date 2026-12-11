# Couch Clash source

Everything needed to rebuild the game.

- `nn/orig/` the first version of the game code. `nn/new/` the pieces added since. `nn/src/game.css` the styles (edited by hand).
- `nn/patch.py` stitches `orig` and `new` into `nn/src/game.js`.
- `nn/build.py` makes the single-file version (`neon-noggin.html`). `nn/build_app.py` makes the installable app (`app/`).
- `test/` Playwright checks. `logo/` logo and icon files. `fontdl/` the two fonts.

Rebuild:

    cd source/nn && python3 patch.py && python3 build.py && python3 build_app.py

Then copy `source/app/.` over the top level of this repo to update the live app.

Run one check: `cd source/test && node t25.js` (needs Playwright).
