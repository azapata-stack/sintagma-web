import fs from "node:fs/promises";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const OUT = "D:/Users/DELL/OneDrive/Documentos/Sintagma/outputs/sintagma";
const PREVIEW = "D:/Users/DELL/OneDrive/Documentos/Sintagma/tmp/spreadsheets/sintagma/previews";
await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(PREVIEW, { recursive: true });

const wb = Workbook.create();
const resumen = wb.worksheets.add("Resumen");
const pipeline = wb.worksheets.add("Pipeline");
const actividad = wb.worksheets.add("Actividad");
const especialistas = wb.worksheets.add("Especialistas");
const listas = wb.worksheets.add("Listas");

const C = {
  navy: "#061B3B", blue: "#123B69", silver: "#AEB9C8", pale: "#EAF0F6",
  white: "#FFFFFF", ink: "#122033", muted: "#5A6878", line: "#D6DEE8",
  green: "#DDF3E7", amber: "#FFF0CC", red: "#FCE1E1", cyan: "#DCEEF8",
};
const title = { fill: C.navy, font: { color: C.white, bold: true, size: 18 } };
const section = { fill: C.blue, font: { color: C.white, bold: true, size: 11 } };
const header = { fill: C.pale, font: { color: C.ink, bold: true, size: 10 }, wrapText: true,
  borders: { bottom: { style: "medium", color: C.silver } } };
const body = { font: { color: C.ink, size: 10 }, verticalAlignment: "center" };
const note = { font: { color: C.muted, italic: true, size: 9 }, wrapText: true };

for (const s of [resumen, pipeline, actividad, especialistas, listas]) s.showGridLines = false;

// Listas y reglas visibles para que el modelo sea auditable.
listas.getRange("A1:F1").values = [["Etapa", "Probabilidad", "Prioridad", "Servicio", "Fuente", "País"]];
listas.getRange("A1:F1").format = section;
listas.getRange("A2:B8").values = [
  ["Prospecto", 0.10], ["Contactado", 0.20], ["Reunión", 0.35], ["Calificado", 0.50],
  ["Propuesta", 0.70], ["Negociación", 0.85], ["Ganado", 1.00],
];
listas.getRange("C2:C5").values = [["Alta"], ["Media"], ["Baja"], ["En pausa"]];
listas.getRange("D2:D5").values = [["Diagnóstico de datos e indicadores"], ["Evaluación y monitoreo"], ["Desempeño social y participación"], ["Por definir"]];
listas.getRange("E2:E6").values = [["Red propia"], ["Referido"], ["Evento"], ["Web"], ["Prospección"]];
listas.getRange("F2:F10").values = [["Chile"], ["Regional"], ["Colombia"], ["Perú"], ["México"], ["Argentina"], ["Bolivia"], ["Ecuador"], ["Otro"]];
listas.getRange("B2:B8").format.numberFormat = "0%";
listas.getRange("A1:F10").format.borders = { preset: "inside", style: "thin", color: C.line };
[22,14,16,38,18,16].forEach((w,i)=>listas.getRangeByIndexes(0,i,10,1).format.columnWidth=w);

