# Slide plan

Use one UTF-8 JSON object. The [book cart workshop](../assets/example.json) uses invented material. The renderer treats every string as plain text. It does not follow links or interpret markup.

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

The remaining slide fields are optional. Use either `metrics` or `chart` on a slide, or omit both.

| Field | Shape |
|---|---|
| `section` | A short label above the headline, such as the name of a chapter. |
| `takeaway` | A separate closing point below the body text. |
| `citations` | A nonempty array of short source descriptions. They appear in the footer and repeat on continuation slides. |
| `metrics` | One to three objects with a short `label`, a `value` (number or formatted text), and an optional `note` for the unit, denominator or comparison. |
| `chart` | An object with `type`, `label` and `data`. Use `bars` for up to six categories or `columns` for up to eight ordered points. Put the unit in `label`. |

`chart.data` is a nonempty array of objects with a text `label` and a finite, nonnegative numeric `value`. Bars start at zero and scale to the largest value. Keep the same unit across points. For signed changes, use number cards instead. The renderer preserves input order and does not calculate rates or fill missing values.

Omit unused fields. Empty text, unknown fields, unsupported chart types, and labels that do not fit stop the render. The error names the field to correct.
