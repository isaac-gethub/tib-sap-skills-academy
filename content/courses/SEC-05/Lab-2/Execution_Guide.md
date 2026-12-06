# SEC-05 Lab 2: Derived roles

## Understand
Original case: Z_BUY_MASTER; plants 1000/2000. Common functions; separate plant scopes. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: PFCG master/derived role inventory. Do not change production.

## Execute
Inspect master role common authorizations and derived organizational values; verify inheritance and generation. Test each plant using separate test users.

Simulation: open population.csv, confirm 40 unique record IDs, filter scope_test, compare each row to the criterion `Own plant only`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Correct derived scope and regenerate affected profiles; retest both plants.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
