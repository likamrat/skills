# Skills To Do Work

[![skills.sh installs](https://skills.sh/b/likamrat/skills?label=installs&style=flat-square&v=2)](https://skills.sh/likamrat/skills)
[![Validate skills](https://github.com/likamrat/skills/actions/workflows/validate-skills.yml/badge.svg?branch=main)](https://github.com/likamrat/skills/actions/workflows/validate-skills.yml)

I am building the Agent Skills I want beside me when a decision has an owner, a customer, and a cost of failure.

I have little use for output that only looks finished. A polished report can still hide a guessed workflow, missing evidence, unclear authority, and a system nobody knows how to operate.

These skills make the agent show its work: inspect source material, ask unresolved questions, keep judgment separate from evidence, test failure cases, and produce artifacts tied to a decision. I can read every instruction, disagree with it, and change it.

Use them, challenge them, and adapt them to your work. Keep the person making the decision accountable.

> [!NOTE]
> With thanks to Matt Pocock, whose [Skills for Real Engineers](https://github.com/mattpocock/skills) inspired this project. Matt turns software engineering practice into small, composable skills; I am applying that idea to role-specific work such as customer discovery, judgment, delivery, and handoff.

## Installation (30-second setup)

Choose a skill and run its command with the open [`skills`](https://github.com/vercel-labs/skills) command-line interface (CLI).

For [HTML Slides: Editorial](#presentations):

```bash
npx skills@latest add likamrat/skills --skill html-slides-editorial
```

For customer discovery and delivery:

```bash
npx skills@latest add likamrat/skills --skill fde-engagement
```

The installer detects your supported agents and asks where to install the skill.

For a non-interactive GitHub Copilot project install of `fde-engagement`:

```bash
npx skills@latest add likamrat/skills --skill fde-engagement --agent github-copilot -y
```

Then ask your agent:

```text
Use fde-engagement to qualify this customer problem.
Start by asking for the smallest evidence package that unlocks the decision.
```

No additional project setup is required.

Installation commands live in this section. Skill READMEs link here instead of copying commands that can drift.

## Why these skills exist

### The agent starts building before the workflow is understood

A plausible architecture is easy to produce from a clean problem statement. Customer work rarely arrives that way. Operators disagree, systems record only part of the process, exceptions carry the risk, and the requested solution may solve the wrong problem.

[`fde-engagement`](skills/fde/fde-engagement/README.md) starts with fit, outcome, baseline, operators, evidence, and constraints. It blocks architecture work until the current workflow and responsibility boundaries are explicit.

### Polished prose fills gaps that a person should answer

An agent can make weak evidence sound settled. It can also invent the opinion, rationale, or confidence that gives a report its voice.

The forward deployed engineering (FDE) skills keep evidence and human judgment separate. Missing owners, dates, metrics, and decisions remain visible instead of being smoothed into a finished-looking artifact.

### HTML and PowerPoint become different stories

Separate presentation workflows drift. Numbers change, recommendations move, and one format receives fixes that the other never gets.

[`fde-readout`](skills/fde/fde-readout/README.md) uses one validated plan for both formats. The plan carries the decision, evidence, human context, brand, slide structure, and speaker notes; each renderer still receives its own visual and package review.

## Skills

### Forward deployed engineering (FDE)

| Skill | Use it for |
|---|---|
| [`fde-engagement`](skills/fde/fde-engagement/README.md) | Run, teach, review, or report on an end-to-end FDE engagement |
| [`fde-readout`](skills/fde/fde-readout/README.md) | Build evidence-bound FDE readouts as HTML, PowerPoint, or both |

### Presentations

| Skill | Use it for |
|---|---|
| [`html-slides-editorial`](skills/presentations/html-slides-editorial/README.md) | Turn an outline, lesson, story, or report into an offline HTML presentation in the Editorial theme |

**HTML Slides: Editorial** puts the slides, charts, diagrams, fonts, and controls in one offline file. Open it in a browser with JavaScript enabled. Desktop previews show one widescreen slide at a time, even in a side panel. Select **Read** for a scrolling layout or **Present** to return to the same slide. Switch between light and dark, or open the slide counter to browse thumbnails and **Check fit**.

[![The same slide in dark mode on desktop and light mode on a phone. A shaded line shows foot traffic peaking at noon, with notes beside the chart on desktop and below it on the phone.](docs/images/html-slides-editorial.png)](skills/presentations/html-slides-editorial/README.md#gallery)

[Browse the Editorial gallery](skills/presentations/html-slides-editorial/README.md#gallery) for architecture diagrams, process flows, chart styles, and slide layouts.

Try this after [installing the skill](#installation-30-second-setup):

```text
Use html-slides-editorial to make a short, dark deck for our workshop team.
Attendance over five weekly sessions was 12, 18, 15, 24, and 28.
Show the trend and end by asking how many seats to set up next time.
Save it as one HTML file I can open offline.
```

To try it without installing the skill, download [the standalone template](skills/presentations/html-slides-editorial/assets/template.html) and open it locally. The fictional book cart workshop includes a section divider, a checkout process, and an architecture diagram showing where a loan record goes. See the [layout guide](skills/presentations/html-slides-editorial/references/layouts.md) to choose a format for your own slides.

## How skills are tested

Each change is checked for package validity, activation accuracy, output behavior, regressions, and instruction cost. Static readiness and actual effectiveness are reported separately.

See [how skills are evaluated and evolved](docs/skill-evolution.md) for the scorecard, fresh-session test loop, and release gates. The [FDE end-to-end evaluator](evals/fde-e2e/README.md) grades final-state replay bundles without changing either skill.

## More install options

Preview the repository without installing:

```bash
npx skills@latest add likamrat/skills --list
```

Select every skill, then choose the target agents:

```bash
npx skills@latest add likamrat/skills --skill '*' --agent github-copilot -y
```

Install to a user-level directory:

```bash
npx skills@latest add likamrat/skills --skill fde-engagement --global --agent github-copilot -y
```

Use the skill for one session without installing it:

```bash
npx skills@latest use likamrat/skills --skill fde-engagement
```

Update installed skills:

```bash
npx skills@latest update --project -y
```

## Repository structure

```text
.
├── drafts/
│   └── README.md
└── skills/
    ├── fde/
    │   ├── fde-engagement/
    │   │   ├── SKILL.md
    │   │   ├── README.md
    │   │   ├── assets/
    │   │   ├── evals/
    │   │   ├── references/
    │   │   └── scripts/
    │   └── fde-readout/
    │       ├── SKILL.md
    │       ├── README.md
    │       ├── assets/
    │       ├── evals/
    │       ├── references/
    │       └── scripts/
    └── presentations/
        └── html-slides-editorial/
            ├── SKILL.md
            ├── README.md
            ├── assets/
            │   ├── template.html
            │   └── check-sources.html
            ├── evals/
            └── references/
```

Each installable skill has a `SKILL.md` whose `name` matches its directory. Categories may contain multiple skills.

`skills/` contains installable packages. Work in `drafts/` uses `SKILL.draft.md` so the installer does not discover it.

## skills.sh

This repository follows the [Agent Skills specification](https://agentskills.io/specification.md) and is discoverable by the `skills` CLI.

`skills.sh` builds its listings and rankings from anonymous CLI install telemetry. Direct CLI discovery reads the public GitHub repository, while the catalog page and badge depend on a separate asynchronous index.

Verify the repository directly with `npx skills@latest add likamrat/skills --list`. The catalog and badge use [`skills.sh/likamrat/skills`](https://skills.sh/likamrat/skills).

## Quality and safety

Every skill must:

- use concise trigger language and realistic near-miss cases;
- keep core instructions concise and disclose references only when needed;
- include behavior and near-miss evals;
- validate any deterministic artifact or gate it creates;
- keep end-user installation commands in this README only;
- describe present behavior and inventory instead of promised additions or launch language;
- name actors, evidence, actions, controls, and consequences instead of using branding metaphors;
- expand domain-specific acronyms on first use;
- use periods, commas, colons, or parentheses instead of em dashes;
- avoid customer data, credentials, and proprietary examples;
- distinguish observed evidence from inference and recommendation;
- pass the repository validation command.

Run:

```bash
npm run check
```

`npm run check` validates local paths and heading anchors. Run `npm run check:links` before release to check external URLs.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the category layout, authoring contract, and release checklist.

## License

MIT. See [`LICENSE`](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md).
