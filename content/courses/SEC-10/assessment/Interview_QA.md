# SEC-10 | Firefighter and Emergency Access

**1. What is emergency access management?**

Governed temporary elevated access for justified exceptional work.

**2. What is a Firefighter ID?**

An emergency access identity used in configured ID-based EAM.

**3. What is the purpose of a controller?**

Review emergency activity according to the configured governance process.

**4. What is the purpose of a Firefighter owner?**

Oversee the emergency access assignment and ownership responsibilities.

**5. Why require a business reason?**

To establish justification and expected scope.

**6. Why set expiry?**

To limit the duration of elevated access.

**7. Why retain session logs?**

To support independent review of actual activity.

**8. What is an out-of-scope activity?**

An action outside the approved emergency purpose or permissions.

**9. How should missing logs be handled?**

Investigate, escalate and qualify the review rather than assert compliance.

**10. Why review overdue sessions?**

Delayed review increases the time unauthorized activity may remain undetected.

**11. What does ME23N generally support?**

Displaying a purchase order.

**12. What does ME22N generally support?**

Changing a purchase order.

**13. Does a transaction start prove a business change occurred?**

No; corroborating change evidence is needed.

**14. Why reconcile emergency assignments?**

To detect expired, excessive or unauthorized access.

**15. What supports emergency access closure?**

Verified expiry or revocation, activity review and documented exception resolution.

**16. Lab 1: compare these records: [{"request": "FF101", "reason": "urgent close", "approver": "Controller A", "expiry": "2026-12-05 18:00"}, {"request": "FF102", "reason": "urgent fix", "approver": "", "expiry": ""}]. What is the expected disposition?**

[{"record_id": "FF101", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "FF102", "observation": "request=FF102; reason=urgent fix; approver=missing; expiry=missing", "decision": "Investigate or hold pending authorization", "action": "Hold assignment until authorized approval, scope and expiry are documented; use approved emergency escalation.", "evidence": "Request record and approval decision", "review_status": "Pending independent review"}]

**17. Lab 2: compare these records: [{"session": "FF103", "approved_scope": "display PO", "activity": "ME23N", "review": "complete"}, {"session": "FF104", "approved_scope": "display PO", "activity": "ME22N", "review": "pending"}]. What is the expected disposition?**

[{"record_id": "FF103", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "FF104", "observation": "session=FF104; approved_scope=display PO; activity=ME22N; review=pending", "decision": "Investigate or hold pending authorization", "action": "Investigate change activity against scope; preserve logs and escalate to controller; do not infer fraud solely from transaction start.", "evidence": "Session log, change evidence and controller disposition", "review_status": "Pending independent review"}]

**18. Lab 3: compare these records: [{"session": "FF105", "review_due": "2026-12-03", "review_date": "2026-12-02", "controller": "Controller A"}, {"session": "FF106", "review_due": "2026-12-03", "review_date": "", "controller": "Controller B"}]. What is the expected disposition?**

[{"record_id": "FF105", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "FF106", "observation": "session=FF106; review_due=2026-12-03; review_date=missing; controller=Controller B", "decision": "Investigate or hold pending authorization", "action": "As of 2026-12-05 flag overdue review; escalate and track completion without backdating.", "evidence": "Review aging report, escalation and closure evidence", "review_status": "Pending independent review"}]

**19. How do you handle missing evidence?**

Document the gap, qualify the conclusion and escalate to the responsible owner.

**20. How do you verify a correction?**

Capture baseline, obtain approval, perform controlled positive and negative tests and document actual results.