# SEC-04 | User Administration and Provisioning

**1. What is SU01 used for?**

Individual user administration in ABAP systems.

**2. What is SU10 used for?**

Mass user maintenance subject to authorization and change controls.

**3. What is SUIM used for?**

Reporting on users, roles and authorizations.

**4. What is joiner-mover-leaver governance?**

Controlled access changes across employment lifecycle events.

**5. Why use HR effective dates?**

To determine when access should begin, change or end.

**6. Why remove obsolete mover access?**

To prevent accumulation of unnecessary privileges.

**7. Why lock a terminated account?**

To prevent further interactive access under the applicable policy.

**8. Why review privileged assignments separately?**

They carry elevated exposure and may require additional revocation steps.

**9. What is user validity?**

The configured period during which a user account is valid.

**10. Why reconcile HR and SAP populations?**

To detect missing or delayed lifecycle actions.

**11. Why retain approval evidence?**

To demonstrate authorization before access assignment.

**12. Why verify target state after provisioning?**

Processing status alone does not prove actual access.

**13. Why avoid deleting historical evidence?**

Auditability and retention requirements must be preserved.

**14. What is a service account concern?**

Ownership and dependencies require controlled handling rather than indiscriminate disabling.

**15. Why review mass-change selection?**

An incorrect population can affect many users.

**16. Case SEC-04-L1: what is the observed issue and applicable criterion?**

Buyer role approved plant 1000; GRC-001 owner approval missing; criterion: Both approvals before provisioning

**17. Case SEC-04-L2: what is the observed issue and applicable criterion?**

Old buyer role remains; warehouse role requested; criterion: Remove obsolete access by transfer date

**18. Case SEC-04-L3: what is the observed issue and applicable criterion?**

HR effective Dec 4; account active; privileged role; criterion: Prompt revocation per policy

**19. How would you demonstrate a successful correction?**

Preserve baseline, obtain approval, perform authorized correction, capture positive and negative retests and reconcile target state.

**20. How would you respond to a lead asking you to close a ticket without evidence?**

Keep the issue open or explicitly qualified, document missing evidence and escalate through the approved process.