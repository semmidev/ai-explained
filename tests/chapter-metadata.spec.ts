import { test, expect } from "@playwright/test";

const cases = [
  { slug: "computation", expectedTitle: "Komputasi — Apa Itu Model AI?" },
  { slug: "attention", expectedTitle: "Memahami Attention pada Transformer secara Interaktif" },
  { slug: "transformers", expectedTitle: "Transformer — Cara Kerja LLM" },
];

for (const c of cases) {
  test(`/${c.slug} has correct metadata`, async ({ page }) => {
    await page.goto(`/${c.slug}`, { waitUntil: "networkidle" });
    await expect(page).toHaveTitle(
      `${c.expectedTitle} — Belajar AI Lapis demi Lapis`,
    );
    const ogImage = await page.evaluate(() => {
      const metaTag = document.querySelector(`meta[property="og:image"]`);
      return metaTag?.getAttribute("content") || null;
    });
    expect(ogImage).toContain(`/og/${c.slug}.png`);
  });
}
