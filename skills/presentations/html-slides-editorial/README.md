# HTML Slides: Editorial

Turn a set of findings into one HTML presentation. Each slide pairs a claim with the observation behind it and a source the reader can check. Long evidence continues on another slide with the same citation.

## Install

Follow the [30-second setup](../../../README.md#installation-30-second-setup) and select `html-slides-editorial`. Rendering uses Node.js without additional packages.

## Use

```text
Turn these observations into an offline slide deck. Lead with the result
that affects the most readers. Show the counts behind each percentage
and keep the gaps in the evidence visible.
```

The agent can prepare the [findings file](references/input.md) from approved material, or you can supply it directly. The renderer reads local files only. It checks the shape of the input and whether the text fits. You still need to check that the evidence supports the claims.

## Example

The [fictional library trial](assets/example.json) compares return points, plots drop-offs by time, and separates a recommendation from what staff observed. From the skill directory, run:

```text
node scripts/render.mjs assets/example.json returns.html
```

Open `returns.html` in a browser. Use the arrows, Page Up and Page Down, or scroll. Switch between light and dark with the bottom control. On a phone the text reflows and columns become horizontal bars. Print uses one widescreen slide per page.

To start in dark mode, append `dark` to the command. Choose an unused output filename in an existing folder. The file includes the font, icons, charts, controls and license notices. You can move it without the input file or a web server.

## License

The renderer adapts [WIRE's HTML slide renderer](https://github.com/likamrat/wire/tree/main/plugin/skills/wire-findings-deck) under the [MIT license](LICENSE).

See [third-party notices](THIRD_PARTY_NOTICES.md) for the font and icons.
