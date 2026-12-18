# HTML Slides: Editorial

Turn an outline, a story, or a lesson into one HTML presentation. The Editorial theme uses large headlines, generous margins and a quiet color palette. Each slide needs only a headline and content. Add metrics, charts, citations or a takeaway where they help.

## Install

Follow the [30-second setup](../../../README.md#installation-30-second-setup) and select `html-slides-editorial`. Rendering uses Node.js without additional packages.

## Use

```text
Turn my workshop outline into offline HTML slides in the Editorial theme.
Open with a scene from the park and finish with a question for the group.
```

The agent can prepare the [slide plan](references/input.md) from your material, or you can supply it directly. The renderer reads local files only. It checks the input format and text fit. Long passages continue on another slide.

## Example

The [book cart workshop](assets/example.json) opens with a fictional scene, lays out a collection and a route, and closes with a discussion question. From the skill directory, run:

```text
node scripts/render.mjs assets/example.json book-cart.html
```

Open `book-cart.html` in a browser. Use the arrows, Page Up and Page Down, or scroll. Switch between light and dark with the bottom control. On a phone the text reflows and columns become horizontal bars. Print uses one widescreen slide per page.

To start in dark mode, append `dark` to the command. Choose an unused output filename in an existing folder. The file includes the font, icons, charts, controls and license notices. You can move it without the input file or a web server.

## License

The renderer uses the [MIT license](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for the font and icons.
