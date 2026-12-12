import { defineConfig } from "@playwright/test";
const port = Number(process.env.PLAYWRIGHT_PORT || 4371);
const baseURL = 'http://127.0.0.1:' + port;

export default defineConfig({
  testDir: "./tests",
  use: { baseURL },
  webServer: {
    command: `npm run preview -- --ignore-lock --host 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
