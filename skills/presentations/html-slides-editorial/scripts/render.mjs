import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { validateSlides } from "./validate-slides.mjs";

const W = 1600, H = 900, L = 88, R = W - L;
const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");

// Asta Sans advances in thousandths of an em, measured at each slide weight.
const GLYPHS = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("") + "\u00b7\u2013\u2014\u2026\u00a0\u2019\u201c\u201d\u00d7";
const ADVANCE = {
  400: [246,254,404,709,611,847,640,229,381,381,472,565,276,423,268,343,604,488,564,606,615,597,602,531,600,601,276,288,568,509,608,506,904,650,627,679,688,569,555,701,703,421,524,619,520,853,707,719,608,719,634,593,591,697,661,944,618,634,561,424,343,423,600,444,470,545,592,541,592,552,341,592,569,239,247,541,238,861,569,569,596,595,365,498,323,570,514,787,518,522,488,413,291,426,637,500,629,740,1000,246,229,404,404,596],
  650: [246,271,458,687,617,875,655,249,390,390,472,586,297,455,285,367,611,488,573,615,622,606,612,543,614,609,283,300,590,528,630,516,899,684,646,690,701,584,566,707,720,434,536,644,527,873,715,729,620,729,651,608,602,713,678,965,653,665,577,424,367,423,600,458,476,559,611,554,611,565,368,612,585,258,258,570,260,871,585,584,616,615,384,506,332,585,544,796,549,557,510,416,320,425,668,500,642,753,1000,246,249,458,458,601],
};
const textWidth = (value, px, weight = 400) => [...String(value)].reduce(
  (sum, ch) => sum + (ADVANCE[weight][GLYPHS.indexOf(ch)] ?? 1100), 0,
) * px / 1000;

function wrap(value, width, px, weight = 400) {
  const fits = text => textWidth(text, px, weight) <= width;
  const lines = [];
  const chunks = part => {
    const out = [];
    let piece = "";
    for (const ch of part) {
      if (piece && !fits(piece + ch)) { out.push(piece); piece = ""; }
      piece += ch;
    }
    return [...out, piece];
  };
  let line = "";
  for (const word of value.split(" ")) {
    const pieces = fits(word) ? [word] : word.split(/(?=\/)/).flatMap(chunks);
    pieces.forEach((part, n) => {
      const next = line ? `${line}${n ? "" : " "}${part}` : part;
      if (fits(next)) { line = next; return; }
      if (line) lines.push(line);
      line = part;
    });
  }
  if (line) lines.push(line);
  return lines;
}

function bounded(value, width, px, weight, limit, field) {
  const lines = wrap(value, width, px, weight);
  if (lines.length > limit) throw new Error(`Shorten ${field} to fit ${limit} slide line(s).`);
  return lines;
}

async function loadAssets() {
  const asset = (name, encoding = "utf8") => readFile(new URL(`../assets/${name}`, import.meta.url), encoding);
  const [font, icons, ofl, license, mit] = await Promise.all([
    asset("asta-sans-latin-variable.woff2", "base64"), asset("icons.json"),
    asset("OFL.txt"), asset("icons-LICENSE.txt"), readFile(new URL("../LICENSE", import.meta.url), "utf8"),
  ]);
  return { font, glyphs: JSON.parse(icons), notices: [mit, ofl, license].join("\n") };
}

function kit({ glyphs }) {
  const icon = (name, size = 24, x = 0, y = 0) => {
    if (!glyphs[name]) throw new Error(`Missing icon: ${name}.`);
    return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[name]}</svg>`;
  };
  const t = (x, y, value, px, weight = 400, anchor = "start", color = "ink") =>
    `<text x="${x}" y="${y}" font-size="${px}" font-weight="${weight}" text-anchor="${anchor}" fill="var(--${color})">${esc(value)}</text>`;
  const panel = (x, y, w, h) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="var(--paper)" stroke="var(--rule)" stroke-width="1.25"/>`;
  const caps = (x, y, value) =>
    `<text x="${x}" y="${y}" font-size="17" font-weight="650" letter-spacing="2.3" fill="var(--ink)">${esc(value.toUpperCase())}</text>`;
  const lead = (name, x, baseline, px) => icon(name, 24, x, baseline - 0.35 * px - 12);
  return { icon, t, panel, caps, lead };
}

