# AXIOM V1.3.0 — Atlas Edition

Combined V1.1.0, V1.2.0 and V1.3.0 upgrade of the standalone learning workspace. No npm install, login or paid server is required.

## Run on macOS

Extract the ZIP, open Terminal in the folder, and run:

```sh
bash download-images.sh
python3 -m http.server 8000
```

Visit http://localhost:8000. Download script is optional: the site first tries local images then the official ESA/Webb CDN. The default quality is optimised for performance; select **Menu → Settings & image credits → Original resolution** for the full-size JPEGs of the Cosmic Cliffs and Pillars. `bash download-images.sh --standard` downloads only the smaller files. The originals are roughly 47 MB combined. The Deep Field image has a smaller native resolution; it is not upscaled. If internet access is unavailable, photography panels show an explicit fallback while the educational content continues working.

**Important:** Actual image binaries could not be bundled because the execution environment blocked network downloads. No AI-generated image is used. The full-size JPEG URLs come from the official image pages; the download script must be run on a network with access to the ESA CDN. See `assets/CREDITS.md`.

## Included
- 23 Computer Science subjects (Genesis / Forge / Apex), 39 Data Science and 43 AI Engineering chapters; original 603 roadmap topics and stable topic IDs.
- All eight existing interactive labs, with notes, bookmarks, previous/next lab navigation and resume action.
- 105-node scrollable, zoomable atlas, suggested learning-order edges, search, discipline filters and direct module links. The graph's edges are curated suggestions, not hard prerequisites.
- 24 assessment questions across the existing eight labs, track-specific and mixed sessions, answer explanations, and latest score per mode. These are practice questions, not proctored exams.
- Sound feedback, volume, theme, local persistence and JSON backup. Audio is opt-in; there is no autoplay music.

## Progress migration
Export a JSON backup from V1.0.0 Mission Control before changing folder or hosting URL. Import it in V1.3.0 Mission Control. V1 and V2 backup schemas are accepted. The same localStorage key (`axiom-v1`) is retained, but browser storage is tied to the origin. Keep backups; direct file URL storage behavior varies by browser.

## Verification and limits
JavaScript syntax and Chromium DOM interaction tests passed using injected HTML and simulated localStorage because local HTTP/file navigation is blocked by the execution environment. All 105 atlas nodes, search, chapter navigation, eight lab renderings, bookmarks, notes, mixed assessment, results, settings and narrow viewport layouts were checked. Actual image downloads, audible playback, real persistent storage across reloads and GitHub hosting have not been verified. This is a single HTML app, not yet an installable PWA. The 603 topics are a curriculum outline; eight are fully developed interactive lessons.

## Release
Publish the contents of this folder to your own GitHub Pages repository if desired. Do not publish without retaining attribution. No repository has been created or changed as part of this release.
