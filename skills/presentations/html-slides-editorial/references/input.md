# Slide plan

In a copy of [the template](../assets/template.html), replace the JSON between the opening `slide-plan` script tag and its closing tag. The [book cart workshop](../assets/example.json) shows the complete object using invented material. You do not need a separate data file.

Use valid JSON with double quotes and no comments. Encode every literal `<` as `\u003c` before inserting the JSON. Leave `&` as written. The browser treats strings as plain text and does not follow links.

| Field | What to supply |
|---|---|
| `title` | The cover title, up to two lines. |
| `subtitle` | Optional text below the cover title. |
| `slides` | A nonempty array in presentation order. The renderer adds the cover separately. |

Each slide requires two fields:

| Field | What to supply |
|---|---|
| `headline` | A heading, up to two lines. |
| `content` | The body text. Long passages continue on another slide with the same headline. |

The remaining slide fields are optional. Choose at most one of `metrics`, `chart` and `points` for a slide. The [layout guide](layouts.md) explains which to use.

| Field | Shape |
|---|---|
| `section` | A short label above the headline, such as the name of a chapter. |
| `takeaway` | A separate closing point below the body text. |
| `citations` | A nonempty array of short source descriptions. They appear in the footer and repeat on continuation slides. |
| `metrics` | One to three objects with a short `label`, a `value` (number or formatted text), and an optional `note` for the unit, denominator or comparison. A single short value can sit beside the body text. |
| `points` | An array of two or three objects. Each has a short `label` and a sentence in `text`. Each field must fit two lines. |
| `chart` | An object with `type`, `label`, `data` and optional `max`. Use `bars` for up to six categories or `columns` for up to eight ordered points. Put the unit in `label`. |

`chart.data` is a nonempty array of objects with a text `label` and a finite, nonnegative numeric `value`. The scale starts at zero and ends at the largest value unless you set `max` to a positive number at least as large as every value. Use `100` for percentages of a whole. For signed changes, use metrics instead. The renderer preserves input order and does not calculate rates or fill missing values.

Omit unused fields. Empty text, unknown fields, unsupported chart types, and labels that do not fit produce an error in the browser. Correct the named field in the copy and refresh.
