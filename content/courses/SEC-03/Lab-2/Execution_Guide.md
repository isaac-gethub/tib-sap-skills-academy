# SEC-03 Lab 2: Plant authorization

## Understand
Original case: U305; plant 1100. Save denied; trace indicates plant restriction. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: STAUTHTRACE + approved access matrix. Do not change production.

## Execute
Reproduce failure with user and timestamp; trace failed authorization checks; compare object field values against approved plant scope.

Simulation: open population.csv, confirm 40 unique record IDs, filter plant_access, compare each row to the criterion `Approved plant works`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Correct only approved organizational values in DEV; test permitted and prohibited plants.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
