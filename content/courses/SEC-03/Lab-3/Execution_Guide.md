# SEC-03 Lab 3: Fiori access

## Understand
Original case: U306; procurement tile. Tile visible; backend authorization denied. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: Launchpad content + backend trace. Do not change production.

## Execute
Confirm catalog and space/page assignment, service availability and backend business authorization. Use gateway error logs where applicable and trace backend user.

Simulation: open population.csv, confirm 40 unique record IDs, filter execution, compare each row to the criterion `App executes within scope`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Correct the failing layer; avoid granting broad service or business authorizations.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
