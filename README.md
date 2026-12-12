# otherhours

A static Astro site for Hugo’s after-hours software workshop. Astro renders the project links, illustrations and standalone pages. Primer adds the interactive controls in the browser. The workbench still works as a directory when JavaScript is unavailable.

## Run locally

Use Node 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Primer Web Components

The site uses [Primer’s Web registry](https://otherhours.gitlab.io/primer/registry/?implementation=web) with no React, Tailwind or registry requests at runtime.

- `src/components/Site.astro` loads the foundation, applies the green accent, and uses `primer-dropdown-menu` for the appearance picker and `primer-popover` for the footer. The theme follows the operating system until the visitor selects an override.
- `src/components/StudioDialog.astro` uses `primer-dialog` around the Surprise me button and a native dialog. The studio and project links also open that dialog. Primer handles keyboard containment and dismissal. `src/scripts/studio.js` handles content, timers and the untimed watch.
- `src/styles/site.css` uses Primer roles for controls, spacing, typography and focus. Forest, cream and gold are the studio’s print colors. The embedded game runs in its own document.

### Updating Primer

The installed Web revision is `0.4.0-dev.0-4790f2700471bc79`, built from [Primer 47376db9](https://gitlab.com/otherhours/primer/-/commit/47376db92f1b087bdf8859e6ae7c62b4797aefa4). This is a development snapshot. The committed files keep this build reproducible.

1. Review the [current Web manifest](https://otherhours.gitlab.io/primer/r/web/manifest.json) and [upgrade notes](https://otherhours.gitlab.io/primer/guides/web-components/#upgrade-safely).
2. Download the [Web starter](https://otherhours.gitlab.io/primer/examples/primer-web.zip). From its `primer-web/web/` directory, copy the CSS and JS into `src/components/primer-web/` and both license texts into `public/primer-web/`. The foundation embeds Geist and imports the element styles. Keep these files together as one revision.
3. Review the diff, update the revision above and run the browser tests. Commit the update separately so it can be reverted as a unit.

## Production deployment

GitLab CI builds the site, runs the Chromium suite and stores `dist/` as an artifact. After a merge to protected `main`, the `deploy-pages` job publishes that artifact to [Otherhours on Cloudflare Pages](https://otherhours.pages.dev/) and records the Git commit on the deployment. Retry the GitLab job to recover a failed upload.

Configure `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as protected GitLab CI/CD variables available to the `production` environment. Mask the token. Use the Cloudflare dashboard only to create the token with Pages Edit access for the hosting account.

## Accessibility checks

```sh
npx playwright install chromium
npm run test:a11y
```

The browser suite checks the homepage and dialogs with axe, keyboard focus and return, small-screen overflow, the untimed watchtower game, appearance and layout preferences, the arcade loading handshake, and navigation with JavaScript turned off. The arcade test uses a local stand-in for the game frame. Launch the real game for a release check. Set `PLAYWRIGHT_PORT` if port 4371 is busy. Try the site with a screen reader and text zoom as part of a release review.

## License

Otherhours publishes the original site code under the [MIT License](LICENSE). The distribution includes the [Primer MIT notice](public/primer-web/LICENSE.txt) and the [Geist font license](public/primer-web/GEIST-LICENSE.txt). The embedded Marshward game includes Godot, Flare artwork, and the Spectral font. See the [asset credits](public/standing-keep/credits/CREDITS.md), [Godot notice](public/standing-keep/credits/Godot.txt), and [bundled license texts](public/standing-keep/credits/licenses/) for their respective terms.
