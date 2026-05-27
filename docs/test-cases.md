# Test Cases

| Test Case ID | Scenario | Steps | Expected Result | Priority |
| --- | --- | --- | --- | --- |
| INS-CLM-TC-001 | Submit valid auto claim | Enter active auto policy, incident date, loss amount, description, then submit | Claim is created with Submitted status | High |
| INS-CLM-TC-002 | Missing policy number validation | Leave policy number blank and submit | Policy Number is required message appears | High |
| INS-CLM-TC-003 | Invalid policy format | Enter invalid policy format and submit | System blocks submission and displays format validation | Medium |
| INS-CLM-TC-004 | Inactive policy | Enter inactive policy and valid claim details | Submission is blocked with inactive policy message | High |
| INS-CLM-TC-005 | High-value claim routing | Submit claim above manual review threshold | Claim is routed to Manual Adjuster Review | High |
| INS-CLM-TC-006 | Future incident date | Enter future incident date and submit | System displays incident date validation | Medium |
| INS-CLM-TC-007 | Duplicate claim | Submit same policy, incident date, claim type twice | System identifies possible duplicate claim | High |
| INS-CLM-TC-008 | Claim status after submission | Submit valid claim and open claim summary | Status shows Submitted and claim ID is generated | High |
