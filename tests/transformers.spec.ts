import { test, expect } from "@playwright/test";

test.describe("Transformers chapter — A Transformer In Action widget", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/transformers");
  });

  test("widget renders with all stack layers", async ({ page }) => {
    const widget = page.locator(".widget-container").filter({ hasText: "Cara Transformer Memproses Teks" });
    await expect(widget).toBeVisible();
    await expect(widget.getByRole("button", { name: "Mulai" })).toBeVisible();
    // "Previous-token" appears twice in the stack (L1 and L4).
    await expect(widget.getByRole("button", { name: "Previous-token" }).first()).toBeVisible();
    await expect(widget.getByRole("button", { name: "Previous-token" }).nth(1)).toBeVisible();
    await expect(widget.getByRole("button", { name: "Cari lokasi adegan" })).toBeVisible();
    await expect(widget.getByRole("button", { name: "Temukan acuan kata ganti" })).toBeVisible();
    await expect(widget.getByRole("button", { name: "Temukan objek kata kerja" })).toBeVisible();
    await expect(widget.getByRole("button", { name: "Prediksi" })).toBeVisible();
  });

  test("clicking Predict shows blue's final rep and 'planet' as the top candidate", async ({ page }) => {
    const widget = page.locator(".widget-container").filter({ hasText: "Cara Transformer Memproses Teks" });
    await widget.getByRole("button", { name: "Prediksi" }).click();

    // Blue's final representation is shown above the prediction bars.
    await expect(
      widget.getByText("Martian sky", { exact: false })
    ).toBeVisible();

    // Prediction card heading.
    await expect(widget.getByText("Prediksi · Kandidat token berikutnya")).toBeVisible();

    // Top candidate is "planet".
    await expect(widget.getByText("planet").first()).toBeVisible();
    await expect(widget.getByText("62%").first()).toBeVisible();
  });

  test("clicking 'blue' at the second Previous-token layer shows it pulling 'her' as the astronaut", async ({ page }) => {
    const widget = page.locator(".widget-container").filter({ hasText: "Cara Transformer Memproses Teks" });
    // The second "Previous-token" button is L4 (the first is L1).
    await widget.getByRole("button", { name: "Previous-token" }).nth(1).click();
    await widget.getByRole("button", { name: "blue" }).click();

    // L4's head is positional — the detail card shows the "Position bias" label.
    await expect(widget.getByText("Kepunahan posisi", { exact: false }).first()).toBeVisible();

    // The Paying-attention-to table appears.
    await expect(widget.getByText("Membayar attention ke")).toBeVisible();

    // Value row contains the astronaut-on-Mars phrase (pulled from 'her' — now enriched).
    await expect(widget.getByText("the astronaut", { exact: false }).first()).toBeVisible();
  });

  test("clicking 'astronaut' at Place in the scene shows it binding to Mars", async ({ page }) => {
    const widget = page.locator(".widget-container").filter({ hasText: "Cara Transformer Memproses Teks" });
    await widget.getByRole("button", { name: "Cari lokasi adegan" }).click();
    await widget.getByRole("button", { name: "astronaut" }).click();

    // L2 head is "Place in the scene".
    await expect(widget.getByText("Cari lokasi adegan", { exact: false }).first()).toBeVisible();

    // Output rep now includes "on Mars".
    await expect(widget.getByText("currently on Mars", { exact: false }).first()).toBeVisible();
  });

  test("Next layer button advances through the stack", async ({ page }) => {
    const widget = page.locator(".widget-container").filter({ hasText: "Cara Transformer Memproses Teks" });
    // Start di L0. Next layer should move to L1 (visible as selected).
    const nextBtn = widget.getByRole("button", { name: /Lapisan berikutnya/i });
    await expect(nextBtn).toBeVisible();
    await nextBtn.click();
    // L1 is the first Previous-token button. It should now look pressed / highlighted.
    await expect(widget.getByRole("button", { name: "Previous-token" }).first()).toHaveAttribute("aria-pressed", "true");
  });
});

test.describe("Transformers chapter — Gambaran Umum Transformer widget", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/transformers");
  });

  test("overview widget renders with 4 input cells and 'tail' as the predicted next word", async ({ page }) => {
    const widget = page.locator(".widget-container").filter({ hasText: "Gambaran Umum Transformer" });
    await expect(widget).toBeVisible();
    await expect(widget.getByText("the", { exact: true }).first()).toBeVisible();
    await expect(widget.getByText("dog", { exact: true }).first()).toBeVisible();
    await expect(widget.getByText("chased", { exact: true }).first()).toBeVisible();
    await expect(widget.getByText("its", { exact: true }).first()).toBeVisible();
    // 'tail' appears inside the Predict cell, accessible via its aria-label.
    await expect(widget.getByLabel(/Prediksi kata berikutnya: tail/)).toBeVisible();
  });

  test("clicking 'its' di L2 highlights its three source cells on L1 (dog, chased, and its)", async ({ page }) => {
    const widget = page.locator(".widget-container").filter({ hasText: "Gambaran Umum Transformer" });
    await widget.getByLabel("its di L2").click();
    // Two attention sources di L1.
    await expect(widget.getByLabel("dog di L1")).toHaveAttribute("stroke", "#d97706");
    await expect(widget.getByLabel("chased di L1")).toHaveAttribute("stroke", "#d97706");
    // Plus the residual source (same column, layer below).
    await expect(widget.getByLabel("its di L1")).toHaveAttribute("stroke", "#d97706");
  });

  test("clicking 'its' di L2 shows the rep transformation in the bottom box", async ({ page }) => {
    const widget = page.locator(".widget-container").filter({ hasText: "Gambaran Umum Transformer" });
    await widget.getByLabel("its di L2").click();
    await expect(
      widget.getByText("belonging to the thing chasing it → belonging to a specific dog that is chasing it")
    ).toBeVisible();
  });

  test("clicking the Predict cell shows the predicted word in the bottom box", async ({ page }) => {
    const widget = page.locator(".widget-container").filter({ hasText: "Gambaran Umum Transformer" });
    await widget.getByLabel(/Prediksi kata berikutnya: tail/).click();
    // The bottom rep box header references the prediction; body is 'tail'.
    await expect(widget.getByText("its → predicted next word", { exact: false })).toBeVisible();
    // 'tail' appears both in the predict cell AND the rep box now; assert one is in the rep box specifically by checking for it inside the lower text region.
    await expect(widget.getByText("tail", { exact: true }).nth(1)).toBeVisible();
  });

  test("clicking the 'Resolve pronouns' label shows the layer summary", async ({ page }) => {
    const widget = page.locator(".widget-container").filter({ hasText: "Gambaran Umum Transformer" });
    await widget.getByLabel(/Temukan acuan kata ganti — klik untuk melihat cara kerja lapisan/).click();
    await expect(widget.getByText("Kata ganti 'its' melihat ke belakang", { exact: false })).toBeVisible();
  });
});
