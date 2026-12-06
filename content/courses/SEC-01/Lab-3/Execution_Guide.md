# SEC-01 Lab 3: Mitigation review

## Understand
Original case: MIT-030; owner AP manager; expiry 30 days. No reviewer or review evidence. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: GRC mitigation register + review log. Do not change production.

## Execute
Match risk, user, system, validity and assigned monitor; inspect dated evidence of actual review rather than the existence of a mitigation assignment.

Simulation: open population.csv, confirm 40 unique record IDs, filter review_status, compare each row to the criterion `Independent review evidenced`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Escalate unsupported mitigation; do not treat assignment as proof of effectiveness.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
