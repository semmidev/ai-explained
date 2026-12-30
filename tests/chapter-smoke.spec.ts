// Smoke tests for chapters 2-9 (and the appendix).
// One representative widget per chapter: page loads, headline widget mounts.
// Chapter 1 has its own dedicated suite in chapter01.spec.ts.
// The transformers chapter has a dedicated suite in transformers.spec.ts.

import { test, expect } from "@playwright/test";

interface ChapterCase {
  slug: string;
  h1Contains: string;
  /** WidgetContainer titles to verify on the page (smoke check). */
  widgetTitles: string[];
}

const CHAPTERS: ChapterCase[] = [
  {
    slug: "optimization",
    h1Contains: "Optimasi",
    widgetTitles: ["Pencarian Acak dan Terarah"],
  },
  {
    slug: "neurons",
    h1Contains: "Jaringan Saraf",
    widgetTitles: ["Contoh Jaringan Saraf"],
  },
  {
    slug: "vectors",
    h1Contains: "Vektor",
    widgetTitles: ["Mendeskripsikan Sesuatu dengan Vektor"],
  },
  {
    slug: "embeddings",
    h1Contains: "Embedding",
    widgetTitles: ["Satu Dimensi, Banyak Makna"],
  },
  {
    slug: "next-word-prediction",
    h1Contains: "Prediksi Kata Berikutnya",
    widgetTitles: ["Tebak Kata Berikutnya"],
  },
  {
    slug: "attention",
    h1Contains: "Attention",
    widgetTitles: ["Token Mana yang Membutuhkan Konteks?"],
  },
  {
    slug: "positions",
    h1Contains: "Positional Encoding",
    widgetTitles: ["Urutan Kata Mengubah Makna"],
  },
  {
    slug: "appendix-pytorch",
    h1Contains: "PyTorch",
    widgetTitles: [],
  },
];

for (const ch of CHAPTERS) {
  test.describe(`/${ch.slug}`, () => {
    test("page loads with chapter title", async ({ page }) => {
      await page.goto(`/${ch.slug}`);
      await expect(page.locator("h1")).toContainText(ch.h1Contains);
    });

    for (const title of ch.widgetTitles) {
      test(`widget renders: ${title}`, async ({ page }) => {
        await page.goto(`/${ch.slug}`);
        const widget = page
          .locator(".widget-container")
          .filter({ hasText: title })
          .first();
        await expect(widget).toBeVisible({ timeout: 15000 });
      });
    }
  });
}
