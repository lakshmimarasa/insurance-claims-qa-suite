# Sample Defect Report

## Defect ID

INS-DEF-004

## Title

Duplicate claim warning is not displayed when same policy and incident date are submitted twice.

## Environment

- QA
- Browser: Chrome
- Build: 2026.04.22-qa

## Steps To Reproduce

1. Open New Claim page.
2. Enter policy number `AUTO-102938`.
3. Select claim type `Auto`.
4. Enter incident date `2026-04-18`.
5. Enter loss amount `2450`.
6. Submit the claim.
7. Repeat the same submission with the same policy, claim type, and incident date.

## Expected Result

System should display a possible duplicate claim warning and prevent duplicate submission until reviewed.

## Actual Result

System creates a second claim without any duplicate warning.

## Severity

High

## Priority

High

## Business Impact

Duplicate claims can increase manual review effort, create incorrect reserves, and cause payment processing risk.
