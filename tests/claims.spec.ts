import { expect, test } from "@playwright/test";
import claims from "../data/claims.json";
import { ClaimIntakePage } from "../src/pages/ClaimIntakePage";

test.describe("Insurance claim intake", () => {
  test("submits a valid auto claim for an active policy", async ({ page }) => {
    const claimPage = new ClaimIntakePage(page);

    await claimPage.goto();
    await claimPage.submitClaim(claims[0]);

    await expect(claimPage.confirmationBanner).toContainText("Claim submitted");
    await expect(page.getByTestId("claim-status")).toContainText("Submitted");
  });

  test("routes high-value home claims for adjuster review", async ({ page }) => {
    const claimPage = new ClaimIntakePage(page);

    await claimPage.goto();
    await claimPage.submitClaim(claims[1]);

    await expect(page.getByTestId("claim-routing")).toContainText("Manual Adjuster Review");
  });

  test("shows validation when policy number is missing", async ({ page }) => {
    const claimPage = new ClaimIntakePage(page);

    await claimPage.goto();
    await claimPage.submitButton.click();

    await expect(page.getByText("Policy Number is required")).toBeVisible();
  });

  test("prevents duplicate claim submission", async ({ page }) => {
    const claimPage = new ClaimIntakePage(page);

    await claimPage.goto();
    await claimPage.submitClaim(claims[0]);
    await claimPage.goto();
    await claimPage.submitClaim(claims[0]);

    await expect(page.getByText("Possible duplicate claim found")).toBeVisible();
  });
});
