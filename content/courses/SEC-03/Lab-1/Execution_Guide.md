# SEC-03 Lab 1: Migration readiness

## Understand
Original case: Z_LEGACY_BUY; ECC to S4. Legacy transaction list not mapped to target. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: ECC role inventory + S/4 target function mapping. Do not change production.

## Execute
Inventory legacy transactions and business processes; consult release-specific simplification information; map target apps and authorization requirements with process owner.

Simulation: open population.csv, confirm 40 unique record IDs, filter mapping_status, compare each row to the criterion `Validated target function`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Hold migration signoff for unmapped functions; test replacement role in QAS.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
