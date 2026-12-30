import { test, expect } from "@playwright/test";

test.describe("Mobile chapter drawer", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("hamburger opens drawer; clicking a chapter navigates and closes it", async ({
    page,
  }) => {
    await page.goto("/computation");

    const hamburger = page.getByRole("button", { name: "Buka daftar bab" });
    await expect(hamburger).toBeVisible();

    await hamburger.click();

    // Drawer is open — close button visible.
    const closeButton = page
      .getByRole("button", { name: "Tutup daftar bab" })
      .first();
    await expect(closeButton).toBeVisible();

    // The drawer leads with this chapter's sections; other chapters are
    // behind the chapter menu. Pick "Neural Networks" (chapter 3, neurons).
    await page.getByRole("button", { name: "Pilih bab" }).click();
    await page.getByRole("link", { name: /Jaringan Saraf/ }).click();

    await expect(page).toHaveURL("/neurons");

    // Drawer closes after route change.
    await expect(
      page.getByRole("button", { name: "Tutup daftar bab" }).first(),
    ).not.toBeVisible();
  });

  test("clicking a section jumps to it and closes the drawer", async ({
    page,
  }) => {
    await page.goto("/computation");
    await page.getByRole("button", { name: "Buka daftar bab" }).click();

    await page.getByRole("link", { name: "Fungsi dengan Pengatur" }).click();

    await expect(page).toHaveURL("/computation#functions-with-knobs");
    await expect(
      page.getByRole("button", { name: "Tutup daftar bab" }).first(),
    ).not.toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Fungsi dengan Pengatur" }),
    ).toBeInViewport();
  });

  test("hamburger is hidden on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/computation");
    await expect(
      page.getByRole("button", { name: "Buka daftar bab" }),
    ).not.toBeVisible();
  });
});
