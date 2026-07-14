import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const ROOT = "D:/Users/DELL/OneDrive/Documentos/Sintagma";
const WORK = `${ROOT}/tmp/presentations/sintagma`;
const OUT = `${ROOT}/output/presentaciones`;
const W = 1280;
const H = 720;
const NAVY = "#05162D";
const NAVY2 = "#0E2543";
const BLUE = "#213751";
const TEAL = "#0C5B76";
const WHITE = "#FFFFFF";
const SILVER = "#E5E8EB";
const LIGHT = "#F2F4F7";
const MUTED = "#536176";

async function writeBlob(filename, blob) {
  await fs.writeFile(filename, new Uint8Array(await blob.arrayBuffer()));
}

function rect(slide, name, left, top, width, height, fill, line = "none") {
  return slide.shapes.add({
    geometry: "rect",
    name,
    position: { left, top, width, height },
    fill,
    line: { style: "solid", fill: line, width: line === "none" ? 0 : 1 },
  });
}

function line(slide, name, left, top, width, fill = SILVER, weight = 1) {
  return slide.shapes.add({
    geometry: "rect",
    name,
    position: { left, top, width, height: weight },
    fill,
    line: { style: "solid", fill: "none", width: 0 },
  });
}

function text(slide, name, value, left, top, width, height, style = {}) {
  const shape = slide.shapes.add({
    geometry: "textbox",
    name,
    position: { left, top, width, height },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  shape.text = value;
  shape.text.style = {
    fontSize: style.fontSize ?? 22,
    bold: style.bold ?? false,
    color: style.color ?? NAVY,
    alignment: style.alignment ?? "left",
  };
  return shape;
}

function slideHeader(slide, number, dark = false) {
  text(slide, `header-${number}`, "SINTAGMA", 64, 30, 210, 26, { fontSize: 15, bold: true, color: dark ? SILVER : MUTED });
  text(slide, `page-${number}`, String(number).padStart(2, "0"), 1160, 30, 56, 26, { fontSize: 14, bold: true, color: dark ? SILVER : MUTED, alignment: "right" });
  line(slide, `header-line-${number}`, 64, 66, 1152, dark ? "#38506B" : SILVER, 1);
}

function footer(slide, value, dark = false) {
  text(slide, `footer-${value}`, "Evidencia que orienta. Decisiones que transforman.", 64, 676, 640, 18, { fontSize: 12, color: dark ? SILVER : MUTED });
}

function titleBlock(slide, title, subtitle, number, dark = false) {
  slideHeader(slide, number, dark);
  text(slide, `title-${number}`, title, 64, 95, 930, 112, { fontSize: 42, bold: true, color: dark ? WHITE : NAVY });
  if (subtitle) text(slide, `subtitle-${number}`, subtitle, 64, 216, 940, 62, { fontSize: 21, color: dark ? SILVER : MUTED });
}

const presentation = Presentation.create({ slideSize: { width: W, height: H } });

// 1 — official visual opening
{
  const slide = presentation.slides.add();
  slide.background.fill = NAVY;
  const bytes = await fs.readFile(`${ROOT}/og-image.png`);
  slide.images.add({
    blob: bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
    contentType: "image/png",
    alt: "Identidad Sintagma: analítica aplicada a gestión institucional, evaluación y políticas públicas",
    fit: "cover",
    position: { left: 0, top: 0, width: W, height: H },
  });
}

// 2 — problem
{
  const slide = presentation.slides.add();
  slide.background.fill = WHITE;
  titleBlock(slide, "El problema no es la falta de datos. Es no poder confiar en ellos cuando importa.", "Información dispersa, definiciones inconsistentes y reportes manuales reducen la capacidad de anticipar, aprender y rendir cuentas.", 2);
  const items = [
    ["01", "Consolidaciones manuales", "El tiempo se va en reunir archivos, no en interpretar resultados."],
    ["02", "Indicadores discutidos", "Distintas áreas calculan conceptos similares con reglas diferentes."],
    ["03", "Decisiones tardías", "Abandono, retrasos y riesgos aparecen cuando ya es difícil intervenir."],
  ];
  items.forEach((item, i) => {
    const y = 318 + i * 98;
    line(slide, `problem-rule-${i}`, 64, y - 14, 1152, SILVER, 1);
    text(slide, `problem-number-${i}`, item[0], 64, y, 70, 44, { fontSize: 25, bold: true, color: TEAL });
    text(slide, `problem-title-${i}`, item[1], 170, y, 360, 44, { fontSize: 23, bold: true, color: NAVY });
    text(slide, `problem-copy-${i}`, item[2], 560, y, 620, 52, { fontSize: 18, color: MUTED });
  });
  footer(slide, 2);
}

// 3 — three lines
{
  const slide = presentation.slides.add();
  slide.background.fill = WHITE;
  titleBlock(slide, "Tres líneas conectadas por un mismo núcleo analítico", "Sintagma mantiene una oferta enfocada y articula especialistas solo cuando el problema lo requiere.", 3);
  const cols = [
    ["01", "Analítica y gestión institucional", "Indicadores confiables, fuentes integradas y menos consolidación manual.", "Gobernanza · Cohortes · Power BI · Automatización"],
    ["02", "Evaluación y monitoreo", "Sistemas que ayudan a demostrar avances, aprender y rendir cuentas.", "Teoría de cambio · Instrumentos · Evaluación"],
    ["03", "Desempeño social y participación", "Actores, riesgos y brechas de relacionamiento para decisiones responsables.", "Territorio · Asuntos indígenas · Debida diligencia"],
  ];
  cols.forEach((c, i) => {
    const x = 64 + i * 394;
    rect(slide, `service-band-${i}`, x, 314, 350, 6, i === 2 ? BLUE : TEAL);
    text(slide, `service-index-${i}`, c[0], x, 342, 70, 42, { fontSize: 25, bold: true, color: TEAL });
    text(slide, `service-title-${i}`, c[1], x, 392, 330, 76, { fontSize: 24, bold: true, color: NAVY });
    text(slide, `service-copy-${i}`, c[2], x, 482, 330, 84, { fontSize: 18, color: MUTED });
    line(slide, `service-line-${i}`, x, 580, 330, SILVER, 1);
    text(slide, `service-tags-${i}`, c[3], x, 596, 330, 54, { fontSize: 14, color: TEAL });
  });
  footer(slide, 3);
}

// 4 — product
{
  const slide = presentation.slides.add();
  slide.background.fill = LIGHT;
  slideHeader(slide, 4, false);
  text(slide, "product-label", "PRODUCTO DE ENTRADA", 64, 102, 280, 30, { fontSize: 15, bold: true, color: TEAL });
  text(slide, "product-title", "Diagnóstico de gobernanza de datos y diseño de indicadores", 64, 142, 820, 112, { fontSize: 42, bold: true, color: NAVY });
  text(slide, "product-copy", "Identificamos brechas, validamos prioridades y dejamos una hoja de ruta antes de invertir en tableros o integraciones mayores.", 64, 268, 760, 70, { fontSize: 20, color: MUTED });
  rect(slide, "product-price-panel", 890, 102, 326, 236, NAVY2);
  text(slide, "product-duration-label", "DURACIÓN", 922, 132, 250, 24, { fontSize: 13, bold: true, color: SILVER });
  text(slide, "product-duration", "4 a 6 semanas", 922, 160, 250, 42, { fontSize: 28, bold: true, color: WHITE });
  text(slide, "product-price-label", "INVERSIÓN ORIENTATIVA", 922, 220, 250, 24, { fontSize: 13, bold: true, color: SILVER });
  text(slide, "product-price", "Desde $5.500.000\nCLP + IVA", 922, 248, 260, 74, { fontSize: 24, bold: true, color: WHITE });
  const includes = ["Revisión de fuentes y reportes", "Hasta ocho entrevistas", "Mapa de brechas y responsables", "Marco inicial de indicadores", "Taller de validación", "Hoja de ruta priorizada"];
  includes.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 64 + col * 410;
    const y = 394 + row * 74;
    text(slide, `include-num-${i}`, String(i + 1).padStart(2, "0"), x, y, 52, 28, { fontSize: 14, bold: true, color: TEAL });
    text(slide, `include-${i}`, item, x + 60, y, 320, 38, { fontSize: 18, color: NAVY });
  });
  footer(slide, 4);
}

