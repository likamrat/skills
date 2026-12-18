# Skills To Do Work

[![skills.sh installs](https://skills.sh/b/likamrat/skills?label=installs&style=flat-square&v=2)](https://skills.sh/likamrat/skills)
[![Validate skills](https://github.com/likamrat/skills/actions/workflows/validate-skills.yml/badge.svg?branch=main)](https://github.com/likamrat/skills/actions/workflows/validate-skills.yml)

I build [Agent Skills](https://agentskills.io/specification.md) for customer work and presentations. I want to see which claims the evidence supports and which decisions still need a person.

## Skills

| Skill | Use it for |
|---|---|
| [`fde-engagement`](skills/fde/fde-engagement/README.md) | Decide whether a customer problem needs forward deployed engineering (FDE). Map the workflow, test the solution and plan the handoff. |
| [`fde-readout`](skills/fde/fde-readout/README.md) | Turn customer findings into a decision deck. Use one plan for interactive HTML and editable PowerPoint. |
| [`html-slides-editorial`](skills/presentations/html-slides-editorial/README.md) | Turn notes into a single offline HTML presentation with charts, diagrams and a phone reading view. |

### HTML Slides: Editorial

[![The same slide in dark mode on desktop and light mode on a phone. A shaded line shows foot traffic peaking at noon, with notes beside the chart on desktop and below it on the phone.](docs/images/html-slides-editorial.png)](docs/images/html-slides-editorial.png?raw=true)

[Browse the gallery](docs/html-slides-editorial-gallery.md) or try the [standalone template](skills/presentations/html-slides-editorial/assets/template.html).

## Installation (30-second setup)

Run the command for the skill you want. The [installer](https://github.com/vercel-labs/skills) detects supported agents and asks where to install it.

```bash
npx skills@latest add likamrat/skills --skill fde-engagement
```

```bash
npx skills@latest add likamrat/skills --skill fde-readout
```

```bash
npx skills@latest add likamrat/skills --skill html-slides-editorial
```

Example prompt for `fde-engagement`:

```text
Use fde-engagement to qualify this customer problem.
What evidence do we need before we decide whether to build?
```

<details>
<summary>More install options and updates</summary>

```bash
# List available skills
npx skills@latest add likamrat/skills --list
```

```bash
# Install one skill for GitHub Copilot in this project
npx skills@latest add likamrat/skills --skill fde-engagement --agent github-copilot -y
```

```bash
# Install all skills for GitHub Copilot in this project
npx skills@latest add likamrat/skills --skill '*' --agent github-copilot -y
```

```bash
# Install one skill for GitHub Copilot across projects
npx skills@latest add likamrat/skills --skill fde-engagement --global --agent github-copilot -y
```

```bash
# Use a skill for one session without installing it
npx skills@latest use likamrat/skills --skill fde-engagement
```

```bash
# Update skills in this project
npx skills@latest update --project -y
```

</details>

## Contributing

Automated checks cover packaging and installation. [Fresh-session tests](docs/skill-evolution.md) assess how agents use a skill, and the [FDE evaluator](evals/fde-e2e/README.md) grades recorded outcomes.

See the [contributing guide](CONTRIBUTING.md) for authoring rules and release checks.

Matt Pocock's [Skills for Real Engineers](https://github.com/mattpocock/skills) inspired this project.

## License

MIT. See [`LICENSE`](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md).
