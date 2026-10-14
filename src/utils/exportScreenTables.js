import { SCREEN_CPP_TABLES, SCREEN_LABOR_TIERS, SCREEN_MAX_COLORS } from "../components/tco/competitorCalculations";

function esc(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function cell(value, type = "Number", style = "") {
  return `<Cell${style ? ` ss:StyleID="${style}"` : ""}><Data ss:Type="${type}">${esc(value)}</Data></Cell>`;
}

function buildSheet(tier) {
  const table = SCREEN_CPP_TABLES[tier];
  const runLengths = Object.keys(table).map(Number).sort((a, b) => a - b);

  const header =
    `<Row>${cell("Run Length (pcs)", "String", "hdr")}` +
    Array.from({ length: SCREEN_MAX_COLORS }, (_, i) => cell(`${i + 1} screen${i > 0 ? "s" : ""}`, "String", "hdr")).join("") +
    `</Row>`;

  const rows = runLengths
    .map((rl) => `<Row>${cell(rl, "Number", "hdr")}${table[rl].map((v) => cell(v, "Number", "num")).join("")}</Row>`)
    .join("");

  return `<Worksheet ss:Name="Labor $${tier}-hr"><Table><Column ss:Width="100"/>${header}${rows}</Table></Worksheet>`;
}

export function exportScreenTablesToExcel() {
  const xml =
    `<?xml version="1.0"?>` +
    `<?mso-application progid="Excel.Sheet"?>` +
    `<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">` +
    `<Styles>` +
    `<Style ss:ID="hdr"><Font ss:Bold="1"/><Interior ss:Color="#EDE9FE" ss:Pattern="Solid"/></Style>` +
    `<Style ss:ID="num"><NumberFormat ss:Format="$0.00"/></Style>` +
    `</Styles>` +
    SCREEN_LABOR_TIERS.map(buildSheet).join("") +
    `</Workbook>`;

  const blob = new Blob([xml], { type: "application/vnd.ms-excel;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `screen-printing-cpp-tables-${new Date().toISOString().slice(0, 10)}.xls`;
  a.click();
  URL.revokeObjectURL(url);
}