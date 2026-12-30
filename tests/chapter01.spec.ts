import { test, expect } from "@playwright/test";

test.describe("Chapter 1: Computation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/computation");
  });

  test("renders chapter title and key prose", async ({ page }) => {
    await expect(page.locator("h1")).toContainText("Komputasi");
    await expect(
      page.getByRole("heading", { name: "Berpikir sebagai Fungsi" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Fungsi dengan Pengatur" }),
    ).toBeVisible();
  });

  test.describe("sidebar on desktop viewport", () => {
    test.use({ viewport: { width: 1280, height: 800 } });

    test("lists this chapter's sections and jumps to the one clicked", async ({
      page,
    }) => {
      const sidebar = page.locator("nav.w-64");
      const sectionLink = sidebar.getByRole("link", {
        name: "Fungsi dengan Pengatur",
      });
      await expect(sectionLink).not.toHaveAttribute("aria-current");

      await sectionLink.click();

      await expect(page).toHaveURL("/computation#functions-with-knobs");
      await expect(
        page.getByRole("heading", { name: "Fungsi dengan Pengatur" }),
      ).toBeInViewport();
      await expect(sectionLink).toHaveAttribute("aria-current", "location");
    });

    test("lists the PyTorch notebook and the quiz after the sections", async ({
      page,
    }) => {
      const sidebar = page.locator("nav.w-64");
      const quizLink = sidebar.getByRole("link").last();
      await expect(quizLink).toHaveText("Kuis");

      await quizLink.click();
      await expect(quizLink).toHaveAttribute("aria-current", "location");

      await sidebar.getByRole("link", { name: "Coba di PyTorch" }).click();

      await expect(page).toHaveURL("/computation#try-it-in-pytorch");
      await expect(
        page.getByRole("link", { name: /Buka di Google Colab/ }),
      ).toBeInViewport();
    });

    test("highlights a clicked section that cannot scroll to the top", async ({
      page,
    }) => {
      // Tall enough that the last two entries share the final screen.
      await page.setViewportSize({ width: 1280, height: 2400 });
      const sidebar = page.locator("nav.w-64");
      const quizLink = sidebar.getByRole("link", { name: "Kuis" });
      const pytorchLink = sidebar.getByRole("link", {
        name: "Coba di PyTorch",
      });

      await quizLink.click();
      await expect(quizLink).toHaveAttribute("aria-current", "location");

      await pytorchLink.click();
      await expect(pytorchLink).toHaveAttribute("aria-current", "location");
      await expect(quizLink).not.toHaveAttribute("aria-current");
    });

    test("chapter menu switches to another chapter", async ({ page }) => {
      const sidebar = page.locator("nav.w-64");
      const chapterMenu = sidebar.getByRole("button", {
        name: "Pilih bab",
      });
      await expect(chapterMenu).toContainText("Komputasi");

      await chapterMenu.click();
      await page.getByRole("link", { name: /Jaringan Saraf/ }).click();

      await expect(page).toHaveURL("/neurons");
      await expect(chapterMenu).toContainText("Jaringan Saraf");
      await expect(
        sidebar.getByRole("link", { name: "Tiga Neuron untuk Memecahkan XOR" }),
      ).toBeVisible();
    });

    test("a page with no sections lists the chapters instead", async ({
      page,
    }) => {
      await page.goto("/introduction");
      const sidebar = page.locator("nav.w-64");
      await expect(
        sidebar.getByRole("link", { name: /Jaringan Saraf/ }),
      ).toBeVisible();
    });
  });

  test("chapter nav links to next chapter (optimization)", async ({ page }) => {
    const nextLink = page.locator('a[href="/optimization"]').last();
    await nextLink.scrollIntoViewIfNeeded();
    await expect(nextLink).toBeVisible();
    await expect(nextLink).toContainText("Optimasi");
  });

  for (const widgetTitle of [
    "Angka di Mana-Mana",
    "Mesin Fungsi",
    "Eksperimen Parameter",
    "Seberapa Besar Tabel Pencarian?",
  ]) {
    test(`widget renders: ${widgetTitle}`, async ({ page }) => {
      const widget = page
        .locator(".widget-container")
        .filter({ hasText: widgetTitle })
        .first();
      await expect(widget).toBeVisible({ timeout: 15000 });
    });
  }

  test("Numbers Everywhere widget reset button works", async ({ page }) => {
    const widget = page
      .locator(".widget-container")
      .filter({ hasText: "Angka di Mana-Mana" })
      .first();
    await expect(widget).toBeVisible({ timeout: 15000 });

    // Type into the text input and verify the value changes
    const textInput = widget.getByPlaceholder("Ketik sesuatu...");
    await textInput.fill("changed");
    await expect(textInput).toHaveValue("changed");

    // Click reset, verify text returns to default "Hello!"
    await widget.getByRole("button", { name: "Atur Ulang Simulasi" }).click();
    await expect(textInput).toHaveValue("Hello!");
  });
});
