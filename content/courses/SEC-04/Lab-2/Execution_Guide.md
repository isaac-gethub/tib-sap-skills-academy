# SEC-04 Lab 2: Transfer

## Understand
Original case: U302; transfer. Old buyer role remains; warehouse role requested. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: HR transfer list + SUIM role history. Do not change production.

## Execute
Compare old and new job functions and effective date; inspect validity periods and actual target assignments. Run SoD analysis for overlapping access.

Simulation: open population.csv, confirm 40 unique record IDs, filter old_role, compare each row to the criterion `Removed by transfer date`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Remove obsolete access under approved change; verify new access and negative test old function.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
