# Editorial layouts

Choose the question a slide answers before choosing its fields. The template handles layout. Use the [slide plan](input.md) for field names and limits.

## Text and decisions

Short text sits beside the headline on a wide screen. Use this for a scene, a transition or a question. A separate `takeaway` moves the headline above the text and gives the closing thought its own column. Use that space for a decision or a condition, not a second copy of the headline.

For an audience pause, put the clue in `content` and the question in `takeaway` with `"takeawayLabel": "Your turn"`. Save the answer for a later slide. With `"hideUpcomingPreviews": true`, going back to the question hides the answer preview again. Reading view and print still contain the full deck.

For a choice, use `points` to show what each option means. Keep labels parallel and use the same basis for comparison. State what remains unknown if it affects the choice. The body can explain the deciding factor without repeating the rows.

For a funding request, distinguish the proposed commitment from the next decision. Describe what the investment buys and which result would change the choice. A count alone does not establish the cost of each case, its consequences, or how much an intervention would prevent. If the alternatives cannot be ranked yet, specify the comparison to run and what should wait.

If a short talk spills onto a continuation slide, cut repetition first. Preserve qualifications and citations. Reading view stacks columns, so each label should make sense without phrases like "on the left."

## Figures and charts

| Reader's question | Layout | What to check |
|---|---|---|
| How much? | One metric | Put the unit with the value and scope in the note. |
| How did the same measure change? | Two horizontal bars | Label the two readings. Use the headline or body for the difference, not a third bar. |
| Which category is larger? | Horizontal bars | Keep a meaningful order or rank by value. |
| What makes up the total? | Pie or donut | Use two to five non-overlapping parts of one whole. A donut puts the total in the center. |
| How did values vary in sequence? | Columns | Preserve the order and interval. |
| What changed over time? | Line | Use equal intervals and keep missing readings visible as gaps. |
| How much was there at each interval? | Shaded area | Use a meaningful zero and a single nonnegative series. |
| When did a setting or capacity change? | Step | Each level holds until the next reading. |
| How do trends compare? | Two or three lines | Use the same intervals, units and scale. Distinguish series by name, stroke and marker. |
| How did different measures move? | Metric cards | Give each value its own label and unit. Do not put unlike quantities on a shared scale. |

For a [pie or donut](input.md#pie-and-donut-charts), check that every item belongs to exactly one category and the categories cover the whole. Use bars for independent ratings, close comparisons or incomplete totals. Never invent an "Other" category to fill a gap.

Keep zero as the baseline for bars, columns and areas. For shares of a whole on an axis, set `chart.max` to `100`. This does not apply to growth rates. A missing observation is not zero. Never derive absolute values from a change alone.

For lines and steps, start with a scale that includes zero. If the readings crowd together, choose round [bounds](input.md#chart-scale) that leave space around the data. Use the same range across comparable charts. Keep the full scale when the audience needs to judge how much of the whole each value represents.

## Pair the trend with its meaning

Use a full-width chart when the shape carries the argument. If the audience needs help reading it, add `points` for the changes that matter and put the scope or measurement caveat in `content` below the chart. Keep the caveat short enough to stay on the same slide. In reading view the chart comes first, followed by the notes.

The first and last measured values get solid markers. The template thins labels when space is tight. Use **Data** for exact readings. Never drop inconvenient intervals or invent equally spaced observations. For irregular times, use labeled bars or a list instead.

Use [progress colors](input.md#progress-colors) to emphasize a supported improvement across one series. A shorter wait can finish green even though the line falls. A dip in the middle does not reverse the colors. Name the change in words and keep the exact values visible. For neutral trends, multiple series or thresholds that grade each value separately, leave the gradient off.

## Processes and architecture

Use `flow` when the audience needs to follow a sequence. Start each label with a verb and describe the handoff in `text`. The steps run across the slide in presentation view and down the page in reading view. Use `points` instead if the items have no required order.

Use `architecture` when the audience needs to see which components connect. Group them by location, responsibility or layer. State what the arrows mean in `content`. If arrows show where records travel, do not also use them to show who owns a component. In reading view, each component lists its destinations.

Follow the main path through its destination. A fourth group can separate the final handoff from the system that initiates it. If a service supports the process as a whole, use `shared` for its role without implying a direct link. When a particular connection matters and is known, put the component in a group and draw the arrow instead.

Keep the main diagram small enough to explain aloud. Split a complex system at a named boundary and repeat the component at that boundary on both slides so the audience can follow the connection.

## Read the sequence

For each audience question, read from the cover through the pause, including the current slide's notes, captions and **Data** tables. Keep the clues the audience needs to reason. If a label, count or diagram already shows the answer, move that detail to the reveal. Open the slide picker at the pause and confirm that later slides show only numbers.

Read the headlines without the body text. They should carry the argument or the story. Then read just the body text and takeaways. Cut repeated totals, generic advice and commentary about the slides. If a claim depends on a guess, remove it or identify the open question before the audience reaches the decision.

For a short talk with supporting detail, end the main sequence with the decision or question. Use `divider` for the transition into optional material. Use `section` for a label above an ordinary slide. Keep essential limits next to the claim, even if the method gets a separate slide.

## Check the fit

**Check fit** measures desktop edges, phone width, split words and scrolling at 390 × 844. Check flagged slides in reading view. A long metric value moves below its label and note when they cannot fit side by side.

For a crowded chart, shorten the headline and caption before cutting data. Keep units visible. For a metric, put the baseline in its note. For a diagram, remove optional descriptions that repeat component names, destinations or a process already explained. Keep the actors, connections and any conditions on the handoff.

Recheck the slide. If it still needs space, move supporting detail to the appendix or split at a natural boundary. Recount the main slides and report any remaining scroll.
