# SEC-05 Lab 3: Role transport

## Understand
Original case: CHG-081; role transport. DEV change approved; QA and PROD import pending. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: SE09/SE10 + STMS import history. Do not change production.

## Execute
Reconcile transport ID, object list, release history, QAS test evidence and production approval. Coordinate imports with Basis/change management.

Simulation: open population.csv, confirm 40 unique record IDs, filter release_gate, compare each row to the criterion `QA tests and approval before import`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Stop pending release or escalate completed unauthorized import; assess impact and approved recovery.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