// Pipeline: 40 cuentas objetivo, sin inventar personas ni correos.
const accounts = [
  ["Universidad de Chile","Chile","Universidad","Dirección de análisis institucional"],
  ["Pontificia Universidad Católica de Chile","Chile","Universidad","Planificación y análisis institucional"],
  ["Universidad de Santiago de Chile","Chile","Universidad","Planificación y calidad"],
  ["Universidad de Concepción","Chile","Universidad","Análisis institucional"],
  ["Pontificia Universidad Católica de Valparaíso","Chile","Universidad","Aseguramiento de la calidad"],
  ["Universidad Austral de Chile","Chile","Universidad","Planificación estratégica"],
  ["Universidad de Talca","Chile","Universidad","Análisis institucional"],
  ["Universidad Católica del Norte","Chile","Universidad","Calidad y planificación"],
  ["Universidad de La Frontera","Chile","Universidad","Análisis institucional"],
  ["Universidad de Antofagasta","Chile","Universidad","Planificación y calidad"],
  ["Duoc UC","Chile","Educación superior","Analítica y experiencia estudiantil"],
  ["INACAP","Chile","Educación superior","Planificación y analítica"],
  ["Ministerio de Educación","Chile","Sector público","Estudios, monitoreo o evaluación"],
  ["Subsecretaría de Educación Superior","Chile","Sector público","Información y políticas públicas"],
  ["Agencia de Calidad de la Educación","Chile","Sector público","Evaluación y analítica"],
  ["Agencia Nacional de Investigación y Desarrollo","Chile","Sector público","Monitoreo de programas"],
  ["Dirección Nacional del Servicio Civil","Chile","Sector público","Evaluación y gestión institucional"],
  ["SUBDERE","Chile","Sector público","Monitoreo territorial"],
  ["DIPRES","Chile","Sector público","Evaluación de programas"],
  ["CEPAL","Regional","Cooperación","Programas y evaluación"],
  ["UNESCO Santiago","Regional","Cooperación","Educación y monitoreo"],
  ["OEI Chile","Chile","Cooperación","Programas educativos"],
  ["PNUD Chile","Chile","Cooperación","Gobernanza y evaluación"],
  ["UNICEF Chile","Chile","Cooperación","Monitoreo de programas"],
  ["BID Chile","Chile","Cooperación","Gestión por resultados"],
  ["CAF Chile","Chile","Cooperación","Monitoreo y políticas públicas"],
  ["GIZ Chile","Chile","Cooperación","Evaluación y sostenibilidad"],
  ["AECID Chile","Chile","Cooperación","Seguimiento de cooperación"],
  ["FILAC","Regional","Organismo regional","Programas regionales"],
  ["FLACSO Chile","Chile","Centro académico","Estudios y evaluación"],
  ["Fundación Chile","Chile","Fundación","Innovación y programas"],
  ["Educación 2020","Chile","Fundación","Monitoreo y políticas educativas"],
  ["Enseña Chile","Chile","Fundación","Evaluación de programas"],
  ["Fundación Súmate","Chile","Fundación","Trayectorias educativas"],
  ["Fundación Luksic","Chile","Fundación","Programas y resultados"],
  ["Fundación Olivo","Chile","Fundación","Monitoreo de iniciativas"],
  ["Universidad Nacional de Colombia","Colombia","Universidad","Planeación y analítica"],
  ["Pontificia Universidad Católica del Perú","Perú","Universidad","Planeamiento institucional"],
  ["Universidad de Buenos Aires","Argentina","Universidad","Información institucional"],
  ["Tecnológico de Monterrey","México","Universidad","Analítica institucional"],
];
pipeline.getRange("A1:S1").merge();
pipeline.getRange("A1").values = [["CRM COMERCIAL · SINTAGMA"]];
pipeline.getRange("A1:S1").format = title;
pipeline.getRange("A2:S2").merge();
pipeline.getRange("A2").values = [["Base inicial de cuentas objetivo. Completar nombre, cargo y correo solo tras verificar la información; no contiene datos personales inventados."]];
pipeline.getRange("A2:S2").format = note;
const ph = ["ID","Organización","País","Segmento","Área / puerta de entrada","Contacto","Cargo","Correo","Fuente","Etapa","Prob.","Valor estimado CLP","Valor ponderado","Próxima acción","Fecha próxima","Último contacto","Días sin contacto","Estado seguimiento","Notas"];
pipeline.getRange("A5:S5").values = [ph]; pipeline.getRange("A5:S5").format = header;
const rows = accounts.map((a, i) => [i + 1, ...a, "Por identificar", "Por identificar", "", "Prospección", "Prospecto", null, null, null, "Identificar decisor y canal de aproximación", null, null, null, null, ""]);
pipeline.getRange(`A6:S${5 + rows.length}`).values = rows;
pipeline.getRange(`K6:K${5 + rows.length}`).formulas = accounts.map((_,i)=>[`=IFERROR(VLOOKUP(J${i+6},'Listas'!$A$2:$B$8,2,FALSE),0)`]);
pipeline.getRange(`M6:M${5 + rows.length}`).formulas = accounts.map((_,i)=>[`=IF(L${i+6}="","",K${i+6}*L${i+6})`]);
pipeline.getRange(`Q6:Q${5 + rows.length}`).formulas = accounts.map((_,i)=>[`=IF(P${i+6}="","",TODAY()-P${i+6})`]);
pipeline.getRange(`R6:R${5 + rows.length}`).formulas = accounts.map((_,i)=>[`=IF(O${i+6}="","Sin fecha",IF(O${i+6}<TODAY(),"Vencida",IF(O${i+6}<=TODAY()+7,"Esta semana","Planificada")))`]);
pipeline.getRange(`A6:S${5 + rows.length}`).format = body;
pipeline.getRange(`A6:S${5 + rows.length}`).format.borders = { insideHorizontal: { style: "thin", color: C.line } };
pipeline.getRange(`K6:K${5 + rows.length}`).format.numberFormat = "0%";
pipeline.getRange(`L6:M${5 + rows.length}`).format.numberFormat = '"$"#,##0';
pipeline.getRange(`O6:P${5 + rows.length}`).format.numberFormat = "yyyy-mm-dd";
pipeline.getRange(`Q6:Q${5 + rows.length}`).format.numberFormat = "0";
pipeline.getRange(`J6:J${5 + rows.length}`).dataValidation = { rule: { type: "list", formula1: "'Listas'!$A$2:$A$8" } };
pipeline.getRange(`C6:C${5 + rows.length}`).dataValidation = { rule: { type: "list", formula1: "'Listas'!$F$2:$F$10" } };
pipeline.getRange(`I6:I${5 + rows.length}`).dataValidation = { rule: { type: "list", formula1: "'Listas'!$E$2:$E$6" } };
pipeline.getRange(`R6:R${5 + rows.length}`).conditionalFormats.add("containsText", { text: "Vencida", format: { fill: C.red, font: { color: "#8A1F1F", bold: true } } });
pipeline.getRange(`R6:R${5 + rows.length}`).conditionalFormats.add("containsText", { text: "Esta semana", format: { fill: C.amber, font: { color: "#755100", bold: true } } });
pipeline.tables.add(`A5:S${5 + rows.length}`, true, "PipelineTable").style = "TableStyleMedium2";
pipeline.freezePanes.freezeRows(5); pipeline.freezePanes.freezeColumns(2);
const widths = [7,32,13,18,30,18,20,28,14,14,10,18,18,36,14,14,16,18,35];
widths.forEach((w,i)=>pipeline.getRangeByIndexes(0,i,46,1).format.columnWidth=w);
pipeline.getRange("A1:S2").format.rowHeight = 28;
pipeline.getRange(`N6:N${5+rows.length}`).format.wrapText = true;
pipeline.getRange(`S6:S${5+rows.length}`).format.wrapText = true;

