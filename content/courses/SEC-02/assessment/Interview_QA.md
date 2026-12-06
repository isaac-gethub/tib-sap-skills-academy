# SEC-02 | SAP GRC Access Control

**1. What does ARM manage?**

Access requests and their approval/provisioning lifecycle.

**2. What does ARA provide?**

Access risk analysis against configured rules.

**3. What does EAM govern?**

Controlled emergency access and its review.

**4. What is MSMP?**

Multi-stage multi-path workflow configuration.

**5. How can BRFplus support workflow?**

Configured decision rules can determine routing or agents.

**6. Why reconcile target assignments?**

A successful approval does not prove successful provisioning.

**7. What is an RFC connector used for?**

Communication with a configured target system.

**8. What is an inactive workflow agent risk?**

Requests may stall or be routed incorrectly.

**9. What is the role owner approval purpose?**

Confirm business suitability of requested access.

**10. Why retain request history?**

To establish approval sequence and accountability.

**11. What is BRM?**

Business Role Management for governed role lifecycle processes.

**12. Why check connector synchronization?**

Stale data can misrepresent target access.

**13. What should precede provisioning retry?**

Verify approval, root cause and current target state.

**14. Why avoid direct workflow bypass?**

It defeats approval governance and auditability.

**15. What does a provisioning log establish?**

Recorded processing status; target evidence is still needed.

**16. Case SEC-02-L1: what is the observed issue and applicable criterion?**

Manager approved 09:00; owner blank; target assigned 10:00; criterion: Both approvals before assignment

**17. Case SEC-02-L2: what is the observed issue and applicable criterion?**

Pending two days; agent inactive; criterion: Valid authorized approver

**18. Case SEC-02-L3: what is the observed issue and applicable criterion?**

Approved; RFC error; target absent; criterion: Approved request must reconcile to target

**19. How would you demonstrate a successful correction?**

Preserve baseline, obtain approval, perform authorized correction, capture positive and negative retests and reconcile target state.

**20. How would you respond to a lead asking you to close a ticket without evidence?**

Keep the issue open or explicitly qualified, document missing evidence and escalate through the approved process.