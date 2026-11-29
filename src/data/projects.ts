export interface BilingualText {
  en: string;
  es: string;
}

export interface ProjectItem {
  id: string;
  category: BilingualText;
  metricOrDate: BilingualText;
  title: BilingualText;
  description: BilingualText;
  stack: string[];
  isPrivate?: boolean;
  githubUrl?: string;
  demoUrl?: string;
}

export const productionProjects: ProjectItem[] = [
  {
    id: 'reporting-agent',
    category: { en: 'Automation & BI', es: 'Automatización & BI' },
    metricOrDate: { en: '~1 hr/day saved', es: '~1 h/día ahorrada' },
    title: {
      en: 'Automated KPI Reporting Agent',
      es: 'Agente Automatizado de Reportes KPI',
    },
    description: {
      en: 'Daily workflow orchestrating e-commerce sales, web analytics, and budget targets into automated executive summaries via messaging API.',
      es: 'Flujo diario que consolida métricas de ventas, analítica web y objetivos en resúmenes ejecutivos enviados vía API de mensajería.',
    },
    stack: ['n8n', 'GraphQL', 'Analytics API', 'Bot API'],
    isPrivate: true,
  },
  {
    id: 'deck-builder',
    category: { en: 'Backend & Docs', es: 'Backend & Docs' },
    metricOrDate: { en: '~150 decks / week', es: '~150 decks / semana' },
    title: {
      en: 'B2B Presentation Generator',
      es: 'Generador Masivo de Presentaciones B2B',
    },
    description: {
      en: 'Batch generation API service that builds data-driven slide decks from templates, secured with corporate OAuth2 SSO and database auditing.',
      es: 'Servicio API para generación en lote de presentaciones comerciales desde plantillas, asegurado con OAuth2 SSO y auditoría en base de datos.',
    },
    stack: ['FastAPI', 'python-pptx', 'OAuth2 SSO', 'PostgreSQL'],
    isPrivate: true,
  },
  {
    id: 'catalog-exporter',
    category: { en: 'Concurrency & Data', es: 'Async & Datos' },
    metricOrDate: { en: 'Days to minutes', es: 'Días → minutos' },
    title: {
      en: 'Async Media Catalog Exporter',
      es: 'Exportador Asíncrono de Catálogos',
    },
    description: {
      en: 'Web application using background jobs and multithreaded downloads to query high-volume analytical catalogs and deliver packaged cloud exports.',
      es: 'Aplicación web con tareas asíncronas y descargas multihilo para consultar catálogos analíticos de alto volumen y entregar paquetes en la nube.',
    },
    stack: ['Flask', 'Columnar DB', 'Multithreading', 'Cloud API'],
    isPrivate: true,
  },
];

export const publicProjects: ProjectItem[] = [
  {
    id: '15-puzzle',
    category: { en: 'Algorithms & AI', es: 'Algoritmos & IA' },
    metricOrDate: { en: '2025', es: '2025' },
    title: {
      en: '15-Puzzle AI Solver',
      es: 'Solver de IA para 15-Puzzle',
    },
    description: {
      en: 'Heuristic search solver applying Recursive Best-First Search (RBFS) with Manhattan Distance, Walking Distance, and Linear-Conflict.',
      es: 'Solver de búsqueda heurística aplicando Recursive Best-First Search (RBFS) con distancia Manhattan, Walking Distance y Linear-Conflict.',
    },
    stack: ['C++', 'RBFS', 'Heuristics'],
    githubUrl: 'https://github.com/A6575/CI5437-p1-fifteen_puzzle',
  },
  {
    id: 'good-first-issue',
    category: { en: 'Web & Open Source', es: 'Web & Open Source' },
    metricOrDate: { en: '2025', es: '2025' },
    title: {
      en: 'Good First Issue Recommender',
      es: 'Recomendador de Good First Issues',
    },
    description: {
      en: 'Web recommender connecting to the GitHub API to match developers with beginner-friendly open-source issues based on their tech stack.',
      es: 'Aplicación web conectada a la API de GitHub para recomendar issues de código abierto según las habilidades e intereses del usuario.',
    },
    stack: ['Django', 'GitHub API', 'HTML/CSS'],
    githubUrl: 'https://github.com/A6575',
  },
  {
    id: 'kmeans-compression',
    category: { en: 'Machine Learning', es: 'Machine Learning' },
    metricOrDate: { en: '2025', es: '2025' },
    title: {
      en: 'K-Means Image Compressor',
      es: 'Compresor de Imágenes con K-Means',
    },
    description: {
      en: 'Unsupervised clustering implementation to quantize color palettes and reduce JPG file sizes while preserving visual quality.',
      es: 'Implementación de clustering no supervisado para cuantizar paletas de color y reducir el peso de imágenes JPG manteniendo calidad visual.',
    },
    stack: ['Python', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/A6575/CI5438-p3-clustering',
  },
  {
    id: 'linear-regression',
    category: { en: 'Data Science', es: 'Ciencia de Datos' },
    metricOrDate: { en: '2025', es: '2025' },
    title: {
      en: 'Linear Regression & Gradient Descent',
      es: 'Regresión Lineal y Descenso de Gradiente',
    },
    description: {
      en: 'From-scratch implementation of gradient descent optimization, benchmarked and visualized across three real-world datasets.',
      es: 'Implementación desde cero del algoritmo de descenso de gradiente, evaluado y visualizado sobre tres conjuntos de datos reales.',
    },
    stack: ['Python', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/A6575/CI5438-p1-linear_regression',
  },
];