// Registro de interacciones.
actividad.getRange("A1:J1").merge(); actividad.getRange("A1").values = [["REGISTRO DE ACTIVIDAD COMERCIAL"]]; actividad.getRange("A1:J1").format = title;
actividad.getRange("A3:J3").values = [["Fecha","ID cuenta","Organización","Contacto","Canal","Actividad","Resultado","Próximo paso","Responsable","Enlace / nota"]]; actividad.getRange("A3:J3").format = header;
actividad.getRange("A4:J43").values = Array.from({length:40},()=>Array(10).fill(null));
actividad.getRange("A4:A43").format.numberFormat = "yyyy-mm-dd";
actividad.getRange("A4:J43").format = { ...body, borders: { insideHorizontal: { style: "thin", color: C.line } } };
actividad.getRange("E4:E43").dataValidation = { rule: { type: "list", values: ["Correo","Reunión","Llamada","Evento","LinkedIn","Otro"] } };
actividad.tables.add("A3:J43", true, "ActividadTable").style = "TableStyleMedium2";
actividad.freezePanes.freezeRows(3);
[14,10,28,20,14,28,28,28,16,35].forEach((w,i)=>actividad.getRangeByIndexes(0,i,44,1).format.columnWidth=w);
actividad.getRange("A1:J1").format.rowHeight = 28;

