import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function audit(page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22a",
      "wcag22aa",
    ])
    .analyze();
  expect(violations).toEqual([]);
}
for (const width of [320, 1280]) {
  test(`Homepage and project dialogs at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ colorScheme: width === 320 ? "light" : "dark" });
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByText("Skip to main content")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await audit(page);
    for (const name of ["Studio info", "Openband", "Take a quick watch"]) {
      const trigger = page.getByRole("link", { name, exact: true });
      await trigger.focus();
      await page.keyboard.press("Enter");
      const dialog = page.locator("primer-dialog > dialog[open]");
      await expect(dialog).toHaveClass(/\bprimer-dialog\b/);
      await expect(dialog.getByRole("heading")).toBeFocused();
      const source = dialog.getByRole("link", { name: "View source on GitLab" });
      if (name === "Openband") {
        await expect(source).toHaveAttribute("href", "https://gitlab.com/otherhours/openband");
      } else {
        await expect(source).toHaveCount(0);
      }
      await audit(page);
      await dialog.getByRole("button", { name: "Close dialog" }).focus();
      await page.keyboard.press("Shift+Tab");
      await expect(dialog.locator("#action")).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(
        dialog.getByRole("button", { name: "Close dialog" }),
      ).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
    }
  });

  test(`Workbench layouts and Primer links at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const cards = page.locator("#workbench .cards");
    const list = page.getByRole("button", { name: "List view" });
    const grid = page.getByRole("button", { name: "Grid view" });
    for (const view of ["list", "grid"]) {
      await (view === "list" ? list : grid).click();
      await expect(cards).toHaveAttribute("data-view", view);
      await page.reload();
      await expect(cards).toHaveAttribute("data-view", view);
      await expect(list).toHaveAttribute("aria-pressed", String(view === "list"));
      await expect(grid).toHaveAttribute("aria-pressed", String(view === "grid"));
      await expect(cards.getByRole("link", { name: "Play Marshward" }))
        .toHaveAttribute("href", "/marshward/?play=1");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      if (view === "list") await audit(page);
    }

    const footer = page.locator("footer primer-popover");
    const trigger = footer.getByRole("button", { name: "Built with Primer" });
    await trigger.press("Enter");
    const panel = footer.getByRole("dialog", { name: "Built with Primer" });
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toBeInViewport({ ratio: 0.99 });
    await expect(panel.locator('a[href$="/primer/guides/web-components/"]')).toBeVisible();
    await audit(page);
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
  });
}

test("Appearance menu persists an override and can follow the system again", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  const dropdown = page.locator("primer-dropdown-menu");
  const trigger = dropdown.getByRole("button", { name: "Appearance" });
  for (const name of ["Dark", "Light", "System"]) {
    await trigger.press("ArrowDown");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press(name[0].toLowerCase());
    await expect(dropdown.getByRole("menuitem", { name, exact: true })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(trigger).toBeFocused();
    await expect(html).toHaveAttribute("data-primer-theme", name.toLowerCase());
    await page.reload();
    await expect(html).toHaveAttribute("data-primer-theme", name.toLowerCase());
    await expect(html).toHaveCSS("color-scheme", name === "Dark" ? "dark" : "light");
  }
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(html).toHaveCSS("color-scheme", "dark");
  await trigger.press("Enter");
  await expect(dropdown.getByRole("menu")).toBeVisible();
  await audit(page);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("Surprise me cycles through the local demos and restores focus", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Surprise me" });
  const heading = page.getByRole("dialog").getByRole("heading");
  for (let round = 0; round < 2; round++) {
    const titles = [];
    for (let draw = 0; draw < 2; draw++) {
      await trigger.press("Enter");
      await expect(heading).toBeFocused();
      titles.push(await heading.innerText());
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
    }
    expect(titles.sort()).toEqual(["Openband", "Watchtower bell"]);
  }
});

test("Watchtower can be won without a timer", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Take a quick watch", exact: true }).click();
  await expect(page.getByRole("checkbox")).not.toBeChecked();
  await page.getByRole("button", { name: "Start watch" }).click();
  for (let turn = 0; turn < 3; turn++)
    await page
      .getByRole("button", { name: "Wait for the scout" })
      .press("Enter");
  await expect(page.getByRole("status")).toContainText("At the gate");
  await page.getByRole("button", { name: "Ring the bell" }).press("Enter");
  await expect(page.getByRole("status")).toContainText("The keep holds");
  await audit(page);
});
test("Project links and content work without JavaScript", async ({
  browser, baseURL,
}) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    baseURL,
  });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Surprise me" })).toBeHidden();
  await expect(page.getByRole("link", { name: "Primer", exact: true }))
    .toHaveAttribute("href", "https://otherhours.gitlab.io/primer/");
  for (const [name, slug] of [
    ["Openband", "openband"],
    ["Play Marshward", "marshward"],
    ["Studio info", "studio"],
  ]) {
    await page.goto("/");
    await page.getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp("/" + slug + "/(?:\\?play=1)?$"));
    if (slug === "openband") {
      await expect(page.getByRole("link", { name: "View source on GitLab" }))
        .toHaveAttribute("href", "https://gitlab.com/otherhours/openband");
    }
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  await page.close();
});

