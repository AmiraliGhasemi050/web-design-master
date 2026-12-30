# Visual craft

Use for a new visual direction, substantial redesign, or a request to improve visual quality. Read the portions relevant to the surface. Existing design tokens, the user's explicit direction and real product constraints lead.

## Plan the experience before decorating

Determine the first information or action that should be unmistakable. Mark supporting information in descending importance. Decide the visual density, emotional tone, and one or two distinctive traits. Choose a composition that lets the product's content show through.

For a substantial new surface, specify a small visual contract before coding. It should be short enough to follow and concrete enough to compare:

| Decision | Example |
|---|---|
| Surface and first action | Operational appointment queue; find and inspect today's visit |
| Layout and density | Compact header, summary only where useful, controls beside queue, responsive list fallback |
| Hierarchy | Next action, queue status, row contents, supplemental detail |
| Visual identity | Warm paper-like background, deep teal accents, precise typographic scale |
| Interaction vocabulary | Predictable filters, visible active state, native keyboard behavior, one consistent detail pattern |
| Responsive composition | Preserve the task order on small screens; avoid shrinking a desktop layout until it becomes unusable |

These are illustrative choices for one fictional product. Choose new values from the actual brief. Look at representative specific content, not an imaginary full dataset.

## Layout and balance

- Group related information through adjacency, alignment, spacing, and typography. Increase distance between independent groups. Use borders, surfaces, shadows and containers only when they help distinguish content or interactive layers.
- Choose an appropriate measure for body text and a reading width for documentation. Keep action labels near their subject. On narrow screens, prioritize essential content and let labels wrap naturally.
- Establish an intentional top-level rhythm. Change scale or composition when a different section deserves attention. Avoid rows of repeated interchangeable cards unless their equivalence is useful (such as comparable items or metrics).
- Determine what must remain visible during scrolling. Sticky elements should help the task and not consume scarce viewport height or hide focused content. On operational surfaces, put the active work within a useful first viewport.
- Use a clear focal point, but do not manufacture a giant heading or hero in an interface that exists to operate data. On public pages, the opening should communicate the subject and next meaningful action.

## Color, type, and material

- Derive a palette from the product's identity, subject, assets or desired expression. Establish readable text on each actual surface. Test accent text, links, focus rings, outlines and interactive states, not only the main foreground and background.
- Use semantic state colors consistently. Reinforce status with text or another non-color cue. Keep primary action emphasis scarce enough to help prioritization. Avoid hard-coding color values in individual components when a token exists.
- Choose a legible typeface for the actual language; verify the available weights and glyphs on real content. Give clear roles to headings, body copy, labels and numeric data. Use tabular numerals when repeated comparison benefits. Avoid tiny secondary text, decorative all-caps labels or gratuitous emphasis.
- Match borders, corners, elevation and spacing to the intended material and hierarchy. Do not rely on gradients or glow as a substitute for lighting, composition or information. These treatments are valid when the brief justifies them.
- Ensure that imagery is specific and intentional. Preserve meaningful crop area, recognizable subject, legible foreground and licensing. A screenshot reference informs a real component implementation; avoid baking essential text and controls into an image.

## Motion and interaction

- Use motion when it communicates state, preserves spatial continuity, or supports an expressive experience. A menu opening, selection, progress, reveal or change in data can benefit from a clear transition.
- Avoid scattered entrance effects and hover motion that attract attention away from the task. Avoid delays before an essential control becomes usable.
- Respect reduced-motion preferences. Provide function without motion, drag gestures, hover, or fine-pointer-only interactions. Preserve visible focus and meaningful keyboard behavior.
- Derive interaction variants from the same semantic state and tokens. Loading, disabled, pressed, selected and focus are distinct conditions; labels and visual signals should be clear.

## Creative differentiation check

Before delivery, compare two questions: could this design belong to any unrelated product unchanged, and would a user of this product find its work easy to do? If the first answer is yes, strengthen a brief-driven identity through imagery, type, composition, copy, or an appropriate interaction. If the second answer is no, repair information hierarchy and workflow first. Do not inject ornamental complexity to make a common control appear unique.
