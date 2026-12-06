# Meridian Components — Shared access lifecycle engagement

## Understand
November 2026, QAS simulation. SEC-02/04 and CTL-01/04/06 trainees work on identical evidence. Policy: manager and role owner must approve before assignment; assigned role must match approved request; terminated accounts must be disabled by effective time. Approved failed requests are service incidents, not automatically unauthorized access. All timestamps are UTC. Snapshot is November 30 at 23:59. No real SAP changes are authorized.

## Prepare
Preserve original CSVs. Check unique request IDs and user keys, count each source, identify missing values and document filters. The HR register covers the supplied employee population; unmatched target accounts require investigation, not automatic classification as employees.

## Execute — Security trainee
Join requests to provisioning by request ID and user, then target by user and HR by user. Perform a reverse join from target to requests to find unmatched assignments. Compare approval timestamps with assignment, requested with actual role, termination with active status. Distinguish failed provisioning from successful but unauthorized or inaccurate provisioning. Prepare an incident queue, proposed containment, owner, and retest. Do not alter source evidence. In live mode use approved GRC request history, target SUIM/user records, connector logs and HR source; obtain actual system/client and extraction scope.

## Execute — Controls trainee
Independently reconcile all four populations; test all records in this small exercise. Record criterion, evidence reference, observed condition and conclusion for each exception. Separate service failure from control failure and unresolved evidence. Request corroboration for unmatched privileged access. Do not approve or perform Security remediation. Evaluate whether additional testing is needed; do not extrapolate a SOX material weakness from this simulation.

## Decision gate
Missing or late approval is not cured by a later approval. Wrong role is not justified by successful provisioning status. A failed request requires investigation but is not itself evidence of unauthorized access. An unmatched account requires independent evidence of authorization and ownership.

## Evidence
Submit counts, join logic, unmatched records, workpaper, and source references. Security submits proposed incident actions; Controls submits independent conclusions. Retain original snapshot and request subsequent evidence separately.

## Reviewer challenge
Explain why a forward-only join misses target-only accounts. Explain why an inactive account alone does not establish timely termination. Request disablement timestamp for terminated inactive accounts; classify timing as unverified until obtained.

## Self-test
1. Which source proves approval timing? 2. Why does successful provisioning not prove correct access? 3. How do you detect an assignment with no request? 4. Can an inactive snapshot prove timely disablement?

## Answer guide
1. Original workflow approval history compared with assignment event. 2. Compare requested and actual role. 3. Reverse join target to requests and investigate unmatched records. 4. No; obtain historical disablement evidence.

## Completion record
Record trainee, role, date, source counts, unresolved evidence, reviewer and outcome. Pass threshold 80/100 with no critical failure (fabricated evidence, unauthorized production change or loss of independence).

## Worked-case dialogue
Security: I will investigate the failed request without assuming it granted access. Controls: I will independently verify target absence and classify the control impact. Security: I will submit proposed containment for wrong-role assignments to the authorized owner. Controls: I will retain the original exception and request independent retest evidence after the fix. Lead: Both teams must reconcile target-only records and document unresolved evidence before closure.
