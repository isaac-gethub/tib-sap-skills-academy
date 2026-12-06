# SEC-01 | SoD Analysis and Remediation

**1. What is an SoD conflict?**

Effective access permits incompatible business functions.

**2. What does ARA evaluate?**

Access risks against configured ruleset functions and permissions.

**3. Why inspect organizational scope?**

The same incompatible functions may have different exposure depending on organizational restrictions.

**4. What is a false positive?**

A reported conflict that does not represent effective incompatible access after validation.

**5. What is remediation?**

Removing or redesigning access to eliminate the conflict.

**6. What is mitigation?**

An approved compensating control that reduces exposure without removing the conflict.

**7. Why inspect SUIM?**

To corroborate user and role assignments.

**8. Why inspect PFCG authorization values?**

Menu entries alone do not establish effective permissions.

**9. What is a positive role test?**

An approved business function succeeds.

**10. What is a negative role test?**

A prohibited business function is denied.

**11. Who should review mitigation?**

An authorized independent reviewer.

**12. Why record ruleset version?**

To make analysis reproducible and identify coverage changes.

**13. Why analyze requested access with existing access?**

Conflicts may arise from the combination.

**14. What is a risk owner responsible for?**

Evaluating exposure and approving treatment within delegated authority.

**15. Why rerun ARA after correction?**

To verify the conflict outcome using the updated access.

**16. Case SEC-01-L1: what is the observed issue and applicable criterion?**

Buyer and invoice posting in company 1000; criterion: No unapproved high-risk conflict

**17. Case SEC-01-L2: what is the observed issue and applicable criterion?**

Buyer role includes invoice posting; U102 and U104 assigned; criterion: Buyer role excludes invoice posting

**18. Case SEC-01-L3: what is the observed issue and applicable criterion?**

No reviewer or review evidence; criterion: Independent review and approved expiry required

**19. How would you demonstrate a successful correction?**

Preserve baseline, obtain approval, perform authorized correction, capture positive and negative retests and reconcile target state.

**20. How would you respond to a lead asking you to close a ticket without evidence?**

Keep the issue open or explicitly qualified, document missing evidence and escalate through the approved process.