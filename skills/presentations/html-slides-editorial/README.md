# HTML Slides: Editorial

Turn an outline, a story, or a lesson into one HTML presentation. Each slide needs only a headline and content. The [layout guide](references/layouts.md) shows how to feature a single number, compare two readings, lay out options or give a decision its own space.

## Install

Follow the [30-second setup](../../../README.md#installation-30-second-setup) and select `html-slides-editorial`. The [standalone template](assets/template.html) also works on its own. Open it in a browser with JavaScript enabled.

## Use

```text
Turn my workshop outline into offline HTML slides in the Editorial theme.
Open with a scene from the park and finish with a question for the group.
```

The agent copies the template and fills in the [slide plan](references/input.md). The browser checks the plan, lays out the slides and draws the charts. Long passages continue on another slide.

## Example

Open [template.html](assets/template.html) to see the fictional book cart workshop. It includes the [sample plan](assets/example.json), font, icons, layout rules, controls and license notices. Move or share the HTML file alone.

To make a deck by hand, save a copy and open it in a text editor. Replace the JSON inside the `slide-plan` block near the top. Keep the surrounding tags and escape literal `<` characters in the JSON as `\u003c`. Save and refresh the browser. To start in dark mode, set `data-theme="dark"` on the opening `<html>` tag.

Use the arrows, Page Up and Page Down, or scroll. Switch between light and dark with the bottom control. On a phone the text reflows and columns become horizontal bars. Print uses one widescreen slide per page.

The [local source checker](assets/check-sources.html) is only for inspecting third-party material before the agent reads it. It does not send files anywhere and is not part of the presentation.

## License

The renderer uses the [MIT license](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for the font and icons.
