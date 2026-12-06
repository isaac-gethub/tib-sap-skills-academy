# SEC-02 — MSMP and BRFplus routing

## Objective
Demonstrate msmp and brfplus routing in Meridian Components.

## Prepare
Use an authorized non-production environment or instructor-provided exports. Tools: GRC workflow configuration in sandbox. Confirm release, permissions, period and approved scope before starting.

## Execute
1. Map request type to initiator and agent rules.
2. Test normal, missing-agent and fallback paths.
3. Inspect workflow log.

## Evidence
Rule decision table, request IDs, workflow logs. Record source, timestamp, scope, result and limitations.

## Decision gate
Missing agent must not result in silent approval. Escalate unresolved discrepancies; do not change production.

## Level expectations
Junior: execute and document. Senior: investigate discrepancies and justify conclusions. Lead: challenge scope, evidence and closure; approve only within delegated authority.

## Submission
Complete Workpaper.csv and attach actual evidence. No simulated result may be represented as live SAP evidence.
