# Skills To Do Work

[![skills.sh installs](https://skills.sh/b/likamrat/skills?label=installs&style=flat-square&v=2)](https://skills.sh/likamrat/skills)
[![Validate skills](https://github.com/likamrat/skills/actions/workflows/validate-skills.yml/badge.svg?branch=main)](https://github.com/likamrat/skills/actions/workflows/validate-skills.yml)

I turn tasks from my day-to-day work into [Agent Skills](https://agentskills.io/specification.md) for the community to use and adapt. [Browse the full collection on skills.sh](https://skills.sh/likamrat/skills).

## Skills

| Skill | Use it for | Examples |
|---|---|---|
| [`fde-engagement`](skills/fde/fde-engagement/README.md) | Decide whether forward deployed engineering (FDE) fits the problem. Map the workflow, test the solution and plan the handoff. | [Invoice approval walkthrough](skills/fde/fde-engagement/README.md#fictional-walkthrough) |
| [`fde-readout`](skills/fde/fde-readout/README.md) | Turn FDE findings and recommendations into interactive HTML and editable PowerPoint slides from one plan. | [Customer readout in both formats](skills/fde/fde-readout/README.md#example) |
| [`html-slides-editorial`](skills/presentations/html-slides-editorial/README.md) | Turn notes into offline HTML slides with charts and architecture diagrams. | [Watch demo (24s)](skills/presentations/html-slides-editorial/README.md#demo), [gallery](docs/html-slides-editorial-gallery.md) and [sample deck](skills/presentations/html-slides-editorial/README.md#install) |

## Installation (30-second setup)

```bash
npx skills@latest add likamrat/skills
```

<details>
<summary>Individual skills and updates</summary>

```bash
npx skills@latest add likamrat/skills --skill fde-engagement
```

```bash
npx skills@latest add likamrat/skills --skill fde-readout
```

```bash
npx skills@latest add likamrat/skills --skill html-slides-editorial
```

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

## Make them yours

I tested these skills in my own work. Change the instructions, examples or templates to fit yours. If a change could help others, I'd welcome a [contribution](CONTRIBUTING.md).

Keep personal preferences in `AGENTS.md` or `CLAUDE.md` so skill updates won't overwrite them.

## Contributing

Automated checks cover packaging and installation. [Fresh-session tests](docs/skill-evolution.md) assess how agents use a skill, and the [FDE evaluator](evals/fde-e2e/README.md) grades recorded outcomes.

Matt Pocock's [Skills for Real Engineers](https://github.com/mattpocock/skills) inspired this project.

## License

- [MIT](LICENSE)
- [Third-party notices](THIRD_PARTY_NOTICES.md)
