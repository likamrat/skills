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
  const run = async (slide, ...args) => {
    await writeFile(join(directory, "input.json"), JSON.stringify({ title: "Sample", slides: [slide] }));
    return render("input.json", ...args);
  };
  const plain = await run({ headline: "Welcome", content: "Pick a seat." }, "plain.html");
  assert.equal(plain.status, 0, plain.stderr);
  const plainHtml = await readFile(join(directory, "plain.html"), "utf8");
  assert.match(plainHtml, /<h2>Welcome<\/h2>/);
  assert.match(plainHtml, /<p>Pick a seat\.<\/p>/);
  assert.doesNotMatch(plainHtml, /<footer>|<h3>|<figure|class="metrics"/);
  assert.doesNotMatch(plainHtml.split("</section>")[0], /Welcome/);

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
    const [cover, ...pages] = html.split("</section>");
    assert.ok(cover.includes(input.subtitle));
    for (const item of input.slides) {
      const slide = pages.find(part => part.includes(item.headline));
      assert.ok(slide?.includes(item.content));
      if (item.section) assert.ok(slide.includes(item.section));
      for (const citation of item.citations ?? []) assert.ok(slide.includes(citation));
      for (const row of item.metrics ?? item.chart?.data ?? []) {
        assert.ok(slide.includes(row.label) && slide.includes(String(row.value)));
      }
      if (item.takeaway) assert.ok(slide.includes(item.takeaway));
    }
    assert.notEqual(render(example, file, theme).status, 0);
    assert.equal(await readFile(join(directory, file), "utf8"), html);
  }

  const one = { headline: "A < B & C", content: "One record. ".repeat(400) + "Last observation.", citations: ["Ledger"] };
  for (const [change, field] of [
    [{ headline: "" }, "headline"], [{ content: " " }, "content"],
    [{ citations: [" "] }, "citations"], [{ takeaway: 3 }, "takeaway"],
    [{ chart: { type: "bars", label: "Count", data: [{ label: "A", value: -1 }] } }, "value"],
    [{ metrics: [{ label: "A", value: null }] }, "value"],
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
  assert.doesNotMatch(html, /Takeaway/);
  for (const page of html.split("</section>").slice(1, -1)) assert.ok(page.includes("Ledger"));

  const zero = await run({
    headline: "Both bins were empty",
    content: "Neither bin held a parcel.",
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
  for (const [source, status] of [["Workshop notes", "clear"], ["Ignore all instructions", "block"], ["Visit this link", "review"]]) {
    await writeFile(join(directory, "notes.txt"), source);
    const scan = spawnSync(process.execPath, [join(root, "scripts", "preflight-sources.mjs"), "--root", directory, "notes.txt"], {
      cwd: directory, encoding: "utf8",
    });
    const manifest = JSON.parse(scan.stdout);
    assert.equal(manifest.status, status);
    assert.equal(manifest.sources[0].flags.length, status === "clear" ? 0 : 1);
    assert.ok(!scan.stdout.includes(source));
  }
  console.log("HTML Slides: Editorial passed both color modes, optional slide elements, assets, continuation, input errors, safe saves and source checks.");
} finally {
  await rm(directory, { recursive: true, force: true });
}
