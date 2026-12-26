import type { Locale } from '@self/types';

const enUs = {
  body: 'The most relevant skills, agents, rules, and templates for websites, web apps, and services. Copy one folder and start from a stack that is already set up.',
  exploreTemplates: 'Explore the templates',
  externalNotice: '(opens in a new tab)',
  eyebrow: 'Public on GitHub',
  heading: { lead: 'Three templates.', rest: 'One tasteful stack.' },
  stages: {
    agents: { stack: 'For Claude and Codex', title: 'Agents and skills' },
    service: { stack: 'Hono, PostgreSQL, and Redis', title: 'Service template' },
    webapp: { stack: 'Svelte, Vite, and Orval', title: 'Web app template' },
    website: { stack: 'SvelteKit and Tailwind CSS', title: 'Website template' },
  },
  stagesLabel: 'What is in the repository',
  viewRepository: 'View on GitHub',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  body: 'As skills, os agentes, as regras e os templates mais relevantes para sites, aplicativos web e serviços. Copie uma pasta e comece com uma stack já configurada.',
  exploreTemplates: 'Conheça os templates',
  externalNotice: '(abre em uma nova aba)',
  eyebrow: 'Público no GitHub',
  heading: { lead: 'Três templates.', rest: 'Uma stack de bom gosto.' },
  stages: {
    agents: { stack: 'Para Claude e Codex', title: 'Agentes e skills' },
    service: { stack: 'Hono, PostgreSQL e Redis', title: 'Template de serviço' },
    webapp: { stack: 'Svelte, Vite e Orval', title: 'Template de aplicativo web' },
    website: { stack: 'SvelteKit e Tailwind CSS', title: 'Template de site' },
  },
  stagesLabel: 'O que há no repositório',
  viewRepository: 'Ver no GitHub',
};

const esEs: typeof enUs = {
  body: 'Las skills, los agentes, las reglas y las plantillas más relevantes para sitios web, aplicaciones web y servicios. Copia una carpeta y empieza con un stack ya configurado.',
  exploreTemplates: 'Explora las plantillas',
  externalNotice: '(se abre en una pestaña nueva)',
  eyebrow: 'Público en GitHub',
  heading: { lead: 'Tres plantillas.', rest: 'Un stack con buen gusto.' },
  stages: {
    agents: { stack: 'Para Claude y Codex', title: 'Agentes y skills' },
    service: { stack: 'Hono, PostgreSQL y Redis', title: 'Plantilla de servicio' },
    webapp: { stack: 'Svelte, Vite y Orval', title: 'Plantilla de aplicación web' },
    website: { stack: 'SvelteKit y Tailwind CSS', title: 'Plantilla de sitio web' },
  },
  stagesLabel: 'Qué hay en el repositorio',
  viewRepository: 'Ver en GitHub',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
