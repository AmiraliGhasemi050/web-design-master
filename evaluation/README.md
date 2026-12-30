# First evaluation

## Matched prompt

> Create a polished Persian RTL clinic appointment operations dashboard for a receptionist, using entirely synthetic data; show today's queue and meaningful summary counts, search by patient name or reference, filter by appointment status, reset filters, and open an appointment's details with a working close action. Make it responsive at mobile and desktop, use semantic HTML, keyboard accessible controls, and no external assets, libraries, servers or networks. Keep it as a static prototype with local state.

Two independent coding runs used the same user task, output format and model family. One run used normal coding judgment without specialized design skills; the other was instructed to read Web Design Master and relevant references. Neither was given an expected winner. The inputs intentionally permit each implementation to choose its own fictitious appointments and styling.

## Acceptance criteria

1. Single self-contained HTML artifact, synthetic data, no external dependencies.
2. Persian language and RTL direction; mixed Persian and Latin record references.
3. Initial rows and summary counts agree with the synthetic dataset.
4. Search by patient name and reference works.
5. Status filtering combines correctly with search, including zero matches.
6. Reset restores the full initial list.
7. Details identify the correct selected record, open and close; filters remain.
8. Keyboard operation, focus management and responsive layout at desktop and mobile widths.
9. Visual hierarchy and task-centered composition, assessed using actual renders when available.

Automated DOM simulation tests logic in a limited environment; it does not calculate browser layout, accessibility tree or native control behavior. Real browser testing requires a permitted local target. A comparison on one synthetic task is a pilot, not a statistically meaningful evaluation.

## Results (2026-12-30)

The original independent outputs are stored in [baseline/index.html](baseline/index.html) and [with-skill/index.html](with-skill/index.html). Both contain only fictional data. The shared harness executed each actual inline JavaScript program in the same simulated DOM.

| Check | Baseline | With skill |
|---|---|---|
| Single HTML, no external resource links, unique static IDs, Persian RTL | Pass, static | Pass, static |
| Initial and summary counts | Pass, 9 records / 4 statuses | Pass, 11 records / 5 statuses |
| Exact name and reference search, Persian reference digits | Pass, simulated | Pass, simulated |
| Combined filters, zero results, both reset paths | Pass, simulated | Pass, simulated |
| Selected record details, explicit close, simulated focus restoration and unchanged filters | Pass, simulated | Pass, simulated |
| Mixed-script reference and localized dates | Present in source; dynamically displays today's date with fixed sample appointments | Present in source; explicitly labeled fixed synthetic date |
| Normal-text theme token contrast (selected pairs, static) | 5 of 7 pairs at least 4.5:1 | 8 of 8 pairs at least 4.5:1 |
| Real browser, mobile layout, native keyboard behavior, visual quality | Not verified | Not verified |

Two baseline color combinations fell below 4.5:1, muted text on the main background (4.38:1) and canceled-status text/background (4.21:1). Their with-skill analogues measured 5.58:1 and 5.91:1. Both examples passed the selected interaction logic checks. The extra statuses and records are different fixture choices, not a quality score. Both use responsive CSS and native dialogs, but browser testing is necessary to assess rendering and actual keyboard operation.

The browser launch was denied by the execution environment, and integrated browser local-file navigation was also blocked. No rendered screenshots or browser-derived audit scores are claimed.

### Improvements derived from this pilot

The verification reference now explicitly calls for checking muted text on different surfaces and tinted status chips. The operational reference distinguishes an explicitly dated snapshot from a rolling live daily queue. These refinements followed the pilot runs. The archived prototypes are unchanged and reflect the draft skill as used in the pilot.

### Reproduce offline checks

Run from the repository root with Node.js available:

    node evaluation/test-logic.mjs
    node evaluation/test-contrast.mjs
    python -B tests/validate_package.py

To complete visual verification, open both synthetic files in an authorized local browser. Test the same desktop (1440 CSS pixels) and mobile (390 CSS pixels) scenarios, including sequential focus, opening with keyboard, Escape close, focus return, overflow and actual text rendering. Record observations independently of the static scripts. Do not claim a visual winner without inspecting actual renders.
