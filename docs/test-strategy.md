# Test Strategy

## Objective

Validate that the insurance claims workflow accepts valid claims, blocks invalid submissions, routes risk-based claims correctly, and preserves accurate status transitions.

## Scope

In scope:

- Claim intake form
- Policy validation
- Mandatory field validation
- Claim amount boundary testing
- Duplicate claim checks
- Claim status and routing messages

Out of scope:

- Payment disbursement integration
- External document storage integration
- Production policy administration system testing

## Test Types

- Smoke testing for claim form availability and core submission path
- Functional testing for business rules and validation messages
- Regression testing for claim submission, duplicate detection, and routing
- Negative testing for missing data, invalid policy formats, inactive policies, and future incident dates
- Boundary testing for claim amounts that trigger manual review

## Entry Criteria

- Requirements are reviewed and stable
- QA environment is available
- Test data for active, inactive, and expired policies is prepared
- Build is deployed successfully

## Exit Criteria

- All critical and high-priority tests pass
- No open severity 1 or severity 2 defects
- Regression suite is executed
- Test summary report is shared with stakeholders