test("Primer links directly to the catalog and Fable remains archived", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Primer", exact: true }))
    .toHaveAttribute("href", "https://otherhours.gitlab.io/primer/");
  await expect(page.locator('a[href="https://otherhours.gitlab.io/primer/"]')).toHaveCount(1);
  for (let i = 0; i < 4; i++) {
    await page.getByRole("button", { name: "Surprise me" }).click();
    await expect(page.getByRole("dialog").getByRole("heading")).toHaveText(/Openband|Watchtower bell/);
    await page.keyboard.press("Escape");
  }
  await page.goto("/fable/");
  await expect(page.getByRole("heading", { name: "Fable" })).toBeVisible();
});

test("Openband demo links and headlines stay inside the appropriate panel", async ({ page }) => {
  await page.goto("/");
  const opener = page.getByRole("link", { name: "Openband", exact: true });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "Openband" });
  await expect(dialog.getByRole("link", { name: "Try Openband" }))
    .toHaveAttribute("href", "https://openband.pages.dev/app?demo=1");
  await dialog.getByRole("button", { name: "Next headline" }).click();
  await expect(dialog.getByRole("status")).toContainText("CULTURE");
  await dialog.getByRole("button", { name: "Close dialog" }).click();
  await expect(opener).toBeFocused();
  await page.getByRole("link", { name: "Studio info" }).click();
  await expect(page.getByRole("dialog").getByRole("link")).toHaveCount(0);
});

test("The arcade waits for Play, then opens the local player with a way back", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  // Isolate the page and frame handshake from the engine and its large binaries.
  await page.route("**/standing-keep/play.html?ui=3", route => route.fulfill({
    contentType: "text/html",
    body: '<canvas tabindex="0"></canvas><script>parent.postMessage({player:"marshward", state:"ready"}, location.origin)</script>',
  }));
  await page.goto("/marshward/");
  await expect(page.locator("#cabinet iframe")).toHaveCount(0);
  await page.getByText("Game credits").click();
  await expect(page.getByRole("link", { name: "Godot Engine licenses" })).toBeVisible();
  await page.getByRole("button", { name: "Play Marshward" }).click();
  await expect(page.locator("#cover")).toBeHidden();
  await expect(page.frameLocator("#cabinet iframe").locator("canvas")).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.getByRole("link", { name: "Back to workbench" }).click();
  await expect(page).toHaveURL(/\/#workbench$/);
  await expect(page.getByRole("link", { name: "Play Marshward" }))
    .toHaveAttribute("href", "/marshward/?play=1");
});

test("A stalled player can be retried and canceled without losing the guide", async ({ page }) => {
  await page.clock.install();
  await page.route("**/standing-keep/play.html?ui=3", route =>
    route.fulfill({ contentType: "text/html", body: '<canvas tabindex="0"></canvas>' }));
  await page.goto("/marshward/?play=1");
  const player = page.frameLocator("#cabinet iframe").locator("canvas");
  await expect(player).toBeVisible();
  const send = (state, percent) => player.evaluate((_, payload) =>
    parent.postMessage(payload, location.origin), { player: "marshward", state, percent });
  await page.clock.fastForward(60_000);
  await send("progress", 25);
  await expect(page.locator("#load-progress")).toHaveJSProperty("value", 25);
  await page.clock.fastForward(60_000);
  await expect(page.locator("#launch")).toBeDisabled();
  await send("progress", 25);
  await page.clock.fastForward(31_000);
  const retry = page.getByRole("button", { name: "Try again" });
  await expect(retry).toBeFocused();
  await expect(page.locator(".guide")).toBeVisible();
  await expect(page.locator("#cabinet iframe")).toHaveCount(0);
  await retry.click();
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(retry).toBeFocused();
  await retry.click();
  await send("ready");
  await page.clock.fastForward(91_000);
  await expect(player).toBeFocused();
  await expect(page.locator("#cover")).toBeHidden();
});

test("The active player reports full screen failure outside the hidden cover", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(document, "fullscreenEnabled", { value: true });
    Element.prototype.requestFullscreen = async () => { throw new Error("Denied"); };
  });
  await page.route("**/standing-keep/play.html?ui=3", route => route.fulfill({
    contentType: "text/html",
    body: '<canvas tabindex="0"></canvas><script>parent.postMessage({player:"marshward",state:"ready"}, location.origin)</script>',
  }));
  await page.goto("/marshward/?play=1");
  await page.getByRole("button", { name: "Full screen" }).click();
  await expect(page.locator("#session-status")).toHaveText(/unavailable/);
  await expect(page.locator("#session-status")).toBeVisible();
  await expect(page.locator("#cover")).toBeHidden();
});
