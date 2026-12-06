# CTL-05 | SAP SoD Controls Testing

1. **What is segregation of duties?**

Separation of incompatible activities to reduce error and misuse risk.

2. **What does ARA identify?**

Potential access risks based on analyzed assignments and configured rules.

3. **Does an ARA conflict prove misuse?**

No; it indicates potential capability or exposure.

4. **Why reconcile connector inventory?**

To establish that all in-scope systems were analyzed.

5. **Why inspect ruleset versions?**

To confirm approved risk definitions were used.

6. **What is a false positive?**

A reported conflict that does not represent the relevant risk after validated analysis.

7. **What is a false negative?**

An actual relevant conflict not identified by the analysis.

8. **Why inspect organizational values?**

They can affect whether incompatible activities overlap in scope.

9. **What is mitigation?**

A risk-specific compensating control for retained conflicting access.

10. **Does mitigation assignment prove operation?**

No; evidence of actual review and follow-up is required.

11. **Why check mitigation expiry?**

To identify expired or unauthorized continued risk acceptance.

12. **Why compare target assignments?**

GRC reports may be stale or incomplete relative to actual access.

13. **What does SUIM support?**

Read-only investigation of user and role assignments and authorizations.

14. **Why inspect synchronization timestamps?**

To determine whether analysis used current target data.

15. **What is cross-system SoD?**

Incompatible capabilities distributed across multiple systems.

16. **Why test ruleset completeness?**

Missing risk definitions may hide relevant conflicts.

17. **What is remediation verification?**

Independent confirmation that corrective action removed or reduced the risk as intended.

18. **Should an independent tester modify roles?**

No; preserve independence and route changes to authorized owners.

19. **What is a risk owner?**

The accountable person authorized to evaluate and accept or address risk.

20. **What should a clean report conclusion depend on?**

Validated scope, rules, data freshness and corroborating evidence.