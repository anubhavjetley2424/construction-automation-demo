import { expect, test } from "@playwright/test";
test("source hero renders with demo identity and no banner", async ({
  page,
}) => {
  await page.goto("/projects");
  await expect(
    page.getByRole("heading", { name: "Fieldnote Demo Automation Hub" }),
  ).toBeVisible();
  await expect(page.locator(".demo-banner")).toHaveCount(0);
  await expect(page.locator(".knowledge-graph-canvas")).toBeVisible();
  await expect(
    page.locator(".knowledge-graph-pill.is-visible").first(),
  ).toBeAttached();
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Outreach Hub · Demo" }),
  ).toBeVisible();
  await expect(
    page.getByText("SUGGESTED PROPERTIES · NOT REFERENCED"),
  ).toHaveCount(0);
  await expect(page.locator(".demo-banner")).toHaveCount(0);
});