function cover(deck, k) {
  const title = bounded(deck.title, R - L, 68, 650, 2, "title");
  const lines = bounded(deck.subtitle, R - L, 32, 400, 3, "subtitle");
  const svg = [k.icon("book-open", 74, W / 2 - 37, 217)];
  title.forEach((line, i) => svg.push(k.t(W / 2, 430 - (title.length - i - 1) * 78, line, 68, 650, "middle")));
  svg.push(`<rect x="${W / 2 - 28}" y="476" width="56" height="3" rx="1" fill="var(--accent)"/>`);
  lines.forEach((line, i) => svg.push(k.t(W / 2, 550 + i * 42, line, 32, 400, "middle", "muted")));
  return {
    svg: svg.join(""),
    reading: `<div class="cover">${k.icon("book-open", 48)}<h1>${esc(deck.title)}</h1>${deck.subtitle ? `<p>${esc(deck.subtitle)}</p>` : ""}</div>`,
  };
}

function metricCards(metrics, k, path) {
  const gap = 28, w = (R - L - gap * (metrics.length - 1)) / metrics.length;
  const svg = [], reading = [];
  metrics.forEach(({ label, value, note }, i) => {
    const x = L + i * (w + gap), left = x + 36, inner = w - 72;
    const at = `${path}.metrics[${i}]`;
    const labels = bounded(label, inner - 40, 24, 650, 2, `${at}.label`);
    const size = Math.min(84, Math.floor(inner / textWidth(value, 1, 650)));
    if (size < 44) throw new Error(`Shorten ${at}.value or move units into the label.`);
    svg.push(k.panel(x, 246, w, 324), k.lead("grid-2x2", left, 302, 24));
    labels.forEach((line, n) => svg.push(k.t(left + 40, 302 + n * 30, line, 24, 650)));
    svg.push(k.t(left, 442, value, size, 650));
    bounded(note, inner, 23, 400, 2, `${at}.note`).forEach((line, n) =>
      svg.push(k.t(left, 498 + n * 30, line, 23, 400, "start", "muted")));
    reading.push(`<div class="card"><strong>${esc(label)}</strong><b>${esc(value)}</b><span>${esc(note)}</span></div>`);
  });
  return { svg: svg.join(""), reading: `<div class="metrics">${reading.join("")}</div>` };
}

function chart({ type, label, data }, k, path) {
  bounded(label, R - L - 120, 24, 650, 1, `${path}.chart.label`);
  const svg = [k.panel(L, 246, R - L, 324), k.lead("layout-grid", L + 36, 297, 24),
    k.t(L + 76, 297, label, 24, 650)];
  const reading = [];
  const most = Math.max(...data.map(row => row.value)) || 1;
  const columns = type === "columns";
  const step = columns ? (R - L - 96) / data.length : 226 / data.length;
  const baseline = 488;
  if (columns) svg.push(`<rect x="${L + 48}" y="${baseline}" width="${R - L - 96}" height="1.25" fill="var(--rule)"/>`);
  data.forEach((row, i) => {
    const at = `${path}.chart.data[${i}]`;
    const ratio = row.value / most;
    const value = String(row.value);
    bounded(value, columns ? step - 12 : 164, 23, 650, 1, `${at}.value`);
    if (columns) {
      const x = L + 48 + (i + 0.5) * step, h = ratio * 128, bw = Math.min(64, step * 0.5);
      if (h) svg.push(`<rect x="${x - bw / 2}" y="${baseline - h}" width="${bw}" height="${h}" rx="3" fill="var(--column)"/>`);
      svg.push(k.t(x, baseline - h - 12, value, 23, 650, "middle"));
      bounded(row.label, step - 12, 21, 400, 2, `${at}.label`).forEach((line, n) =>
        svg.push(k.t(x, baseline + 32 + n * 26, line, 21, 400, "middle", "muted")));
    } else {
      const y = 318 + (i + 0.5) * step;
      bounded(row.label, 398, 23, 400, 1, `${at}.label`);
      svg.push(k.t(L + 36, y + 8, row.label, 23),
        `<rect x="${L + 460}" y="${y - 7}" width="732" height="14" rx="7" fill="var(--canvas)"/>`,
        `<rect x="${L + 460}" y="${y - 7}" width="${732 * ratio}" height="14" rx="7" fill="var(--bar)"/>`,
        k.t(R - 36, y + 8, value, 23, 650, "end"));
    }
    reading.push(`<li><span>${esc(row.label)}</span><strong>${value}</strong><i style="width:${ratio * 100}%"></i></li>`);
  });
  return {
    svg: svg.join(""),
    reading: `<figure class="card ${type}"><figcaption>${esc(label)}</figcaption><ul>${reading.join("")}</ul></figure>`,
  };
}

