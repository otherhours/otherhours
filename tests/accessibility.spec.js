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
      const dialog = page.getByRole("dialog");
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
}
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
  browser,
}) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    baseURL: "http://127.0.0.1:4371",
  });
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
    .toHaveAttribute("href", "https://otherhours-primer.pages.dev/");
  await expect(page.locator('a[href="https://otherhours-primer.pages.dev/"]')).toHaveCount(1);
  for (let i = 0; i < 4; i++) {
    await page.getByRole("button", { name: "Surprise me" }).click();
    await expect(page.getByRole("dialog").getByRole("heading")).toHaveText(/Openband|Watchtower bell/);
    await page.keyboard.press("Escape");
  }
  await page.goto("/fable/");
  await expect(page.getByRole("heading", { name: "Fable" })).toBeVisible();
});
