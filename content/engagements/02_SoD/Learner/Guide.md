# Meridian Components — SoD

Security: SEC-01, SEC-05. Controls: CTL-05. November 2026 simulation.

## Criterion
Every conflicting assignment must have an approved, current mitigation with evidence of review; absence of a conflict in the report does not prove rule completeness.

## Prepare
Preserve source files; record counts, unique IDs, scope and missing fields. All timestamps UTC. Join risk_extract to mitigation_register by case_id in both directions. Test all supplied records; investigate unmatched IDs without assuming wrongdoing.

## Security execution
Compare each joined record against the criterion. Record observed facts separately from root-cause hypotheses. Propose containment and an authorized owner, then specify positive and negative retest evidence. Do not change production.

## Controls execution
Independently reconcile both sources before reading the Security handover. Record criterion, observed condition, source reference and conclusion. Distinguish confirmed exception, evidence limitation and compliant event. Request original system evidence where necessary. Do not perform or approve remediation.

## Handover and review
Security submits its workpaper and proposed actions. Controls compares its independent findings with the handover, resolves differences with evidence, and retains original conclusions. Lead challenges missing evidence and approves only the appropriate team deliverable. No simulated remediation is assumed completed.

## Completion
Submit counts, both-direction join results, role-specific workpaper and handover. Junior executes; Senior investigates discrepancies; Lead challenges scope and closure.
