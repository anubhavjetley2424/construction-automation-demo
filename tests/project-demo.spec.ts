import { expect, test } from "@playwright/test";
test("project journey uses fictional documents and simulated findings", async ({
  page,
}) => {
  await page.goto("/projects");
  await expect(
    page.getByRole("heading", { name: "Fieldnote Automation Hub" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "View projects" }).click();
  await page.getByRole("link", { name: /Willow Court/ }).click();
  await page.getByRole("button", { name: /Project brief/ }).click();
  await expect(
    page.getByRole("dialog", { name: "Project brief" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Close preview" }).click();
  await page.getByRole("button", { name: /Contract Check/ }).click();
  await page.getByRole("button", { name: "Run contract check" }).click();
  await expect(
    page.getByText("Could the provisional allowance", { exact: false }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Flag for review" }).click();
  await expect(page.getByText("Review recorded in this session")).toBeVisible();
  await page.getByRole("button", { name: /SOW Assistant/ }).click();
  await page.getByLabel("Sample scope draft").fill("A fictional sample scope.");
  await page.getByRole("button", { name: "Draft scope section" }).click();
  await expect(
    page.getByText("Could the installation scope", { exact: false }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Interior Designer" }).click();
  await page.getByRole("button", { name: /Documentation QA/ }).click();
  await page.getByRole("button", { name: "Run documentation QA" }).click();
  await expect(
    page.getByText("Could the joinery elevation", { exact: false }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset demo" }).click();
  await expect(page.getByText("Demo workspace reset.")).toBeVisible();
});
test("property assessment separates unknown from observed", async ({
  page,
}) => {
  await page.goto("/");
  const panel = page.getByRole("region", {
    name: "SUGGESTED PROPERTIES · NOT REFERENCED",
  });
  await expect(
    panel.getByText("no photos were analysed", { exact: false }).first(),
  ).toBeVisible();
  await expect(panel.getByText("Not shown").first()).toBeVisible();
  await expect(
    panel.getByRole("img", { name: "Bathroom: Not shown" }).first(),
  ).toBeVisible();
  await panel
    .getByRole("button", { name: "Open follow-up draft" })
    .first()
    .click();
  await expect(
    page.getByRole("dialog", { name: "Willow Court" }),
  ).toBeVisible();
});

test("reset cancels a running sample and restores draft text", async ({
  page,
}) => {
  await page.goto("/projects/willow-court");
  await page.getByRole("button", { name: /SOW Assistant/ }).click();
  await page.getByLabel("Sample scope draft").fill("temporary edit");
  await page.getByRole("button", { name: "Draft scope section" }).click();
  await page.getByRole("button", { name: "Reset demo" }).click();
  await page.getByRole("button", { name: /SOW Assistant/ }).click();
  await expect(page.getByLabel("Sample scope draft")).not.toHaveValue(
    "temporary edit",
  );
  await expect(page.getByText("1 item to review")).toHaveCount(0);
});
