import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const example = join(root, "assets", "example.json");
const directory = await mkdtemp(join(tmpdir(), "html-slides-editorial-"));
const render = (...args) => spawnSync(process.execPath, [join(root, "scripts", "render.mjs"), ...args], {
  cwd: directory, encoding: "utf8",
});

try {
  const input = JSON.parse(await readFile(example, "utf8"));
  for (const theme of ["light", "dark"]) {
    const file = `${theme}.html`;
    const result = render(example, file, theme);
    assert.equal(result.status, 0, result.stderr);
    const html = await readFile(join(directory, file), "utf8");
    assert.ok(html.includes(`data-theme="${theme}"`));
    assert.match(html, /data:font\/woff2;base64,d09GMg/);
    assert.match(html, /SIL OPEN FONT LICENSE/);
    assert.match(html, /Lucide Contributors/);
    assert.doesNotMatch(html, /<(?:link|script|img|iframe)\b[^>]*\b(?:href|src)=|@import\b/i);
    for (const item of input.findings) {
      const slide = html.split("</section>").find(part => part.includes(item.evidence));
      assert.ok(slide?.includes(item.finding));
      for (const source of item.sources) assert.ok(slide.includes(source));
      for (const row of item.numbers ?? item.chart?.data ?? []) {
        assert.ok(slide.includes(row.label) && slide.includes(String(row.value)));
      }
      if (item.recommendation) assert.ok(slide.includes(item.recommendation));
    }
    assert.notEqual(render(example, file, theme).status, 0);
    assert.equal(await readFile(join(directory, file), "utf8"), html);
  }

  const one = { finding: "A < B & C", evidence: "One record. ".repeat(400) + "Last observation.", sources: ["Ledger"] };
  const run = async (finding, ...args) => {
    await writeFile(join(directory, "input.json"), JSON.stringify({ title: "Sample", findings: [finding] }));
    return render("input.json", ...args);
  };
  for (const [change, field] of [
    [{ evidence: " " }, "evidence"], [{ sources: [] }, "sources"],
    [{ chart: { type: "bars", label: "Count", data: [{ label: "A", value: -1 }] } }, "value"],
    [{ numbers: [{ label: "A", value: null }] }, "value"],
  ]) {
    const result = await run({ ...one, ...change }, "sample.html");
    assert.notEqual(result.status, 0);
    assert.ok(result.stderr.includes(field), result.stderr);
  }
  assert.notEqual((await run(one, "sample.html", "blue")).status, 0);
  const result = await run(one, "sample.html");
  assert.equal(result.status, 0, result.stderr);
  const html = await readFile(join(directory, "sample.html"), "utf8");
  assert.match(html, /A &lt; B &amp; C/);
  assert.match(html, /continued/i);
  assert.match(html, /Last observation\./);
  assert.doesNotMatch(html, /Recommendation/);

  const zero = await run({
    finding: "Both bins were empty",
    evidence: "Neither bin held a parcel.",
    sources: ["Shelf tally"],
    chart: {
      type: "bars", label: "Parcels",
      data: [{ label: "Left", value: 0 }, { label: "Right", value: 0 }],
    },
  }, "zero.html");
  assert.equal(zero.status, 0, zero.stderr);
  const zeroHtml = await readFile(join(directory, "zero.html"), "utf8");
  assert.doesNotMatch(zeroHtml, /NaN|Infinity/);
  assert.match(zeroHtml, /Left<\/span><strong>0<\/strong>/);
  assert.match(zeroHtml, /Right<\/span><strong>0<\/strong>/);
  console.log("HTML Slides: Editorial passed both color modes, evidence, assets, continuation, input errors and safe saves.");
} finally {
  await rm(directory, { recursive: true, force: true });
}
