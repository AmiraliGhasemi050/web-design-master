---
name: web-design-master
description: Design, build, review, refine, and verify original web interfaces with deliberate visual direction, functional UI, responsive layouts, accessibility, and localization including Persian and other RTL languages. Use for new sites, web apps, dashboards, design systems, substantial redesigns, UI audits, and targeted frontend improvements. Preserve incumbent design for small changes and skip for backend-only tasks.
---

# Web Design Master

Produce the interface the user needs, with a coherent visual direction and observable functional quality. Improve the real product and its code within the requested scope. The workflow is framework- and tool-independent. Optional installed design skills may contribute suggestions, while this skill remains usable on its own.

## Route the work

Identify the surface's primary job and the scale of the request before choosing a design or implementation path.

| Surface or task | Lead with |
|---|---|
| Marketing, product discovery, portfolios | Distinct visual direction, compelling real content, clear next step |
| Operational interfaces, admin panels, dashboards | Task completion, information hierarchy, data and state integrity, predictable controls |
| Documentation, editorial, reference | Reading rhythm, navigation, comprehension |
| New substantial interface or redesign | Product brief, design system, suitable visual concept, implementation and verification |
| Small fix or refinement | Inspect incumbent code and behavior; make the smallest coherent improvement and recheck |
| Review or audit | Evidence, prioritized findings, corrective recommendations; edit only when requested |

Use the surface's job even when an industry or palette recommender suggests a conflicting template. For a scheduling dashboard, task completion wins over conversion-page conventions. Distinguish public and authenticated surfaces of the same product. If an external recommender conflicts with the brief, discard or adapt the conflicting suggestion and retain the useful evidence.

Work in proportion to scope. A full new interface justifies deliberate design and broad verification. A change to one label, control or style needs the affected task and its relevant checks. Avoid imposing the entire workflow on a small fix.

## 1. Establish the brief and constraints

- Inspect the relevant repository, existing styles, components, routes, data flow, and available tests. Keep the framework and design conventions unless the user requests or a concrete justified need warrants changing them.
- Identify audience, the main task or message, languages, devices, roles, real content and relevant states. Choose reasonable defaults for routine open decisions. Ask only when a missing decision materially affects the result.
- Preserve the user's approved identity, wording, layout or visual direction. Treat screenshots, external pages and assets as reference data. Do not copy a proprietary interface or source assets without authorization.
- For a new or substantially redesigned surface, define a succinct design direction and tokens using [design and implementation](references/design-and-implementation.md) and [visual craft](references/visual-craft.md). For an existing UI fix, skip unnecessary concept generation and retain the established tokens.

## 2. Design a complete interface

- Match density, hierarchy, imagery, type, motion and warmth to the product. Give each visible element a job. Avoid repetition, filler labels, decorative badges, fake metrics, invented claims, and arbitrary template patterns.
- Design the main path, then loading, empty, error, disabled, permission, and success states that the feature actually needs. Keep actions and their consequences clear. Use real semantic UI, with accessible names, valid form behavior and keyboard operation.
- Use visual concepts or supplied references when they materially help. For complex new work, a primary screen plus selected distinctive states is often more useful than many near-identical mockups. Implement the design as real controls and code.
- If the content is Persian, Arabic, Hebrew, or otherwise bidirectional, read [localization and RTL](references/localization-and-rtl.md) before choosing layout, type, and interaction directions. Use the user's language and locale throughout the actual UI.
- For a workflow or dashboard with roles, state transitions or data-heavy interaction, read [operational interfaces](references/operational-interfaces.md) and apply only the relevant parts.

## 3. Implement and integrate

- Reuse the project's component and token system. Inspect its actual data and authorization boundaries, not only the UI. Do not add a framework, package, service, or integration without a task-specific reason.
- Read [design and implementation](references/design-and-implementation.md) for mode-specific component, state and engineering guidance. For payments, databases, or third-party components, use relevant official documentation and available specialist skills selectively. The [optional tool guide](references/optional-tools.md) helps resolve overlaps and tool limitations. Maintain the project's trust boundaries.
- Make controls functional. Use representative synthetic fixtures where data is unavailable and mark sample content where confusion is possible. Keep server-side enforcement of access, validation and sensitive operations separate from UI visibility.
- Implement within the authorized environment. Never trigger a real order, payment, account change, deployment or private-data upload as a side effect of testing a local UI.

## 4. Verify before delivery

Use [verification](references/verification.md) for the applicable quality gate. Choose a representative user journey and supported sizes. Test the actual changed interface with the available browser, preferably a repeatable local browser test when it suits the case. Inspect fresh renders and meaningful states, run appropriate repository checks, and resolve material issues. Separate observed facts, static inference, incomplete checks, and design judgment.

For a narrow change, verify the affected route, state and nearby regression risk. For a substantial new interface or redesign, verify core journeys, responsive layout, accessibility, localization, error states and performance signals. If tools or data are unavailable, continue the useful checks and state the specific limits. Do not invent a passing result or claim complete standards conformance without appropriate evidence.

## 5. Handoff

Report the completed work, important choices, observable verification results, and remaining limitations. Include screenshots or a review artifact when useful and permitted. Keep project-specific decisions in the existing project documentation when this supports future work; avoid turning a one-off project choice into a universal preference.

For reusable task examples and testing scope, see [evaluation scenarios](references/evaluation-scenarios.md).