// 5 — method
{
  const slide = presentation.slides.add();
  slide.background.fill = WHITE;
  titleBlock(slide, "Seis pasos convierten un diagnóstico en capacidad instalada", "El trabajo empieza con preguntas de decisión y termina con responsabilidades, prioridades y secuencia de implementación.", 5);
  const steps = [
    ["01", "Preparar", "Preguntas, alcance y plan"],
    ["02", "Levantar", "Fuentes, reportes y entrevistas"],
    ["03", "Analizar", "Brechas, riesgos y causas"],
    ["04", "Diseñar", "Indicadores y gobernanza"],
    ["05", "Validar", "Taller y priorización"],
    ["06", "Transferir", "Informe y hoja de ruta"],
  ];
  steps.forEach((s, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 64 + col * 394;
    const y = 326 + row * 150;
    text(slide, `step-n-${i}`, s[0], x, y, 54, 32, { fontSize: 18, bold: true, color: TEAL });
    line(slide, `step-line-${i}`, x + 62, y + 12, 270, SILVER, 1);
    text(slide, `step-title-${i}`, s[1], x, y + 44, 330, 42, { fontSize: 24, bold: true, color: NAVY });
    text(slide, `step-copy-${i}`, s[2], x, y + 88, 330, 42, { fontSize: 17, color: MUTED });
  });
  footer(slide, 5);
}

