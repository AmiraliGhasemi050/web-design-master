# Sources and design lineage

Web Design Master is an independently authored workflow, informed by the following publicly identified projects and by the behavior of their locally available versions. It does not redistribute their skill files, data sets, code, fonts, assets, binaries, or brand design systems. The upstream projects retain their own licenses and identities. Optional integrations require their own installation and applicable terms. No affiliation or endorsement is implied.

| Inspiration | Contribution to the workflow |
|---|---|
| [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Product-led art direction, attention to type and composition |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Deliberate visual quality and iterative critique |
| [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Design pattern selection and stack-aware suggestions |
| [Impeccable](https://github.com/pbakaus/impeccable) | Task-specific design critique, focused improvements |
| [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills) | UI guideline review and React performance guidance |
| [OpenAI Skills](https://github.com/openai/skills) / image and web app workflows | Visual concept to real interface, iterative verification |
| [Playwright CLI](https://github.com/microsoft/playwright-cli) | Browser-based interaction checks |
| [shadcn/ui](https://github.com/shadcn-ui/ui) | Project-aware composable UI primitives |
| [Awesome Design MD](https://github.com/VoltAgent/awesome-design-md) | Optional case-by-case design references, not brand replication |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Accessibility requirements used as a verification reference |

When relevant, the separately installed Stripe and Supabase skill families can support specialized payment and database work. The core skill does not attempt to replace their technical documentation.

## Original integration choices

- Choose surface purpose before visual recommendations. A local UI/UX Pro Max healthcare dashboard search suggested a public marketing hero/testimonials/CTA structure, so the skill checks suggestions against the user's actual job.
- Treat localized copy and RTL behavior as design, implementation, and verification concerns, not a final translation pass.
- Use a proportional workflow: preserve existing designs for targeted fixes; design new surfaces deliberately.
- Make individual checks measurable, maintain trust boundaries, and report limits. A tool score or screenshot is not functional proof.
- Optional tools never become mandatory dependencies or execute automatic setup hooks.
