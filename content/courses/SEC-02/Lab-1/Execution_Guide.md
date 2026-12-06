# SEC-02 Lab 1: Access approval

## Understand
Original case: GRC-001; U301; Z_BUY_1000. Manager approved 09:00; owner blank; target assigned 10:00. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: ARM request history + SUIM target assignment. Do not change production.

## Execute
Compare request timestamps and role owner approval with target assignment; confirm exact user, role and connector.

Simulation: open population.csv, confirm 40 unique record IDs, filter approval_sequence, compare each row to the criterion `Manager and owner before assignment`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Contain unauthorized assignment under approved incident procedure; preserve logs and notify owner.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
