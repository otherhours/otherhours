# otherhours

A static Astro site for Hugo’s after-hours software workshop. The homepage opens project dialogs with JavaScript. Each project and the studio also have a directly accessible HTML page.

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

## Production deployment

GitLab CI builds the site and stores `dist/` as an artifact. After a merge to protected `main`, the `deploy-pages` job publishes that artifact to [Otherhours on Cloudflare Pages](https://otherhours.pages.dev/) and records the Git commit on the deployment. Retry the GitLab job to recover a failed upload.

Configure `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as protected GitLab CI/CD variables available to the `production` environment. Mask the token. Use the Cloudflare dashboard only to create the token with Pages Edit access for the hosting account.

## Accessibility checks

```sh
npx playwright install chromium
npm run test:a11y
```

The browser suite checks the homepage and dialogs with axe, keyboard focus and return, small-screen overflow, the untimed watchtower game, and navigation with JavaScript turned off. Try the site with a screen reader and text zoom as part of a release review.

## License

Otherhours publishes the original site code under the [MIT License](LICENSE). The embedded Marshward game includes Godot, Flare artwork, and the Spectral font. See the [asset credits](public/standing-keep/credits/CREDITS.md), [Godot notice](public/standing-keep/credits/Godot.txt), and [bundled license texts](public/standing-keep/credits/licenses/) for their respective terms.
