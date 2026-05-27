# Insurance Claims QA Suite

Portfolio QA project for testing an insurance claims application. The project shows how I design test coverage, automate critical regression paths, report defects, and connect requirements to validation.

## Domain

Insurance claim intake, claim review, claim approval, policy coverage checks, document upload, and settlement decision workflows.

## What This Project Demonstrates

- End-to-end web automation using Playwright and TypeScript
- Page object model structure for maintainable UI tests
- Data-driven test inputs for different claim types
- Positive, negative, boundary, and regression test scenarios
- Manual test documentation that maps to business requirements
- Defect reporting with expected result, actual result, severity, and impact

## Business Scenarios Covered

- Submit a valid auto claim for an active policy
- Prevent claim submission when mandatory fields are missing
- Validate policy number format and coverage status
- Verify high-value claims are routed for manual adjuster review
- Validate claim status transitions from submitted to under review
- Confirm duplicate claim detection for same policy, incident date, and loss type

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model

## Project Structure

```text
insurance-claims-qa-suite/
  data/
    claims.json
  docs/
    defect-report.md
    rtm.md
    test-cases.md
    test-strategy.md
  src/
    pages/
      ClaimIntakePage.ts
  tests/
    claims.spec.ts
  package.json
  playwright.config.ts
```

## How To Run

```bash
npm install
npm test
```

The test URLs use a placeholder base URL so the framework can be connected to a real QA environment later.

## Interview Talking Points

- I separated business-readable test cases from automation code.
- I used test data files so claim scenarios can scale without rewriting tests.
- I included RTM coverage so requirements, test cases, and automation are traceable.
- I covered high-risk workflows first: submission, validation, routing, and duplicate detection.
