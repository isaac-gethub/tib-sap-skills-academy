# CTL-08 Lab 1 — independent testing

**Criterion:** Invoice outside tolerance blocked from payment

**Evidence sources:** ME23N purchase order history, MIR4 invoice display and tolerance configuration evidence. Use display/read-only access in an authorized training system. Exact screens depend on configuration. Do not change production records.

## Prepare and execute
1. Define the November 2026 test period and the relevant control owner. Obtain source extracts and record filters, system/client, extraction time and row counts.
2. In simulation open population.csv; reconcile 40 unique record IDs. This is a supplied teaching population, not proof of source completeness. Request independent totals and reconcile exclusions before relying on a real extract.
3. Compare each observed state against the criterion; record evidence references and rationale in the learner workpaper. Test all 40 teaching records for this exercise, not a statistical sample. For CTL-10 Lab 3, treat each row as a separate population validation case; do not sample an unreconciled population.
4. For each apparent exception request original evidence from the stated source; distinguish missing evidence from confirmed failure. Do not let later approvals erase historical exceptions.
5. Summarize exception count and affected scope; evaluate risk and possible compensating controls. Do not infer material weakness from count alone.
6. Submit workpaper and evidence index for review. In simulation compare with the model only after submission.

## Level expectations
Junior: reconcile IDs, document each test and flag exceptions. Senior: challenge evidence reliability, evaluate cause and scope, propose further tests. Lead: review conclusions, assess severity in context and agree follow-up with management without performing remediation.

## Reviewer challenge
Why is the supplied register insufficient to prove completeness? What independent evidence would change your conclusion? Explain why a later fix does not establish historical effectiveness.

## Model outcome (instructor only)
37 records have no apparent exception; 3 require follow-up. This is not a final operating effectiveness opinion.
