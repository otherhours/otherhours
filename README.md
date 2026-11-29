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

Production is hosted at https://otherhours.pages.dev. The Pages project uses Direct Upload. To release a new version, build the GitLab `main` branch and upload the contents of `dist/` to the `otherhours` Pages project. A GitLab push by itself does not publish a release.

## Accessibility checks

```sh
npx playwright install chromium
npm run test:a11y
```

The browser suite checks the homepage and dialogs with axe, keyboard focus and return, small-screen overflow, the untimed watchtower game, and navigation with JavaScript turned off. Try the site with a screen reader and text zoom as part of a release review.
