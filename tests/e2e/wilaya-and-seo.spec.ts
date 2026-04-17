import { test, expect } from "@playwright/test";

test.describe("Wilaya pages", () => {
  const wilayas = ["constantine", "mila", "alger", "setif", "oran"];

  for (const slug of wilayas) {
    test(`FR /wilaya/${slug} renders with localized H1 and breadcrumb schema`, async ({
      page,
    }) => {
      await page.goto(`/wilaya/${slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        /façade monocouche/i,
      );
      const scripts = await page
        .locator('script[type="application/ld+json"]')
        .allTextContents();
      const joined = scripts.join(" ");
      expect(joined).toContain('"@type":"BreadcrumbList"');
      expect(joined).toContain('"@type":"LocalBusiness"');
    });

    test(`AR /ar/wilaya/${slug} renders in RTL`, async ({ page }) => {
      await page.goto(`/ar/wilaya/${slug}`);
      await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });
  }
});

test.describe("SEO fundamentals", () => {
  test("sitemap is reachable and contains all expected URLs", async ({ request }) => {
    const indexRes = await request.get("/sitemap-index.xml");
    expect(indexRes.status()).toBe(200);
    const sub = await request.get("/sitemap-0.xml");
    expect(sub.status()).toBe(200);
    const body = await sub.text();
    expect(body).toContain("touche-monocouche.com/");
    expect(body).toContain("touche-monocouche.com/ar/");
    expect(body).toContain("touche-monocouche.com/wilaya/constantine/");
  });

  test("robots.txt references sitemap", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain("Sitemap:");
  });

  test("CNAME file is deployed with custom domain", async ({ request }) => {
    const res = await request.get("/CNAME");
    expect(res.status()).toBe(200);
    expect((await res.text()).trim()).toBe("touche-monocouche.com");
  });

  test("canonical and hreflang tags are set on homepage", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://touche-monocouche.com/",
    );
    await expect(page.locator('link[hreflang="fr-DZ"]')).toHaveCount(1);
    await expect(page.locator('link[hreflang="ar-DZ"]')).toHaveCount(1);
    await expect(page.locator('link[hreflang="x-default"]')).toHaveCount(1);
  });

  test("contact page is correctly absent (404)", async ({ request }) => {
    const res = await request.get("/contact");
    expect(res.status()).toBe(404);
  });
});
