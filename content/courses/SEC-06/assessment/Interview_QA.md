# SEC-06 | Authorization Troubleshooting

**1. What does SU53 show?**

Recent failed authorization check information for the relevant user context.

**2. When should SU53 be captured?**

Immediately after reproducing the relevant failure.

**3. What does STAUTHTRACE capture?**

Authorization checks during a scoped reproduction.

**4. What does SUIM help establish?**

User, role and authorization assignments.

**5. What does S_TCODE check?**

Authorization to start a transaction, not all business actions.

**6. What does ACTVT 03 usually mean?**

Display activity where the object uses that value.

**7. What does ACTVT 02 usually mean?**

Change activity where the object uses that value.

**8. Why check WERKS?**

To verify authorized plant scope.

**9. Why check BUKRS?**

To verify authorized company code scope.

**10. What is a negative test?**

A test confirming a prohibited action remains denied.

**11. Why inspect PFCG?**

To compare maintained role authorization values with approved requirements.

**12. Why avoid wildcard fixes?**

They can introduce excessive privileges.

**13. Why distinguish a legitimate denial from a defect?**

Not every failed check should result in additional access.

**14. Why limit trace duration?**

To reduce unnecessary collection and performance impact.

**15. What closes a troubleshooting ticket?**

Documented diagnosis, approved action where needed, and verified outcome.

**16. Lab 1: compare these records: [{"user": "BUY01", "object": "M_BEST_WRK", "field": "WERKS", "required": "1000", "assigned": "1000"}, {"user": "BUY02", "object": "M_BEST_WRK", "field": "WERKS", "required": "2000", "assigned": "1000"}]. What is the expected disposition?**

[{"record_id": "BUY01", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "BUY02", "observation": "user=BUY02; object=M_BEST_WRK; field=WERKS; required=2000; assigned=1000", "decision": "Investigate or hold pending authorization", "action": "Confirm approved plant scope; propose restricted role correction in DEV; retest allowed and denied plants.", "evidence": "Failed check, approval, role comparison and positive/negative tests", "review_status": "Pending independent review"}]

**17. Lab 2: compare these records: [{"user": "FIN01", "object": "F_BKPF_BUK", "field": "BUKRS", "required": "1000", "assigned": "1000"}, {"user": "FIN02", "object": "F_BKPF_BUK", "field": "BUKRS", "required": "2000", "assigned": "1000"}]. What is the expected disposition?**

[{"record_id": "FIN01", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "FIN02", "observation": "user=FIN02; object=F_BKPF_BUK; field=BUKRS; required=2000; assigned=1000", "decision": "Investigate or hold pending authorization", "action": "Verify company-code entitlement before changing derived role; reject wildcard access.", "evidence": "Approved company code, derived role comparison, regression results", "review_status": "Pending independent review"}]

**18. Lab 3: compare these records: [{"user": "OPS01", "check": "S_TCODE", "result": "pass", "context": "transaction start"}, {"user": "OPS02", "check": "M_BEST_EKG", "result": "fail", "context": "purchase order save"}]. What is the expected disposition?**

[{"record_id": "OPS01", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "OPS02", "observation": "user=OPS02; check=M_BEST_EKG; result=fail; context=purchase order save", "decision": "Investigate or hold pending authorization", "action": "Distinguish transaction start from business authorization; trace the save action and stop trace afterward.", "evidence": "Trace timestamp, failing object and scoped remediation proposal", "review_status": "Pending independent review"}]

**19. How do you handle missing evidence?**

Document the gap, qualify the conclusion and escalate to the responsible owner.

**20. How do you verify a correction?**

Capture baseline, obtain approval, perform controlled positive and negative tests and document actual results.