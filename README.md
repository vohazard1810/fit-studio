# FIT STUDIO

Personal home training app, published as a static GitHub Pages site.

## Publish

In this repository, open Settings → Pages, choose **Deploy from a branch**, select **main** and **/(root)**, then save. No build command or server is required. Keep `.nojekyll` in the root.

## Data

Workout history, measurements, and personal settings remain in the current browser's local storage. They are not committed to this repository. Export a JSON backup from the previous site and import it on the new site when changing URLs or devices. Do not commit backup JSON files.

## Files

`index.html` loads the adjacent JavaScript, CSS, and equipment images using relative paths. `fit-mobile-standalone.html` is an optional bundled copy; images still need the adjacent JPEG files.

## Verification

The source workspace includes `work/verify-upgrade.cjs` for schedule, persistence, backup, timers, equipment-guide coverage, and finite animation geometry. Visual demonstrations remain references and cannot assess the user's real movement.
