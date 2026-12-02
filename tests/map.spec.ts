import { test, expect } from "@playwright/test";

test("opportunity map and lead filters remain usable", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("SALES OPPORTUNITY SUPPLY")).toHaveCount(0);
  await expect(
    page.getByRole("region", { name: "Opportunity map" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Open Willow Court on map/ }),
  ).toBeAttached();
  await page.getByRole("button", { name: /Open Willow Court on map/ }).click();
  await expect(
    page.getByRole("dialog", { name: "Willow Court" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Zoom in" }).click();
  await page.getByRole("button", { name: "Agents Not Yet Contacted" }).click();
  await expect(
    page.getByRole("button", { name: "Agents Not Yet Contacted" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(
    page.getByRole("button", { name: "Switch to dark mode" }),
  ).toBeVisible();
  await page.getByRole("tab", { name: /Buyers agents/ }).click();
  await expect(
    page.getByRole("region", { name: "Opportunity map" }),
  ).toHaveCount(0);
});
