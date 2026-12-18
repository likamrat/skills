# Findings file

Use one UTF-8 JSON object. The [library example](../assets/example.json) contains invented observations and sources. All text is plain text, including citations. The renderer does not follow links or interpret markup.

| Field | What to supply |
|---|---|
| `title` | A short subject for the cover. |
| `findings` | A nonempty array in presentation order. The first finding also appears on the cover. |

Each finding needs these fields:

| Field | What to supply |
|---|---|
| `finding` | The claim, short enough for a two-line headline. |
| `evidence` | A nonempty string with the observation, scope, and any limits. Long passages continue on another slide. |
| `sources` | A nonempty array of short citations. Name the record and the relevant section, row, or field. Cite the evidence for the numbers and chart here too. |

Add `recommendation` as a separate sentence if the evidence supports an action. For a visual, choose one of the following or leave both out:

| Field | Shape |
|---|---|
| `numbers` | One to three objects with a short `label`, a `value` (number or formatted text), and an optional `note` for the unit, denominator or comparison. |
| `chart` | An object with `type`, `label` and `data`. Use `bars` for up to six categories or `columns` for up to eight ordered points. Put the unit in `label`. |

`chart.data` is a nonempty array of objects with a text `label` and a finite, nonnegative numeric `value`. Bars start at zero and scale to the largest value. Keep the same unit across points. For signed changes, use number cards instead. The renderer preserves input order and does not calculate rates or fill missing values.

Omit unused fields. Empty text, unknown fields, unsupported chart types, and labels that do not fit stop the render. Shorten a citation by keeping its locator, not by dropping the source.
