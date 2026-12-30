import { expect, test } from "@playwright/test";

test.describe("chapter 1 quiz", () => {
  test("answer flow: click, lock, advance, summary, retake", async ({ page }) => {
    await page.goto("/computation");

    // Reset any prior progress so the test starts clean.
    await page.evaluate(() => window.localStorage.removeItem("quiz:computation:v1"));
    await page.reload();

    const quiz = page.locator('section[aria-label="Kuis bab"]');
    await expect(quiz).toBeVisible();
    await expect(quiz.locator("h3")).toHaveText("Kuis Pemahaman");
    await expect(quiz).toContainText("Pertanyaan 1");
    await expect(quiz).toContainText(/Berapa angka yang diperlukan/);

    // Wrong answer: pick "Satu angka". Feedback should appear, all buttons disabled.
    await quiz.getByRole("button", { name: /Satu angka/ }).click();
    await expect(quiz).toContainText("Kurang tepat");
    await expect(quiz.getByRole("button", { name: /Satu angka/ })).toBeDisabled();
    await expect(quiz.getByRole("button", { name: /Tiga angka/ })).toBeDisabled();

    // Advance to Q2.
    await quiz.getByRole("button", { name: "Pertanyaan berikutnya →" }).click();
    await expect(quiz).toContainText(/Apa nama teknis/);

    // Q2 right answer: "Parameters".
    await quiz.getByRole("button", { name: /Parameter/ }).click();
    await expect(quiz).toContainText("Benar");

    // Answer remaining four questions correctly to reach summary.
    await quiz.getByRole("button", { name: "Pertanyaan berikutnya →" }).click();
    await quiz.getByRole("button", { name: /Semuanya menerima angka/ }).click();
    await quiz.getByRole("button", { name: "Pertanyaan berikutnya →" }).click();
    await quiz.getByRole("button", { name: /Parameter diatur melalui proses otomatis/ }).click();
    await quiz.getByRole("button", { name: "Pertanyaan berikutnya →" }).click();
    await quiz.getByRole("button", { name: /Tabel itu akan membutuhkan terlalu banyak entri/ }).click();
    await quiz.getByRole("button", { name: "Pertanyaan berikutnya →" }).click();
    await quiz.getByRole("button", { name: /Walaupun fungsinya bisa dihitung/ }).click();
    await quiz.getByRole("button", { name: "Selesaikan kuis" }).click();

    // Summary footer appears inside the same quiz section.
    await expect(quiz).toContainText("Kuis selesai");
    await expect(quiz).toContainText("5");
    await expect(quiz).toContainText("6");

    // Retake.
    await quiz.getByRole("button", { name: "Ulangi kuis" }).click();
    await expect(quiz).toContainText(/Berapa angka yang diperlukan/);
  });

  test("past questions remain reachable as collapsible rows", async ({ page }) => {
    await page.goto("/computation");
    await page.evaluate(() => window.localStorage.removeItem("quiz:computation:v1"));
    await page.reload();

    const quiz = page.locator('section[aria-label="Kuis bab"]');

    // Answer Q1 wrong, advance.
    await quiz.getByRole("button", { name: /Satu angka/ }).click();
    await quiz.getByRole("button", { name: "Pertanyaan berikutnya →" }).click();

    // Q1 should now appear as a collapsed row above the active Q2.
    const q1Row = quiz.getByRole("button", { name: /Pertanyaan 1.*Kurang tepat/ });
    await expect(q1Row).toBeVisible();
    await expect(q1Row).toHaveAttribute("aria-expanded", "false");

    // Q1's stem should not be visible while collapsed.
    await expect(quiz.getByText(/Berapa angka yang diperlukan/)).toBeHidden();

    // Expand Q1.
    await q1Row.click();
    await expect(q1Row).toHaveAttribute("aria-expanded", "true");
    await expect(quiz.getByText(/Berapa angka yang diperlukan/)).toBeVisible();

    // Q1's choices are still locked.
    await expect(quiz.getByRole("button", { name: /Tiga angka/ })).toBeDisabled();

    // Collapse Q1 again.
    await q1Row.click();
    await expect(q1Row).toHaveAttribute("aria-expanded", "false");
    await expect(quiz.getByText(/Berapa angka yang diperlukan/)).toBeHidden();
  });

  test("progress persists across reloads", async ({ page }) => {
    await page.goto("/computation");
    await page.evaluate(() => window.localStorage.removeItem("quiz:computation:v1"));
    await page.reload();

    const quiz = page.locator('section[aria-label="Kuis bab"]');
    await quiz.getByRole("button", { name: /Tiga angka/ }).click();
    await quiz.getByRole("button", { name: "Pertanyaan berikutnya →" }).click();
    await expect(quiz).toContainText(/Apa nama teknis/);

    await page.reload();
    await expect(quiz).toContainText(/Apa nama teknis/);

    // The previously-answered Q1 should appear as a collapsed row.
    await expect(
      quiz.getByRole("button", { name: /Pertanyaan 1.*Benar/ })
    ).toBeVisible();
  });
});