// Red flexible de especialistas.
especialistas.getRange("A1:K1").merge(); especialistas.getRange("A1").values = [["RED FLEXIBLE DE ESPECIALISTAS"]]; especialistas.getRange("A1:K1").format = title;
especialistas.getRange("A2:K2").merge(); especialistas.getRange("A2").values = [["Registrar solo antecedentes confirmados. Acordar tarifa, disponibilidad, confidencialidad, tratamiento de datos y conflictos antes de incorporarlos a una propuesta."]]; especialistas.getRange("A2:K2").format = note;
especialistas.getRange("A4:K4").values = [["Especialidad","Nombre","País/ciudad","Rol posible","Disponibilidad","Tarifa referencia","Unidad","NDA","Datos","Conflictos","Notas"]]; especialistas.getRange("A4:K4").format = header;
const specs = ["Power BI y modelamiento","Desarrollo e integración","Diseño editorial y UX","Evaluación cuantitativa","Evaluación cualitativa","Asuntos indígenas","Participación y territorio","Protección de datos"];
especialistas.getRange("A5:K20").values = Array.from({length:16},(_,i)=>[specs[i]??"", "", "", "", "Por confirmar", null, "Hora", "Pendiente", "Pendiente", "", ""]);
especialistas.getRange("A5:K20").format = body;
especialistas.getRange("F5:F20").format.numberFormat = '"$"#,##0';
especialistas.getRange("E5:E20").dataValidation = { rule: { type: "list", values: ["Disponible","Parcial","No disponible","Por confirmar"] } };
especialistas.getRange("G5:G20").dataValidation = { rule: { type: "list", values: ["Hora","Día","Entregable","Proyecto"] } };
especialistas.getRange("H5:I20").dataValidation = { rule: { type: "list", values: ["Firmado","Pendiente","No aplica"] } };
especialistas.tables.add("A4:K20", true, "EspecialistasTable").style = "TableStyleMedium2";
[24,22,18,25,16,18,12,13,13,24,32].forEach((w,i)=>especialistas.getRangeByIndexes(0,i,21,1).format.columnWidth=w);
especialistas.freezePanes.freezeRows(4);
especialistas.getRange("A1:K1").format.rowHeight = 28;
especialistas.getRange("A2:K2").format.rowHeight = 26;

