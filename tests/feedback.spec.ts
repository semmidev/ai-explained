import { test, expect } from "@playwright/test";

test.describe("Chapter Feedback Form", () => {
  test("renders intro callout and form fields at bottom of chapter 1", async ({
    page,
  }) => {
    await page.goto("/computation");

    const intro = page.getByText("Kirim masukan");
    await intro.scrollIntoViewIfNeeded();
    await expect(intro).toBeVisible();

    await expect(page.getByLabel(/Email kamu/i)).toBeVisible();
    await expect(page.getByLabel("Pesan")).toBeVisible();
    await expect(page.getByRole("button", { name: /Kirim/i })).toBeVisible();
  });

  test("renders form on a different chapter (transformers)", async ({
    page,
  }) => {
    await page.goto("/transformers");
    await expect(
      page.getByRole("button", { name: /Kirim/i })
    ).toBeVisible();
  });

  test("submitting a valid form shows the thank-you message", async ({
    page,
  }) => {
    // Mock /api/feedback so this test does not call Resend.
    await page.route("**/api/feedback", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true }),
      })
    );

    await page.goto("/computation");
    await page
      .getByRole("button", { name: /Kirim/i })
      .scrollIntoViewIfNeeded();
    await page.getByLabel(/nama kamu/i).fill("Playwright");
    await page.getByLabel(/Email kamu/i).fill("test@example.com");
    await page.getByLabel("Pesan").fill("automated test, please ignore");
    await page.getByRole("button", { name: /Kirim/i }).click();

    await expect(
      page.getByText(/pesanmu sudah terkirim/i)
    ).toBeVisible({ timeout: 5_000 });
  });

  test("server error keeps the form visible and shows the error", async ({
    page,
  }) => {
    await page.route("**/api/feedback", (route) =>
      route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "Email service exploded" }),
      })
    );

    await page.goto("/computation");
    await page
      .getByRole("button", { name: /Kirim/i })
      .scrollIntoViewIfNeeded();
    await page.getByLabel(/Email kamu/i).fill("test@example.com");
    await page.getByLabel("Pesan").fill("trigger error");
    await page.getByRole("button", { name: /Kirim/i }).click();

    await expect(page.getByRole("alert").filter({ hasText: "Email service exploded" })).toContainText("Email service exploded");
    await expect(page.getByRole("button", { name: /Kirim/i })).toBeVisible();
  });
});
