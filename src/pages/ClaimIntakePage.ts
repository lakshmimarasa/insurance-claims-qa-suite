import { expect, type Locator, type Page } from "@playwright/test";

export class ClaimIntakePage {
  readonly page: Page;
  readonly policyNumber: Locator;
  readonly claimType: Locator;
  readonly incidentDate: Locator;
  readonly lossAmount: Locator;
  readonly description: Locator;
  readonly submitButton: Locator;
  readonly confirmationBanner: Locator;

  constructor(page: Page) {
    this.page = page;
    this.policyNumber = page.getByLabel("Policy Number");
    this.claimType = page.getByLabel("Claim Type");
    this.incidentDate = page.getByLabel("Incident Date");
    this.lossAmount = page.getByLabel("Estimated Loss Amount");
    this.description = page.getByLabel("Incident Description");
    this.submitButton = page.getByRole("button", { name: "Submit Claim" });
    this.confirmationBanner = page.getByTestId("claim-confirmation");
  }

  async goto() {
    await this.page.goto("/claims/new");
    await expect(this.page.getByRole("heading", { name: "New Claim" })).toBeVisible();
  }

  async submitClaim(claim: {
    policyNumber: string;
    claimType: string;
    incidentDate: string;
    lossAmount: number;
    description: string;
  }) {
    await this.policyNumber.fill(claim.policyNumber);
    await this.claimType.selectOption(claim.claimType);
    await this.incidentDate.fill(claim.incidentDate);
    await this.lossAmount.fill(String(claim.lossAmount));
    await this.description.fill(claim.description);
    await this.submitButton.click();
  }
}
