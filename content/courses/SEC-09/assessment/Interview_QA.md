# SEC-09 | Fiori Security

**1. What is a Fiori business catalog?**

A collection of app content assigned through roles.

**2. What do spaces and pages organize?**

Launchpad navigation and app presentation.

**3. Does a visible tile prove backend authorization?**

No; service and business checks may still fail.

**4. What is OData used for?**

Exposing application data and operations through a service interface.

**5. What does HTTP 403 indicate?**

The request was forbidden; the precise cause requires investigation.

**6. What does HTTP 200 establish?**

A successful HTTP response, not necessarily complete business authorization.

**7. What does S_SERVICE support?**

Authorization checks for external services where applicable.

**8. Why inspect backend traces?**

To identify failed business authorization checks.

**9. Why check service activation?**

An unavailable service can prevent application execution independently of role assignment.

**10. What is a target mapping?**

Configuration linking a navigation intent to an application target.

**11. Why distinguish hub and embedded deployment?**

The location of service and authorization checks may differ.

**12. Why check role assignments first for a missing app?**

The required launchpad content may not be assigned.

**13. Why avoid broad service authorization?**

It can expose services beyond approved business requirements.

**14. What should Fiori regression testing cover?**

Navigation, service access, approved business actions and prohibited actions.

**15. Why verify application-specific requirements?**

Required services and authorization objects vary by app and release.

**16. Lab 1: compare these records: [{"user": "FIO91", "catalog": "Z_MM_CAT", "space": "Z_MM_SPACE", "assignment": "yes"}, {"user": "FIO92", "catalog": "Z_MM_CAT", "space": "Z_MM_SPACE", "assignment": "no"}]. What is the expected disposition?**

[{"record_id": "FIO91", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "FIO92", "observation": "user=FIO92; catalog=Z_MM_CAT; space=Z_MM_SPACE; assignment=no", "decision": "Investigate or hold pending authorization", "action": "Verify approved business role, catalog and space/page assignment; test launchpad visibility after approved correction.", "evidence": "Role content comparison and launchpad test", "review_status": "Pending independent review"}]

**17. Lab 2: compare these records: [{"user": "FIO93", "service": "Z_PO_SRV", "http_status": "200", "approved": "yes"}, {"user": "FIO94", "service": "Z_PO_SRV", "http_status": "403", "approved": "yes"}]. What is the expected disposition?**

[{"record_id": "FIO93", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "FIO94", "observation": "user=FIO94; service=Z_PO_SRV; http_status=403; approved=yes", "decision": "Investigate or hold pending authorization", "action": "Correlate error and trace; distinguish service activation from authorization; propose least-privilege fix.", "evidence": "Error correlation, trace and service retest", "review_status": "Pending independent review"}]

**18. Lab 3: compare these records: [{"user": "FIO95", "service": "Z_PO_SRV", "backend_check": "M_BEST_WRK", "result": "pass"}, {"user": "FIO96", "service": "Z_PO_SRV", "backend_check": "M_BEST_WRK", "result": "fail"}]. What is the expected disposition?**

[{"record_id": "FIO95", "observation": "No exception apparent in supplied fields", "decision": "No corrective action on supplied facts", "action": "Confirm source and scope", "evidence": "Baseline record", "review_status": "Pending independent review"}, {"record_id": "FIO96", "observation": "user=FIO96; service=Z_PO_SRV; backend_check=M_BEST_WRK; result=fail", "decision": "Investigate or hold pending authorization", "action": "Trace backend identity and organizational value; do not grant broad frontend role to resolve backend denial.", "evidence": "Backend trace and authorized/unauthorized plant tests", "review_status": "Pending independent review"}]

**19. How do you handle missing evidence?**

Document the gap, qualify the conclusion and escalate to the responsible owner.

**20. How do you verify a correction?**

Capture baseline, obtain approval, perform controlled positive and negative tests and document actual results.