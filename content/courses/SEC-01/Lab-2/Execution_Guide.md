# SEC-01 Lab 2: Role remediation

## Understand
Original case: Z_BUY_1000; ACTVT 01; invoice posting enabled. Buyer role includes invoice posting; U102 and U104 assigned. The 40-row population is a synthetic teaching register, not a native SAP extract.

## Prepare
Confirm scope, system, snapshot and approved access. Source to obtain in live mode: PFCG authorization export + ARA role analysis. Do not change production.

## Execute
Inspect authorization objects and activities in the buyer role; identify menu-derived and manually maintained values. Compare affected users before changing the DEV role.

Simulation: open population.csv, confirm 40 unique record IDs, filter invoice_activity, compare each row to the criterion `Absent`, record all decisions in learner_workpaper.csv. Reconcile total decisions to 40.

## Decision gate
An exception requires investigation, not automatic approval or direct production change. Remove inappropriate invoice authorization in DEV; regenerate and test buyer and invoice scenarios; rerun risk analysis.

## Evidence
Save source parameters, row IDs, observed state, criterion, proposed action and owner approval reference. In live mode obtain original timestamps and screenshots; the CSV alone is not proof.

## Reviewer challenge
Explain why the supplied register cannot establish completeness of the actual SAP population. Identify an independent source and reconcile counts and keys.

## Levels
Junior: classify every row and document evidence. Senior: investigate root cause using the source listed above and design a positive/negative retest. Lead: approve scope, prioritize exposure, assign ownership and challenge closure evidence.

## Completion
Submit workpaper and reconciliation. Instructor checks against restricted model_workpaper.csv.
