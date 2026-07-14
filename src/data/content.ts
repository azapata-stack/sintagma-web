export interface ServiceLine {
  slug: string;
  index: string;
  name: string;
  problem: string;
  results: string[];
  capabilities: string[];
  deliverables: string[];
  idealFor: string;
  duration: string;
  cta: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  sector: string;
  scope: string;
  problem: string;
  intervention: string;
  result: string;
  confidentiality: "anonimizado" | "publicable";
  authorized: boolean;
}

export interface ContactLead {
  name: string;
  institution: string;
  email: string;
  country: string;
  challenge: string;
  timeline: string;
  consent: boolean;
}

export const services: ServiceLine[] = [
  {
    slug: "analitica-gestion-institucional",
    index: "01",
    name: "Investigación y analítica institucional",
    problem:
      "Decisiones sobre nuevos programas, audiencias o ámbitos de acción tomadas sin evidencia suficiente sobre el nicho, sus tendencias y oportunidades.",
    results: [
      "Nichos, audiencias y tendencias relevantes caracterizados",
      "Brechas y oportunidades institucionales identificadas",
      "Evidencia comparada para orientar decisiones y prioridades",
      "Hallazgos traducidos en recomendaciones claras",
    ],
    capabilities: [
      "Investigación de nichos y mercados",
      "Benchmarking institucional",
      "Análisis de información secundaria",
      "Encuestas y entrevistas",
      "Análisis cuantitativo y cualitativo",
      "Reportes ejecutivos y visualización",
    ],
    deliverables: [
      "Informe de investigación de nicho",
      "Reporte de tendencias y benchmarking",
      "Perfiles de audiencias o segmentos",
      "Base sistematizada y fichas comparativas",
      "Presentación ejecutiva con recomendaciones",
    ],
    idealFor:
      "Universidades, fundaciones, organismos de cooperación y programas que necesitan explorar un ámbito, comprender una audiencia o fundamentar una decisión institucional.",
    duration: "4 a 12 semanas, según alcance",
    cta: "Conversar sobre una investigación",
  },
  {
    slug: "evaluacion-monitoreo-programas",
    index: "02",
    name: "Evaluación y monitoreo de programas",
    problem:
      "Programas e instituciones que necesitan demostrar desempeño, preparar procesos de acreditación o levantar evidencia diagnóstica para orientar decisiones.",
    results: [
      "Desempeño institucional o programático evaluado con criterios explícitos",
      "Brechas y oportunidades de mejora sustentadas en evidencia",
      "Procesos de acreditación apoyados con información sistematizada",
      "Diagnósticos e informes comprensibles para equipos, socios y financiadores",
    ],
    capabilities: [
      "Teoría de cambio",
      "Marcos de resultados",
      "Sistemas de monitoreo",
      "Evaluación de desempeño",
      "Apoyo a procesos de acreditación",
      "Estudios y levantamientos diagnósticos",
      "Diseño y validación de instrumentos",
      "Metodologías mixtas",
    ],
    deliverables: [
      "Estudio diagnóstico o evaluación de desempeño",
      "Marco de evaluación y plan de monitoreo",
      "Instrumentos y protocolo de levantamiento",
      "Análisis de brechas para acreditación o mejora",
      "Informe ejecutivo con recomendaciones",
    ],
    idealFor:
      "Instituciones educativas, programas públicos, cooperación y fundaciones que necesitan evaluar desempeño, prepararse para una acreditación, realizar un diagnóstico o mejorar su sistema de seguimiento.",
    duration: "6 a 16 semanas, según diseño",
    cta: "Conversar sobre una evaluación o estudio",
  },
  {
    slug: "desempeno-social-participacion",
    index: "03",
    name: "Desempeño social y participación",
    problem:
      "Procesos y decisiones territoriales que requieren comprender actores, incorporar perspectivas locales y abordar derechos, riesgos y expectativas de manera participativa.",
    results: [
      "Actores y relaciones críticas identificados",
      "Riesgos sociales priorizados",
      "Perspectivas de comunidades y grupos de interés incorporadas",
      "Procesos de participación y validación con criterios metodológicos claros",
    ],
    capabilities: [
      "Mapeo de actores",
      "Riesgos socioterritoriales",
      "Diseño de procesos participativos",
      "Validación participativa de resultados",
      "Investigación cualitativa",
      "Asuntos indígenas y Convenio 169 de la OIT",
      "Debida diligencia social",
    ],
    deliverables: [
      "Mapa de actores e intereses",
      "Matriz de riesgos socioterritoriales",
      "Diseño metodológico de participación o validación",
        "Investigación cualitativa mediante entrevistas, talleres y grupos focales",
        "Informe de validación participativa y estrategia de relacionamiento",
    ],
    idealFor:
      "Instituciones, proyectos y equipos que necesitan fortalecer participación, realizar validaciones con actores o recibir apoyo técnico en procesos relacionados con pueblos indígenas y el Convenio 169 de la OIT.",
    duration: "4 a 10 semanas, según territorio",
    cta: "Conversar sobre participación y territorio",
  },
];

