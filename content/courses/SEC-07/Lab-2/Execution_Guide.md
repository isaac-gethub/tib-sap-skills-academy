# SEC-07 Lab 2 — Provisioning failure

## Understand
Meridian Components: Compare approved request, connector status and target assignment; coordinate connectivity recovery and reconcile before retrying.

## Prepare
Use the synthetic register or authorized nonproduction system. Live source/navigation: GRC request history / SM59 / SUIM. Exact screens depend on release and configuration.

## Execute
1. Confirm 40 unique IDs and retain the original extract.
2. Inspect approval, connector, target_status for each record. Compare approved request, connector status and target assignment; coordinate connectivity recovery and reconcile before retrying.
3. Record observation, decision, action and evidence in the learner workpaper.
4. Reconcile all 40 decisions; investigate exceptions without altering production.

## Decision gate
Do not treat a symptom as proof of root cause. Obtain independent corroboration and approval before changes.

## Evidence and reviewer challenge
Retain row IDs, source filters, timestamps and approvals. Explain how an independent source would establish population completeness.

## Competency levels
Junior: classify and document each record. Senior: investigate cause, propose scoped correction and positive/negative retest. Lead: prioritize risk, approve escalation and challenge closure evidence.

## Completion
Submit workpaper and reconciliation; instructor compares with restricted model. Synthetic rows are simplified patterns, not native SAP evidence.
