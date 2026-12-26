import { test, expect } from "@playwright/test";
for (const [width, height] of [
  [1440, 900],
  [390, 844],
  [320, 640],
]) {
  test("Webbplats " + width, async ({ page }, info) => {
    await page.setViewportSize({ width, height });
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.goto("/");
    await page.evaluate(async () => {
      for (const i of document.images)
        if (i.hasAttribute("src")) {
          i.loading = "eager";
          await i.decode();
        }
      await document.fonts.ready;
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.screenshot({
      path: info.outputPath("sida.png"),
      fullPage: true,
    });
    if (width < 1020) {
      await page.getByRole("button", { name: "Öppna meny" }).click();
      await expect(page.locator("nav")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.locator("nav")).toBeHidden();
      await page.getByRole("button", { name: "Öppna meny" }).click();
    }
    await page.locator('nav a[href="#tjanster"]').click();
    await expect(page).toHaveURL(/#tjanster$/);
    if (width < 1020) await expect(page.locator("nav")).toBeHidden();
    await page.locator(".photos a").first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    if ((await page.locator(".photos a").count()) > 1) {
      await page.keyboard.press("ArrowRight");
      await expect(dialog.locator("p")).toHaveText(/^2 /);
      await dialog.getByLabel("Föregående bild").click();
      await expect(dialog.locator("p")).toHaveText(/^1 /);
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await page.locator('footer a[href="#start"]').last().click();
    await page.locator('.hero a[href="#kontakt"]').click();
    await expect(page).toHaveURL(/#kontakt$/);
    await expect(page.locator('#kontakt a[href^="tel:"]')).toHaveAttribute(
      "href",
      "tel:+46706582093",
    );
    expect(errors).toEqual([]);
  });
}
