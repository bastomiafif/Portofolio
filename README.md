# TOM — Professional Portfolio V1.2

Responsive static website migrated from the final Google Slides portfolio (11 active sections, 17 projects, 28 client logos; Technical Showcase omitted). Original deck is unchanged. All images originate from the approved presentation. Text has been lightly copy-edited (hyphenation and web formatting); the MOT Studio project is labeled as an internal studio project.

## Local preview (Windows)

1. Extract the ZIP into a folder, e.g. `TOM_Portfolio`.
2. Open `index.html` in Chrome or Edge. For a more realistic hosting test, open a terminal in that folder and run `python -m http.server 8000` (requires Python), then visit `http://localhost:8000`.
3. Scroll through every section. The visible previews should play muted and loop; offscreen previews should pause. Click or tap anywhere on a video rectangle to open the near-fullscreen player. Close with the X, Escape, or a click outside the popup. Pause previews is a global accessibility control.
4. If autoplay is blocked, click the rectangle and use the native player controls inside the popup. Verify contact details, Google Play link, and mobile layout.

## V1.2 video UX and assets

All 18 local MP4 files are included, including the recovered MR High Speed Train clip (first 15 seconds, H.264, 720p, muted). All preview controls and the two links below each video have been removed; the whole rectangle is a keyboard-accessible click/tap target. The popup retains native playback and fullscreen controls. It pauses all background previews, and resumes eligible visible previews when closed. A source link appears only if the popup video fails to load. The global Pause previews control is retained for accessibility. Only publish assets you are authorized to share.

## Publish free using GitHub Pages

GitHub user sites are `USERNAME.github.io`. The username `tom` is taken; choose an available personal username. Do not rename the studio account. Create a new public repository named exactly `USERNAME.github.io` using your personal account. Upload the CONTENTS of this folder (index.html, style.css, script.js, assets, and .nojekyll), not the outer folder or ZIP. `video-manifest.json` is a reference inventory; README is optional. The video files in the current package are below the 25 MB browser upload threshold, but upload in batches or use GitHub Desktop if necessary.

In the repository, open Settings > Pages > Build and deployment > Source > Deploy from a branch > main > / (root) > Save. Wait for GitHub to report deployment success and use its reported website address. Test the published site in a signed-out browser before submitting applications. No custom domain purchase is required.

## QA status

- Source presentation inspected; 11 sections, 28 original client logos, 18 preview slots.
- 18 H.264 MP4 assets present and inspected with ffprobe.
- JavaScript syntax and simulated event-flow tests passed with Node; local asset references and unchanged project content checked.
- Browser playback/visual QA not completed: Chromium blocked local navigation (ERR_BLOCKED_BY_ADMINISTRATOR). Test on your own machine and the deployed site before submission.
- No GitHub repo has been created or published from the connected studio account.
