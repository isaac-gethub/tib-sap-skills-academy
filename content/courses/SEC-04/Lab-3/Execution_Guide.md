# SEC-04 Lab 3: Termination

## Understand
Original case: U303; termination. HR effective Dec 4; account active; privileged role. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: HR leaver list + SU01/SUIM. Do not change production.

## Execute
Match HR termination time with user lock and role validity evidence; check linked systems and privileged IDs with owners.

Simulation: open population.csv, confirm 40 unique record IDs, filter account_state, compare each row to the criterion `Locked by policy deadline`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Escalate immediately and lock through authorized process; reconcile downstream access and preserve audit trail.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
