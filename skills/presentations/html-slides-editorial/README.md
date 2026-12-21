# HTML Slides: Editorial

[Install](#install) | [Watch demo](#demo) | [Featured examples](#featured-examples) | [View on skills.sh](https://skills.sh/likamrat/skills/html-slides-editorial) | [All skills](https://github.com/likamrat/skills#skills)

I wanted a consistent look for my presentations, from a quick overview with a few charts to an architecture deep dive with detailed diagrams. GitHub's clean, minimal interface and color palette inspired the design.

I built that design into a reusable template with light and dark themes. The skill turns your notes into HTML slides you can present in widescreen or read on your phone, even offline.

## Demo

Watch eight foot traffic counts become a chart, then see the same slide in dark mode and on a phone.

https://github.com/user-attachments/assets/e79d7e7e-0df5-4bb6-b126-95103e9d58d6

## Featured examples

- Map system components and shared services in an architecture diagram.
- Walk through a process with numbered steps and arrows.
- Show trends with line, area or step charts.
- Compare values with bars, columns or side-by-side metrics.
- Show how a total breaks down with a pie or donut chart.
- Ask a question without revealing the answer in slide previews.
- Weigh options and trade-offs, with sources on the slide.

| Architecture diagram | Shaded line with notes |
|:---:|:---:|
| [![A loan register updates the catalog and sends a receipt to the printer.](https://raw.githubusercontent.com/likamrat/skills/main/docs/images/html-slides-editorial/architecture.png)](https://raw.githubusercontent.com/likamrat/skills/main/docs/images/html-slides-editorial/architecture.png) | [![Foot traffic peaks at noon, with notes beside the plot and a source below.](https://raw.githubusercontent.com/likamrat/skills/main/docs/images/html-slides-editorial/area.png)](https://raw.githubusercontent.com/likamrat/skills/main/docs/images/html-slides-editorial/area.png) |
| **Connected steps** | **Progress with colored numbers** |
| [![Four steps take a book from selection to checkout.](https://raw.githubusercontent.com/likamrat/skills/main/docs/images/html-slides-editorial/flow.png)](https://raw.githubusercontent.com/likamrat/skills/main/docs/images/html-slides-editorial/flow.png) | [![On-time returns rise from 48% to 96%. The line and numbers shift from red to green.](https://raw.githubusercontent.com/likamrat/skills/main/docs/images/html-slides-editorial/progress-labels.png)](https://raw.githubusercontent.com/likamrat/skills/main/docs/images/html-slides-editorial/progress-labels.png) |

[Browse all 36 examples](https://github.com/likamrat/skills/blob/main/docs/html-slides-editorial-gallery.md)

## Install

To try the slides before installing, open the [sample deck on GitHub](https://github.com/likamrat/skills/blob/main/skills/presentations/html-slides-editorial/assets/template.html), select **Download raw file** and open the saved file in a browser. On the foot traffic slide, select **Data** to see the counts behind the chart.

To install HTML Slides: Editorial, run:

```bash
npx skills@latest add likamrat/skills --skill html-slides-editorial
```

Alternatively, in the **GitHub Copilot app**, open **Customize** and use the marketplace settings next to the marketplace list. Add `likamrat/skills`, then find `html-slides-editorial` and select **Install**.

## Use

The template, font, icons and source checker come with the skill. Creating and viewing slides requires no downloads or connection to GitHub.

> [!NOTE]
> When working with documents from other people, review them for sensitive information and unintended instructions before sharing them with your agent. The skill includes a local [source checker](assets/check-sources.html), but it cannot guarantee that a file is safe.

```text
Turn my workshop outline into offline HTML slides in the Editorial theme.
Open with a scene from the park and finish with a question for the group.
```

The cover can use a [bundled icon](references/input.md) or just the title and subtitle. For a [red-to-green trend](references/input.md#progress-colors), specify whether to color the endpoints or all visible values. See the [layout guide](references/layouts.md) for other chart and diagram options.

**Check fit** flags overflow, split words and slides that need scrolling on a 390 × 844 phone. **Data** shows exact trend readings or the values and shares behind a pie or donut.

## Standalone template

Download [template.html](assets/template.html) and open it in a browser with JavaScript enabled. The [sample plan](assets/example.json) covers a book cart workshop.

To edit a copy by hand, replace the JSON inside `slide-plan` with [your own plan](references/input.md). Keep the surrounding tags and escape literal `<` characters as `\u003c`. For dark mode, set `data-theme="dark"` on the opening `<html>` tag.

**Read** and **Present** switch views without losing your place. Print gives you one 16:9 slide per page.

For a live reveal, open the slide counter and choose **Hide upcoming previews**, or press **Alt+P**. Future slides show only their numbers. Use **Show upcoming previews** to restore them.

## License

The renderer uses the [MIT license](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for the font and icons.
