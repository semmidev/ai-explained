import { test, expect, type Page } from "@playwright/test";

function widgetTitled(page: Page, title: string) {
  return page
    .locator(".widget-container")
    .filter({ has: page.locator("h3", { hasText: title }) });
}

test.describe("Attention chapter — playground progression", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/attention");
  });

  test("all six playgrounds render with their distinctive titles", async ({ page }) => {
    for (const title of [
      "Token Mana yang Membutuhkan Konteks?",
      "Query, Key, dan Value",
      "Menghitung Skor Kecocokan",
      "Eksperimen Softmax",
      "Attention Sink",
      "Menggabungkan Value",
    ]) {
      await expect(widgetTitled(page, title)).toBeVisible({ timeout: 15_000 });
    }
  });

  test("Menghitung Skor Kecocokan shows a match score under each token and marks the query", async ({ page }) => {
    const widget = widgetTitled(page, "Menghitung Skor Kecocokan");
    await expect(widget).toBeVisible({ timeout: 15_000 });

    // The default sentence is "I dropped the glass and it broke." with "it"
    // as the token doing the asking, so "it" is labelled as the query and
    // every other token gets a numeric score.
    await expect(widget.getByRole("button", { name: /^it\s*query$/ })).toBeVisible();
    await expect(widget.getByRole("button", { name: /^glass\s*\d+\.\d$/ })).toBeVisible();
  });

  test("Attention Sink presets explain who wins the attention", async ({ page }) => {
    const widget = widgetTitled(page, "Attention Sink");
    await expect(widget).toBeVisible({ timeout: 15_000 });

    // The widget starts on the "Nothing matches" scores, so the sink wins.
    await expect(widget.getByText(/^Semua token mendapat skor 1 atau kurang/)).toBeVisible();

    await widget.getByRole("button", { name: "Sesuatu yang cocok" }).click();
    await expect(widget.getByText(/Token A menerima hampir seluruh bobot/)).toBeVisible();

    await widget.getByRole("button", { name: "Tidak ada yang cocok" }).click();
    await expect(widget.getByText(/^Semua token mendapat skor 1 atau kurang/)).toBeVisible();
  });

  test("Menggabungkan Value blends values when attention is split", async ({ page }) => {
    const widget = widgetTitled(page, "Menggabungkan Value");
    await expect(widget).toBeVisible({ timeout: 15_000 });

    await expect(widget.getByText("Informasi yang diperoleh “it”")).toBeVisible();
    await expect(widget.getByText("the glass", { exact: true }).last()).toBeVisible();

    await widget.getByRole("tab", { name: "Bobot seimbang" }).click();
    await expect(widget.getByText("either the cat or the dog", { exact: true })).toBeVisible();
  });
});
