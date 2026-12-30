# Localization and RTL

- Set the document's actual language and direction, such as lang="fa" and dir="rtl" for Persian. Set local direction for mixed text when necessary. Use CSS logical properties rather than hard-coded left/right for start/end layout.
- Isolate mixed-direction values such as names, phone numbers, emails, URLs, codes, dates and identifiers where necessary. Keep their meaning and expected reading order. Mirror navigation icons when direction changes their meaning; preserve logos, media controls, math and charts when appropriate.
- Use fonts with actual glyph coverage, legible weights, sensible line height and valid asset licenses. Check mixed Persian/Latin words, long labels, digit glyphs, diacritics and fallback. Avoid spacing treatments that break connected script shaping.
- Use locale-aware display formatting for numbers, dates and currency when needed. Separate canonical stored values from presentation; confirm calendar and timezone where they affect the product.
- Follow the user's Persian copy preferences when applicable, including natural phrases, half-spaces, punctuation and their preferred ezafe form ه‌ی. Do not impose the preference on unrelated localizations.
- Test responsive navigation, long labels, form errors, mixed identifiers, focus order and relevant interactions at a desktop and narrow viewport. A direction attribute alone cannot establish quality.

## Direction and semantics

- For unpredictable mixed-direction text, isolate the value with bdi or an equivalent bidi-isolation strategy. Keep punctuation close to isolated values legible. Use explicit direction on input fields that need it; free-text fields may use dir="auto" when appropriate.
- Maintain natural DOM order consistent with reading and keyboard order. Do not fake RTL by reversing all DOM children. Drawer placement and focus movement must remain coherent at mobile and desktop sizes.
- Test actual previous/next meaning and focused state, not just mirrored visual appearance.

## Real text and data

- Verify actual font weights, shaping, line height, wrapping, license notices and fallback on Persian/Arabic/Hebrew text. Use appropriate local/system fallbacks if branded fonts are unavailable. A Latin preview cannot demonstrate Persian font quality.
- Plan for text growth and long names. Let content flow unless truncation serves the task; provide access to important truncated values.
- For searchable mixed-script values, choose an intentional normalization policy for equivalent digit forms or script variants. Keep the original label visible. Verify search results and counts reflect normalized input.
- Distinguish date-only values from timezone-sensitive appointment timestamps. Verify the calendar date and stored instant independently when relevant. Treat local formatting as presentation, not a conversion that silently alters stored data.
- For charts, test axis labels, tooltips, legends, units and direction of the numerical scale. Preserve subject-specific numerical ordering and chart meaning.

## Review matrix

| Surface | Examples to exercise |
|---|---|
| Navigation and layout | Active menu, header actions, scroll flow, drawer placement, isolated brand mark |
| Mixed-script text | Persian name beside PT-1042, English email, phone number, long reference |
| Numeric and date display | Sort order, consistent digits, date-only versus date/time, weekday and units |
| Inputs and feedback | Persian typing, Latin identifier search, empty/error state, long button labels |
| Keyboard | Focus sequence, previous/next actions, modal close and restoration |
| Responsive | Narrow-width navigation, wrapped labels, table overflow and legible touch controls |

When the application offers a language switch, verify both directions, state preservation and document language/direction update. Use this evidence along with verification of the main workflow.