function slidePages(item, index, k) {
  const path = `slides[${index}]`;
  const hero = bounded(item.headline, R - L, 54, 650, 2, `${path}.headline`);
  const visual = item.metrics ? metricCards(item.metrics, k, path) : item.chart ? chart(item.chart, k, path) : null;
  const pages = [];
  const citations = item.citations.join(" · ");
  const citationLines = bounded(citations, R - L - 155, 21, 400, 3, `${path}.citations`);
  const bottom = 822 - citationLines.length * 28;
  let page, y;
  function startPage() {
    const first = !pages.length;
    const kicker = [item.section, !first && "Continued"].filter(Boolean).join(" · ");
    const caps = kicker.toUpperCase();
    if (textWidth(caps, 17, 650) + caps.length * 2.3 > R - L - 40) {
      throw new Error(`Shorten ${path}.section to fit one line.`);
    }
    const glyph = visual && first ? "layout-grid" : "notebook";
    page = {
      svg: kicker ? k.lead(glyph, L, 79, 17) + k.caps(L + 40, 79, kicker) : "",
      reading: (kicker ? `<div class="kicker">${k.icon(glyph)}${esc(kicker)}</div>` : "") + `<h2>${esc(item.headline)}</h2>`,
    };
    pages.push(page);
    hero.forEach((line, i) => {
      page.svg += k.t(L, (hero.length === 1 ? 184 : 144) + i * 62, line, 54, 650);
    });
    if (first && visual) {
      page.svg += visual.svg;
      page.reading += visual.reading;
      y = 644;
    } else {
      page.svg += k.panel(L, 246, R - L, bottom - 246);
      y = 310;
    }
  }
  startPage();
  for (const [label, text] of [["", item.content], ["Takeaway", item.takeaway]]) {
    if (!text) continue;
    const px = visual ? 26 : 34;
    const lineHeight = Math.round(px * 1.35);
    const headingHeight = label ? 45 : 0;
    const lines = wrap(text, R - L - 96, px);
    let offset = 0;
    for (let at = 0; at < lines.length;) {
      if (bottom - y < headingHeight + 28) startPage();
      const count = 1 + Math.floor((bottom - y - headingHeight - 28) / lineHeight);
      const part = lines.slice(at, at + count);
      const x = L + (pages.length === 1 && visual ? 0 : 40);
      if (label) {
        page.svg += k.lead("list-todo", x, y, 17) + k.caps(x + 40, y, label);
        y += headingHeight;
      }
      part.forEach((line, n) => { page.svg += k.t(x, y + n * lineHeight, line, px); });
      // Use the original span: a visual line break can occur inside a single word.
      const from = offset;
      for (const line of part) {
        offset += line.length;
        if (text[offset] === " ") offset++;
      }
      const heading = label ? `<h3>${k.icon("list-todo")}${label}</h3>` : "";
      page.reading += `<div class="detail">${heading}<p>${esc(text.slice(from, offset).trim())}</p></div>`;
      y += 45 + part.length * lineHeight;
      at += part.length;
    }
  }
  if (!citations) return pages;
  const label = item.citations.length === 1 ? "Source" : "Sources";
  for (const p of pages) {
    p.svg += k.caps(L, bottom + 40, label);
    citationLines.forEach((line, i) => { p.svg += k.t(L + 140, bottom + 41 + i * 28, line, 21, 400, "start", "muted"); });
    p.reading += `<footer>${label}: ${esc(citations)}</footer>`;
  }
  return pages;
}

