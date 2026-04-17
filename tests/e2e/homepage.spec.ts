import { test, expect } from "@playwright/test";

test.describe("Homepage FR", () => {
  test("renders hero with main headline and primary CTA", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Touche Monocouche/i);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /travaux sérieux/i,
    );
    await expect(page.getByRole("link", { name: /demander un devis/i }).first())
      .toHaveAttribute("href", /wa\.me\/213657166133/);
  });

  test("LocalBusiness and FAQPage JSON-LD are present", async ({ page }) => {
    await page.goto("/");
    const scripts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const joined = scripts.join(" ");
    expect(joined).toContain('"@type":"LocalBusiness"');
    expect(joined).toContain('"@type":"FAQPage"');
  });

  test("language switcher links to AR and back", async ({ page }) => {
    await page.goto("/");
    const toAr = page.getByRole("link", { name: /changer la langue/i });
    await expect(toAr).toHaveAttribute("href", "/ar/");
    await toAr.click();
    await expect(page).toHaveURL(/\/ar\/?$/);
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  });

  test("service cards link to detail pages", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /façade monocouche/i }).first().click();
    await expect(page).toHaveURL(/facade-monocouche/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /façade monocouche/i,
    );
  });
});

test.describe("Homepage AR", () => {
  test("renders with dir=rtl and Arabic content", async ({ page }) => {
    await page.goto("/ar/");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("أشغال");
  });
});
