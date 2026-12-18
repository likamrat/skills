function fields(value, path, allowed) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${path} must be an object.`);
  }
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) throw new Error(`Unexpected field: ${path}.${key}.`);
  }
}

function text(value, path) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${path} needs nonempty text.`);
  }
  return value.replace(/\s+/gu, " ").trim();
}

function list(value, path, max = Infinity) {
  if (!Array.isArray(value) || !value.length || value.length > max) {
    throw new Error(`${path} needs ${max === Infinity ? "at least one item" : `1 to ${max} items`}.`);
  }
  return value;
}

function chart(value, path) {
  fields(value, path, ["type", "label", "data"]);
  if (!["bars", "columns"].includes(value.type)) {
    throw new Error(`${path}.type must be bars or columns.`);
  }
  const label = text(value.label, `${path}.label`);
  const data = list(value.data, `${path}.data`, value.type === "bars" ? 6 : 8).map((row, i) => {
    const at = `${path}.data[${i}]`;
    fields(row, at, ["label", "value"]);
    if (!Number.isFinite(row.value) || row.value < 0) {
      throw new Error(`${at}.value must be a finite, nonnegative number.`);
    }
    return { label: text(row.label, `${at}.label`), value: row.value };
  });
  return { type: value.type, label, data };
}

export function validateSlides(input) {
  fields(input, "deck", ["title", "subtitle", "slides"]);
  const title = text(input.title, "title");
  const subtitle = "subtitle" in input ? text(input.subtitle, "subtitle") : "";
  const slides = list(input.slides, "slides").map((item, i) => {
    const at = `slides[${i}]`;
    fields(item, at, ["section", "headline", "content", "citations", "metrics", "chart", "takeaway"]);
    const headline = text(item.headline, `${at}.headline`);
    const content = text(item.content, `${at}.content`);
    const citations = "citations" in item
      ? list(item.citations, `${at}.citations`).map((citation, j) => text(citation, `${at}.citations[${j}]`))
      : [];
    if ("metrics" in item && "chart" in item) {
      throw new Error(`${at}: choose metrics or a chart per slide.`);
    }
    const result = { headline, content, citations };
    if ("section" in item) result.section = text(item.section, `${at}.section`);
    if ("metrics" in item) {
      result.metrics = list(item.metrics, `${at}.metrics`, 3).map((metric, j) => {
        const path = `${at}.metrics[${j}]`;
        fields(metric, path, ["label", "value", "note"]);
        const label = text(metric.label, `${path}.label`);
        const value = Number.isFinite(metric.value) ? String(metric.value) : text(metric.value, `${path}.value`);
        const note = "note" in metric ? text(metric.note, `${path}.note`) : "";
        return { label, value, note };
      });
    }
    if ("chart" in item) result.chart = chart(item.chart, `${at}.chart`);
    if ("takeaway" in item) result.takeaway = text(item.takeaway, `${at}.takeaway`);
    return result;
  });
  return { title, subtitle, slides };
}