const STYLE = font => `
@font-face{font-family:"Asta Sans";src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:300 800;font-display:block}
*{box-sizing:border-box}
html{--page:#f4f5f9;--paper:#fff;--canvas:#eceef5;--ink:#222635;--muted:#515767;--rule:#cdd2df;--accent:#8f2966;--bar:#086d7c;--column:#a14d16;
  background:var(--canvas);color:var(--ink);color-scheme:light;font-family:"Asta Sans",system-ui,sans-serif}
html[data-theme=dark]{--page:#111215;--paper:#16171b;--canvas:#24262c;--ink:#f2f3f5;--muted:#a2a7b2;--rule:#3b3c40;--accent:#d97cb4;--bar:#48bfd2;--column:#f2a262;color-scheme:dark}
body{margin:0}
main{display:grid;gap:36px;justify-items:center;padding:28px 0 96px}
.frame{width:min(96vw,calc((100vh - 124px) * 16 / 9));aspect-ratio:16/9;border-radius:14px;background:var(--page);box-shadow:0 0 0 1px var(--rule);scroll-margin-top:28px}
.slide{display:block;width:100%;height:100%}
.reading{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
nav{position:fixed;inset:auto 0 0;display:flex;justify-content:center;gap:14px;align-items:center;padding:10px 8px calc(10px + env(safe-area-inset-bottom));background:var(--paper);border-top:1px solid var(--rule);font-size:16px}
button{font:inherit;color:var(--ink);background:var(--paper);border:1px solid var(--rule);border-radius:7px;min-width:44px;min-height:44px;cursor:pointer}
button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
#prev,#next{font-size:24px}
#theme{padding:0 14px}
@media screen and (max-width:1100px),screen and (max-height:730px){
  main{padding:12px 12px calc(92px + env(safe-area-inset-bottom));gap:16px;grid-template-columns:minmax(0,1fr)}
  .frame{width:min(100%,760px);min-height:calc(100svh - 92px - env(safe-area-inset-bottom));aspect-ratio:auto;scroll-margin-top:12px}
  .slide{display:none}
  .reading{position:static;clip-path:none;width:auto;height:auto;overflow:visible;overflow-wrap:anywhere;padding:clamp(20px,4vw,40px);line-height:1.45}
  .cover{min-height:calc(100svh - 180px);display:grid;align-content:center;text-align:center;justify-items:center}
  h1,h2{font-size:clamp(26px,5vw,40px);line-height:1.14;margin:20px 0 24px;text-wrap:balance}
  h1:after{display:block;content:"";width:42px;height:2px;margin:24px auto 0;background:var(--accent)}
  .kicker,h3{display:flex;gap:10px;align-items:center;text-transform:uppercase;font-size:13px;letter-spacing:.11em;margin:0}
  p,figure,ul{margin:0;padding:0}
  .cover p,footer,.card{color:var(--muted)}
  .metrics{display:grid;gap:10px}
  .metrics .card{display:grid;grid-template-columns:1fr auto;align-items:center;column-gap:12px;padding:12px 16px}
  .metrics b{grid-column:2;grid-row:1/3}
  .card{padding:16px;border:1px solid var(--rule);border-radius:12px;background:var(--paper);font-size:15px}
  b,strong,figcaption{color:var(--ink);font-weight:650}
  b{display:block;font-size:30px}
  li{display:grid;grid-template-columns:1fr auto;gap:6px 10px;margin-top:14px}
  i{grid-column:1/-1;height:8px;border-radius:4px;background:var(--bar)}
  .columns i{background:var(--column)}
  .detail,footer{margin-top:24px}
  .detail p{margin-top:10px;font-size:18px}
  footer{border-top:1px solid var(--rule);padding-top:14px;font-size:15px}
  nav{gap:10px}
}
@media print{@page{size:1600px 900px;margin:0}html{background:var(--page);print-color-adjust:exact}main{display:block;padding:0}nav{display:none}.frame{width:1600px;height:900px;border-radius:0;box-shadow:none;break-after:page}.frame:last-child{break-after:auto}}
`;

