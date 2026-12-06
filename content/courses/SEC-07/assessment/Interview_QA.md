# SEC-07 | Security Production Support

**1. What determines incident priority?**

Business impact and urgency under the agreed support policy.

**2. What is an SLA?**

An agreed service level target such as response or restoration time.

**3. What is a workaround?**

A temporary approved method to restore service without necessarily removing the cause.

**4. What is root cause analysis?**

Investigation of the underlying cause of an incident.

**5. What should a shift handover contain?**

Open issues, owners, next actions, deadlines and risks.

**6. Why verify target access after a provisioning timeout?**

A timeout does not establish whether the target change occurred.

**7. When should a provisioning retry occur?**

After checking approval, target state and the cause of failure.

**8. What is incident escalation?**

Routing an issue to the appropriate authority or specialist when required.

**9. What is a major incident?**

An incident meeting defined high-impact criteria requiring coordinated response.

**10. Why record timestamps?**

To reconstruct events and evaluate service targets.

**11. What distinguishes incident and problem management?**

Incidents restore service; problem management addresses underlying causes.

**12. Why use a knowledge base?**

To reuse validated troubleshooting procedures.

**13. What is a duplicate ticket risk?**

Conflicting actions or inaccurate workload reporting.

**14. Why avoid direct production changes?**

They may bypass authorization and change governance.

**15. What supports ticket closure?**

Verified resolution, evidence and required stakeholder confirmation.

**16. Lab 1: compare these records: [{"ticket": "INC701", "impact": "single user", "urgency": "low", "status": "open"}, {"ticket": "INC702", "impact": "warehouse stopped", "urgency": "high", "status": "open"}]. What is the expected disposition?**

[{"record_id": "INC701", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "INC702", "observation": "ticket=INC702; impact=warehouse stopped; urgency=high; status=open", "decision": "Investigate or hold pending authorization", "action": "Prioritize INC702 under local SLA; assign owner and communicate impact; retain INC701 in queue.", "evidence": "Priority rationale, timestamps, owner and communication", "review_status": "Pending independent review"}]

**17. Lab 2: compare these records: [{"request": "GRC004A", "approval": "approved", "connector": "healthy", "target_status": "assigned"}, {"request": "GRC004", "approval": "approved", "connector": "timeout", "target_status": "missing"}]. What is the expected disposition?**

[{"record_id": "GRC004A", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "GRC004", "observation": "request=GRC004; approval=approved; connector=timeout; target_status=missing", "decision": "Investigate or hold pending authorization", "action": "Check target before retry to prevent duplicate assignment; escalate connector failure; reconcile after authorized retry.", "evidence": "Request audit trail, connector error and target reconciliation", "review_status": "Pending independent review"}]

**18. Lab 3: compare these records: [{"ticket": "INC705", "owner": "Alex", "next_action": "monitor", "due": "18:00"}, {"ticket": "INC706", "owner": "", "next_action": "investigate", "due": "17:00"}]. What is the expected disposition?**

[{"record_id": "INC705", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "INC706", "observation": "ticket=INC706; owner=missing; next_action=investigate; due=17:00", "decision": "Investigate or hold pending authorization", "action": "Assign accountable owner and explicit next action; communicate deadline and obtain acknowledgement.", "evidence": "Handover register and receiving analyst acknowledgement", "review_status": "Pending independent review"}]

**19. How do you handle missing evidence?**

Document the gap, qualify the conclusion and escalate to the responsible owner.

**20. How do you verify a correction?**

Capture baseline, obtain approval, perform controlled positive and negative tests and document actual results.