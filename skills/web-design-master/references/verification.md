# Verification

Select tests according to scope, available tools and intended behavior. For an existing change, reproduce the relevant issue; for a new interface, identify the main journey. Specify entry, action and expected state. Use authorized local targets and synthetic fixtures for sensitive data.

- Run applicable project build, lint, type and test commands.
- Open the real interface with an available browser. For broad work, inspect relevant desktop, tablet and phone sizes; 1440, 768 and 390 CSS pixels are useful initial targets when unspecified. For a narrow fix, check the affected view and nearby regression risk.
- Check the relevant controls, navigation, loading, empty, success, error, disabled and permission states. Test keyboard operation, focus return, labels, accessible names, contrast, long text, overflow and reduced-motion behavior.
- For common WCAG 2.2 AA targets, text contrast is generally 4.5:1 or 3:1 for large text, subject to exceptions. Check target size or spacing as applicable. Consult [WCAG 2.2](https://www.w3.org/TR/WCAG22/) for definitions and exceptions; an automated scan alone cannot prove conformance.
- Measure actual foreground/background pairs, including muted text on the page canvas, text on tinted status chips, placeholders, and relevant hover/disabled/focus states. The same text token can be acceptable on white but inadequate on a tinted surface. Static token calculations are useful when a browser is unavailable; label them as static rather than rendered measurements.
- Inspect relevant runtime errors and resources, compare fresh renders with the accepted design and fix material issues. Re-run affected checks after edits.
- Report observed findings with affected route/component, state or viewport, expected and actual behavior, severity and fix. Prioritize broken task paths and significant data/accessibility failures over subjective polish.
- When a test is blocked, report the specific limitation and carry out useful static or other available checks. Do not claim unobserved results.

## Pick a test scope

| Request | Minimum useful scope |
|---|---|
| One small bug or refinement | Affected route and state, failing/requested interaction, closest regression risk |
| New landing or substantial redesign | Real visual comparisons, main action, varied viewport sizes, meaningful content and accessibility checks |
| New operational feature | Main interaction, data/permissions and relevant state transitions, keyboard and small-screen use |
| Audit without modification | Evidence, reproduction and severity; no code changes |

For responsive work, check the intended supported widths and one width near a problematic breakpoint when needed. Inspect mobile overlays, sticky elements, focus obstruction, readable wrapping and accidental page overflow. Horizontally scrollable data regions can be appropriate when necessary for comparison.

Choose representative journeys and check concrete expectations. For example, searching a known reference yields the expected record; combining a status filter changes the matching result count; resetting restores the intended baseline; opening and closing details preserves the filters and appropriate focus. Check no results and relevant errors.

## Findings and severity

| Severity | Meaning |
|---|---|
| Blocking | Main journey unavailable, data/security failure, severe access barrier |
| High | Common journey or significant device/accessibility issue |
| Medium | Recoverable friction or design inconsistency |
| Low | Minor visual refinement or secondary polish |

Visual preference alone is not reliable evidence of severity. Record the observed behavior, expected behavior, reproduction, and relevant route/state/viewport. Fix material findings within scope, and rerun the affected tests.

## Handoff evidence

Record which route or target was tested, which viewport sizes were used, which interactions actually ran, which project checks passed or failed, and any unverified limitations. Distinguish a visual judgment from repeatable measurements, a static-risk observation from a reproduced defect, and an unavailable check from a successful one. A screenshot does not establish functional success. An automated accessibility or performance score alone does not demonstrate complete conformance.
