# SEC-06 — Live scoped authorization trace

## Objective
Demonstrate live scoped authorization trace in Meridian Components.

## Prepare
Use an authorized non-production environment or instructor-provided exports. Tools: STAUTHTRACE, SU53. Confirm release, permissions, period and approved scope before starting.

## Execute
1. Obtain trace authorization.
2. Scope to test user.
3. Reproduce action.
4. Stop trace.
5. Correlate object and field values.

## Evidence
Trace excerpt, reproduction steps, retest. Record source, timestamp, scope, result and limitations.

## Decision gate
Do not grant access based solely on unrelated failed checks. Escalate unresolved discrepancies; do not change production.

## Level expectations
Junior: execute and document. Senior: investigate discrepancies and justify conclusions. Lead: challenge scope, evidence and closure; approve only within delegated authority.

## Submission
Complete Workpaper.csv and attach actual evidence. No simulated result may be represented as live SAP evidence.
