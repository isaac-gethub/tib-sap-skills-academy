# Meridian Components — Incidents

Security: SEC-06, SEC-07. Controls: CTL-03, CTL-04. November 2026 simulation.

## Criterion
Closed authorization incidents require a scoped trace, approved correction and successful negative test; open incidents are not closure exceptions.

## Prepare
Preserve source files; record counts, unique IDs, scope and missing fields. All timestamps UTC. Join ticket_register to validation_log by case_id in both directions. Test all supplied records; investigate unmatched IDs without assuming wrongdoing.

## Security execution
Compare each joined record against the criterion. Record observed facts separately from root-cause hypotheses. Propose containment and an authorized owner, then specify positive and negative retest evidence. Do not change production.

## Controls execution
Independently reconcile both sources before reading the Security handover. Record criterion, observed condition, source reference and conclusion. Distinguish confirmed exception, evidence limitation and compliant event. Request original system evidence where necessary. Do not perform or approve remediation.

## Handover and review
Security submits its workpaper and proposed actions. Controls compares its independent findings with the handover, resolves differences with evidence, and retains original conclusions. Lead challenges missing evidence and approves only the appropriate team deliverable. No simulated remediation is assumed completed.

## Completion
Submit counts, both-direction join results, role-specific workpaper and handover. Junior executes; Senior investigates discrepancies; Lead challenges scope and closure.
