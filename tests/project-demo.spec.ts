import { expect, test } from "@playwright/test";
test("project journey uses fictional documents and simulated findings", async ({
  page,
}) => {
  await page.goto("/projects");
  await expect(
    page.getByRole("heading", { name: "Construction Automation Hub" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "View projects" }).click();
  const projectCard = page.getByRole("link", { name: /Willow Court/ });
  await expect(
    projectCard.getByText("Alexandria NSW 2015 · Fictional example"),
  ).toBeVisible();
  await projectCard.click();
  await expect(
    page.getByText("Alexandria NSW 2015 · A fictional residential project"),
  ).toBeVisible();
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
