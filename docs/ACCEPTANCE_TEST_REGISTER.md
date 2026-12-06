# Academy acceptance test register

Staging only. Use synthetic accounts and records. Record actor, input, expected result, observed result, evidence, date and defect ID for each execution. Negative tests must verify no database mutation. No production release until critical tests pass. This register is a test catalogue, not executed evidence.

| ID | Area | Acceptance condition | Status |
|---|---|---|---|
| UAT-001 | Access | Open protected staging | Pending |
| UAT-002 | Access | Sign in valid administrator | Pending |
| UAT-003 | Access | Reject invalid password | Pending |
| UAT-004 | Access | Sign out and deny protected data | Pending |
| UAT-005 | Access | Deny anonymous table reads | Pending |
| UAT-006 | Access | Deny anonymous writes | Pending |
| UAT-007 | Access | Deny non-admin role changes | Pending |
| UAT-008 | Courses | Open each of 20 courses | Pending |
| UAT-009 | Courses | Open each of 60 lab datasets | Pending |
| UAT-010 | Courses | Open each blank workpaper | Pending |
| UAT-011 | Courses | Select Junior Senior Lead | Pending |
| UAT-012 | Courses | Select simulation and SAP mode | Pending |
| UAT-013 | Courses | Deny unenrolled protected content | Pending |
| UAT-014 | Workpapers | Submit enrolled own workpaper | Pending |
| UAT-015 | Workpapers | Reject unenrolled submission | Pending |
| UAT-016 | Workpapers | Reject forged owner | Pending |
| UAT-017 | Workpapers | Deny other trainee read | Pending |
| UAT-018 | Workpapers | Assign reviewer | Pending |
| UAT-019 | Workpapers | Reject wrong specialization reviewer | Pending |
| UAT-020 | Workpapers | Approve assigned workpaper | Pending |
| UAT-021 | Workpapers | Reject with feedback | Pending |
| UAT-022 | Workpapers | Resubmit corrected version | Pending |
| UAT-023 | Workpapers | Preserve original evidence | Pending |
| UAT-024 | Workpapers | Reject duplicate revision | Pending |
| UAT-025 | Workpapers | Prevent revision after approval | Pending |
| UAT-026 | Paired engagements | Assign two distinct trainees | Pending |
| UAT-027 | Paired engagements | Hide partner private finding | Pending |
| UAT-028 | Paired engagements | Share handover | Pending |
| UAT-029 | Paired engagements | Allow assigned reviewer feedback | Pending |
| UAT-030 | Paired engagements | Deny unrelated participant | Pending |
| UAT-031 | Paired engagements | Preserve revision history | Pending |
| UAT-032 | Exams | Assign enrolled course and level | Pending |
| UAT-033 | Exams | Deny self review | Pending |
| UAT-034 | Exams | Submit once | Pending |
| UAT-035 | Exams | Deny other trainee paper | Pending |
| UAT-036 | Exams | Reject out-of-range score | Pending |
| UAT-037 | Exams | Pass at 80 | Pending |
| UAT-038 | Exams | Fail at 79 | Pending |
| UAT-039 | Exams | Fail critical failure at 100 | Pending |
| UAT-040 | Exams | Prevent duplicate score | Pending |
| UAT-041 | Exams | Deny wrong reviewer | Pending |
| UAT-042 | Certificates | Issue only passing result | Pending |
| UAT-043 | Certificates | Reject duplicate certificate | Pending |
| UAT-044 | Certificates | Revoke once | Pending |
| UAT-045 | Certificates | Deny trainee issuance | Pending |
| UAT-046 | Certificates | Verify exact certificate without personal data | Pending |
| UAT-047 | Certificates | Reject unknown certificate | Pending |
| UAT-048 | Career and operations | Match pasted advert | Pending |
| UAT-049 | Career and operations | Download plan | Pending |
| UAT-050 | Career and operations | Compare live job counts | Pending |
| UAT-051 | Career and operations | Verify job source links | Pending |
| UAT-052 | Career and operations | Test mobile layout | Pending |
| UAT-053 | Career and operations | Test logout and expired session | Pending |
| UAT-054 | Career and operations | Verify no assessor files in public deployment | Pending |
| UAT-055 | Career and operations | Verify rollback procedure | Pending |
