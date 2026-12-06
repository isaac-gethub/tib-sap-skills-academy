# SEC-02 Lab 3: Provisioning reconciliation

## Understand
Original case: GRC-004; U304; Z_BUY_1000. Approved; RFC error; target absent. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: ARM provisioning log + target SUIM. Do not change production.

## Execute
Compare approved request with provisioning log and target user role list. Check connector availability with Basis; distinguish failed provisioning from delayed reporting.

Simulation: open population.csv, confirm 40 unique record IDs, filter target_state, compare each row to the criterion `Assigned after approval`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Resolve connector fault; retry through approved process and reconcile target assignment.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
