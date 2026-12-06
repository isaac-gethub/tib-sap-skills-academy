# SEC-02 Lab 2: Workflow routing

## Understand
Original case: GRC-003; stage ROLE_OWNER; agent A17. Pending two days; agent inactive. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: ARM request audit log + MSMP configuration. Do not change production.

## Execute
Inspect current stage and agent determination; compare role owner mapping and approved routing rules. Review MSMP/BRF+ in DEV with authorized configuration owner.

Simulation: open population.csv, confirm 40 unique record IDs, filter agent_status, compare each row to the criterion `Active authorized agent`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Correct routing through approved change; reprocess using supported workflow administration, never self-approve.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
