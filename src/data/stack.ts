import type { BilingualText } from './projects';

export type StackCategory = 'ai' | 'backend' | 'data' | 'languages';

export interface StackItem {
  id: string;
  name: string;
  category: StackCategory;
  matchTags: string[];
}

export const stackCategories: { id: 'all' | StackCategory; label: BilingualText }[] = [
  { id: 'all', label: { en: 'All', es: 'Todos' } },
  { id: 'ai', label: { en: 'AI & Automation', es: 'IA & Automatización' } },
  { id: 'backend', label: { en: 'Backend', es: 'Backend' } },
  { id: 'data', label: { en: 'Data & DevOps', es: 'Datos & DevOps' } },
  { id: 'languages', label: { en: 'Languages', es: 'Lenguajes' } },
];

export const stackItems: StackItem[] = [
  // AI & Automation
  { id: 'n8n', name: 'n8n', category: 'ai', matchTags: ['n8n'] },
  { id: 'llm-tooling', name: 'LLM Tooling', category: 'ai', matchTags: ['bot api', 'analytics api'] },
  { id: 'prompt-eng', name: 'Prompt Engineering', category: 'ai', matchTags: ['n8n'] },
  { id: 'rbfs', name: 'AI Search (RBFS)', category: 'ai', matchTags: ['rbfs', 'heuristics'] },
  { id: 'pandas-numpy', name: 'Pandas & NumPy', category: 'ai', matchTags: ['pandas', 'numpy', 'matplotlib'] },

  // Backend
  { id: 'fastapi', name: 'FastAPI', category: 'backend', matchTags: ['fastapi'] },
  { id: 'flask', name: 'Flask', category: 'backend', matchTags: ['flask'] },
  { id: 'django', name: 'Django', category: 'backend', matchTags: ['django'] },
  { id: 'pydantic', name: 'Pydantic', category: 'backend', matchTags: ['fastapi'] },
  { id: 'graphql', name: 'GraphQL & REST', category: 'backend', matchTags: ['graphql', 'github api', 'cloud api'] },

  // Data & DevOps
  { id: 'postgresql', name: 'PostgreSQL', category: 'data', matchTags: ['postgresql'] },
  { id: 'clickhouse', name: 'ClickHouse', category: 'data', matchTags: ['columnar db'] },
  { id: 'docker', name: 'Docker', category: 'data', matchTags: ['fastapi', 'flask', 'n8n'] },
  { id: 'linux-git', name: 'Linux & Git', category: 'data', matchTags: ['c++', 'python', 'django'] },

  // Languages
  { id: 'python', name: 'Python', category: 'languages', matchTags: ['python', 'fastapi', 'flask', 'django', 'python-pptx'] },
  { id: 'cpp', name: 'C++', category: 'languages', matchTags: ['c++'] },
  { id: 'javascript', name: 'JavaScript', category: 'languages', matchTags: ['html/css'] },
  { id: 'sql', name: 'SQL', category: 'languages', matchTags: ['postgresql', 'columnar db'] },
  { id: 'html-css', name: 'HTML & CSS', category: 'languages', matchTags: ['html/css'] },
];