const SCRIPT = `
const frames=[...document.querySelectorAll(".frame")], count=document.querySelector("#count");
let at=0;
function show(i){
  at=i;
  count.textContent=(at+1)+" / "+frames.length;
}
function go(i){
  show(Math.max(0,Math.min(frames.length-1,i)));
  frames[at].scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
}
function sync(){
  const bottom=window.scrollY+innerHeight>=document.documentElement.scrollHeight-1;
  const index=frames.findLastIndex(frame=>frame.getBoundingClientRect().top<=innerHeight*.33);
  show(bottom?frames.length-1:Math.max(0,index));
}
addEventListener("scroll",sync,{passive:true});
addEventListener("resize",sync);
document.querySelector("#prev").onclick=()=>go(at-1);
document.querySelector("#next").onclick=()=>go(at+1);
document.querySelector("#theme").onclick=event=>{
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==="light"?"dark":"light";
  event.currentTarget.textContent=root.dataset.theme==="light"?"Dark":"Light";
};
addEventListener("keydown",e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.key===" "&&e.target.closest("button"))return;
  if(["ArrowRight","PageDown"," "].includes(e.key)){e.preventDefault();go(at+1)}
  if(["ArrowLeft","PageUp"].includes(e.key)){e.preventDefault();go(at-1)}
  if(e.key==="Home"){e.preventDefault();go(0)}
  if(e.key==="End"){e.preventDefault();go(frames.length-1)}
});
`;

function renderDeck(deck, assets, theme) {
  const k = kit(assets);
  const slides = [cover(deck, k), ...deck.slides.flatMap((item, i) => slidePages(item, i, k))];
  const frames = slides.map(({ svg, reading }, i) => `<section class="frame" id="slide-${i + 1}" aria-label="Slide ${i + 1} of ${slides.length}">
<svg class="slide" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" aria-hidden="true">${svg}</svg>
<div class="reading">${reading}</div></section>`);
  return `<!DOCTYPE html>
<html lang="en" data-theme="${theme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(deck.title)}</title><style>${STYLE(assets.font)}</style></head>
<body><main>${frames.join("\n")}</main>
<nav aria-label="Slides"><button id="prev" aria-label="Previous slide">‹</button><span id="count" aria-live="polite">1 / ${slides.length}</span><button id="next" aria-label="Next slide">›</button>
<button id="theme" title="Switch theme">${theme === "light" ? "Dark" : "Light"}</button></nav>
<script>${SCRIPT}</script>
<pre hidden>${esc(assets.notices)}</pre></body></html>
`;
}

async function main([input, output, theme = "light", ...extra]) {
  if (!input || !output || extra.length || !/\.html$/i.test(output)) {
    throw new Error("Usage: node scripts/render.mjs slides.json deck.html [light|dark]");
  }
  if (!["light", "dark"].includes(theme)) throw new Error("Choose light or dark.");
  const deck = validateSlides(JSON.parse(await readFile(input, "utf8")));
  const html = renderDeck(deck, await loadAssets(), theme);
  await writeFile(output, html, { flag: "wx" });
  console.log(resolve(output));
}

main(process.argv.slice(2)).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
