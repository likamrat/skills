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

export function validateFindings(input) {
  fields(input, "deck", ["title", "findings"]);
  const title = text(input.title, "title");
  const findings = list(input.findings, "findings").map((item, i) => {
    const at = `findings[${i}]`;
    fields(item, at, ["finding", "evidence", "sources", "numbers", "chart", "recommendation"]);
    const finding = text(item.finding, `${at}.finding`);
    const evidence = text(item.evidence, `${at}.evidence`);
    const sources = list(item.sources, `${at}.sources`).map((source, j) => text(source, `${at}.sources[${j}]`));
    if ("numbers" in item && "chart" in item) {
      throw new Error(`${at}: choose numbers or a chart per finding.`);
    }
    const result = { finding, evidence, sources };
    if ("numbers" in item) {
      result.numbers = list(item.numbers, `${at}.numbers`, 3).map((number, j) => {
        const path = `${at}.numbers[${j}]`;
        fields(number, path, ["label", "value", "note"]);
        const label = text(number.label, `${path}.label`);
        const value = Number.isFinite(number.value) ? String(number.value) : text(number.value, `${path}.value`);
        const note = "note" in number ? text(number.note, `${path}.note`) : "";
        return { label, value, note };
      });
    }
    if ("chart" in item) result.chart = chart(item.chart, `${at}.chart`);
    if ("recommendation" in item) result.recommendation = text(item.recommendation, `${at}.recommendation`);
    return result;
  });
  return { title, findings };
}
