# HTML Slides: Editorial

Turn your notes into a single HTML presentation that works offline. Present in widescreen or scroll through the same deck on your phone.

## Featured examples

| Architecture diagram | Shaded line with notes |
|:---:|:---:|
| [![A loan register updates the catalog and sends a receipt to the printer.](../../../docs/images/html-slides-editorial/architecture.png)](../../../docs/images/html-slides-editorial/architecture.png?raw=true) | [![Foot traffic peaks at noon, with notes beside the plot and a source below.](../../../docs/images/html-slides-editorial/area.png)](../../../docs/images/html-slides-editorial/area.png?raw=true) |
| **Connected steps** | **Progress with colored numbers** |
| [![Four steps take a book from selection to checkout.](../../../docs/images/html-slides-editorial/flow.png)](../../../docs/images/html-slides-editorial/flow.png?raw=true) | [![On-time returns rise from 48% to 96%. The line and numbers shift from red to green.](../../../docs/images/html-slides-editorial/progress-labels.png)](../../../docs/images/html-slides-editorial/progress-labels.png?raw=true) |

[All 30 examples](../../../docs/html-slides-editorial-gallery.md)

## Install

Choose `html-slides-editorial` in the [30-second setup](../../../README.md#installation-30-second-setup).

## Use

```text
Turn my workshop outline into offline HTML slides in the Editorial theme.
Open with a scene from the park and finish with a question for the group.
```

The cover can use a [bundled icon](references/input.md) or just the title and subtitle. For a [red-to-green trend](references/input.md#progress-colors), specify whether to color the endpoints or all visible values. See the [layout guide](references/layouts.md) for other chart and diagram options.

**Check fit** flags overflow, split words and slides that need scrolling on a 390 × 844 phone. **Data** shows every reading on a trend chart, including gaps.

## Standalone template

Download [template.html](assets/template.html) and open it in a browser with JavaScript enabled. The [sample plan](assets/example.json) covers a book cart workshop.

To edit a copy by hand, replace the JSON inside `slide-plan` with [your own plan](references/input.md). Keep the surrounding tags and escape literal `<` characters as `\u003c`. For dark mode, set `data-theme="dark"` on the opening `<html>` tag.

**Read** and **Present** switch views without losing your place. Print gives you one 16:9 slide per page.

The separate [source checker](assets/check-sources.html) checks third-party files locally before the agent reads them.

## License

The renderer uses the [MIT license](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for the font and icons.
