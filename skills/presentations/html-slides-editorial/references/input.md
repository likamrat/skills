# Slide plan

In a copy of [the template](../assets/template.html), replace the JSON between the opening `slide-plan` script tag and its closing tag. The [book cart workshop](../assets/example.json) shows the complete object using invented material. You do not need a separate data file.

Use valid JSON with double quotes and no comments. Encode every literal `<` as `\u003c` before inserting the JSON. Leave `&` as written. The browser treats strings as plain text and does not follow links. The template rejects em dashes and identifies the field to rewrite.

| Field | What to supply |
|---|---|
| `title` | The cover title, up to two lines. The template balances the lines at word boundaries. |
| `subtitle` | Optional text below the cover title. |
| `coverIcon` | Optional name: `plane`, `chart`, `network`, `briefcase`, `book-open`, `notebook`, `list-todo`, `layout-grid` or `grid-2x2`. Omit it or use `none` for a plain cover. |
| `hideUpcomingPreviews` | Optional boolean. Set to `true` to show only numbers for future slides in the strip and picker. Defaults to `false`. |
| `slides` | A nonempty array in presentation order. The renderer adds the cover separately. |

A chapter divider takes only `divider` (a short title) and an optional `subtitle`. For example, `{"divider":"Behind the cart"}` starts a section without a body paragraph.

Every other slide requires two fields:

| Field | What to supply |
|---|---|
| `headline` | A heading that fits two lines at full width. The template balances lines at word boundaries, including in the narrower side column. |
| `content` | The body text. Long passages continue on another slide with the same headline. |

The remaining slide fields are optional. Choose one of `metrics`, `chart`, `points`, `flow` or `architecture`, or leave them out. A `line`, `area` or `step` chart may also have `points` beside it. The [layout guide](layouts.md) explains which to use.

| Field | Shape |
|---|---|
| `section` | A short label above the headline, such as the name of a chapter. |
| `takeaway` | A callout beside or below the body text. |
| `takeawayLabel` | Optional short heading for `takeaway`, such as `"Your turn"`. Requires `takeaway` and defaults to `"Takeaway"`. |
| `citations` | A nonempty array of short source descriptions. They appear in the footer and repeat on continuation slides. |
| `metrics` | One to three objects with a short `label`, a `value` (number or formatted text), and an optional `note` for the unit, denominator or comparison. A single short value can sit beside the body text. |
| `points` | Two or three objects with `label` and `text`. Each field fits two lines in the full-width layout. Beside a trend, use a one-line label and one short sentence. |
| `chart` | An object with `type`, `label` and the values below. Put the unit and interval in `label`. |
| `flow` | Two to five steps in order. Each step has a short `label` and optional `text`. The template adds the numbers and arrows. |
| `architecture` | An object with `groups` and `links`. The template places the components and routes the arrows. |

## Diagrams

For a process, write each step as an action. A label can span two lines and its description can span four. Use `content` for the condition or exception that matters.

For an architecture diagram, use these fields:

| Field | What to supply |
|---|---|
| `architecture.groups` | Two to four groups in display order. Each has a `label` and a `components` array. |
| `components` | One to three entries per group. Each has a unique `label` and optional `text` describing its role. Keep names to one line and descriptions to two. |
| `architecture.links` | One to twelve objects with `from` and `to` matching component labels exactly. Each arrow points from the first to the second. |
| `architecture.shared` | Optional list of one to three supporting services. Give each a unique `label` and optional one-line `text`. They appear below the main path without arrows. |

Use at most nine components in total, including shared services. Links can run in either direction between adjacent groups. If links would cross, reorder the components within their groups or split the map. Do not change the relationships to make the drawing fit. See the final two slides of the [sample plan](../assets/example.json) for complete examples.

## Chart values

For one series, `chart.data` is an array of objects with a text `label` and a numeric `value`. Use finite numbers without formatting. The template adds thousands separators to chart values, totals, scales and data tables. Order the rows as they should appear.

| `type` | Values |
|---|---|
| `bars` | One to six nonnegative values |
| `columns` | One to eight nonnegative values in order |
| `pie`, `donut` | Two to five parts of one total |
| `line` | Two to twelve readings at regular intervals, including signed values |
| `area` | One shaded line with two to twelve nonnegative readings |
| `step` | Two to twelve levels, each held until the next reading |

For bars and columns, use `prefix` for a currency symbol or `suffix` for a unit such as `%`. With `"prefix": "$"`, the number `1250` appears as `$1,250`. Keep the original amounts in `data` and name the currency and period in `label`. Formatting does not change the scale.

For two or three lines, replace `data` with `labels` and `series` on a `line` or `step` chart. `labels` lists the shared intervals. Each series has a distinct `label` and a `values` array of the same length. For example, this chart compares two routes:

```json
{
  "type": "line",
  "label": "Loans per trip",
  "labels": ["Trip 1", "Trip 2", "Trip 3", "Trip 4"],
  "series": [
    { "label": "Park", "values": [8, 12, 10, 15] },
    { "label": "Square", "values": [10, null, 14, 11] }
  ]
}
```

Use `null` on a trend to keep an unmeasured interval in place. The line breaks there. Each series needs at least two measured values. An optional `suffix` on the chart appends a unit such as `%` to each reading without converting it.

### Pie and donut charts

Use the same data for both. A donut shows the total in the center. A dot outside the circle marks each positive share below 2% without enlarging the slice. **Data** lists the original values and each category's share.

```json
{
  "type": "donut",
  "label": "Books to pack",
  "data": [
    { "label": "Picture books", "value": 20 },
    { "label": "Short stories", "value": 16 },
    { "label": "Comics", "value": 14 },
    { "label": "Field guides", "value": 10 }
  ]
}
```

Use distinct labels and nonnegative amounts in one unit. The total must be positive. A zero stays in the list without a slice. Use `prefix` for currency. With `"suffix": "%"`, values must sum to 100. If rounded percentages do not add up, use counts or switch to bars. Omit `min` and `max`.

### Chart scale

For charts with axes, the default scale includes zero and every reading. Use `max` to set the upper bound. For percentages of a whole, enter values from 0 to 100 and set `max` to `100`.

On `line` and `step` charts, `min` sets the lower bound. For example, `"min": 80, "max": 100, "suffix": "%"` shows the range from 80% to 100%. Both bounds must cover every series. The template labels any scale that excludes zero in both views. **Data** shows the original readings.

### Progress colors

For a single `line`, `area` or `step` chart, add `"gradient": "red-to-green"` to the chart object. The line and markers change from red through amber to green between the first and last measured points. A shaded area follows the same colors and fades toward zero.

The first and last numbers appear larger and match the ends of the line. Intermediate numbers stay neutral unless you add `"colorLabels": true` alongside `gradient`. Missing intervals leave gaps without restarting the colors. Neither setting changes the numbers or scale.

Omit unused fields. Empty text, unknown fields, unsupported chart types, and labels that do not fit produce an error in the browser. Correct the named field in the copy and refresh.