// Resumen ejecutivo y embudo formula-driven.
resumen.getRange("A1:H1").merge(); resumen.getRange("A1").values = [["PANEL COMERCIAL · SINTAGMA"]]; resumen.getRange("A1:H1").format = title;
resumen.getRange("A2:H2").merge(); resumen.getRange("A2").values = [["Actualiza Pipeline y Actividad; este panel recalcula automáticamente las métricas principales."]]; resumen.getRange("A2:H2").format = note;
resumen.getRange("A4:B4").merge(); resumen.getRange("A4").values = [["Cuentas objetivo"]]; resumen.getRange("A4:B4").format = section;
resumen.getRange("A5:B6").merge(); resumen.getRange("A5").formulas = [["=COUNTA('Pipeline'!$B$6:$B$45)"]];
resumen.getRange("C4:D4").merge(); resumen.getRange("C4").values = [["Reuniones o más"]]; resumen.getRange("C4:D4").format = section;
resumen.getRange("C5:D6").merge(); resumen.getRange("C5").formulas = [["=COUNTIF('Pipeline'!$J$6:$J$45,\"Reunión\")+COUNTIF('Pipeline'!$J$6:$J$45,\"Calificado\")+COUNTIF('Pipeline'!$J$6:$J$45,\"Propuesta\")+COUNTIF('Pipeline'!$J$6:$J$45,\"Negociación\")+COUNTIF('Pipeline'!$J$6:$J$45,\"Ganado\")"]];
resumen.getRange("E4:F4").merge(); resumen.getRange("E4").values = [["Pipeline ponderado"]]; resumen.getRange("E4:F4").format = section;
resumen.getRange("E5:F6").merge(); resumen.getRange("E5").formulas = [["=SUM('Pipeline'!$M$6:$M$45)"]]; resumen.getRange("E5:F6").format.numberFormat='"$"#,##0';
resumen.getRange("G4:H4").merge(); resumen.getRange("G4").values = [["Seguimientos vencidos"]]; resumen.getRange("G4:H4").format = section;
resumen.getRange("G5:H6").merge(); resumen.getRange("G5").formulas = [["=COUNTIF('Pipeline'!$R$6:$R$45,\"Vencida\")"]];
resumen.getRange("A5:H6").format.font = { color: C.navy, bold: true, size: 20 };
resumen.getRange("A5:H6").format.horizontalAlignment = "center"; resumen.getRange("A5:H6").format.verticalAlignment = "center";
resumen.getRange("A8:B8").values = [["Etapa","Cuentas"]]; resumen.getRange("A8:B8").format = header;
const stages=["Prospecto","Contactado","Reunión","Calificado","Propuesta","Negociación","Ganado"];
resumen.getRange("A9:A15").values = stages.map(x=>[x]);
resumen.getRange("B9:B15").formulas = stages.map((_,i)=>[`=COUNTIF('Pipeline'!$J$6:$J$45,A${i+9})`]);
resumen.getRange("A8:B15").format.borders = { insideHorizontal: { style: "thin", color: C.line } };
const chart = resumen.charts.add("bar", resumen.getRange("A8:B15"));
chart.title = "Cuentas por etapa"; chart.hasLegend = false; chart.xAxis = { axisType: "textAxis" }; chart.yAxis = { numberFormatCode: "0" }; chart.setPosition("D8","H20");
resumen.getRange("A18:H18").merge(); resumen.getRange("A18").values = [["Cadencia recomendada"]]; resumen.getRange("A18:H18").format = section;
resumen.getRange("A19:H22").values = [
  ["1","Priorizar 10 cuentas","Asignar decisor, hipótesis de problema y vínculo de entrada.",null,null,null,null,null],
  ["2","Contactar con contexto","Mensaje breve con problema observable y llamada de 30 minutos.",null,null,null,null,null],
  ["3","Calificar","Confirmar urgencia, patrocinio, datos disponibles, plazo y presupuesto.",null,null,null,null,null],
  ["4","Cerrar el ciclo","Registrar resultado, próxima acción y fecha; pedir testimonio o caso autorizado.",null,null,null,null,null],
];
resumen.getRange("B19:C22").format.wrapText = true; resumen.getRange("A19:C22").format = body;
resumen.getRange("A19:A22").format.font = { color: C.blue, bold: true, size: 14 };
[13,20,42,12,12,12,12,12].forEach((w,i)=>resumen.getRangeByIndexes(0,i,23,1).format.columnWidth=w);
resumen.getRange("A1:H22").format.rowHeight = 24;
resumen.getRange("A1:H1").format.rowHeight = 28;
resumen.getRange("A5:H6").format.rowHeight = 32;
resumen.getRange("A19:H22").format.rowHeight = 48;

const checks = await wb.inspect({ kind: "table", range: "Resumen!A1:H22", include: "values,formulas", tableMaxRows: 22, tableMaxCols: 8, maxChars: 5000 });
console.log(checks.ndjson);
const errors = await wb.inspect({ kind: "match", searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A", options: { useRegex: true, maxResults: 100 }, summary: "final formula error scan" });
console.log(errors.ndjson);
for (const name of ["Resumen","Pipeline","Actividad","Especialistas","Listas"]) {
  const image = await wb.render({ sheetName: name, autoCrop: "all", scale: 1, format: "png" });
  await fs.writeFile(`${PREVIEW}/${name}.png`, new Uint8Array(await image.arrayBuffer()));
}
const xlsx = await SpreadsheetFile.exportXlsx(wb);
await xlsx.save(`${OUT}/CRM_y_pipeline_Sintagma.xlsx`);
console.log(`SAVED ${OUT}/CRM_y_pipeline_Sintagma.xlsx`);
