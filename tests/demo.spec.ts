import { test, expect } from "@playwright/test";
test("search, research, approve and reset stay in the demo", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Outreach Hub · Demo" }),
  ).toBeVisible();
  await page.getByLabel("Search contacts or opportunities").fill("Quarry");
  await page
    .getByRole("button", { name: /Quarry House/ })
    .first()
    .click();
  const dialog = page.getByRole("dialog");
  const photo = dialog.getByRole("img", {
    name: "Illustrative stock photograph, not the fictional property",
  });
  await expect(photo).toBeVisible();
  await expect(
    dialog.getByText("Illustrative stock photo � not this property"),
  ).toBeVisible();
  await expect
    .poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await dialog.getByRole("button", { name: "AI research" }).click();
  await expect(
    dialog.getByText("The fictional brief", { exact: false }),
  ).toBeVisible();
  await dialog.getByLabel("Subject").fill("");
  await dialog
    .getByRole("button", { name: "Approve simulated outreach" })
    .click();
  await expect(
    dialog.getByText("Add a subject and message", { exact: false }),
  ).toBeVisible();
  await dialog.getByLabel("Subject").fill("A considered introduction");
  await dialog
    .getByRole("button", { name: "Approve simulated outreach" })
    .click();
  await expect(
    page.getByText("No email was sent", { exact: false }),
  ).toBeVisible();
  await page.getByRole("tab", { name: /Sent log/ }).click();
  await expect(
    page.getByRole("table").getByText("Quarry House", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset demo", exact: true }).click();
  await expect(page.getByText("Demo reset", { exact: false })).toBeVisible();
});
test("empty search, tabs and keyboard details", async ({ page }) => {
  await page.goto("/");
  await page
    .getByLabel("Search contacts or opportunities")
    .fill("nothing matches this");
  await expect(
    page.getByText("No opportunities match this view."),
  ).toBeVisible();
  await page.getByRole("tab", { name: /Architects/ }).click();
  await page
    .getByRole("button", { name: /Willow Court/ })
    .first()
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("tab", { name: /Buyers agents/ }).click();
  await expect(page.getByText("REGION OF ACTIVITY")).toBeVisible();
});