// 6 — proof
{
  const slide = presentation.slides.add();
  slide.background.fill = NAVY;
  titleBlock(slide, "La experiencia combina escala, trazabilidad y resultados institucionales", "Casos anonimizados que muestran el tipo de problemas abordados.", 6, true);
  const proof = [
    ["Más de 25.000", "docentes al año", "Evaluación docente"],
    ["Más de 800", "personas egresadas", "Programas regionales"],
    ["Más de USD 600.000", "adjudicados", "Formulación de proyectos"],
    ["Brechas y oportunidades", "identificadas", "Analítica institucional"],
  ];
  proof.forEach((p, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 64 + col * 580;
    const y = 330 + row * 150;
    line(slide, `proof-line-${i}`, x, y - 16, 520, "#38506B", 1);
    text(slide, `proof-value-${i}`, p[0], x, y, 520, 48, { fontSize: 31, bold: true, color: WHITE });
    text(slide, `proof-unit-${i}`, p[1], x, y + 52, 520, 30, { fontSize: 19, color: SILVER });
    text(slide, `proof-label-${i}`, p[2], x, y + 92, 520, 24, { fontSize: 14, bold: true, color: "#9DB2C7" });
  });
  footer(slide, 6, true);
}

// 7 — founder model
{
  const slide = presentation.slides.add();
  slide.background.fill = WHITE;
  titleBlock(slide, "Liderazgo directo y especialistas configurados según el proyecto", "Sintagma no simula una firma grande: ofrece una dirección responsable y una red flexible de capacidades.", 7);
  rect(slide, "founder-panel", 64, 322, 462, 286, NAVY2);
  text(slide, "founder-name", "Álvaro Zapata", 98, 358, 390, 52, { fontSize: 32, bold: true, color: WHITE });
  text(slide, "founder-role", "Sociólogo · Consultor principal", 98, 418, 390, 32, { fontSize: 18, color: SILVER });
  line(slide, "founder-line", 98, 470, 340, "#54708C", 1);
  text(slide, "founder-copy", "Evaluación, análisis cuantitativo y cualitativo, investigación aplicada, validación de instrumentos y coordinación de equipos.", 98, 492, 360, 90, { fontSize: 18, color: WHITE });
  const network = ["Power BI y visualización", "Desarrollo e integración", "Evaluación y métodos mixtos", "Participación y territorio", "Asuntos indígenas", "Diseño editorial"];
  text(slide, "network-title", "Red flexible de especialistas", 590, 326, 560, 42, { fontSize: 27, bold: true, color: NAVY });
  network.forEach((item, i) => {
    const y = 392 + i * 42;
    text(slide, `network-num-${i}`, String(i + 1).padStart(2, "0"), 590, y, 48, 24, { fontSize: 13, bold: true, color: TEAL });
    text(slide, `network-item-${i}`, item, 650, y, 500, 28, { fontSize: 19, color: MUTED });
  });
  footer(slide, 7);
}

// 8 — action
{
  const slide = presentation.slides.add();
  slide.background.fill = NAVY;
  slideHeader(slide, 8, true);
  text(slide, "closing-title", "Conversemos sobre la decisión que tu institución necesita tomar.", 64, 142, 980, 132, { fontSize: 48, bold: true, color: WHITE });
  text(slide, "closing-copy", "Una reunión diagnóstica de 30 minutos permite precisar el problema, evaluar el ajuste y definir el siguiente paso.", 64, 302, 760, 74, { fontSize: 22, color: SILVER });
  rect(slide, "closing-rule", 64, 430, 1152, 1, "#38506B");
  text(slide, "closing-email-label", "CONTACTO", 64, 466, 180, 24, { fontSize: 13, bold: true, color: "#9DB2C7" });
  text(slide, "closing-email", "contacto@sintagma.cl", 64, 500, 520, 46, { fontSize: 28, bold: true, color: WHITE });
  text(slide, "closing-region", "Chile y Latinoamérica", 740, 500, 476, 38, { fontSize: 21, color: SILVER, alignment: "right" });
  footer(slide, 8, true);
}

await fs.mkdir(`${WORK}/preview`, { recursive: true });
await fs.mkdir(`${WORK}/layout`, { recursive: true });
await fs.mkdir(OUT, { recursive: true });

for (const [index, slide] of presentation.slides.items.entries()) {
  const stem = `slide-${String(index + 1).padStart(2, "0")}`;
  await writeBlob(`${WORK}/preview/${stem}.png`, await presentation.export({ slide, format: "png", scale: 1 }));
  const layout = await slide.export({ format: "layout" });
  await fs.writeFile(`${WORK}/layout/${stem}.json`, await layout.text());
}

await writeBlob(`${WORK}/montage.webp`, await presentation.export({ format: "webp", montage: true, scale: 1 }));
const deck = await PresentationFile.exportPptx(presentation);
await deck.save(`${OUT}/Presentacion_institucional_Sintagma.pptx`);
const inspect = await presentation.inspect({ kind: "slide,textbox,shape,image", maxChars: 12000 });
await fs.writeFile(`${WORK}/inspection.ndjson`, inspect.ndjson);
console.log(`${OUT}/Presentacion_institucional_Sintagma.pptx`);
