# SEC-05 | Role Design and Maintenance

**1. What is PFCG used for?**

ABAP role maintenance and authorization profile generation.

**2. What is a single role?**

A role containing menu and authorization data.

**3. What is a composite role?**

A grouping of single roles.

**4. What is a derived role?**

A role inheriting common design from a master with organizational differentiation.

**5. What is ACTVT?**

An authorization field representing activity where used.

**6. Why maintain organizational levels?**

To restrict access to approved organizational scope.

**7. What is SU24 used for?**

Maintaining authorization defaults for applications or transactions.

**8. Why generate a profile?**

To make maintained role authorizations available through the generated profile.

**9. Why perform user comparison?**

To reconcile role assignments and user authorization profiles as applicable.

**10. Why test denied transactions?**

To demonstrate that excessive access was not granted.

**11. What is a role matrix?**

Approved mapping of job functions to access requirements.

**12. Why transport through QA?**

To validate changes before authorized production deployment.

**13. Why inspect affected users?**

Role changes can affect every assigned user.

**14. Why avoid editing production directly?**

It bypasses controlled change and testing processes.

**15. Why test derived roles separately?**

Each organizational scope must be verified.

**16. Case SEC-05-L1: what is the observed issue and applicable criterion?**

New role; plant 1000 display only; criterion: No change or other plant access

**17. Case SEC-05-L2: what is the observed issue and applicable criterion?**

Common functions; separate plant scopes; criterion: No cross-plant access

**18. Case SEC-05-L3: what is the observed issue and applicable criterion?**

DEV change approved; QA and PROD import pending; criterion: Independent approval and QA tests before PROD

**19. How would you demonstrate a successful correction?**

Preserve baseline, obtain approval, perform authorized correction, capture positive and negative retests and reconcile target state.

**20. How would you respond to a lead asking you to close a ticket without evidence?**

Keep the issue open or explicitly qualified, document missing evidence and escalate through the approved process.