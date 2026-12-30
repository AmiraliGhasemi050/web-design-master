# Web Design Master

An independent agent skill for thoughtful, functional, localized web interfaces. It helps agents select a design approach appropriate to the product, implement real user journeys, and verify the actual result.

**Version:** 0.1.0 · Preview release · [MIT License](LICENSE) · [فارسی](README.fa.md)

Created and maintained by [Amirali Ghasemi](https://github.com/AmiraliGhasemi050).

## What it covers

- Original marketing sites, portfolios, dashboards, admin workspaces, editorial sites, and substantial redesigns.
- Product-driven art direction, design tokens, typography, content, responsive layout, and accessible controls.
- Persian and other right-to-left interfaces, including mixed-direction text, localized formats, search, and keyboard navigation.
- Real data states, feature-appropriate interactions, and practical frontend implementation.
- Focused UI fixes and evidence-based audits, without unnecessarily redesigning the product.
- Browser verification, regression checks, and honest reporting of untested behavior.

The core skill is plain Markdown. It does not depend on a particular model, framework, third-party skill, CLI, external service, or design hook.

## Install

Install the skill for Codex from the public repository using the skills CLI:

```bash
npx skills add AmiraliGhasemi050/web-design-master --skill web-design-master -g -a codex
```

The CLI method requires Node.js and access to GitHub. Restart or refresh skill discovery in the coding assistant after installing. The separately tested Windows installer below is an offline alternative once the repository files have been downloaded.

The skill lives in `skills/web-design-master/`. Copy that entire folder, including its references, to your agent's supported skills directory. For the Codex setup tested on Windows, the user-wide location is `$HOME\.agents\skills\web-design-master`.

From the local repository, Windows PowerShell users can run:

```powershell
powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File .\Install-WebDesignMaster.ps1
```

The installer validates the source manifest and refuses to replace an existing different installation. It has no network operations or automatic hooks. Run it from the repository root or use its full path. To verify only, add `-VerifySourcesOnly`. Reopen or refresh the agent's skill discovery after installation. Availability in a particular chat or agent depends on that environment's skill discovery.


## Try it

- “Use Web Design Master to build a Persian RTL project manager with meaningful filters and mobile layouts.”
- “Design an original product landing page from this brief, then test the primary path.”
- “Use Web Design Master to audit my existing dashboard. Prioritize issues with evidence.”
- “Fix this component's mobile overflow without changing the existing design system.”

## Structure

| File in the skill | Purpose |
|---|---|
| `SKILL.md` | Task routing, core workflow, and handoff |
| `references/design-and-implementation.md` | Surface-specific design and implementation |
| `references/visual-craft.md` | Typography, composition, imagery, motion, and visual direction |
| `references/localization-and-rtl.md` | Persian, RTL, bidirectional content, localization |
| `references/operational-interfaces.md` | Dashboards, data, states, forms, and workflows |
| `references/optional-tools.md` | Optional tooling and conflicts between recommendations |
| `references/verification.md` | Practical quality gate and evidence |
| `references/evaluation-scenarios.md` | Reusable synthetic scenarios |

See [sources](SOURCES.md) for inspirations and boundaries, [release notes](CHANGELOG.md) for changes, and [the first evaluation](evaluation/README.md) for the pilot's concrete results, limitations, and reproducible offline checks.

## Safety and contribution

Do not supply private project data to optional external tools without authorization. Use synthetic fixtures for examples. The skill does not claim that every generated website is accessible, secure, or production-ready without testing. Contributions should include a concrete problem, a minimal general improvement, and reproducible verification where feasible.

Licensed under the [MIT License](LICENSE). Copyright 2026 Amirali Ghasemi. See [SOURCES.md](SOURCES.md) for inspirations and attribution; upstream projects retain their own licenses.
