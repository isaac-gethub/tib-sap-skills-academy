# SEC-03 | S/4HANA Security

**1. What is the purpose of migration role mapping?**

Map legacy business functions to validated target functions.

**2. Why review obsolete transactions?**

They may no longer support the target business process.

**3. What does SU53 show?**

Recent failed authorization check information for the relevant user context.

**4. What does STAUTHTRACE help identify?**

Authorization checks during a controlled reproduction.

**5. What is a Fiori catalog?**

A collection of app content used in role-based access design.

**6. What do spaces and pages organize?**

Launchpad navigation and app presentation.

**7. Does a visible tile prove backend access?**

No; service and business authorization checks may still fail.

**8. Why review SU24?**

To understand authorization defaults for role maintenance.

**9. Why test organizational values?**

To confirm permitted scope and deny unauthorized scope.

**10. What is least privilege?**

Grant only permissions needed for approved duties.

**11. Why compare ECC and S/4 functions?**

Business processes and authorization requirements may change.

**12. Why distinguish deployment models?**

Public cloud and on-premise security administration differ.

**13. Why test a migrated role with business users?**

To validate actual approved business tasks.

**14. Why avoid broad wildcard fixes?**

They may create unauthorized access and SoD exposure.

**15. What belongs in migration signoff?**

Mapped functions, tests, exceptions, owners and approval.

**16. Case SEC-03-L1: what is the observed issue and applicable criterion?**

Legacy transaction list not mapped to target; criterion: Validated target functions and least privilege

**17. Case SEC-03-L2: what is the observed issue and applicable criterion?**

Save denied; trace indicates plant restriction; criterion: Only approved plant and activity

**18. Case SEC-03-L3: what is the observed issue and applicable criterion?**

Tile visible; backend authorization denied; criterion: Catalog, service and business authorization aligned

**19. How would you demonstrate a successful correction?**

Preserve baseline, obtain approval, perform authorized correction, capture positive and negative retests and reconcile target state.

**20. How would you respond to a lead asking you to close a ticket without evidence?**

Keep the issue open or explicitly qualified, document missing evidence and escalate through the approved process.