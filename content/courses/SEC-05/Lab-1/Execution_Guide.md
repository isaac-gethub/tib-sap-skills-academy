# SEC-05 Lab 1: Single role design

## Understand
Original case: Z_PO_DISP_1000; ME23N. New role; plant 1000 display only. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: PFCG role design + test results. Do not change production.

## Execute
Build role in DEV using approved transaction menu; review SU24 proposals and actual object checks; maintain organizational values, generate profile and test in QAS.

Simulation: open population.csv, confirm 40 unique record IDs, filter test_result, compare each row to the criterion `Display allowed; change denied`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Remove excess activity; regenerate and repeat positive and negative tests.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