export const cases: CaseStudy[] = [
  {
    slug: "evaluacion-docente",
    title: "Evaluación docente",
    sector: "Educación pública",
    scope: "Más de 25.000 docentes al año",
    problem:
      "Integrar y validar múltiples instrumentos de una evaluación nacional de alta complejidad.",
    intervention:
      "Control de calidad, análisis de datos, pilotaje de instrumentos y seguimiento de procesos críticos.",
    result:
      "Información consistente y oportuna para decisiones, reportes individuales y política pública.",
    confidentiality: "anonimizado",
    authorized: false,
  },
  {
    slug: "programas-regionales-formacion",
    title: "Programas regionales de formación",
    sector: "Cooperación y formación",
    scope: "Más de 800 personas egresadas",
    problem:
      "Seguir postulaciones, formación y egreso en programas ejecutados en múltiples países.",
    intervention:
      "Diseño de trazabilidad, indicadores, protocolos de actualización y reportabilidad integrada.",
    result:
      "Visión consolidada del avance de cohortes y mejor rendición de cuentas a socios.",
    confidentiality: "anonimizado",
    authorized: false,
  },
  {
    slug: "formulacion-proyectos",
    title: "Formulación de proyectos",
    sector: "Desarrollo institucional",
    scope: "Más de USD 600.000 adjudicados",
    problem:
      "Convertir prioridades institucionales en propuestas competitivas y ejecutables.",
    intervention:
      "Metodología, presupuesto, marco de resultados, gobernanza y revisión de coherencia.",
    result:
      "Financiamiento adjudicado para iniciativas alineadas con objetivos institucionales.",
    confidentiality: "anonimizado",
    authorized: false,
  },
  {
    slug: "analitica-institucional",
    title: "Analítica institucional",
    sector: "Educación superior",
    scope: "Brechas y oportunidades identificadas",
    problem:
      "Información fragmentada sobre programas, audiencias y experiencia estudiantil.",
    intervention:
      "Levantamiento de necesidades, análisis cuantitativo y cualitativo y síntesis para decisión.",
    result:
      "Hallazgos accionables para ajustar propuestas de valor y prioridades institucionales.",
    confidentiality: "anonimizado",
    authorized: false,
  },
];

export const publicationCases: CaseStudy[] = cases.map((item) =>
  item.authorized
    ? item
    : {
        ...item,
        scope: "Antecedentes en proceso de validación",
        result: "Resultado pendiente de verificación y autorización para publicación.",
      },
);

export const processSteps = [
  {
    number: "01",
    title: "Precisamos el problema",
    text: "Acordamos decisiones, usuarios y restricciones antes de discutir herramientas.",
  },
  {
    number: "02",
    title: "Ordenamos la evidencia",
    text: "Revisamos fuentes, responsabilidades, definiciones y puntos de pérdida de calidad.",
  },
  {
    number: "03",
    title: "Diseñamos una solución viable",
    text: "Priorizamos indicadores, procesos y productos que el equipo pueda sostener.",
  },
  {
    number: "04",
    title: "Transferimos capacidad",
    text: "Documentamos decisiones, validamos con usuarios y dejamos una hoja de ruta ejecutable.",
  },
] as const;
