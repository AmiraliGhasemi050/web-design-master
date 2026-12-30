# Operational interfaces

This reference covers dashboards, administration, service management, scheduling, tools, task managers, and repeated workflows. It is not a universal dashboard template.

## Work-centered structure

Define the user role, main task, objects acted on and critical status transitions. Put the real work first. Keep summaries only when they help a decision, and explicitly communicate what period, filter scope and unit a value represents. If results are filtered, establish whether totals should follow the filter or remain global and label that choice.

For example, a scheduling surface may prioritize a date, queue, status filter, search, appointment detail, and permitted actions. A task manager may prioritize due dates, overdue states, grouping, and archive/restore. Their public landing pages may appropriately use a different visual structure.

For time-sensitive queues, make the time semantics explicit: a fixed historical or synthetic snapshot should display its sample date; a live or rolling daily queue must derive its date and records from the appropriate calendar, timezone, and trusted data source. Do not silently relabel a fixed fixture as today's live data after midnight.

## Role and access considerations

Map roles to capabilities before implementing controls. Clarify who can view, create, update, assign, delete, export, or approve a record. Hide or disable controls where this communicates the user's capabilities, while enforcing the actual authorization at the trusted boundary. Use an explicit permission-denied path where it supports understanding.

For sensitive products such as healthcare or financial operations, use minimal synthetic data in previews and tests. Do not invent personal data presented as real; limit screenshots and messages to appropriate details. Separate the interface prototype from production integrations.

## Data interaction patterns

- Search: label its scope, match relevant fields, normalize locale-aware digits or text where useful, distinguish no matches from no data, and provide reset where applicable.
- Filters: expose the active state, make combined filters predictable, and keep the result count consistent. Reset restores the intended baseline. Preserve useful state across a detail open/close or navigation when expected.
- Sorting: communicate the active key and direction. Sort canonical numeric or date values, not formatted localized display strings. Provide meaningful secondary ordering if needed.
- Tables: use semantic headers; keep columns with related data adjacent, unit and status clear, and row actions understandable without relying on motion or hover. At narrow widths, choose between a deliberately scrollable data region and meaningful cards/list rows based on the task. Do not squeeze text into unreadable columns.
- Detail views: use a consistent detail page, drawer or dialog based on information depth and task. Preserve list position, selection and filters as appropriate. For modal behavior, keyboard focus, dismissal and focus return matter.
- Changes: validate input, show pending and outcome states, prevent accidental duplicate submission where needed, and keep the displayed data consistent with the accepted change. Distinguish optimistic UI from confirmed server results.
- Archive/restore and destructive actions: show what will change, retain a recovery path where supported by the product, and honor the user's authorization. Do not design a fake undo for an irreversible operation.

## State matrix

For the relevant task, decide what the user sees when data is loading, absent, filtered to zero, invalid, stale, unavailable, permission-denied, pending, succeeded or failed. Avoid showing fabricated values to fill blank screens. Use actionable next steps or a transparent limitation. If several states share the same component, test that the state transitions actually occur.

## Responsive and keyboard behavior

Preserve the task order when layout changes. Condense secondary actions, use appropriate disclosures, and keep the main task readily accessible. Tables may scroll locally if that is better for comparison; keep the outer page free from accidental horizontal overflow. Test real long names, mixed identifiers, statuses and dates in the requested language.

Run the primary journey with keyboard and touch-sized controls. Confirm the search query, active filters, visible result count, selection and detail view remain consistent after repeated use.
