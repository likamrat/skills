# HTML Slides: Editorial

Turn an outline, a story, or a lesson into one HTML file that opens offline. Start with a headline and a paragraph. Add a chart, a diagram, or a decision where the audience needs it.

[Install the skill](#install) · [Try the standalone template](assets/template.html) · [Choose a layout](references/layouts.md)

## Gallery

Select a thumbnail to open the full-size image.

| Architecture diagram | Shaded line with notes |
|:---:|:---:|
| [![A loan register updates the catalog and sends a receipt to the printer.](../../../docs/images/html-slides-editorial/architecture.png)](../../../docs/images/html-slides-editorial/architecture.png?raw=true) | [![Foot traffic peaks at noon, with notes beside the plot and a source below.](../../../docs/images/html-slides-editorial/area.png)](../../../docs/images/html-slides-editorial/area.png?raw=true) |
| **Connected steps** | **Progress with colored numbers** |
| [![Four steps take a book from selection to checkout.](../../../docs/images/html-slides-editorial/flow.png)](../../../docs/images/html-slides-editorial/flow.png?raw=true) | [![On-time returns rise from 48% to 96%. The line and numbers shift from red to green.](../../../docs/images/html-slides-editorial/progress-labels.png)](../../../docs/images/html-slides-editorial/progress-labels.png?raw=true) |

**[Browse all 26 examples](../../../docs/html-slides-editorial-gallery.md)**, including chart styles, story layouts, phone views and print.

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
