import { test, expect } from "@playwright/test";
test("search, research, approve and reset are isolated", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await expect(page.getByText("SYNTHETIC DEMO")).toBeVisible();
  await page.getByRole("button", { name: "Explore opportunities" }).click();
  await page.getByLabel("Search opportunities").fill("Quarry");
  await expect(
    page.getByRole("button", { name: /Quarry House/ }).first(),
  ).toBeVisible();
  await page
    .getByRole("button", { name: /Quarry House/ })
    .first()
    .click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Refresh research" }).click();
  await expect(
    dialog.getByText("Synthetic research refreshed", { exact: false }),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Review draft" }).click();
  await dialog.getByLabel("Subject").fill("");
  await dialog.getByRole("button", { name: "Approve draft" }).click();
  await expect(
    dialog.getByText("Add a subject and message", { exact: false }),
  ).toBeVisible();
  await dialog.getByLabel("Subject").fill("A considered introduction");
  await dialog.getByRole("button", { name: "Approve draft" }).click();
  await expect(
    dialog.getByText("Nothing was sent", { exact: false }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  if (isMobile)
    await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page.getByRole("button", { name: "Reset demo" }).click();
  await expect(
    page.getByText("Demo reset to its starting state."),
  ).toBeVisible();
});
test("empty filter and keyboard-accessible details", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Explore opportunities" }).click();
  await page.getByLabel("Search opportunities").fill("nothing matches this");
  await expect(page.getByText("No opportunities found")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page
    .getByRole("button", { name: /Willow Court/ })
    .first()
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
