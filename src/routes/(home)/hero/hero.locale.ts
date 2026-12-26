import type { Locale } from '@self/types';

const enUs = {
  body: 'The most relevant skills, agents, rules, and templates for websites, web apps, and services. Copy one folder and start from a stack that is already set up.',
  exploreTemplates: 'Explore the templates',
  externalNotice: '(opens in a new tab)',
  eyebrow: 'Public on GitHub',
  heading: { lead: 'Three templates.', rest: 'One tasteful stack.' },
  stages: {
    agents: 'Agents and skills',
    service: 'Service template',
    webapp: 'Web app template',
    website: 'Website template',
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
    agents: 'Agentes e skills',
    service: 'Template de serviço',
    webapp: 'Template de aplicativo web',
    website: 'Template de site',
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
    agents: 'Agentes y skills',
    service: 'Plantilla de servicio',
    webapp: 'Plantilla de aplicación web',
    website: 'Plantilla de sitio web',
  },
  stagesLabel: 'Qué hay en el repositorio',
  viewRepository: 'Ver en GitHub',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
