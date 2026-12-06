# SEC-08 | Security Documentation

**1. What is a role specification?**

An approved description of business functions, permissions and scope.

**2. Why document role ownership?**

To establish accountability for access decisions.

**3. What is a knowledge-base article?**

A reusable, validated procedure for a known issue.

**4. Why include prerequisites in an SOP?**

To identify required access, conditions and approvals before execution.

**5. What is evidence traceability?**

A documented link from evidence to its source, period and case.

**6. Why record report parameters?**

To make an extract reproducible and establish its scope.

**7. Why distinguish observed facts from assumptions?**

To avoid presenting unsupported conclusions as evidence.

**8. What is document version control?**

Tracking revisions, authors, dates and approvals.

**9. Why redact sensitive information?**

To protect data while retaining necessary evidence.

**10. What is a change specification?**

A record of the proposed change, justification, scope and tests.

**11. What is a reviewer signoff?**

Documented approval by an authorized reviewer.

**12. Why preserve original evidence?**

To maintain integrity and reproducibility.

**13. What is a positive test record?**

Evidence that an approved function succeeds.

**14. What is a negative test record?**

Evidence that a prohibited function remains denied.

**15. Why avoid publishing unverified fixes?**

They may cause incorrect or unauthorized changes.

**16. Lab 1: compare these records: [{"role": "Z_BUY_1000", "owner": "Procurement", "scope": "plant 1000", "approval": "APR81"}, {"role": "Z_BUY_2000", "owner": "", "scope": "plant 2000", "approval": ""}]. What is the expected disposition?**

[{"record_id": "Z_BUY_1000", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "Z_BUY_2000", "observation": "role=Z_BUY_2000; owner=missing; scope=plant 2000; approval=missing", "decision": "Investigate or hold pending authorization", "action": "Document business purpose, objects, org values, owner and approval; hold incomplete role specification.", "evidence": "Versioned specification and approval references", "review_status": "Pending independent review"}]

**17. Lab 2: compare these records: [{"article": "KB81", "symptom": "missing plant", "verified": "yes", "reviewer": "Lead"}, {"article": "KB82", "symptom": "missing tile", "verified": "no", "reviewer": ""}]. What is the expected disposition?**

[{"record_id": "KB81", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "KB82", "observation": "article=KB82; symptom=missing tile; verified=no; reviewer=missing", "decision": "Investigate or hold pending authorization", "action": "Write reproducible steps with prerequisites, diagnosis, safe resolution and escalation; mark unverified article draft.", "evidence": "Reviewed article and reproduction record", "review_status": "Pending independent review"}]

**18. Lab 3: compare these records: [{"evidence": "EV81", "period": "2026-11", "source": "SUIM", "reference": "INC81"}, {"evidence": "EV82", "period": "", "source": "SUIM", "reference": ""}]. What is the expected disposition?**

[{"record_id": "EV81", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "EV82", "observation": "evidence=EV82; period=missing; source=SUIM; reference=missing", "decision": "Investigate or hold pending authorization", "action": "Record report parameters, period, system/client, extraction date and ticket linkage; request missing provenance.", "evidence": "Evidence index and completeness check", "review_status": "Pending independent review"}]

**19. How do you handle missing evidence?**

Document the gap, qualify the conclusion and escalate to the responsible owner.

**20. How do you verify a correction?**

Capture baseline, obtain approval, perform controlled positive and negative tests and document actual results.