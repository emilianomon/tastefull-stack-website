import type { Locale } from '@self/types';

const enUs = {
  description: 'tastefull-stack is a public GitHub repository with skills, agents, rules, and templates for websites, web apps, and services. Built with SvelteKit, Svelte, Hono, and Tailwind CSS.',
  title: 'tastefull-stack | Website, web app, and service templates',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  description: 'O tastefull-stack é um repositório público no GitHub com skills, agentes, regras e templates para sites, aplicativos web e serviços. Feito com SvelteKit, Svelte, Hono e Tailwind CSS.',
  title: 'tastefull-stack | Templates de site, aplicativo web e serviço',
};

const esEs: typeof enUs = {
  description: 'tastefull-stack es un repositorio público en GitHub con skills, agentes, reglas y plantillas para sitios web, aplicaciones web y servicios. Creado con SvelteKit, Svelte, Hono y Tailwind CSS.',
  title: 'tastefull-stack | Plantillas de sitio web, aplicación web y servicio',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
