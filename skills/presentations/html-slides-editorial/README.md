# HTML Slides: Editorial

Turn an outline, a story, or a lesson into one HTML file that opens offline. Start with a headline and a paragraph. Add a chart, a diagram, or a decision where the audience needs it.

[Install the skill](#install) · [Try the standalone template](assets/template.html) · [Choose a layout](references/layouts.md)

## Gallery

Select any thumbnail to see it at full size. All examples use the same template in light or dark mode.

| Architecture diagram | Shaded line with notes |
|:---:|:---:|
| [![Two scanners feed a loan register, which updates the catalog and sends a receipt to the printer.](../../../docs/images/html-slides-editorial/architecture.png)](../../../docs/images/html-slides-editorial/architecture.png) | [![A shaded line traces foot traffic, with two observations beside the plot and a source below.](../../../docs/images/html-slides-editorial/area.png)](../../../docs/images/html-slides-editorial/area.png) |
| **Connected steps** | **Multiple lines** |
| [![Four numbered steps take a book from selection to checkout.](../../../docs/images/html-slides-editorial/flow.png)](../../../docs/images/html-slides-editorial/flow.png) | [![Three lines compare loans by location with different markers and stroke patterns.](../../../docs/images/html-slides-editorial/multi.png)](../../../docs/images/html-slides-editorial/multi.png) |

### Charts and numbers

| Line with a missing reading | Stepped line |
|:---:|:---:|
| [![Seat occupancy over twelve trips, with a gap where nobody recorded attendance.](../../../docs/images/html-slides-editorial/line.png)](../../../docs/images/html-slides-editorial/line.png) | [![Available seats hold steady between hourly updates.](../../../docs/images/html-slides-editorial/step.png)](../../../docs/images/html-slides-editorial/step.png) |
| **Progress with highlighted endpoints** | **Progress with colored numbers** |
| [![The shaded line moves from red through amber to green. Only the first and last numbers use color.](../../../docs/images/html-slides-editorial/progress.png)](../../../docs/images/html-slides-editorial/progress.png) | [![The numbers follow the red-to-green gradient along the line, including at a temporary dip.](../../../docs/images/html-slides-editorial/progress-labels.png)](../../../docs/images/html-slides-editorial/progress-labels.png) |
| **Horizontal bars** | **Columns** |
| [![Book counts by category, ordered from largest to smallest.](../../../docs/images/html-slides-editorial/bars.png)](../../../docs/images/html-slides-editorial/bars.png) | [![Four columns show how long the cart stays at each stop.](../../../docs/images/html-slides-editorial/columns.png)](../../../docs/images/html-slides-editorial/columns.png) |
| **Two-value comparison** | **Exact chart data** |
| [![Morning and evening attendance compared on the same percentage scale.](../../../docs/images/html-slides-editorial/paired.png)](../../../docs/images/html-slides-editorial/paired.png) | [![The Data table lists every trip and marks the missing count as not recorded.](../../../docs/images/html-slides-editorial/data.png)](../../../docs/images/html-slides-editorial/data.png) |
| **Single figure** | **Metric cards** |
| [![A large waiting list count sits beside the explanation.](../../../docs/images/html-slides-editorial/spotlight.png)](../../../docs/images/html-slides-editorial/spotlight.png) | [![Three cards show shelf count, book capacity, and space for returns.](../../../docs/images/html-slides-editorial/metrics.png)](../../../docs/images/html-slides-editorial/metrics.png) |

### Story and structure

| Cover | Section divider |
|:---:|:---:|
| [![A library on wheels, with a subtitle introducing the workshop.](../../../docs/images/html-slides-editorial/cover.png)](../../../docs/images/html-slides-editorial/cover.png) | [![Behind the cart marks the start of the technical appendix.](../../../docs/images/html-slides-editorial/divider.png)](../../../docs/images/html-slides-editorial/divider.png) |
| **Headline and text** | **Options and trade-offs** |
| [![A scene at the park sits beside a short headline.](../../../docs/images/html-slides-editorial/text.png)](../../../docs/images/html-slides-editorial/text.png) | [![Two shelter options are compared in labeled rows.](../../../docs/images/html-slides-editorial/points.png)](../../../docs/images/html-slides-editorial/points.png) |
| **Closing takeaway** | **Continuation with citation** |
| [![A discussion question and a separate prompt to choose which title to trade.](../../../docs/images/html-slides-editorial/takeaway.png)](../../../docs/images/html-slides-editorial/takeaway.png) | [![A longer slide continues with its headline, a continued label, and the original citation.](../../../docs/images/html-slides-editorial/continued.png)](../../../docs/images/html-slides-editorial/continued.png) |

### Presenting and sharing

| Presentation view and progress | Slide picker |
|:---:|:---:|
| [![A progress bar above the slide and a thumbnail strip below it show the current position.](../../../docs/images/html-slides-editorial/navigation.png)](../../../docs/images/html-slides-editorial/navigation.png) | [![The slide counter opens a grid of titled previews for jumping between sections.](../../../docs/images/html-slides-editorial/overview.png)](../../../docs/images/html-slides-editorial/overview.png) |
| **Reading view on a phone** | **Print layout** |
| [![On a phone, chart notes move below the plot, steps stack vertically, and components list their destinations.](../../../docs/images/html-slides-editorial/mobile.png)](../../../docs/images/html-slides-editorial/mobile.png) | [![Four printed pages show a cover, chart, process, and architecture diagram without the navigation controls.](../../../docs/images/html-slides-editorial/print.png)](../../../docs/images/html-slides-editorial/print.png) |
| **Shared services** | **Check fit** |
| [![Four stages of checkout with staff sign-in and backup below the main path.](../../../docs/images/html-slides-editorial/shared.png)](../../../docs/images/html-slides-editorial/shared.png) | [![Slide picker showing the desktop and phone sizing report.](../../../docs/images/html-slides-editorial/fit.png)](../../../docs/images/html-slides-editorial/fit.png) |

## Install

Follow the [30-second setup](../../../README.md#installation-30-second-setup) and select `html-slides-editorial`. The [standalone template](assets/template.html) also works on its own. Open it in a browser with JavaScript enabled.

## Use

```text
Turn my workshop outline into offline HTML slides in the Editorial theme.
Open with a scene from the park and finish with a question for the group.
```

The agent copies the template and fills in the [slide plan](references/input.md). The browser checks the plan, lays out the slides and draws the charts. Long passages continue on another slide.

To highlight improvement, ask for a [red-to-green trend](references/input.md#progress-colors). Choose whether to color just the first and last numbers or every visible reading.

## Example

Open [template.html](assets/template.html) to see the fictional book cart workshop. Slide 3 pairs a shaded line with two observations and a note on the limits of the count. The file includes the [sample plan](assets/example.json), font, icons, layout rules, controls and license notices. Move or share the HTML file alone.

To make a deck by hand, save a copy and open it in a text editor. Replace the JSON inside the `slide-plan` block near the top. Keep the surrounding tags and escape literal `<` characters in the JSON as `\u003c`. Save and refresh the browser. To start in dark mode, set `data-theme="dark"` on the opening `<html>` tag.

Desktop windows and side panels open in presentation view. Use the arrows or Page Up and Page Down to move one 16:9 slide at a time. Select **Read** to scroll through the deck with larger text. Narrow touchscreens start in reading view. Select **Present** to see the current slide in widescreen. Resizing the window keeps your choice.

Select the slide counter to jump to a slide. Switch between light and dark with the bottom control. Select **Data** on a trend slide to read every value, including gaps. Print uses one widescreen slide per page without the controls.

Before sharing, select the slide counter and **Check fit**. It checks desktop slide boundaries and tells you which slides need scrolling on a 390 × 844 phone, even when you only have a narrow preview panel. Open the flagged slides to decide what to shorten or split.

The [local source checker](assets/check-sources.html) is only for inspecting third-party material before the agent reads it. It does not send files anywhere and is not part of the presentation.

## License

The renderer uses the [MIT license](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for the font and icons.
