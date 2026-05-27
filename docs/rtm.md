# Requirements Traceability Matrix

| Requirement ID | Requirement | Test Case IDs | Automation |
| --- | --- | --- | --- |
| REQ-CLM-001 | User can submit a valid claim for an active policy | INS-CLM-TC-001, INS-CLM-TC-008 | claims.spec.ts |
| REQ-CLM-002 | Mandatory fields must be validated before submission | INS-CLM-TC-002 | claims.spec.ts |
| REQ-CLM-003 | Invalid or inactive policies must be blocked | INS-CLM-TC-003, INS-CLM-TC-004 | Planned |
| REQ-CLM-004 | High-value claims must route to manual adjuster review | INS-CLM-TC-005 | claims.spec.ts |
| REQ-CLM-005 | Duplicate claims must be flagged | INS-CLM-TC-007 | claims.spec.ts |
| REQ-CLM-006 | Future incident dates must not be accepted | INS-CLM-TC-006 | Planned |
