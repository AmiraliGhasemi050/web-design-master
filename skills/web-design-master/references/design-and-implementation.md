# Design and implementation

Read the relevant sections for the actual surface. These are adaptable decision criteria, not a component library or mandatory visual style.

## Decide what the interface must accomplish

| Surface mode | A successful first screen | Typical risk |
|---|---|---|
| Marketing or discovery | The visitor understands the offer and can take the intended next step | A generic hero, empty promises, decoration obscuring the subject |
| Operations | The user sees the work, its context, and the next meaningful action | A spacious promotional layout that wastes space or hides frequently used controls |
| Reading or reference | The reader finds the information, understands its structure, and can continue | Promotional clutter, poor measure, headings without meaningful hierarchy |
| Experience or portfolio | The work is visible and the viewer can explore it without UI getting in the way | Heavy visual effects that harm interaction or distract from the work |

For a new design, write a brief internal or user-visible direction as appropriate: audience, first useful action, surface mode, tone, one distinctive choice, and what must be kept. Use the project's content and constraints to ground it. Do not generate alternative directions merely to increase the count. Where a user wants options, show genuinely differentiated, useful options.

For a redesign, identify existing features, wording, route/role boundaries, data and behaviors that must survive. Redesign only the requested surface. A fresh visual identity may replace old styling, but keep the relevant product facts. A refinement retains the incumbent identity.

## Design tokens and visual direction

Reuse established tokens first. For greenfield work, identify the actual token system necessary for the scope, usually including:

- background, elevated surface, primary and secondary text, border, accent, focus, and domain-relevant semantic state colors
- one or two legible type families selected for the language and actual content, with clear display, heading, body, label and data roles
- a spacing scale, content widths, responsive rules, borders, radii, states and a coherent icon treatment
- motion and elevation where the product benefits from them

Use a few expressive choices with supporting restraint. Typography and content relationships should carry hierarchy before decoration. Separate related content through alignment, spacing, scale and emphasis. Add containers, rules, shadows or backgrounds only where they communicate structure or improve interaction. Do not forbid a legitimate style solely because it is common. A muted dashboard can still have excellent craft and personality.

For dense tools, test realistic names, numbers, dates and long labels. Preserve enough whitespace to scan. Use compact tables, toolbars and summaries when they serve repeated tasks. Keep actions near the objects they change. For public pages, use a clear offer, supporting detail or evidence, and a meaningful action; select the number and order of sections by content.

Visual references are useful when they materially resolve a design direction. They may be project assets, user-approved images, hand sketches or generated concept references. Choose a reference for the main surface, and additional references for complex states or distinct sections where needed. Translate imagery, hierarchy, proportions and component geometry into real code. Use original or authorized assets. Never treat a screenshot as an entire functioning web app.

## Components and states

| Component | Verify |
|---|---|
| Button or link | Semantics match its behavior, name is meaningful, focus/disabled states are clear, action or destination is real |
| Form | Visible labels, appropriate input types, validation tied to fields, clear required/optional state, practical error recovery |
| Table or list | Meaningful names and units, readable long content, state/selection/sort and responsive policy appropriate to the task |
| Modal or popover | Appropriate focus handling, keyboard dismissal, descriptive title, trigger recovers focus, content remains visible at narrow sizes |
| Filters and search | Inputs match results, active filters visible, reset available when meaningful, no-results state distinct from loading or error |
| Navigation | Active route, consistent naming, functioning destinations, mobile collapse or alternative when necessary |
| Status or alert | Explain what happened, use icon/text as needed, avoid relying on color alone, actionable recovery where applicable |

For a prototype, use synthetic fixtures with representative edge cases. Keep interaction functional within its declared scope. Do not imply persistent storage, live accounts, payments, authentication or medical decisions if they are only simulated.

## Engineering choices

- Keep the existing stack and project conventions. If the project uses a component library, inspect its installed version, configuration and working examples; compose existing primitives instead of creating duplicates or importing nonexistent APIs.
- Use semantic native controls unless a custom control materially improves the task. Reuse component variants and token names; avoid one-off styling that creates drift.
- Match rendering and state boundaries to the product. In React/Next.js, inspect component responsibilities, data-fetch dependencies, bundle costs and unnecessary updates. Optimize observed costs before introducing elaborate memoization or caching. Use stable identifiers for lists and preserve editing state.
- Keep server enforcement independent of client-side roles and visibility. Implement validation at the appropriate trust boundary. Do not place secrets in frontend code or expose private data in test fixtures, screenshots, logs or generated assets.
- Respect the requested scope. For a UI-only project, build realistic local fixtures and functional interactions; avoid creating an unrequested backend. For production integration, implement only the authorized workflows, use official documentation and test in a non-production environment.
- Prefer local, optimized or appropriately sized assets. Reserve space to limit layout shift. Keep animation supplementary and provide a reduced-motion alternative. For media-heavy work, check first useful render and behavior on the stated devices.
- Reuse the project's tests, package manager, linter, build and type checks. Avoid unrequested framework migrations, broad formatting changes or unrelated dependency churn.

For objective checks and evidence requirements, read [verification](verification.md). For mixed scripts and locale behavior, read [localization and RTL](localization-and-rtl.md).
